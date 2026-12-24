"""Music Assistant for the dashboard: its players, their queues, and pictures.

Home Assistant's Music Assistant integration shows the players it exposes as
media players, but not their queues, nor the players it keeps to itself.
Music Assistant's own API, which has them, is not reachable with Home
Assistant's login from a browser -- but Home Assistant's integration holds a
connected client, and asks for us. (Better Wall Dashboard's design, kept.)

Party mode -- guests joining from their phones, karaoke -- is the Party
plugin's settings, which only a Music Assistant administrator may change:
switched on a connection of our own, with an administrator's token from
the options (or Better Wall Dashboard's, where this has none).

Pictures Music Assistant names by its own address (`http://<ip>:8095/...`)
cannot be loaded by a dashboard served over HTTPS or from outside the house:
the phone asks for signed links to a proxy here instead.
"""

from __future__ import annotations

import asyncio
from datetime import timedelta
from typing import Any, Final
from urllib.parse import quote

import aiohttp
import voluptuous as vol
from aiohttp import web
from homeassistant.components import websocket_api
from homeassistant.components.http import HomeAssistantView
from homeassistant.components.http.auth import async_sign_path
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.aiohttp_client import async_get_clientsession

from .const import CONF_MA_TOKEN, DOMAIN, WALL_DOMAIN

MUSIC_ASSISTANT: Final = "music_assistant"
PARTY_DOMAIN: Final = "party"
PARTY_GUEST_ACCESS: Final = "enable_guest_access"
PARTY_KARAOKE: Final = "karaoke_mode"
VIEWS_KEY: Final = f"{DOMAIN}_music_views"
IMAGE_URL: Final = f"/api/{DOMAIN}/image"
# A cover, at most: a page of a library asks for a few dozen.
MAX_IMAGE_BYTES: Final = 8 * 1024 * 1024
MAX_IMAGES_PER_CALL: Final = 200
IMAGE_LINK_LIFETIME: Final = timedelta(hours=12)
# How much of a queue the details list: what plays and what comes after.
QUEUE_LIMIT: Final = 100
# The size of a queue's thumbnails, asked from Music Assistant's image proxy.
# One of the sizes it serves (0, 80, 160, 256, 512, 1024): any other it refuses
# with a 400, and the cover stays empty.
QUEUE_THUMB: Final = 160


@callback
def async_register(hass: HomeAssistant) -> None:
    """The commands and the route, once per run."""
    for handler in (
        websocket_entry,
        websocket_images,
        websocket_players,
        websocket_queue,
        websocket_command,
        websocket_party,
        websocket_set_party,
    ):
        websocket_api.async_register_command(hass, handler)
    if VIEWS_KEY not in hass.data:
        hass.data[VIEWS_KEY] = True
        hass.http.register_view(ImageProxyView(hass))


def _entry(hass: HomeAssistant, entity_id: str) -> ConfigEntry | None:
    """The Music Assistant entry a player belongs to; the only one, failing that."""
    entry_id = None
    if entity := er.async_get(hass).async_get(entity_id):
        entry_id = entity.config_entry_id
    entries = hass.config_entries.async_loaded_entries(MUSIC_ASSISTANT)
    entry = next((item for item in entries if item.entry_id == entry_id), None)
    if entry is None and len(entries) == 1:
        entry = entries[0]
    return entry


def _client(hass: HomeAssistant, entity_id: str) -> Any | None:
    """The Music Assistant client behind a player, or None.

    Home Assistant's integration keeps it as `runtime_data.mass` on its entry.
    Not public API, so read leniently: a change there costs the queue, not
    the dashboard.
    """
    entry = _entry(hass, entity_id)
    return getattr(getattr(entry, "runtime_data", None), "mass", None)


async def _party_instance(mass: Any) -> str | None:
    """The Party plugin's instance, where it is set up and enabled."""
    try:
        configs = await mass.send_command(
            "config/providers", provider_domain=PARTY_DOMAIN
        )
    except Exception:  # any refusal means no party, not an error
        return None
    for config in configs or []:
        if isinstance(config, dict) and config.get("enabled", True):
            return config.get("instance_id")
    return None


NO_PARTY: Final = {"available": False, "enabled": False, "url": None, "karaoke": None}


async def party_state(mass: Any | None) -> dict[str, Any]:
    """Whether a party can be had, whether guests can join, their link, and karaoke.

    Music Assistant answers no link while guest access is off, so the link
    is the answer to both. Karaoke is in the plugin's own settings for its
    guests' page; None where it does not say.
    """
    if mass is None or not await _party_instance(mass):
        return dict(NO_PARTY)
    try:
        url = await mass.send_command("party/url")
    except Exception:  # the plugin still loading, say
        url = None
    try:
        config = await mass.send_command("party/config")
    except Exception:  # an older plugin
        config = None
    karaoke = config.get("karaoke_mode") if isinstance(config, dict) else None
    return {
        "available": True,
        "enabled": isinstance(url, str) and bool(url),
        "url": url if isinstance(url, str) and url else None,
        "karaoke": karaoke if isinstance(karaoke, bool) else None,
    }


def admin_token(hass: HomeAssistant) -> str:
    """A Music Assistant administrator's token: ours, else Better Wall Dashboard's."""
    for domain in (DOMAIN, WALL_DOMAIN):
        for entry in hass.config_entries.async_loaded_entries(domain):
            token = str(entry.options.get(CONF_MA_TOKEN) or "").strip()
            if token:
                return token
    return ""


async def _save_as_admin(
    hass: HomeAssistant, url: str, token: str, instance: str, values: dict[str, Any]
) -> None:
    """Change the Party plugin's settings on a connection of our own, as the administrator.

    Home Assistant's integration depends on Music Assistant's client, so it is
    there wherever Music Assistant is; imported here so its absence costs only
    this.
    """
    from music_assistant_client import MusicAssistantClient

    async with MusicAssistantClient(
        url, async_get_clientsession(hass), token=token
    ) as client:
        await client.send_command(
            "config/providers/save",
            provider_domain=PARTY_DOMAIN,
            values=values,
            instance_id=instance,
        )


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/music_assistant/party",
        vol.Required("entity_id"): str,
    }
)
@websocket_api.async_response
async def websocket_party(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Party mode as it is, for the Music Assistant behind a player."""
    state = await party_state(_client(hass, msg["entity_id"]))
    connection.send_result(msg["id"], state)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/music_assistant/set_party",
        vol.Required("entity_id"): str,
        vol.Optional("enabled"): bool,
        vol.Optional("karaoke"): bool,
    }
)
@websocket_api.async_response
async def websocket_set_party(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Let guests join or stop them, karaoke on or off: the Party plugin's settings.

    Open to every user, as a service call is: a party is switched at the
    party, on whoever's phone is at hand.
    """
    entry = _entry(hass, msg["entity_id"])
    mass = _client(hass, msg["entity_id"])
    instance = await _party_instance(mass) if mass else None
    if not entry or not instance:
        connection.send_error(
            msg["id"], "no_party", "Music Assistant has no Party plugin"
        )
        return
    token = admin_token(hass)
    if not token:
        connection.send_error(
            msg["id"],
            "needs_token",
            "Switching party mode needs a Music Assistant administrator's token "
            "in Better Mobile Dashboard's options",
        )
        return
    values = {
        key: msg[name]
        for name, key in (("enabled", PARTY_GUEST_ACCESS), ("karaoke", PARTY_KARAOKE))
        if name in msg
    }
    if not values:
        connection.send_result(msg["id"], await party_state(mass))
        return
    try:
        await _save_as_admin(hass, entry.data["url"], token, instance, values)
    except Exception as err:  # reported, not raised: a wrong token, say
        connection.send_error(msg["id"], "failed", str(err) or type(err).__name__)
        return
    # Saving reloads the plugin: its link comes back once it has.
    state = await party_state(mass)
    for _ in range(10):
        if state["enabled"] == msg.get("enabled", state["enabled"]) and state[
            "karaoke"
        ] in (None, msg.get("karaoke", state["karaoke"])):
            break
        await asyncio.sleep(0.5)
        state = await party_state(mass)
    connection.send_result(msg["id"], state)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/music_assistant/entry",
        vol.Required("entity_id"): str,
    }
)
@callback
def websocket_entry(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """The Music Assistant entry a player belongs to, for its library and search.

    Home Assistant's `music_assistant.get_library` and `search` want it, and
    an ordinary user cannot list config entries to find it.
    """
    entry = _entry(hass, msg["entity_id"])
    connection.send_result(msg["id"], {"entry_id": entry.entry_id if entry else None})


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/music_assistant/images",
        vol.Required("urls"): [str],
    }
)
@callback
def websocket_images(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Signed links, through the proxy, for pictures the phone cannot load itself.

    Signed for this user's own login, so a link works in an <img>, which sends
    no header, and only for as long as the login and a few hours allow.
    """
    links: dict[str, str] = {}
    for url in msg["urls"][:MAX_IMAGES_PER_CALL]:
        if url.startswith(("http://", "https://")):
            links[url] = async_sign_path(
                hass,
                f"{IMAGE_URL}?url={quote(url, safe='')}",
                IMAGE_LINK_LIFETIME,
                refresh_token_id=connection.refresh_token_id,
            )
    connection.send_result(msg["id"], links)


def _player(hass: HomeAssistant, raw: Any) -> dict[str, Any] | None:
    """A Music Assistant player as the phone needs it, or None for one not to list."""
    if not isinstance(raw, dict) or not raw.get("player_id"):
        return None
    if raw.get("enabled") is False or raw.get("hide_in_ui") is True:
        return None
    media = (
        raw.get("current_media") if isinstance(raw.get("current_media"), dict) else {}
    )
    volume = raw.get("volume_level")
    player_id = str(raw["player_id"])
    return {
        "player_id": player_id,
        "name": str(raw.get("display_name") or raw.get("name") or player_id),
        "type": raw.get("type"),
        "available": raw.get("available") is not False,
        "state": raw.get("playback_state") or "idle",
        "powered": raw.get("powered"),
        "volume": volume / 100 if isinstance(volume, (int, float)) else None,
        "muted": raw.get("volume_muted") is True,
        "title": media.get("title"),
        "artist": media.get("artist"),
        "album": media.get("album"),
        "image": media.get("image_url"),
        # Its media player in Home Assistant, where Music Assistant exposes it there.
        "entity_id": er.async_get(hass).async_get_entity_id(
            "media_player", MUSIC_ASSISTANT, player_id
        ),
    }


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/music_assistant/players",
        vol.Required("entity_id"): str,
    }
)
@websocket_api.async_response
async def websocket_players(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Every player Music Assistant has, whether or not it shows it to Home Assistant."""
    mass = _client(hass, msg["entity_id"])
    if mass is None:
        connection.send_result(msg["id"], [])
        return
    try:
        raw = await mass.send_command("players/all", return_unavailable=False)
    except Exception as err:  # reported, not raised
        connection.send_error(msg["id"], "failed", str(err) or type(err).__name__)
        return
    players = [player for item in raw or [] if (player := _player(hass, item))]
    players.sort(key=lambda player: player["name"].lower())
    connection.send_result(msg["id"], players)


def _image_url(image: Any, base: str | None) -> str | None:
    """The address of one of Music Assistant's images, as its own clients make it.

    By the opaque id its server adds (a small thumbnail), else the image's own
    address where anyone can load it, else the older proxy link by path.
    """
    if not isinstance(image, dict) or not isinstance(image.get("path"), str):
        return None
    if base and image.get("proxy_id"):
        return f"{base}/imageproxy/{image['proxy_id']}?size={QUEUE_THUMB}"
    if image.get("remotely_accessible") and image["path"].startswith(
        ("http://", "https://")
    ):
        return image["path"]
    if base and image.get("provider"):
        path = quote(quote(image["path"], safe=""), safe="")
        return (
            f"{base}/imageproxy?path={path}"
            f"&provider={quote(str(image['provider']), safe='')}&size={QUEUE_THUMB}"
        )
    return None


def _queue_item(raw: Any, index: int, base: str | None) -> dict[str, Any] | None:
    """A queue's item as the phone lists it, or None for what is not one."""
    if not isinstance(raw, dict) or not raw.get("queue_item_id"):
        return None
    media = raw.get("media_item") if isinstance(raw.get("media_item"), dict) else {}
    artists = media.get("artists") if isinstance(media.get("artists"), list) else []
    album = media.get("album") if isinstance(media.get("album"), dict) else {}
    image = raw.get("image")
    if not isinstance(image, dict):
        metadata = (
            media.get("metadata") if isinstance(media.get("metadata"), dict) else {}
        )
        images = (
            metadata.get("images") if isinstance(metadata.get("images"), list) else []
        )
        image = next(iter(images), None)
    duration = raw.get("duration")
    return {
        "queue_item_id": str(raw["queue_item_id"]),
        "index": index,
        "name": str(media.get("name") or raw.get("name") or ""),
        "artist": " / ".join(
            str(artist["name"])
            for artist in artists
            if isinstance(artist, dict) and artist.get("name")
        )
        or None,
        "album": album.get("name") or None,
        "duration": duration if isinstance(duration, (int, float)) else None,
        "image": _image_url(image, base),
        "available": raw.get("available") is not False,
    }


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/music_assistant/queue",
        vol.Required("entity_id"): str,
        vol.Required("player_id"): str,
    }
)
@websocket_api.async_response
async def websocket_queue(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """The queue a Music Assistant player plays from: what plays, and what comes next.

    Its active queue -- a player in a group plays the group's. Read with Home
    Assistant's client, as Music Assistant's own clients read it.
    """
    empty: dict[str, Any] = {
        "queue_id": None,
        "current_index": None,
        "total": 0,
        "locked_index": None,
        "items": [],
    }
    mass = _client(hass, msg["entity_id"])
    if mass is None:
        connection.send_result(msg["id"], empty)
        return
    try:
        queue = await mass.send_command(
            "player_queues/get_active_queue", player_id=msg["player_id"]
        )
        if not isinstance(queue, dict) or not queue.get("queue_id"):
            connection.send_result(msg["id"], empty)
            return
        current = queue.get("current_index")
        offset = current if isinstance(current, int) and current > 0 else 0
        raw = await mass.send_command(
            "player_queues/items",
            queue_id=queue["queue_id"],
            limit=QUEUE_LIMIT,
            offset=offset,
        )
    except Exception as err:  # reported, not raised
        connection.send_error(msg["id"], "failed", str(err) or type(err).__name__)
        return
    base = getattr(getattr(mass, "server_info", None), "base_url", None)
    items = [
        item
        for number, entry in enumerate(raw if isinstance(raw, list) else [])
        if (item := _queue_item(entry, offset + number, base))
    ]
    locked = queue.get("last_locked_index")
    total = queue.get("items")
    connection.send_result(
        msg["id"],
        {
            "queue_id": str(queue["queue_id"]),
            "current_index": current if isinstance(current, int) else None,
            "total": total if isinstance(total, int) else len(items),
            "locked_index": locked if isinstance(locked, int) else None,
            "items": items,
        },
    )


# What the phone may ask Music Assistant to do with a player: play from the
# library, move a queue or what is in it, and a player's own buttons. Nothing
# that changes a setting or the library.
COMMANDS: Final = frozenset(
    {
        "player_queues/play_media",
        "player_queues/transfer",
        "player_queues/play_index",
        "player_queues/delete_item",
        "player_queues/move_item",
        "players/cmd/play",
        "players/cmd/pause",
        "players/cmd/play_pause",
        "players/cmd/stop",
        "players/cmd/next",
        "players/cmd/previous",
        "players/cmd/power",
        "players/cmd/volume_up",
        "players/cmd/volume_down",
        "players/cmd/volume_set",
        "players/cmd/volume_mute",
    }
)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/music_assistant/command",
        vol.Required("entity_id"): str,
        vol.Required("command"): vol.In(sorted(COMMANDS)),
        vol.Optional("args", default={}): dict,
    }
)
@websocket_api.async_response
async def websocket_command(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """One of the player commands above, sent to Music Assistant for the phone.

    For players Music Assistant keeps from Home Assistant as much as for the
    others: one way to play on any of them.
    """
    mass = _client(hass, msg["entity_id"])
    if mass is None:
        connection.send_error(msg["id"], "not_found", "No Music Assistant")
        return
    try:
        await mass.send_command(msg["command"], **msg["args"])
    except Exception as err:  # reported, not raised
        connection.send_error(msg["id"], "failed", str(err) or type(err).__name__)
        return
    connection.send_result(msg["id"])


class ImageProxyView(HomeAssistantView):
    """A picture fetched for the phone, by a link this integration signed.

    Only images are passed on, and only so large: the signature already says
    an authenticated user asked for this very address.
    """

    url = IMAGE_URL
    name = f"api:{DOMAIN}:image"
    requires_auth = True

    def __init__(self, hass: HomeAssistant) -> None:
        self._hass = hass

    async def get(self, request: web.Request) -> web.Response:
        url = request.query.get("url", "")
        if not url.startswith(("http://", "https://")):
            return web.Response(status=400)
        session = async_get_clientsession(self._hass)
        try:
            async with session.get(
                url, timeout=aiohttp.ClientTimeout(total=15)
            ) as upstream:
                kind = upstream.headers.get("Content-Type", "")
                if upstream.status != 200 or not kind.startswith("image/"):
                    return web.Response(status=502)
                body = await upstream.content.read(MAX_IMAGE_BYTES + 1)
        except aiohttp.ClientError, TimeoutError:
            return web.Response(status=502)
        if len(body) > MAX_IMAGE_BYTES:
            return web.Response(status=502)
        return web.Response(
            body=body,
            content_type=kind.split(";")[0],
            headers={"Cache-Control": "private, max-age=86400"},
        )
