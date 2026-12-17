"""The dashboard's websocket API.

Every user reads and writes their own layout: the phone is personal, and its
owner arranges it. Only the default layout, which everyone without one of
their own sees, needs an admin.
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
from .store import LayoutStore


@callback
def async_register_commands(hass: HomeAssistant) -> None:
    for handler in (
        websocket_subscribe,
        websocket_save,
        websocket_reset,
        websocket_version,
        websocket_start_page,
    ):
        websocket_api.async_register_command(hass, handler)


def _store(hass: HomeAssistant) -> LayoutStore | None:
    for entry in hass.config_entries.async_loaded_entries(DOMAIN):
        return entry.runtime_data
    return None


def _not_loaded(connection: websocket_api.ActiveConnection, msg_id: int) -> None:
    connection.send_error(msg_id, "not_loaded", "Better Mobile Dashboard is not set up")


def _view(store: LayoutStore, user: Any) -> dict[str, Any]:
    layout, own = store.layout_for(user.id)
    return {
        "layout": layout,
        # Whether this is the user's own, so "back to the default" is offered
        # only when there is something to go back from.
        "custom": own,
        "is_admin": user.is_admin,
    }


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/subscribe"})
@callback
def websocket_subscribe(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """This user's layout, now and after every change.

    A subscription, so a change made on the phone reaches the same user's
    tablet and the browser on their desk without a reload.
    """
    store = _store(hass)
    if store is None:
        _not_loaded(connection, msg["id"])
        return

    @callback
    def forward(user_id: str | None) -> None:
        # Another user's layout is none of this connection's business; the
        # default is, for a user who has none of their own.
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
        vol.Required("type"): f"{DOMAIN}/save",
        vol.Required("layout"): dict,
        vol.Optional("default", default=False): bool,
    }
)
@websocket_api.async_response
async def websocket_save(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Save the user's own layout -- or, for an admin, everyone's default."""
    if (store := _store(hass)) is None:
        _not_loaded(connection, msg["id"])
        return
    if msg["default"]:
        if not connection.user.is_admin:
            connection.send_error(
                msg["id"],
                websocket_api.ERR_UNAUTHORIZED,
                "Only an admin sets the default layout",
            )
            return
        saved = await store.async_save_default(msg["layout"])
    else:
        saved = await store.async_save_user(connection.user.id, msg["layout"])
    connection.send_result(msg["id"], {"layout": saved})


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/reset"})
@websocket_api.async_response
async def websocket_reset(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Forget the user's own layout: they see the default again."""
    if (store := _store(hass)) is None:
        _not_loaded(connection, msg["id"])
        return
    await store.async_reset_user(connection.user.id)
    connection.send_result(msg["id"], {"reset": True})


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
