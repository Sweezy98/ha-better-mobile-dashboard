"""What the mobile dashboard may contain, as it is stored.

Pure -- no Home Assistant imports -- so the rules deciding what reaches
storage test in milliseconds and without fixtures.

The dashboard is not drawn by hand. It finds what to show by itself, from
Home Assistant's areas, devices and entities; what is stored only records
what was changed about that. So a device added tomorrow appears on every
phone without anybody editing anything.

Two kinds of thing are stored:

* the ``config``: one for the whole house, set up by an admin in the
  dashboard's editor -- the pages, the rooms, the weather, which doors count
  as openings, the players, the cameras;
* each user's ``personal`` choices, keyed by Home Assistant user id: their
  favourites and quick actions, arranged on their own phone. A user who has
  never changed theirs sees the ones the admin set as the starting point.

Every key written here is forever. Normalising is forgiving: an unknown page
or a malformed entity id is dropped, never the whole save.
"""

from __future__ import annotations

import re
from collections.abc import Iterable
from typing import Any, Final

# The pages there are, in the order a fresh install has them.
PAGES: Final = (
    "home",
    "rooms",
    "climate",
    "security",
    "media",
    "intercom",
    "energy",
    "system",
)

# The blocks of the home page, top to bottom.
HOME_SECTIONS: Final = ("glance", "travel", "quick_actions", "favorites", "appliances")

# The chips under the home page's title, left to right.
CHIPS: Final = (
    "people",
    "alarm",
    "openings",
    "lights",
    "media",
    "updates",
    "batteries",
    "notifications",
)

MAX_OUTSIDE: Final = 6
MAX_QUICK_ACTIONS: Final = 12
MAX_FAVORITES: Final = 48
MAX_HIDDEN: Final = 1000
MAX_AREAS: Final = 200
MAX_LIST: Final = 32
MAX_OPENINGS: Final = 100
MAX_URL: Final = 2000
MAX_STATUS: Final = 12
MAX_CINEMAS: Final = 4
MAX_OPTIONS_BYTES: Final = 32_000
MAX_SCENES: Final = 64
MAX_PLUG_APPLIANCES: Final = 8
PLUG_KINDS: Final = ("dishwasher", "washer", "dryer")
_PLUG_ID = re.compile(r"^[a-z0-9_]{1,32}$")

_ENTITY_ID = re.compile(r"^[a-z0-9_]+\.[a-z0-9_]+$")
# Area ids are slugs Home Assistant made; a user-made one can hold digits only.
_AREA_ID = re.compile(r"^[A-Za-z0-9_-]{1,128}$")
# Home Assistant's user ids are hex; anything else is not one.
_USER_ID = re.compile(r"^[A-Za-z0-9_-]{1,128}$")


def _dict(value: Any) -> dict[str, Any]:
    return value if isinstance(value, dict) else {}


def _int(value: Any, default: int, low: int, high: int) -> int:
    # bool is an int in Python; a switch is not a percentage.
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        return default
    return max(low, min(high, int(value)))


def _bool(value: Any, default: bool) -> bool:
    return value if isinstance(value, bool) else default


def _float(value: Any, default: float, low: float, high: float) -> float:
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        return default
    return max(low, min(high, float(value)))


def _url(value: Any) -> str:
    """Where a picture is: a path on Home Assistant, an address, or a
    ``media-source://`` id from its media library; empty for the one shipped.
    """
    if not isinstance(value, str):
        return ""
    text = value.strip()
    if text.startswith(("/", "http://", "https://", "media-source://")):
        return text[:MAX_URL]
    return ""


def _entity(value: Any) -> str:
    """One entity id, or empty for "found by itself"."""
    found = _entities([value], 1)
    return found[0] if found else ""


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


def _text(value: Any, limit: int = 64) -> str:
    return value.strip()[:limit] if isinstance(value, str) else ""


def _names(value: Any, entities: list[str]) -> dict[str, str]:
    """Own names for some of these entities; one for any other is dropped."""
    value = _dict(value)
    names = {entity: _text(value.get(entity), 40) for entity in entities}
    return {entity: name for entity, name in names.items() if name}


# When a status badge shows: while its entity is on (or open), always, or
# while what it counts down to -- a bin collection, the chimney sweep -- is
# at most `days` away.
STATUS_WHEN: Final = ("on", "always", "soon")
# Home Assistant's own colour names, as its badges take them.
COLORS: Final = (
    "",
    "primary",
    "accent",
    "red",
    "pink",
    "purple",
    "deep-purple",
    "indigo",
    "blue",
    "light-blue",
    "cyan",
    "teal",
    "green",
    "light-green",
    "lime",
    "yellow",
    "amber",
    "orange",
    "deep-orange",
    "brown",
    "grey",
    "blue-grey",
    "black",
    "white",
)


def _status(value: Any) -> list[dict[str, Any]]:
    """Badges above the chips: away and guest mode, Zigbee joining, the
    garage door while it is open, the next bin collection.

    Each an entity, and the name and icon to show it by; empty for its own.
    """
    if not isinstance(value, list):
        return []
    found: list[dict[str, str]] = []
    for item in value:
        item = _dict(item)
        entity = _entity(item.get("entity"))
        if entity and all(entity != known["entity"] for known in found):
            when = item.get("when")
            color = item.get("color")
            found.append(
                {
                    "entity": entity,
                    "name": _text(item.get("name")),
                    "icon": _text(item.get("icon")),
                    "when": when if when in STATUS_WHEN else "on",
                    "days": _int(item.get("days"), 2, 0, 365),
                    "color": color if color in COLORS else "",
                }
            )
    return found[:MAX_STATUS]


def _json(value: Any, depth: int = 0) -> Any:
    """Plain JSON, no deeper than a home cinema's options go, or None."""
    if depth > 5:
        return None
    if isinstance(value, bool) or value is None:
        return value
    if isinstance(value, (int, float)):
        return value if value == value and abs(value) != float("inf") else None
    if isinstance(value, str):
        return value[:MAX_URL]
    if isinstance(value, list):
        return [_json(item, depth + 1) for item in value[:64]]
    if isinstance(value, dict):
        return {
            str(key)[:64]: _json(item, depth + 1)
            for key, item in list(value.items())[:96]
        }
    return None


def _options(value: Any) -> dict[str, Any]:
    """A home cinema's options as the wall dashboard's media tile has them.

    Read leniently by the frontend, which owns their meaning, so they are
    kept as they come -- plain JSON, within bounds -- and a setting the wall
    dashboard adds tomorrow arrives here without a migration.
    """
    options = _json(_dict(value))
    return options if len(repr(options)) <= MAX_OPTIONS_BYTES else {}


def _plug_appliances(value: Any) -> list[dict[str, Any]]:
    """Appliances that are not smart, known from the plug that powers them.

    Each by an id of its own, which its entities and its learned runs are
    kept under: renamed, it is still the same machine.
    """
    result: list[dict[str, Any]] = []
    seen: set[str] = set()
    for item in value if isinstance(value, list) else []:
        item = _dict(item)
        appliance_id = item.get("id")
        power = _entity(item.get("power"))
        if (
            not isinstance(appliance_id, str)
            or not _PLUG_ID.match(appliance_id)
            or appliance_id in seen
        ):
            continue
        if not power.startswith("sensor."):
            continue
        seen.add(appliance_id)
        kind = item.get("kind")
        result.append(
            {
                "id": appliance_id,
                "name": _text(item.get("name"), 40),
                "kind": kind if kind in PLUG_KINDS else "dishwasher",
                "power": power,
                "brand": _text(item.get("brand"), 40),
                "model": _text(item.get("model"), 40),
            }
        )
        if len(result) >= MAX_PLUG_APPLIANCES:
            break
    return result


def _cinemas(value: Any) -> list[dict[str, Any]]:
    if not isinstance(value, list):
        return []
    found: list[dict[str, Any]] = []
    for item in value:
        item = _dict(item)
        if entity := _entity(item.get("entity")):
            found.append(
                {
                    "entity": entity,
                    "name": _text(item.get("name")),
                    "options": _options(item.get("options")),
                }
            )
    return found[:MAX_CINEMAS]


def _lighting(value: Any) -> dict[str, dict[str, Any]]:
    """Better Lighting's room lights, each with what its tile leaves out."""
    found: dict[str, dict[str, Any]] = {}
    for key, item in _dict(value).items():
        entity = _entity(key)
        if not entity.startswith("light."):
            continue
        item = _dict(item)
        scenes = item.get("hidden_scenes")
        found[entity] = {
            "hidden_scenes": [
                _text(scene) for scene in scenes if isinstance(scene, str)
            ][:MAX_SCENES]
            if isinstance(scenes, list)
            else [],
            # A switch drawn beside the scenes: "lighting follows the film".
            "button": _entity(item.get("button")),
        }
    return dict(list(found.items())[:MAX_AREAS])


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

    So a page or chip added by an upgrade appears in a config saved before it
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


def normalize_personal(raw: Any) -> dict[str, Any]:
    """One user's own choices, from whatever their phone sent."""
    raw = _dict(raw)
    background = _dict(raw.get("background"))
    quick_actions = _entities(raw.get("quick_actions"), MAX_QUICK_ACTIONS)
    return {
        # Scenes, scripts and modes as a row of round buttons.
        "quick_actions": quick_actions,
        # What a button says in place of its entity's name, as the user put
        # it: "Gute Nacht" for input_boolean.night_mode.
        "quick_action_names": _names(raw.get("quick_action_names"), quick_actions),
        # Anything the user starred, as tiles.
        "favorites": _entities(raw.get("favorites"), MAX_FAVORITES),
        # The picture behind everything, how dark and how blurred.
        "background": {
            "image": _url(background.get("image")),
            "dim": _float(background.get("dim"), 0.8, 0.0, 0.95),
            "blur": _int(background.get("blur"), 0, 0, 40),
        },
    }


def normalize_config(raw: Any) -> dict[str, Any]:
    """The house's config as it may be stored, from whatever the editor sent."""
    raw = _dict(raw)
    home = _dict(raw.get("home"))
    rooms = _dict(raw.get("rooms"))
    climate = _dict(raw.get("climate"))
    security = _dict(raw.get("security"))
    media = _dict(raw.get("media"))
    intercom = _dict(raw.get("intercom"))
    system = _dict(raw.get("system"))
    energy = _dict(raw.get("energy"))
    hidden_pages = _subset(raw.get("hidden_pages"), PAGES)
    if len(hidden_pages) == len(PAGES):
        # A dashboard with no page has nothing to show and no bar to get the
        # pages back from.
        hidden_pages = [page for page in hidden_pages if page != "home"]
    personal = normalize_personal(home)
    travel = _dict(home.get("travel"))
    return {
        "pages": _order(raw.get("pages"), PAGES),
        "hidden_pages": hidden_pages,
        "home": {
            "sections": _order(home.get("sections"), HOME_SECTIONS),
            "hidden_sections": _subset(home.get("hidden_sections"), HOME_SECTIONS),
            "chips": _order(home.get("chips"), CHIPS),
            "hidden_chips": _subset(home.get("hidden_chips"), CHIPS),
            # Before the chips, each only while its mode is on.
            "status": _status(home.get("status")),
            # The weather shown first; empty means the first that forecasts.
            "weather": _entity(home.get("weather")),
            # Readings beside it from sensors outside the house: temperature,
            # humidity, wind. Empty means only the weather.
            "outside": _entities(home.get("outside"), MAX_OUTSIDE),
            # The way to work: a travel-time sensor (Waze, Google Maps), and
            # the route drawn on Google's map -- as the wall dashboard has it.
            "travel": {
                "entity": _entity(travel.get("entity")),
                "name": _text(travel.get("name")),
                # A Google Maps embed URL, pasted from "Share -> Embed a map".
                "map_url": _url(travel.get("map_url")),
                # Or a Maps Embed API key, with which the route is drawn from
                # the sensor's own origin and destination.
                "maps_api_key": _text(travel.get("maps_api_key"), 100),
                # Where work is, for the map: a zone, or an address.
                "work_zone": _entity(travel.get("work_zone")),
                "work_address": _text(travel.get("work_address"), 200),
            },
            # What a user who never changed theirs starts with.
            "quick_actions": personal["quick_actions"],
            "quick_action_names": personal["quick_action_names"],
            "favorites": personal["favorites"],
        },
        "rooms": {
            # Areas in this order; areas not listed follow, by floor.
            "order": _areas(rooms.get("order")),
            "hidden": _areas(rooms.get("hidden")),
            "lighting": _lighting(rooms.get("lighting")),
            # A device's settings -- reporting intervals, sampling modes, its
            # LED -- as tiles in its room too. Off: a room shows what its
            # devices are for.
            "show_settings": _bool(rooms.get("show_settings"), False),
        },
        # Left out everywhere the dashboard would otherwise show them.
        "hidden_entities": _entities(raw.get("hidden_entities"), MAX_HIDDEN),
        # What counts as an opening: door and window contacts, and sensors
        # whose state says how far a door is open. Empty means found by
        # itself: every door, window and garage contact.
        "openings": _entities(raw.get("openings"), MAX_OPENINGS),
        # Each below: empty means found by itself.
        "climate": {"entities": _entities(climate.get("entities"))},
        "security": {
            "cameras": _entities(security.get("cameras")),
            "locks": _entities(security.get("locks")),
        },
        "media": {
            "players": _entities(media.get("players")),
            # The player Music Assistant's card plays on; empty, its first.
            "music_assistant": _entity(media.get("music_assistant")),
            "cinemas": _cinemas(media.get("cinemas")),
        },
        "intercom": {
            "cameras": _entities(intercom.get("cameras")),
            "doors": _entities(intercom.get("doors")),
        },
        # Each below: empty means found by itself, from Home Assistant's
        # energy dashboard -- the grid and the sun, water, the devices.
        "energy": {
            # Power now, in watts: a smart meter's, a solar inverter's.
            "power": _entities(energy.get("power")),
            # Energy and water meters, counted up for today.
            "energy": _entities(energy.get("energy")),
            "water": _entities(energy.get("water")),
        },
        # Dishwashers, washers and dryers: one entity of each appliance.
        "appliances": _entities(raw.get("appliances")),
        # Appliances that are not smart, by the smart plug in front of them.
        "plug_appliances": _plug_appliances(raw.get("plug_appliances")),
        "system": {
            # System Monitor's processor, memory and disk.
            "stats": _entities(system.get("stats")),
            # Switches letting new Zigbee devices join, for admins.
            "zigbee": _entities(system.get("zigbee")),
        },
        "battery_threshold": _int(raw.get("battery_threshold"), 20, 5, 90),
        # Ask for a second tap before unlocking, opening a garage or a door.
        "confirm_unlock": _bool(raw.get("confirm_unlock"), True),
    }


def default_config() -> dict[str, Any]:
    """The config of a fresh install: everything found by itself."""
    return normalize_config(None)


def _from_layouts(raw: dict[str, Any]) -> dict[str, Any]:
    """A document of 0.1, where every user had a whole layout of their own.

    The default layout becomes the house's config, its glance readings the
    outside ones; each user keeps their own favourites and quick actions.
    """
    default = _dict(raw.get("default"))
    home = _dict(default.get("home"))
    config = {**default, "home": {**home, "outside": home.get("glance")}}
    users = {
        key: normalize_personal(_dict(value).get("home"))
        for key, value in _dict(raw.get("users")).items()
    }
    return {"config": config, "users": users}


def normalize_document(raw: Any) -> dict[str, Any]:
    """The whole stored document, from storage or from nothing."""
    raw = _dict(raw)
    if "config" not in raw and "default" in raw:
        raw = _from_layouts(raw)
    users = {
        key: normalize_personal(value)
        for key, value in _dict(raw.get("users")).items()
        if isinstance(key, str) and _USER_ID.match(key)
    }
    return {"config": normalize_config(raw.get("config")), "users": users}


def personal_for(document: dict[str, Any], user_id: str | None) -> tuple[dict, bool]:
    """One user's favourites and quick actions, and whether they are their own."""
    own = document["users"].get(user_id or "")
    if own is not None:
        return own, True
    return normalize_personal(document["config"]["home"]), False
