"""The stored layout: what a user's mobile dashboard may contain.

Pure -- no Home Assistant imports -- so the rules deciding what reaches
storage test in milliseconds and without fixtures.

A layout is not a dashboard drawn by hand. The dashboard finds what to show
by itself, from Home Assistant's areas, devices and entities; a layout only
records what the user changed about that: the order of the pages and of the
rooms, what they hid, what they pinned. So a device added tomorrow appears
on every phone without anybody editing anything.

The document holds the ``default`` layout, which an admin may set and which
every user starts from, and ``users``: the layouts of those who changed
theirs, keyed by Home Assistant user id.

Every key written here is forever. Normalising is forgiving: an unknown page
or a malformed entity id is dropped, never the whole save.
"""

from __future__ import annotations

import re
from collections.abc import Iterable
from typing import Any, Final

# The pages there are, in the order a new user gets them. The first
# MAX_NAV_PAGES shown go in the bottom bar; the rest behind "More".
PAGES: Final = ("home", "rooms", "climate", "security", "media", "intercom", "system")
MAX_NAV_PAGES: Final = 5

# The blocks of the home page, top to bottom.
HOME_SECTIONS: Final = ("glance", "quick_actions", "favorites", "active", "rooms")

# The chips under the home page's title, left to right.
CHIPS: Final = (
    "people",
    "alarm",
    "openings",
    "lights",
    "media",
    "climate",
    "updates",
    "batteries",
    "notifications",
)

MAX_GLANCE: Final = 8
MAX_QUICK_ACTIONS: Final = 12
MAX_FAVORITES: Final = 48
MAX_HIDDEN: Final = 1000
MAX_AREAS: Final = 200
MAX_LIST: Final = 32

_ENTITY_ID = re.compile(r"^[a-z0-9_]+\.[a-z0-9_]+$")
# Area ids are slugs Home Assistant made; a user-made one can hold digits only.
_AREA_ID = re.compile(r"^[A-Za-z0-9_-]{1,128}$")


def _dict(value: Any) -> dict[str, Any]:
    return value if isinstance(value, dict) else {}


def _int(value: Any, default: int, low: int, high: int) -> int:
    # bool is an int in Python; a switch is not a percentage.
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        return default
    return max(low, min(high, int(value)))


def _bool(value: Any, default: bool) -> bool:
    return value if isinstance(value, bool) else default


def _entities(value: Any, limit: int = MAX_LIST) -> list[str]:
    """Entity ids, each once, in their order.

    Shape only: whether an entity exists is asked when the dashboard draws
    it, because entities come and go and a pin must survive a device that is
    offline for a day.
    """
    if not isinstance(value, list):
        return []
    found: list[str] = []
    for item in value:
        if isinstance(item, str):
            text = item.strip().lower()
            if _ENTITY_ID.match(text) and text not in found:
                found.append(text)
    return found[:limit]


def _areas(value: Any) -> list[str]:
    if not isinstance(value, list):
        return []
    found: list[str] = []
    for item in value:
        if isinstance(item, str) and _AREA_ID.match(item) and item not in found:
            found.append(item)
    return found[:MAX_AREAS]


def _order(value: Any, known: Iterable[str]) -> list[str]:
    """Every one of `known`, in the stored order first, then the rest in theirs.

    So a page or chip added by an upgrade appears in a layout saved before it
    existed -- at the end, where it disturbs nothing -- and one taken out of
    the code is dropped from the stored list.
    """
    known = list(known)
    stored = (
        [item for item in value if item in known] if isinstance(value, list) else []
    )
    ordered = list(dict.fromkeys(stored))
    return ordered + [item for item in known if item not in ordered]


def _subset(value: Any, known: Iterable[str]) -> list[str]:
    known = list(known)
    if not isinstance(value, list):
        return []
    return [item for item in known if item in value]


def normalize_layout(raw: Any) -> dict[str, Any]:
    """A layout as it may be stored, from whatever the phone sent."""
    raw = _dict(raw)
    home = _dict(raw.get("home"))
    rooms = _dict(raw.get("rooms"))
    intercom = _dict(raw.get("intercom"))
    system = _dict(raw.get("system"))
    hidden_pages = _subset(raw.get("hidden_pages"), PAGES)
    if len(hidden_pages) == len(PAGES):
        # A dashboard with no page has nothing to show and no bar to get the
        # pages back from.
        hidden_pages = [page for page in hidden_pages if page != "home"]
    return {
        "pages": _order(raw.get("pages"), PAGES),
        "hidden_pages": hidden_pages,
        "home": {
            "sections": _order(home.get("sections"), HOME_SECTIONS),
            "hidden_sections": _subset(home.get("hidden_sections"), HOME_SECTIONS),
            "chips": _order(home.get("chips"), CHIPS),
            "hidden_chips": _subset(home.get("hidden_chips"), CHIPS),
            # Readings across the top: temperature sensors and a weather
            # entity. Empty means "found by itself": the weather and the
            # rooms' temperatures.
            "glance": _entities(home.get("glance"), MAX_GLANCE),
            # Scenes, scripts and modes as a row of round buttons.
            "quick_actions": _entities(home.get("quick_actions"), MAX_QUICK_ACTIONS),
            # Anything the user starred, as tiles.
            "favorites": _entities(home.get("favorites"), MAX_FAVORITES),
        },
        "rooms": {
            # Areas in the user's order; areas not listed follow, by floor.
            "order": _areas(rooms.get("order")),
            "hidden": _areas(rooms.get("hidden")),
        },
        # Left out everywhere the dashboard would otherwise show them.
        "hidden_entities": _entities(raw.get("hidden_entities"), MAX_HIDDEN),
        "intercom": {
            # Empty means found by itself: doorbells and the cameras and
            # door openers on their devices.
            "cameras": _entities(intercom.get("cameras")),
            "doors": _entities(intercom.get("doors")),
        },
        "system": {
            # Empty means found by itself: System Monitor's processor,
            # memory and disk.
            "stats": _entities(system.get("stats")),
        },
        "battery_threshold": _int(raw.get("battery_threshold"), 20, 5, 90),
        # Ask for a second tap before unlocking, opening a garage or a door.
        "confirm_unlock": _bool(raw.get("confirm_unlock"), True),
    }


def default_layout() -> dict[str, Any]:
    """The layout of a fresh install: everything found by itself."""
    return normalize_layout(None)


def normalize_document(raw: Any) -> dict[str, Any]:
    """The whole stored document, from storage or from nothing."""
    raw = _dict(raw)
    users = {
        key: normalize_layout(value)
        for key, value in _dict(raw.get("users")).items()
        if isinstance(key, str) and _AREA_ID.match(key)
    }
    return {"default": normalize_layout(raw.get("default")), "users": users}


def layout_for(document: dict[str, Any], user_id: str | None) -> tuple[dict, bool]:
    """The layout one user sees, and whether it is one of their own."""
    own = document["users"].get(user_id or "")
    if own is not None:
        return own, True
    return document["default"], False
