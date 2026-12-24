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
from typing import Any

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
    EDITOR_ICON,
    EDITOR_TITLE,
    EDITOR_URL_PATH,
    PANEL_ELEMENT,
    PANEL_URL_PATH,
    SIDEBAR_ICON,
    SIDEBAR_TITLE,
    START_FILE,
    STATIC_URL,
)

_LOGGER = logging.getLogger(__name__)

# What is already on the HTTP app, per path. aiohttp refuses a second route
# for one path, and a single "done" flag would never serve a file an upgrade
# added: the flag survives the reload that delivers the upgrade.
_SERVED = f"{DOMAIN}_served"
# The start-script URLs handed to the frontend, so a reload after an upgrade
# takes back the old one instead of loading both.
_EXTRA_URLS = f"{DOMAIN}_extra_js_urls"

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
    await _async_register_start_script(hass)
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

    for url_path, title, icon, admin, mode in (
        (PANEL_URL_PATH, SIDEBAR_TITLE, SIDEBAR_ICON, False, "dashboard"),
        (EDITOR_URL_PATH, EDITOR_TITLE, EDITOR_ICON, True, "editor"),
    ):
        await _async_register(
            hass,
            url_path,
            module_url,
            sidebar_title=title,
            sidebar_icon=icon,
            require_admin=admin,
            config={"app_url": APP_URL, "mode": mode},
            **kwargs,
        )
    return True


async def _async_register(
    hass: HomeAssistant, url_path: str, module_url: str, **kwargs: Any
) -> None:
    panels = hass.data.get("frontend_panels", {})
    if (existing := panels.get(url_path)) is not None:
        if (existing.config or {}).get("_panel_custom", {}).get(
            "module_url"
        ) == module_url:
            return
        # From an older build: replaced in place, never removed and added,
        # or a phone open on the dashboard is sent to the default panel
        # before the new one arrives.
        panels.pop(url_path)
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=url_path,
        webcomponent_name=PANEL_ELEMENT,
        module_url=module_url,
        **kwargs,
    )


async def _async_serve(hass: HomeAssistant) -> None:
    done: set[str] = hass.data.setdefault(_SERVED, set())
    wanted = [
        # The build as one directory: Vite names each chunk after its
        # contents, so an upgrade adds new names beside the old ones.
        (APP_URL, _ROOT / APP_DIR),
        *(
            (f"{STATIC_URL}/{Path(name).name}", _ROOT / name)
            for name in (BRAND_ICON_FILE, START_FILE)
        ),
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


async def _async_register_start_script(hass: HomeAssistant) -> None:
    """Load the start script into every page Home Assistant serves.

    It reaches pages served after this runs; a page already open picks it up
    on its next load, which is the only moment it acts on anyway.
    """
    start_hash = await hass.async_add_executor_job(fingerprint, START_FILE)
    url = f"{STATIC_URL}/{Path(START_FILE).name}?v={start_hash}"
    stale: set[str] = hass.data.get(_EXTRA_URLS, set()) - {url}
    for old in stale:
        frontend.remove_extra_js_url(hass, old)
    hass.data[_EXTRA_URLS] = {url}
    frontend.add_extra_js_url(hass, url)


@callback
def async_remove_panel(hass: HomeAssistant) -> None:
    """Take the dashboard out of the sidebar, on removal only.

    A reload or restart that took it away would send every phone showing it
    to Home Assistant's default dashboard.
    """
    for url_path in (PANEL_URL_PATH, EDITOR_URL_PATH):
        if url_path in hass.data.get("frontend_panels", {}):
            frontend.async_remove_panel(hass, url_path)
    for url in hass.data.pop(_EXTRA_URLS, set()):
        frontend.remove_extra_js_url(hass, url)
