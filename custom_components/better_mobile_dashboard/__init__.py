"""Better Mobile Dashboard: a dashboard for the phone in your hand.

The integration is small. It keeps each user's layout in a store, answers the
dashboard's websocket commands and puts the React app in the sidebar. What the
phone shows is found by the app itself, from Home Assistant's areas, devices
and entities -- this integration creates no entities of its own.
"""

from __future__ import annotations

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.typing import ConfigType

from . import music_assistant
from .const import DOMAIN
from .panel import async_remove_panel, async_setup_panel
from .store import DashboardStore
from .websocket_api import async_clear_start_pages, async_register_commands

type MobileDashboardConfigEntry = ConfigEntry[DashboardStore]

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)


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
    await async_setup_panel(hass)
    return True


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
