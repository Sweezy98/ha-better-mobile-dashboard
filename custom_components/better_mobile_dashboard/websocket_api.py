"""The dashboard's websocket API.

Every user reads the house's config and writes their own favourites and
quick actions: the phone is personal, and its owner arranges those. The
config itself -- pages, rooms, what counts as an opening -- needs an admin.
"""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.dispatcher import async_dispatcher_connect

from .const import DOMAIN, PANEL_URL_PATH, SIGNAL_LAYOUT_UPDATED
from .panel import app_entry, fingerprint
from .store import DashboardStore


@callback
def async_register_commands(hass: HomeAssistant) -> None:
    for handler in (
        websocket_subscribe,
        websocket_save_personal,
        websocket_reset_personal,
        websocket_save_config,
        websocket_version,
        websocket_start_page,
    ):
        websocket_api.async_register_command(hass, handler)


def _store(hass: HomeAssistant) -> DashboardStore | None:
    for entry in hass.config_entries.async_loaded_entries(DOMAIN):
        return entry.runtime_data
    return None


def _not_loaded(connection: websocket_api.ActiveConnection, msg_id: int) -> None:
    connection.send_error(msg_id, "not_loaded", "Better Mobile Dashboard is not set up")


def _view(store: DashboardStore, user: Any) -> dict[str, Any]:
    personal, own = store.personal_for(user.id)
    return {
        "config": store.config(),
        "personal": personal,
        # Whether these are the user's own, so "back to the default" is
        # offered only when there is something to go back from.
        "custom": own,
        "is_admin": user.is_admin,
    }


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/subscribe"})
@callback
def websocket_subscribe(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """The config and this user's own choices, now and after every change.

    A subscription, so a change made in the editor reaches every phone at
    once, and one made on a phone the same user's other devices.
    """
    store = _store(hass)
    if store is None:
        _not_loaded(connection, msg["id"])
        return

    @callback
    def forward(user_id: str | None) -> None:
        # Another user's favourites are none of this connection's business;
        # the config, announced as None, is everybody's.
        if user_id is not None and user_id != connection.user.id:
            return
        connection.send_message(
            websocket_api.event_message(msg["id"], _view(store, connection.user))
        )

    connection.subscriptions[msg["id"]] = async_dispatcher_connect(
        hass, SIGNAL_LAYOUT_UPDATED, forward
    )
    connection.send_result(msg["id"])
    forward(connection.user.id)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/save_personal",
        vol.Required("personal"): dict,
    }
)
@websocket_api.async_response
async def websocket_save_personal(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Save the user's own favourites and quick actions."""
    if (store := _store(hass)) is None:
        _not_loaded(connection, msg["id"])
        return
    saved = await store.async_save_personal(connection.user.id, msg["personal"])
    connection.send_result(msg["id"], {"personal": saved})


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/reset_personal"})
@websocket_api.async_response
async def websocket_reset_personal(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Forget the user's own choices: they see the admin's starting point again."""
    if (store := _store(hass)) is None:
        _not_loaded(connection, msg["id"])
        return
    await store.async_reset_personal(connection.user.id)
    connection.send_result(msg["id"], {"reset": True})


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/save_config",
        vol.Required("config"): dict,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def websocket_save_config(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Save the house's config, for every phone at once. Admins only."""
    if (store := _store(hass)) is None:
        _not_loaded(connection, msg["id"])
        return
    saved = await store.async_save_config(msg["config"])
    connection.send_result(msg["id"], {"config": saved})


async def _user_store(hass: HomeAssistant, user_id: str) -> Any | None:
    try:
        from homeassistant.components.frontend.storage import async_user_store
    except ImportError:  # pragma: no cover - frontend is part of core
        return None
    return await async_user_store(hass, user_id)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/start_page",
        vol.Optional("enable"): bool,
    }
)
@websocket_api.async_response
async def websocket_start_page(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Whether the user's Home Assistant opens on this dashboard; set it if asked.

    Home Assistant's profile page lists only Lovelace dashboards and a few
    built-in panels for the start page, so a custom panel cannot be picked
    there. The stored value is only a path, though, and the frontend opens
    any panel it names. Written through the user's frontend store, so every
    app and browser that user has open follows at once.
    """
    store = await _user_store(hass, connection.user.id)
    if store is None:
        connection.send_result(msg["id"], {"enabled": None})
        return
    core = dict(store.data.get("core") or {})
    current = core.get("default_panel") == PANEL_URL_PATH
    if "enable" in msg and msg["enable"] != current:
        if msg["enable"]:
            core["default_panel"] = PANEL_URL_PATH
        else:
            core.pop("default_panel", None)
        await store.async_set_item("core", core)
        current = msg["enable"]
    connection.send_result(msg["id"], {"enabled": current})


async def async_clear_start_pages(hass: HomeAssistant) -> None:
    """Give every user whose start page is the dashboard their old one back.

    For when the integration is removed: the panel goes with it, and a phone
    told to start on a panel that no longer exists starts on a 404.
    """
    for user in await hass.auth.async_get_users():
        if user.system_generated:
            continue
        store = await _user_store(hass, user.id)
        if store is None:
            return
        core = dict(store.data.get("core") or {})
        if core.get("default_panel") == PANEL_URL_PATH:
            core.pop("default_panel")
            await store.async_set_item("core", core)


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/version"})
@websocket_api.async_response
async def websocket_version(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """The fingerprint of the build on disk, for a phone to notice an upgrade.

    A phone keeps the app it was served in its cache for weeks; comparing
    this with the fingerprint it was loaded under is how it notices that it
    is out of date, and offers to reload.
    """
    manifest = await hass.async_add_executor_job(_manifest)
    connection.send_result(
        msg["id"],
        {
            "app": await hass.async_add_executor_job(fingerprint, app_entry()),
            "version": manifest.get("version"),
            "documentation": manifest.get("documentation"),
        },
    )


def _manifest() -> dict[str, Any]:
    return json.loads((Path(__file__).parent / "manifest.json").read_text("utf-8"))
