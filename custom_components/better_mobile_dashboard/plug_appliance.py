"""Appliances behind a smart plug, in Home Assistant: watched, learned, told.

One tracker per appliance the editor lists under "from a smart plug". It
follows the plug's power through `plug_learning`'s detector, keeps every
finished run in a store of its own -- the recorder forgets after ten days,
a program should not -- and keeps two sensors up to date: the status, with
the program, phase and time left, and the time it will be done.

Started, a tracker reads back what the recorder still has: a run under way
through a restart is picked up where it is, and an appliance added for the
first time learns at once from the runs the recorder kept.
"""

from __future__ import annotations

import logging
import time
from collections.abc import Callable
from datetime import UTC, datetime, timedelta
from typing import Any, Final

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.const import STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import Event, EventStateChangedData, HomeAssistant, callback
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.dispatcher import (
    async_dispatcher_connect,
    async_dispatcher_send,
)
from homeassistant.helpers.event import (
    async_track_state_change_event,
    async_track_time_interval,
)
from homeassistant.helpers.storage import Store

from . import plug_learning as pl
from .const import DOMAIN, SIGNAL_LAYOUT_UPDATED

_LOGGER = logging.getLogger(__name__)

STORAGE_KEY: Final = f"{DOMAIN}.plug_appliances"
STORAGE_VERSION: Final = 1
# Announced with an appliance's id whenever what its sensors show changed.
SIGNAL_PLUG_UPDATED: Final = f"{DOMAIN}_plug_updated"

TICK: Final = timedelta(seconds=30)
# "Finished" until the next run, or this long after the end.
FINISHED_FOR_S: Final = 3 * 3600
# Below this the machine is switched off, not on standby: "finished" is over.
OFF_W: Final = 1.0
# A run under way through a restart is found in this much history; a new
# appliance learns from all the recorder keeps, ten days by default.
RESUME_HOURS: Final = 8
SEED_DAYS: Final = 30
# Ended early, without the twelve quiet minutes: the program, well known, is
# at its end and the power has been down this long.
EARLY_END_QUIET_S: Final = 120
EARLY_END_CONFIDENCE: Final = 0.6


def _utc(at: float | None) -> datetime | None:
    return datetime.fromtimestamp(at, UTC) if at is not None else None


def _watts(state: Any) -> float | None:
    if state is None or state.state in (STATE_UNKNOWN, STATE_UNAVAILABLE, ""):
        return None
    try:
        value = float(state.state)
    except TypeError, ValueError:
        return None
    unit = state.attributes.get("unit_of_measurement")
    return value * 1000 if unit == "kW" else value


class PlugTracker:
    """One appliance: its detector, its runs and programs, and what its sensors show."""

    def __init__(
        self, hass: HomeAssistant, manager: PlugAppliances, config: dict[str, Any]
    ) -> None:
        self.hass = hass
        self.manager = manager
        self.config = config
        self.detector = pl.Detector()
        self.status = "off"
        self.finished_at: float | None = None
        self.last_run: pl.Run | None = None
        self.guess: pl.Guess | None = None
        self.templates: list[pl.Template] = []
        self.available = True
        self._unsubs: list[Callable[[], None]] = []

    @property
    def id(self) -> str:
        return str(self.config["id"])

    @property
    def kind(self) -> str:
        return str(self.config.get("kind") or "dishwasher")

    @property
    def data(self) -> dict[str, Any]:
        return self.manager.data_for(self.id)

    def runs(self) -> list[pl.Run]:
        return [run for raw in self.data["runs"] if (run := pl.Run.from_dict(raw))]

    def _latest(self) -> pl.Run | None:
        runs = self.runs()
        return runs[-1] if runs else None

    def rebuild(self) -> None:
        self.templates = pl.build_templates(
            self.runs(), self.data["programs"], self.kind
        )

    # --- Life -------------------------------------------------------------

    async def async_start(self) -> None:
        self.rebuild()
        await self._async_read_history()
        power = self.config["power"]
        self._unsubs.append(
            async_track_state_change_event(self.hass, [power], self._on_power)
        )
        self._unsubs.append(async_track_time_interval(self.hass, self._on_tick, TICK))
        self.available = self.hass.states.get(power) is not None
        self._refresh()

    @callback
    def async_stop(self) -> None:
        while self._unsubs:
            self._unsubs.pop()()

    async def _async_read_history(self) -> None:
        """Pick up a run under way; on a first start, learn what the recorder kept."""
        if "recorder" not in self.hass.config.components:
            return
        try:
            from homeassistant.components.recorder import get_instance, history
        except ImportError:  # pragma: no cover - recorder is part of core
            return
        known = self.data["runs"]
        start = datetime.now(UTC) - (
            timedelta(days=SEED_DAYS) if not known else timedelta(hours=RESUME_HOURS)
        )
        power = self.config["power"]
        try:
            changes = await get_instance(self.hass).async_add_executor_job(
                history.state_changes_during_period, self.hass, start, None, power
            )
        except Exception:
            _LOGGER.debug("No history for %s", power, exc_info=True)
            return
        samples = [
            (state.last_updated.timestamp(), watts)
            for state in changes.get(power, [])
            if (watts := _watts(state)) is not None
        ]
        if not samples:
            return
        runs, detector = pl.replay(samples, self.detector.thresholds, now=time.time())
        starts = [float(raw.get("start", 0)) for raw in known]
        learned = False
        for run in runs:
            # A run kept before the restart is not learned twice.
            if any(abs(run.start - other) < 180 for other in starts):
                continue
            self._learn(run, save=False)
            learned = True
        if runs:
            self.last_run = runs[-1]
            end = runs[-1].start + runs[-1].duration_s
            if time.time() - end < FINISHED_FOR_S and not detector.running:
                self.status, self.finished_at = "finished", end
        if detector.running:
            self.detector = detector
            self.status = "running"
        if learned:
            self.manager.async_schedule_save()
            self.rebuild()

    # --- Reports ----------------------------------------------------------

    @callback
    def _on_power(self, event: Event[EventStateChangedData]) -> None:
        state = event.data["new_state"]
        self.available = state is not None and state.state != STATE_UNAVAILABLE
        watts = _watts(state)
        if watts is None:
            self._refresh()
            return
        now = state.last_updated.timestamp() if state is not None else time.time()
        self._handle(self.detector.sample(now, watts))
        if self.status == "finished" and watts < OFF_W:
            self.status = "off"
        self._refresh()

    @callback
    def _on_tick(self, _now: datetime) -> None:
        now = time.time()
        self._handle(self.detector.tick(now))
        if self.detector.running and self._ends_early(now):
            self._handle(self.detector.end())
        if (
            self.status == "finished"
            and self.finished_at is not None
            and now - self.finished_at > FINISHED_FOR_S
        ):
            self.status = "off"
        self._refresh()

    def _ends_early(self, now: float) -> bool:
        guess = self.guess
        if (
            guess is None
            or guess.program is None
            or guess.confidence < EARLY_END_CONFIDENCE
        ):
            return False
        return (
            self.detector.quiet_for(now) >= EARLY_END_QUIET_S
            and guess.position_min >= guess.program.minutes - 4
        )

    def _handle(self, event: pl.Event | None) -> None:
        if event is None:
            return
        if event.kind == "started":
            self.status, self.finished_at = "running", None
        elif event.kind == "ended" and event.run is not None:
            self._learn(event.run)
            self.last_run = event.run
            self.status, self.finished_at = "finished", event.at
        elif event.kind == "discarded":
            self.status = "off" if self.status == "running" else self.status

    def _learn(self, run: pl.Run, save: bool = True) -> None:
        data = self.data
        runs = self.runs()
        run.program = pl.assign(run, runs, data["programs"], self.kind)
        data["runs"].append(run.as_dict())
        data["runs"].sort(key=lambda raw: raw.get("start", 0))
        del data["runs"][: -pl.MAX_RUNS]
        # A program whose every run aged out is forgotten with them.
        used = {raw.get("program") for raw in data["runs"]}
        for program_id in [pid for pid in data["programs"] if pid not in used]:
            del data["programs"][program_id]
        self.rebuild()
        if save:
            self.manager.async_schedule_save()

    def _refresh(self) -> None:
        recording = self.detector.recording
        self.guess = (
            pl.guess(
                recording.profile(), recording.elapsed_s, self.templates, self.kind
            )
            if recording
            else None
        )
        async_dispatcher_send(self.hass, SIGNAL_PLUG_UPDATED, self.id)

    # --- What the sensors show --------------------------------------------

    def finish_time(self) -> datetime | None:
        recording, guess = self.detector.recording, self.guess
        if recording is None or guess is None or guess.remaining_min is None:
            return None
        at = recording.start + (guess.elapsed_min + guess.remaining_min) * 60
        # To the minute: a time that moves by seconds is noise in a sensor's history.
        return _utc(round(at / 60) * 60)

    def attributes(self) -> dict[str, Any]:
        recording, guess = self.detector.recording, self.guess
        program = guess.program if guess else None
        last = self.last_run
        last_program = next(
            (t for t in self.templates if last and t.id == last.program), None
        )
        attributes: dict[str, Any] = {
            # How the dashboard knows this sensor for a plug appliance's.
            "appliance_id": self.id,
            "kind": self.kind,
            "power_entity": self.config["power"],
            "learned_runs": len(self.data["runs"]),
            "learned_programs": len(self.templates),
        }
        if recording is not None:
            elapsed = recording.elapsed_s / 60
            attributes |= {
                "started": _utc(recording.start).isoformat()
                if recording.start
                else None,
                "elapsed": round(elapsed),
                "energy": round(recording.energy_wh),
                "program_id": program.id if program else None,
                "program_number": program.number if program else None,
                "program": (program.name or None) if program else None,
                "phase": guess.phase if guess else None,
                "remaining": round(guess.remaining_min)
                if guess and guess.remaining_min is not None
                else None,
                "progress": round(min(99, 100 * guess.position_min / program.minutes))
                if guess and program
                else None,
                "confidence": guess.confidence if guess else 0,
            }
            finish = self.finish_time()
            attributes["finish"] = finish.isoformat() if finish else None
        if last is not None:
            attributes["last_run"] = {
                "end": _utc(last.start + last.duration_s).isoformat(),
                "minutes": round(last.minutes),
                "energy": round(last.energy_wh),
                "program_number": last_program.number if last_program else None,
                "program": (last_program.name or None) if last_program else None,
            }
        return attributes

    def run_view(self) -> dict[str, Any]:
        """The run under way minute by minute, and the program it is taken for: for the details' graph."""
        recording, guess = self.detector.recording, self.guess
        program = guess.program if guess else None
        return {
            "running": recording is not None,
            "profile": [round(value) for value in recording.profile()]
            if recording
            else [],
            "elapsed": round(recording.elapsed_s / 60, 1) if recording else None,
            "position": round(guess.position_min, 1) if guess else None,
            "program": program.as_dict(with_profile=True) if program else None,
            "last": [round(value) for value in last.profile]
            if (last := self.last_run or self._latest()) and recording is None
            else [],
        }


class PlugAppliances:
    """Every plug appliance of the house, its trackers and its stored runs."""

    def __init__(
        self, hass: HomeAssistant, configs: Callable[[], list[dict[str, Any]]]
    ) -> None:
        self.hass = hass
        self._configs = configs
        self._store: Store[dict[str, Any]] = Store(
            hass, STORAGE_VERSION, STORAGE_KEY, atomic_writes=True
        )
        self._data: dict[str, Any] = {}
        self.trackers: dict[str, PlugTracker] = {}
        self._add_entities: Callable[[list[Any]], None] | None = None
        self._unsub: Callable[[], None] | None = None

    def data_for(self, appliance_id: str) -> dict[str, Any]:
        entry = self._data.setdefault(appliance_id, {})
        if not isinstance(entry.get("runs"), list):
            entry["runs"] = []
        if not isinstance(entry.get("programs"), dict):
            entry["programs"] = {}
        return entry

    async def async_setup(self) -> None:
        raw = await self._store.async_load()
        self._data = raw if isinstance(raw, dict) else {}
        self._unsub = async_dispatcher_connect(
            self.hass, SIGNAL_LAYOUT_UPDATED, self._on_layout
        )

    async def async_unload(self) -> None:
        if self._unsub:
            self._unsub()
            self._unsub = None
        for tracker in self.trackers.values():
            tracker.async_stop()
        self.trackers.clear()
        await self._store.async_save(self._data)

    @callback
    def async_schedule_save(self) -> None:
        self._store.async_delay_save(lambda: self._data, 5)

    @callback
    def async_set_add_entities(self, add_entities: Callable[[list[Any]], None]) -> None:
        """The sensor platform is up: entities can now be made."""
        self._add_entities = add_entities
        self.hass.async_create_task(self.async_reconcile())

    @callback
    def _on_layout(self, user_id: str | None) -> None:
        if user_id is None:  # the config, not someone's favourites
            self.hass.async_create_task(self.async_reconcile())

    async def async_reconcile(self) -> None:
        """Trackers and sensors for the appliances the config lists, and none for the others."""
        if self._add_entities is None:
            return
        from .sensor import entities_for  # the platform, imported where it is needed

        configs = {item["id"]: item for item in self._configs()}
        for appliance_id in [aid for aid in self.trackers if aid not in configs]:
            self.trackers.pop(appliance_id).async_stop()
            self._remove_entities(appliance_id)
        for appliance_id, config in configs.items():
            tracker = self.trackers.get(appliance_id)
            if tracker is not None and tracker.config == config:
                continue
            if tracker is not None:
                # Its plug, name or kind changed: the same machine, watched afresh.
                tracker.async_stop()
                self.trackers.pop(appliance_id)
                self._update_device(config)
                renewed = PlugTracker(self.hass, self, config)
                self.trackers[appliance_id] = renewed
                await renewed.async_start()
                continue
            tracker = PlugTracker(self.hass, self, config)
            self.trackers[appliance_id] = tracker
            await tracker.async_start()
            self._add_entities(entities_for(tracker))

    def _device_id(self, appliance_id: str) -> str | None:
        """The appliance's device, by its status sensor: a lookup by identifier is
        deprecated in newer cores and missing from older ones."""
        entities = er.async_get(self.hass)
        entity_id = entities.async_get_entity_id(
            "sensor", DOMAIN, f"plug_{appliance_id}_status"
        )
        entry = entities.async_get(entity_id) if entity_id else None
        return entry.device_id if entry else None

    def _update_device(self, config: dict[str, Any]) -> None:
        if device_id := self._device_id(config["id"]):
            dr.async_get(self.hass).async_update_device(
                device_id,
                name=config["name"] or None,
                manufacturer=config["brand"] or None,
                model=config["model"] or None,
            )

    def _remove_entities(self, appliance_id: str) -> None:
        """A machine taken off the list goes with its sensors and device; its runs are kept, should it come back."""
        device_id = self._device_id(appliance_id)
        entities = er.async_get(self.hass)
        for suffix in ("status", "finish"):
            if entity_id := entities.async_get_entity_id(
                "sensor", DOMAIN, f"plug_{appliance_id}_{suffix}"
            ):
                entities.async_remove(entity_id)
        if device_id:
            dr.async_get(self.hass).async_remove_device(device_id)

    # --- The editor's hands -------------------------------------------------

    def rename(self, appliance_id: str, program_id: str, name: str) -> bool:
        programs = self.data_for(appliance_id)["programs"]
        if program_id not in programs:
            return False
        programs[program_id]["name"] = name.strip()[:40]
        self._changed(appliance_id)
        return True

    def forget(self, appliance_id: str, program_id: str) -> bool:
        """A program and its runs: learned wrong, or a test run better not counted."""
        data = self.data_for(appliance_id)
        if data["programs"].pop(program_id, None) is None:
            return False
        data["runs"] = [raw for raw in data["runs"] if raw.get("program") != program_id]
        self._changed(appliance_id)
        return True

    def _changed(self, appliance_id: str) -> None:
        self.async_schedule_save()
        if tracker := self.trackers.get(appliance_id):
            tracker.rebuild()
            tracker._refresh()

    def programs_view(self, appliance_id: str) -> dict[str, Any]:
        tracker = self.trackers.get(appliance_id)
        if tracker is None:
            return {"programs": [], "runs": []}
        names = {t.id: t for t in tracker.templates}
        return {
            "programs": [template.as_dict() for template in tracker.templates],
            "runs": [
                {
                    "start": _utc(run.start).isoformat(),
                    "minutes": round(run.minutes),
                    "energy": round(run.energy_wh),
                    "program": run.program,
                    "program_number": names[run.program].number
                    if run.program in names
                    else None,
                }
                for run in tracker.runs()[-20:][::-1]
            ],
        }


def _manager(hass: HomeAssistant) -> PlugAppliances | None:
    for entry in hass.config_entries.async_loaded_entries(DOMAIN):
        return getattr(entry.runtime_data, "plugs", None)
    return None


@callback
def async_register(hass: HomeAssistant) -> None:
    for handler in (
        websocket_plug_programs,
        websocket_plug_run,
        websocket_plug_program,
    ):
        websocket_api.async_register_command(hass, handler)


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/plug/programs", vol.Required("appliance"): str}
)
@callback
def websocket_plug_programs(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """The programs an appliance has learned, and its latest runs."""
    if (manager := _manager(hass)) is None:
        connection.send_error(
            msg["id"], "not_loaded", "Better Mobile Dashboard is not set up"
        )
        return
    connection.send_result(msg["id"], manager.programs_view(msg["appliance"]))


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/plug/run", vol.Required("appliance"): str}
)
@callback
def websocket_plug_run(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """The run under way, minute by minute, beside the program it is taken for."""
    manager = _manager(hass)
    tracker = manager.trackers.get(msg["appliance"]) if manager else None
    if tracker is None:
        connection.send_error(msg["id"], "not_found", "No such appliance")
        return
    connection.send_result(msg["id"], tracker.run_view())


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/plug/program",
        vol.Required("appliance"): str,
        vol.Required("program"): str,
        vol.Optional("name"): str,
        vol.Optional("forget"): bool,
    }
)
@websocket_api.require_admin
@callback
def websocket_plug_program(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Name a learned program, or forget it with its runs. Admins only."""
    if (manager := _manager(hass)) is None:
        connection.send_error(
            msg["id"], "not_loaded", "Better Mobile Dashboard is not set up"
        )
        return
    if msg.get("forget"):
        done = manager.forget(msg["appliance"], msg["program"])
    elif "name" in msg:
        done = manager.rename(msg["appliance"], msg["program"], msg["name"])
    else:
        done = False
    if not done:
        connection.send_error(msg["id"], "not_found", "No such program")
        return
    connection.send_result(msg["id"], manager.programs_view(msg["appliance"]))
