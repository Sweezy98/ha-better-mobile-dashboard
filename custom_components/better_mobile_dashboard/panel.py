"""Putting the dashboard in the sidebar.

The dashboard is a React app, built by Vite into ``frontend/`` inside this
component and committed there: HACS copies files and runs nothing. CI checks
that the committed build is the one the source produces.

A panel rather than a Lovelace dashboard: one element that Home Assistant
hands its ``hass`` object and then leaves alone, full screen in the
companion app, with its own bottom bar instead of Home Assistant's tabs.
"""

from __future__ import annotations

import hashlib
import inspect
import logging
from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.core import HomeAssistant, callback
from homeassistant.setup import async_setup_component

from .const import (
    APP_DIR,
    APP_ENTRY,
    APP_URL,
    BRAND_ICON_FILE,
    DOMAIN,
    PANEL_ELEMENT,
    PANEL_URL_PATH,
    SIDEBAR_ICON,
    SIDEBAR_TITLE,
    STATIC_URL,
)

_LOGGER = logging.getLogger(__name__)

# What is already on the HTTP app, per path. aiohttp refuses a second route
# for one path, and a single "done" flag would never serve a file an upgrade
# added: the flag survives the reload that delivers the upgrade.
_SERVED = f"{DOMAIN}_served"

_ROOT = Path(__file__).parent


def fingerprint(relative: str) -> str:
    """A short hash of one shipped file's contents, for its URL.

    The browser and Home Assistant's service worker both cache the app hard,
    so its URL must change whenever the file does. Contents, not the version:
    right also when one version is installed twice.
    """
    try:
        return hashlib.sha256((_ROOT / relative).read_bytes()).hexdigest()[:12]
    except OSError:
        # A checkout where `npm run build` has not run: the panel still
        # registers and has nothing to load until it has.
        return "missing"


def app_entry() -> str:
    return f"{APP_DIR}/{APP_ENTRY}"


async def async_setup_panel(hass: HomeAssistant) -> bool:
    """Serve the app and put it in the sidebar.

    False on a headless install, which is fine: nobody to show it to.
    """
    if not await async_setup_component(hass, "panel_custom", {}):
        _LOGGER.warning(
            "The frontend is unavailable, so the mobile dashboard was not added "
            "to the sidebar"
        )
        return False

    await _async_serve(hass)
    entry_hash = await hass.async_add_executor_job(fingerprint, app_entry())
    module_url = f"{APP_URL}/{APP_ENTRY}?v={entry_hash}"

    kwargs = {}
    # The dashboard draws edge to edge and pads itself for the notch and the
    # home indicator, so it opts out of the inset Home Assistant would add.
    # The argument is recent; a core that does not know it would fail setup.
    if (
        "handle_safe_area"
        in inspect.signature(panel_custom.async_register_panel).parameters
    ):
        kwargs["handle_safe_area"] = True

    panels = hass.data.get("frontend_panels", {})
    if (existing := panels.get(PANEL_URL_PATH)) is not None:
        if (existing.config or {}).get("_panel_custom", {}).get(
            "module_url"
        ) == module_url:
            return True
        # From an older build: replaced in place, never removed and added,
        # or a phone open on the dashboard is sent to the default panel
        # before the new one arrives.
        panels.pop(PANEL_URL_PATH)

    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL_URL_PATH,
        webcomponent_name=PANEL_ELEMENT,
        module_url=module_url,
        sidebar_title=SIDEBAR_TITLE,
        sidebar_icon=SIDEBAR_ICON,
        require_admin=False,
        config={"app_url": APP_URL},
        **kwargs,
    )
    return True


async def _async_serve(hass: HomeAssistant) -> None:
    done: set[str] = hass.data.setdefault(_SERVED, set())
    wanted = [
        # The build as one directory: Vite names each chunk after its
        # contents, so an upgrade adds new names beside the old ones.
        (APP_URL, _ROOT / APP_DIR),
        (f"{STATIC_URL}/{Path(BRAND_ICON_FILE).name}", _ROOT / BRAND_ICON_FILE),
    ]
    configs = [
        # Safe to cache hard: every URL here is named after its contents or
        # carries their fingerprint.
        StaticPathConfig(url, str(path), True)
        for url, path in wanted
        if url not in done
    ]
    if not configs:
        return
    done.update(config.url_path for config in configs)
    await hass.http.async_register_static_paths(configs)


@callback
def async_remove_panel(hass: HomeAssistant) -> None:
    """Take the dashboard out of the sidebar, on removal only.

    A reload or restart that took it away would send every phone showing it
    to Home Assistant's default dashboard.
    """
    if PANEL_URL_PATH in hass.data.get("frontend_panels", {}):
        frontend.async_remove_panel(hass, PANEL_URL_PATH)
