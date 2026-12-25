"""An appliance behind a smart plug, end to end: set up, learned, foretold.

Fed Bad Aussee's real dishwasher: its first run of Normal 55 °C is learned,
and the next is recognised in its first half hour.
"""

from __future__ import annotations

import json
from datetime import timedelta
from pathlib import Path

from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import HomeAssistant
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from homeassistant.setup import async_setup_component
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_fire_time_changed,
)
from pytest_homeassistant_custom_component.typing import WebSocketGenerator

from custom_components.better_mobile_dashboard import plug_learning as pl
from custom_components.better_mobile_dashboard.const import DOMAIN

DATA = json.loads(
    (
        Path(__file__).parent.parent / "pure" / "data" / "dishwasher_power.json"
    ).read_text("utf-8")
)
SAMPLES = [(float(at), float(watts)) for at, watts in DATA["samples"]]
POWER = "sensor.dishwasher_plug_power"
APPLIANCE = {
    "id": "dishwasher",
    "name": "Dishwasher",
    "kind": "dishwasher",
    "power": POWER,
    "brand": "Miele",
    "model": "",
}


def _first_runs() -> list[pl.Run]:
    runs, _ = pl.replay(SAMPLES)
    return runs


def _samples_of(run_index: int) -> list[tuple[float, float]]:
    """One run's reports, from a minute before it to fifteen after, as seconds from its start."""
    run = _first_runs()[run_index]
    begin, end = run.start - 60, run.start + run.duration_s + 15 * 60
    return [(at - run.start, watts) for at, watts in SAMPLES if begin <= at <= end]


async def _setup(hass: HomeAssistant) -> MockConfigEntry:
    assert await async_setup_component(hass, "http", {})
    hass.states.async_set(
        POWER, "2.0", {"unit_of_measurement": "W", "device_class": "power"}
    )
    entry = MockConfigEntry(domain=DOMAIN, title="Better Mobile Dashboard", data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    config = entry.runtime_data.config()
    config["plug_appliances"] = [APPLIANCE]
    await entry.runtime_data.async_save_config(config)
    await hass.async_block_till_done()
    return entry


async def _play(
    hass: HomeAssistant,
    freezer: FrozenDateTimeFactory,
    samples: list[tuple[float, float]],
    until: float | None = None,
) -> None:
    """The plug's reports in their own time, the clock ticking between them."""
    elapsed = 0.0
    for offset, watts in samples:
        if until is not None and offset > until:
            break
        step = offset - elapsed
        while step > 0:
            move = min(step, 30.0)
            freezer.tick(timedelta(seconds=move))
            async_fire_time_changed(hass)
            step -= move
        elapsed = offset
        hass.states.async_set(
            POWER, str(watts), {"unit_of_measurement": "W", "device_class": "power"}
        )
        await hass.async_block_till_done()
    if until is None:
        # The plug is quiet once the run is over: the clock runs on without it.
        for _ in range(15 * 2):
            freezer.tick(timedelta(seconds=30))
            async_fire_time_changed(hass)
    await hass.async_block_till_done()


async def test_a_run_is_learned_and_the_next_foretold(
    hass: HomeAssistant,
    freezer: FrozenDateTimeFactory,
    hass_ws_client: WebSocketGenerator,
) -> None:
    entry = await _setup(hass)
    status = hass.states.get("sensor.dishwasher_status")
    assert status is not None and status.state == "off"
    assert status.attributes["appliance_id"] == "dishwasher"
    assert hass.states.get("sensor.dishwasher_finishes") is not None

    # The first run: nothing learned yet, so running without a time.
    first = _samples_of(0)
    await _play(hass, freezer, first, until=30 * 60)
    status = hass.states.get("sensor.dishwasher_status")
    assert status.state == "running"
    assert status.attributes.get("remaining") is None
    await _play(hass, freezer, [(at - 30 * 60, w) for at, w in first if at > 30 * 60])
    status = hass.states.get("sensor.dishwasher_status")
    assert status.state == "finished"
    assert status.attributes["learned_runs"] == 1
    assert 150 <= status.attributes["last_run"]["minutes"] <= 160

    # The next: known from its first half hour.
    second = _samples_of(1)
    await _play(hass, freezer, second, until=30 * 60)
    status = hass.states.get("sensor.dishwasher_status")
    assert status.state == "running"
    assert status.attributes["program_number"] == 1
    assert status.attributes["phase"] == "wash"
    assert 115 <= status.attributes["remaining"] <= 130
    finish = hass.states.get("sensor.dishwasher_finishes")
    assert finish is not None and finish.state not in ("unknown", "unavailable")

    # Named in the editor, and shown by that name.
    plugs = entry.runtime_data.plugs
    assert [p["id"] for p in plugs.programs_view("dishwasher")["programs"]] == ["p1"]
    assert plugs.rename("dishwasher", "p1", "Normal 55 °C")
    await hass.async_block_till_done()
    assert (
        hass.states.get("sensor.dishwasher_status").attributes["program"]
        == "Normal 55 °C"
    )
    view = plugs.trackers["dishwasher"].run_view()
    assert view["running"] and view["program"]["id"] == "p1"
    assert len(view["profile"]) >= 29


async def test_the_editor_names_and_forgets_programs(
    hass: HomeAssistant, hass_ws_client: WebSocketGenerator
) -> None:
    entry = await _setup(hass)
    tracker = entry.runtime_data.plugs.trackers["dishwasher"]
    for run in _first_runs()[:2]:
        tracker._learn(run)
    client = await hass_ws_client(hass)
    await client.send_json_auto_id(
        {"type": f"{DOMAIN}/plug/programs", "appliance": "dishwasher"}
    )
    reply = await client.receive_json()
    assert [p["runs"] for p in reply["result"]["programs"]] == [2]
    assert len(reply["result"]["runs"]) == 2

    await client.send_json_auto_id(
        {
            "type": f"{DOMAIN}/plug/program",
            "appliance": "dishwasher",
            "program": "p1",
            "name": "Normal 55 °C",
        }
    )
    reply = await client.receive_json()
    assert reply["success"] and reply["result"]["programs"][0]["name"] == "Normal 55 °C"

    await client.send_json_auto_id(
        {"type": f"{DOMAIN}/plug/run", "appliance": "dishwasher"}
    )
    reply = await client.receive_json()
    assert (
        reply["success"]
        and reply["result"]["running"] is False
        and len(reply["result"]["last"]) > 100
    )

    await client.send_json_auto_id(
        {
            "type": f"{DOMAIN}/plug/program",
            "appliance": "dishwasher",
            "program": "p1",
            "forget": True,
        }
    )
    reply = await client.receive_json()
    assert reply["success"] and reply["result"]["programs"] == []
    assert hass.states.get("sensor.dishwasher_status").attributes["learned_runs"] == 0


async def test_the_device_starts_in_the_plugs_room_and_goes_with_the_appliance(
    hass: HomeAssistant,
) -> None:
    entry = await _setup(hass)
    devices = dr.async_get(hass)
    entities = er.async_get(hass)
    status_entry = entities.async_get(
        entities.async_get_entity_id("sensor", DOMAIN, "plug_dishwasher_status")
    )
    device = devices.async_get(status_entry.device_id)
    assert (
        device is not None
        and device.name == "Dishwasher"
        and device.manufacturer == "Miele"
    )

    config = entry.runtime_data.config()
    config["plug_appliances"] = []
    await entry.runtime_data.async_save_config(config)
    await hass.async_block_till_done()
    assert (
        hass.states.get("sensor.dishwasher_status") is None
        or hass.states.get("sensor.dishwasher_status").state == "unavailable"
    )
    assert (
        er.async_get(hass).async_get_entity_id(
            "sensor", DOMAIN, "plug_dishwasher_status"
        )
        is None
    )
    assert devices.async_get(device.id) is None


async def test_unload_and_set_up_again(hass: HomeAssistant) -> None:
    entry = await _setup(hass)
    assert await hass.config_entries.async_unload(entry.entry_id)
    await hass.async_block_till_done()
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    assert hass.states.get("sensor.dishwasher_status").state == "off"
