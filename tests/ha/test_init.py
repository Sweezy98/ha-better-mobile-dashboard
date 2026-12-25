"""Setting up, reloading and removing the integration."""

from __future__ import annotations

from homeassistant import config_entries
from homeassistant.components.frontend import DATA_EXTRA_MODULE_URL
from homeassistant.components.frontend.storage import async_user_store
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.setup import async_setup_component
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.better_mobile_dashboard.const import (
    APP_ENTRY,
    APP_URL,
    DOMAIN,
    EDITOR_URL_PATH,
    PANEL_ELEMENT,
    PANEL_URL_PATH,
    START_FILE,
    STATIC_URL,
)
from custom_components.better_mobile_dashboard.panel import app_entry, fingerprint


async def _setup(hass: HomeAssistant) -> MockConfigEntry:
    assert await async_setup_component(hass, "http", {})
    entry = MockConfigEntry(domain=DOMAIN, title="Better Mobile Dashboard", data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


def _panel_url(hass: HomeAssistant) -> str | None:
    panel = hass.data.get("frontend_panels", {}).get(PANEL_URL_PATH)
    return None if panel is None else panel.config["_panel_custom"]["module_url"]


async def test_config_flow_creates_one_entry(hass: HomeAssistant) -> None:
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": config_entries.SOURCE_USER}
    )
    assert result["type"] is FlowResultType.FORM
    result = await hass.config_entries.flow.async_configure(result["flow_id"], {})
    assert result["type"] is FlowResultType.CREATE_ENTRY

    # single_config_entry: Home Assistant refuses a second one itself.
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": config_entries.SOURCE_USER}
    )
    assert result["type"] is FlowResultType.ABORT


async def test_setup_registers_the_panel_under_its_fingerprint(
    hass: HomeAssistant,
) -> None:
    entry = await _setup(hass)
    assert entry.state is ConfigEntryState.LOADED
    assert _panel_url(hass) == f"{APP_URL}/{APP_ENTRY}?v={fingerprint(app_entry())}"
    panel = hass.data["frontend_panels"][PANEL_URL_PATH]
    # Every user's phone: no admin needed to look at the house.
    assert panel.require_admin is False
    assert panel.config["_panel_custom"]["name"] == PANEL_ELEMENT
    assert panel.config["mode"] == "dashboard"
    # The editor: the same app, for admins only.
    editor = hass.data["frontend_panels"][EDITOR_URL_PATH]
    assert editor.require_admin is True
    assert editor.config["mode"] == "editor"
    assert editor.config["_panel_custom"]["module_url"] == _panel_url(hass)


async def test_the_start_script_is_loaded_into_every_page(hass: HomeAssistant) -> None:
    """Per-device "open on start" needs it on the page before any panel opens."""
    entry = await _setup(hass)
    expected = (
        f"{STATIC_URL}/better_mobile_dashboard_start.js?v={fingerprint(START_FILE)}"
    )
    assert expected in hass.data[DATA_EXTRA_MODULE_URL].urls

    # Reloaded, it is there once, not twice.
    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    urls = [u for u in hass.data[DATA_EXTRA_MODULE_URL].urls if "_start.js" in u]
    assert urls == [expected]

    # Removed, it goes: a page loading a script nothing serves logs a 404.
    assert await hass.config_entries.async_remove(entry.entry_id)
    await hass.async_block_till_done()
    assert expected not in hass.data[DATA_EXTRA_MODULE_URL].urls


async def test_reload_keeps_the_panel(hass: HomeAssistant) -> None:
    """A reload that took the panel away would send open phones elsewhere."""
    entry = await _setup(hass)
    url = _panel_url(hass)
    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    assert _panel_url(hass) == url


async def test_removal_takes_the_panel_and_the_start_page_with_it(
    hass: HomeAssistant, hass_admin_user
) -> None:
    entry = await _setup(hass)
    store = await async_user_store(hass, hass_admin_user.id)
    await store.async_set_item("core", {"default_panel": PANEL_URL_PATH})

    assert await hass.config_entries.async_remove(entry.entry_id)
    await hass.async_block_till_done()
    assert PANEL_URL_PATH not in hass.data.get("frontend_panels", {})
    assert EDITOR_URL_PATH not in hass.data.get("frontend_panels", {})
    assert "default_panel" not in (store.data.get("core") or {})


async def test_setup_takes_away_the_old_plug_appliances(
    hass: HomeAssistant, hass_storage
) -> None:
    """0.2.10 made a device and sensors per appliance behind a smart plug; WashData has them now."""
    from homeassistant.helpers import device_registry as dr
    from homeassistant.helpers import entity_registry as er

    assert await async_setup_component(hass, "http", {})
    entry = MockConfigEntry(domain=DOMAIN, title="Better Mobile Dashboard", data={})
    entry.add_to_hass(hass)
    device = dr.async_get(hass).async_get_or_create(
        config_entry_id=entry.entry_id, identifiers={(DOMAIN, "plug_geschirrspuler")}
    )
    er.async_get(hass).async_get_or_create(
        "sensor",
        DOMAIN,
        "plug_geschirrspuler_status",
        config_entry=entry,
        device_id=device.id,
    )
    hass_storage[f"{DOMAIN}.plug_appliances"] = {
        "version": 1,
        "key": f"{DOMAIN}.plug_appliances",
        "data": {"appliances": {}},
    }

    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()

    assert er.async_entries_for_config_entry(er.async_get(hass), entry.entry_id) == []
    assert dr.async_get(hass).async_get(device.id) is None
    assert f"{DOMAIN}.plug_appliances" not in hass_storage
