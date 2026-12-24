"""Constants for Better Mobile Dashboard."""

from __future__ import annotations

from typing import Final

DOMAIN: Final = "better_mobile_dashboard"
NAME: Final = "Better Mobile Dashboard"

# Where the dashboard lives in the frontend. Also what a user's start page is
# set to when they choose "open on start", so it is as permanent as a stored
# key: renaming it sends every phone that starts on it to a 404.
PANEL_URL_PATH: Final = "better-mobile-dashboard"
PANEL_ELEMENT: Final = "better-mobile-dashboard-panel"
SIDEBAR_TITLE: Final = "Mobile"
SIDEBAR_ICON: Final = "mdi:cellphone-text"

# Where an admin sets the dashboard up for the whole house: its own panel,
# admins only, drawn by the same app.
EDITOR_URL_PATH: Final = "better-mobile-dashboard-editor"
EDITOR_TITLE: Final = "Mobile editor"
EDITOR_ICON: Final = "mdi:cellphone-cog"

# The React build, served as one directory. Every file in it except the entry
# is named after its own contents by Vite; the entry carries a fingerprint in
# its query string instead.
APP_URL: Final = f"/{DOMAIN}/app"
APP_DIR: Final = "frontend"
APP_ENTRY: Final = "better_mobile_dashboard.js"

# Loose files served one by one: the brand icon, for cores older than 2026.3
# that do not read the brand folder, and the start script -- loaded into every
# page Home Assistant serves, it opens the dashboard on start on the devices
# that asked for it (see www/better_mobile_dashboard_start.js).
STATIC_URL: Final = f"/{DOMAIN}/static"
BRAND_ICON_FILE: Final = "brand/icon.png"
START_FILE: Final = "www/better_mobile_dashboard_start.js"

STORAGE_KEY: Final = DOMAIN
STORAGE_VERSION: Final = 1

# Fired after every save, with the id of the user whose own choices changed,
# or None when the config did -- which every user is showing.
SIGNAL_LAYOUT_UPDATED: Final = f"{DOMAIN}_layout_updated"

# Music Assistant's party mode is switched as one of its administrators: Home
# Assistant's own connection may not change its settings. Better Wall
# Dashboard's token is used where this integration has none.
CONF_MA_TOKEN: Final = "music_assistant_token"
WALL_DOMAIN: Final = "better_wall_dashboard"
