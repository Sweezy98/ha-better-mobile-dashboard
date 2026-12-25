"""Better Mobile Dashboard: a dashboard for the phone in your hand.

The integration is small. It keeps each user's layout in a store, answers the
dashboard's websocket commands and puts the React app in the sidebar. What the
phone shows is found by the app itself, from Home Assistant's areas, devices
and entities -- an appliance behind a smart plug from WashData's, which
learns it; the dashboard keeps no entities of its own.
"""

from __future__ import annotations

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.storage import Store
from homeassistant.helpers.typing import ConfigType

from . import music_assistant
from .const import DOMAIN
from .panel import async_remove_panel, async_setup_panel
from .store import DashboardStore
from .websocket_api import async_clear_start_pages, async_register_commands

type MobileDashboardConfigEntry = ConfigEntry[DashboardStore]

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

# Where 0.2.10 kept what it learned of appliances behind smart plugs.
_OLD_PLUG_STORE = f"{DOMAIN}.plug_appliances"


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    # Once per run, not per entry.
    async_register_commands(hass)
    music_assistant.async_register(hass)
    return True


async def async_setup_entry(
    hass: HomeAssistant, entry: MobileDashboardConfigEntry
) -> bool:
    store = DashboardStore(hass)
    await store.async_load()
    entry.runtime_data = store
    await _async_remove_plug_appliances(hass, entry)
    await async_setup_panel(hass)
    return True


async def _async_remove_plug_appliances(
    hass: HomeAssistant, entry: ConfigEntry
) -> None:
    """Take away what 0.2.10 made for appliances behind smart plugs.

    WashData learns them now. Their sensors and devices were this entry's
    only ones, so every one left is from then, and so is the store of runs.
    """
    entities = er.async_get(hass)
    for item in er.async_entries_for_config_entry(entities, entry.entry_id):
        entities.async_remove(item.entity_id)
    devices = dr.async_get(hass)
    for device in dr.async_entries_for_config_entry(devices, entry.entry_id):
        devices.async_remove_device(device.id)
    await Store(hass, 1, _OLD_PLUG_STORE).async_remove()


async def async_unload_entry(
    hass: HomeAssistant, entry: MobileDashboardConfigEntry
) -> bool:
    # The panel stays: see async_remove_panel. Setting up again finds it and
    # replaces it only if the build changed.
    return True


async def async_remove_entry(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Delete the stored layouts once the integration itself is gone.

    Here and not in unload, which runs on every restart and reload.
    """
    async_remove_panel(hass)
    await async_clear_start_pages(hass)
    store = DashboardStore(hass)
    await store.async_load()
    await store.async_remove()
