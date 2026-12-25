"""The sensors of an appliance behind a smart plug.

Two per appliance, on a device of its own named as the editor named it:
its status -- off, running, finished -- carrying the program it is taken
for, the phase, the progress and the time left; and the time it will be
done, for a notification or an automation to use.
"""

from __future__ import annotations

from datetime import datetime
from typing import Any

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import area_registry as ar
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from .const import DOMAIN
from .plug_appliance import SIGNAL_PLUG_UPDATED, PlugTracker

STATUSES = ["off", "running", "finished"]


async def async_setup_entry(
    hass: HomeAssistant, entry: Any, async_add_entities: AddConfigEntryEntitiesCallback
) -> None:
    plugs = getattr(entry.runtime_data, "plugs", None)
    if plugs is not None:
        plugs.async_set_add_entities(async_add_entities)


def entities_for(tracker: PlugTracker) -> list[SensorEntity]:
    return [PlugStatusSensor(tracker), PlugFinishSensor(tracker)]


def _area_of(hass: HomeAssistant, entity_id: str) -> str | None:
    """The room the plug is in, for the appliance's device to start in."""
    entry = er.async_get(hass).async_get(entity_id)
    if entry is None:
        return None
    area_id = entry.area_id
    if (
        area_id is None
        and entry.device_id
        and (device := dr.async_get(hass).async_get(entry.device_id))
    ):
        area_id = device.area_id
    area = ar.async_get(hass).async_get_area(area_id) if area_id else None
    return area.name if area else None


class PlugSensor(SensorEntity):
    _attr_has_entity_name = True
    _attr_should_poll = False

    def __init__(self, tracker: PlugTracker, suffix: str) -> None:
        self.tracker = tracker
        config = tracker.config
        self._attr_unique_id = f"plug_{config['id']}_{suffix}"
        self._attr_translation_key = f"plug_{suffix}"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, f"plug_{config['id']}")},
            name=config["name"] or None,
            translation_key=None if config["name"] else f"plug_{tracker.kind}",
            manufacturer=config["brand"] or None,
            model=config["model"] or None,
            suggested_area=_area_of(tracker.hass, config["power"]),
        )

    async def async_added_to_hass(self) -> None:
        self.async_on_remove(
            async_dispatcher_connect(self.hass, SIGNAL_PLUG_UPDATED, self._on_update)
        )

    @callback
    def _on_update(self, appliance_id: str) -> None:
        # Written only when something shown changed: the tracker looks every
        # half minute, and an unchanged write is still a row in the recorder.
        if appliance_id != self.tracker.id:
            return
        shown = (self.available, self.native_value, repr(self.extra_state_attributes))
        if shown != getattr(self, "_shown", None):
            self._shown = shown
            self.async_write_ha_state()

    @property
    def available(self) -> bool:
        return self.tracker.available


class PlugStatusSensor(PlugSensor):
    """Off, running or finished -- with the program, the phase and the time left."""

    _attr_device_class = SensorDeviceClass.ENUM
    _attr_options = STATUSES
    # What changes by the minute stays out of the recorder: the status's
    # own history is what is worth keeping.
    _unrecorded_attributes = frozenset(
        {
            "elapsed",
            "energy",
            "remaining",
            "progress",
            "confidence",
            "finish",
            "phase",
            "learned_runs",
            "learned_programs",
            "last_run",
            "started",
            "program_id",
            "program_number",
            "power_entity",
        }
    )

    def __init__(self, tracker: PlugTracker) -> None:
        super().__init__(tracker, "status")

    @property
    def native_value(self) -> str:
        return self.tracker.status

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return self.tracker.attributes()


class PlugFinishSensor(PlugSensor):
    """When the run under way will be done, as the program learned has it."""

    _attr_device_class = SensorDeviceClass.TIMESTAMP

    def __init__(self, tracker: PlugTracker) -> None:
        super().__init__(tracker, "finish")

    @property
    def native_value(self) -> datetime | None:
        return self.tracker.finish_time() if self.tracker.status == "running" else None
