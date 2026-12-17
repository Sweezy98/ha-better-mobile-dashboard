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

# The React build, served as one directory. Every file in it except the entry
# is named after its own contents by Vite; the entry carries a fingerprint in
# its query string instead.
APP_URL: Final = f"/{DOMAIN}/app"
APP_DIR: Final = "frontend"
APP_ENTRY: Final = "better_mobile_dashboard.js"

# The brand icon, for cores older than 2026.3 that do not read the brand folder.
STATIC_URL: Final = f"/{DOMAIN}/static"
BRAND_ICON_FILE: Final = "brand/icon.png"

STORAGE_KEY: Final = DOMAIN
STORAGE_VERSION: Final = 1

# Fired after every save, with the id of the user whose layout changed, or
# None when the default did -- which every user without a layout of their
# own is showing.
SIGNAL_LAYOUT_UPDATED: Final = f"{DOMAIN}_layout_updated"
