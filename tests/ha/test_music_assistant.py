"""Music Assistant's players, queues and party mode, and its pictures through the proxy."""

from __future__ import annotations

from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.setup import async_setup_component
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.better_mobile_dashboard import music_assistant
from custom_components.better_mobile_dashboard.const import (
    CONF_MA_TOKEN,
    DOMAIN,
    WALL_DOMAIN,
)


class FakeMass:
    """Music Assistant as its client answers: a Party plugin, guest access off."""

    def __init__(self, party: bool = True) -> None:
        self.party = party
        self.guests = False
        self.karaoke = False
        self.saved: list[dict[str, Any]] = []
        self.server_info = FakeServerInfo()

    async def send_command(self, command: str, **kwargs: Any) -> Any:
        if command == "config/providers":
            assert kwargs == {"provider_domain": "party"}
            return [{"instance_id": "party--1", "enabled": True}] if self.party else []
        if command == "party/url":
            if not self.party:
                raise RuntimeError("Invalid command")
            return "http://ma:8095/?join=CODE" if self.guests else None
        if command == "players/all":
            return [
                {
                    "player_id": "kitchen",
                    "name": "Kitchen",
                    "available": True,
                    "playback_state": "playing",
                    "volume_level": 40,
                    "current_media": {"title": "Song", "image_url": "http://ma/x"},
                },
                {"player_id": "hidden", "name": "Hidden", "hide_in_ui": True},
                {"player_id": "attic", "name": "attic room", "enabled": True},
            ]
        if command == "player_queues/get_active_queue":
            assert kwargs == {"player_id": "kitchen"}
            return {
                "queue_id": "kitchen",
                "items": 5,
                "current_index": 2,
                "last_locked_index": 3,
            }
        if command == "player_queues/items":
            assert kwargs == {"queue_id": "kitchen", "limit": 100, "offset": 2}
            return [
                {
                    "queue_item_id": "q3",
                    "name": "Band - Now",
                    "duration": 200,
                    "media_item": {
                        "name": "Now",
                        "artists": [{"name": "Band"}, {"name": "Guest"}],
                        "album": {"name": "Record"},
                    },
                    "image": {
                        "path": "/covers/now.jpg",
                        "provider": "filesystem",
                        "proxy_id": "abc",
                    },
                },
                {
                    "queue_item_id": "q4",
                    "name": "Radio stream",
                    "duration": None,
                    "image": {
                        "path": "https://cdn/radio.png",
                        "provider": "radiobrowser",
                        "remotely_accessible": True,
                    },
                },
                {
                    "queue_item_id": "q5",
                    "name": "Old",
                    "duration": 90,
                    "image": {"path": "/a b/c.jpg", "provider": "fs"},
                },
                {"no": "id"},
            ]
        if command.startswith(("players/cmd/", "player_queues/")):
            self.saved.append({"command": command, **kwargs})
            return None
        if command == "party/config":
            return {"karaoke_mode": self.karaoke}
        if command == "config/providers/save":
            self.saved.append(kwargs)
            self.guests = kwargs["values"].get("enable_guest_access", self.guests)
            self.karaoke = kwargs["values"].get("karaoke_mode", self.karaoke)
            return {}
        raise AssertionError(command)


class FakeServerInfo:
    """The server's address, as Home Assistant's client keeps it."""

    base_url = "http://ma:8095"


class FakeEntry:
    """Home Assistant's Music Assistant entry, as far as it is read."""

    def __init__(self) -> None:
        self.entry_id = "mass"
        self.data = {"url": "http://mass:8095"}


async def _setup(
    hass: HomeAssistant, monkeypatch, mass: Any | None, token: str = ""
) -> None:
    assert await async_setup_component(hass, "http", {})
    entry = MockConfigEntry(
        domain=DOMAIN,
        title="Better Mobile Dashboard",
        data={},
        options={CONF_MA_TOKEN: token} if token else {},
    )
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    monkeypatch.setattr(music_assistant, "_client", lambda _hass, _entity: mass)
    monkeypatch.setattr(
        music_assistant, "_entry", lambda _hass, _entity: FakeEntry() if mass else None
    )

    # The administrator's own connection: the same server, as the fake has it.
    async def save_as_admin(_hass, url, admin, instance, values) -> None:
        assert url == "http://mass:8095"
        assert admin == music_assistant.admin_token(_hass)
        await mass.send_command(
            "config/providers/save",
            provider_domain="party",
            values=values,
            instance_id=instance,
        )

    monkeypatch.setattr(music_assistant, "_save_as_admin", save_as_admin)


async def test_party_mode_is_read_and_switched(
    hass, hass_ws_client, monkeypatch
) -> None:
    """Guests join by the link Music Assistant answers once guest access is on."""
    mass = FakeMass()
    await _setup(hass, monkeypatch, mass, token="admin-token")
    client = await hass_ws_client(hass)

    await client.send_json_auto_id(
        {"type": f"{DOMAIN}/music_assistant/party", "entity_id": "media_player.x"}
    )
    result = await client.receive_json()
    assert result["success"], result
    assert result["result"] == {
        "available": True,
        "enabled": False,
        "url": None,
        "karaoke": False,
    }

    await client.send_json_auto_id(
        {
            "type": f"{DOMAIN}/music_assistant/set_party",
            "entity_id": "media_player.x",
            "enabled": True,
        }
    )
    result = await client.receive_json()
    assert result["success"], result
    assert result["result"]["enabled"] is True
    assert result["result"]["url"] == "http://ma:8095/?join=CODE"
    # Guest access and nothing else.
    assert mass.saved == [
        {
            "provider_domain": "party",
            "values": {"enable_guest_access": True},
            "instance_id": "party--1",
        }
    ]

    # Karaoke on its own, guest access left as it is.
    await client.send_json_auto_id(
        {
            "type": f"{DOMAIN}/music_assistant/set_party",
            "entity_id": "media_player.x",
            "karaoke": True,
        }
    )
    result = await client.receive_json()
    assert result["success"], result
    assert (result["result"]["enabled"], result["result"]["karaoke"]) == (True, True)
    assert mass.saved[-1]["values"] == {"karaoke_mode": True}


async def test_switching_needs_an_administrator_token(
    hass, hass_ws_client, monkeypatch
) -> None:
    """Home Assistant's own connection may read the party, not switch it."""
    mass = FakeMass()
    await _setup(hass, monkeypatch, mass)
    client = await hass_ws_client(hass)
    await client.send_json_auto_id(
        {
            "type": f"{DOMAIN}/music_assistant/set_party",
            "entity_id": "media_player.x",
            "enabled": True,
        }
    )
    result = await client.receive_json()
    assert not result["success"]
    assert result["error"]["code"] == "needs_token"
    assert mass.saved == []


async def test_better_wall_dashboards_token_serves_where_ours_is_empty(
    hass, hass_ws_client, monkeypatch
) -> None:
    mass = FakeMass()
    await _setup(hass, monkeypatch, mass)
    wall = MockConfigEntry(
        domain=WALL_DOMAIN, data={}, options={CONF_MA_TOKEN: "wall-token"}
    )
    wall.add_to_hass(hass)
    # Loaded as far as the token is read: its state, not its setup.
    monkeypatch.setattr(
        hass.config_entries,
        "async_loaded_entries",
        lambda domain: [wall] if domain == WALL_DOMAIN else [],
    )
    assert music_assistant.admin_token(hass) == "wall-token"
    client = await hass_ws_client(hass)
    await client.send_json_auto_id(
        {
            "type": f"{DOMAIN}/music_assistant/set_party",
            "entity_id": "media_player.x",
            "enabled": True,
        }
    )
    result = await client.receive_json()
    assert result["success"], result
    assert mass.saved[-1]["values"] == {"enable_guest_access": True}


async def test_the_token_is_an_option_of_the_integration(hass) -> None:
    assert await async_setup_component(hass, "http", {})
    entry = MockConfigEntry(domain=DOMAIN, title="Better Mobile Dashboard", data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    flow = await hass.config_entries.options.async_init(entry.entry_id)
    assert flow["step_id"] == "init"
    flow = await hass.config_entries.options.async_configure(
        flow["flow_id"], {CONF_MA_TOKEN: "  secret  "}
    )
    assert entry.options == {CONF_MA_TOKEN: "secret"}


async def test_no_party_without_the_plugin(hass, hass_ws_client, monkeypatch) -> None:
    await _setup(hass, monkeypatch, FakeMass(party=False))
    client = await hass_ws_client(hass)
    await client.send_json_auto_id(
        {"type": f"{DOMAIN}/music_assistant/party", "entity_id": "media_player.x"}
    )
    result = await client.receive_json()
    assert result["result"]["available"] is False

    await client.send_json_auto_id(
        {
            "type": f"{DOMAIN}/music_assistant/set_party",
            "entity_id": "media_player.x",
            "enabled": True,
        }
    )
    result = await client.receive_json()
    assert not result["success"]
    assert result["error"]["code"] == "no_party"


async def test_pictures_are_signed_for_the_proxy(
    hass, hass_ws_client, hass_client_no_auth, monkeypatch
) -> None:
    """Only the signed link opens the proxy, and only for what was signed."""
    await _setup(hass, monkeypatch, None)
    client = await hass_ws_client(hass)
    picture = "http://ma:8095/imageproxy/abc?size=256"
    await client.send_json_auto_id(
        {"type": f"{DOMAIN}/music_assistant/images", "urls": [picture, "/local/x.png"]}
    )
    result = await client.receive_json()
    assert result["success"], result
    links = result["result"]
    assert list(links) == [picture]
    assert links[picture].startswith(f"/api/{DOMAIN}/image?url=")
    assert "authSig=" in links[picture]

    anonymous = await hass_client_no_auth()
    assert (await anonymous.get(f"/api/{DOMAIN}/image?url=http://ma/x")).status == 401
    # A signed link for one picture opens no other.
    tampered = links[picture].replace("abc", "other")
    assert (await anonymous.get(tampered)).status == 401


async def test_every_player_of_music_assistant_is_listed(
    hass, hass_ws_client, monkeypatch
) -> None:
    """Also those Music Assistant keeps from Home Assistant; none it hides."""
    await _setup(hass, monkeypatch, FakeMass())
    client = await hass_ws_client(hass)
    await client.send_json_auto_id(
        {"type": f"{DOMAIN}/music_assistant/players", "entity_id": "media_player.x"}
    )
    result = await client.receive_json()
    assert result["success"], result
    players = result["result"]
    assert [player["player_id"] for player in players] == ["attic", "kitchen"]
    kitchen = players[1]
    assert (kitchen["state"], kitchen["volume"], kitchen["title"]) == (
        "playing",
        0.4,
        "Song",
    )
    assert kitchen["entity_id"] is None


async def test_only_player_commands_are_passed_on(
    hass, hass_ws_client, monkeypatch
) -> None:
    mass = FakeMass()
    await _setup(hass, monkeypatch, mass)
    client = await hass_ws_client(hass)
    await client.send_json_auto_id(
        {
            "type": f"{DOMAIN}/music_assistant/command",
            "entity_id": "media_player.x",
            "command": "player_queues/play_media",
            "args": {"queue_id": "kitchen", "media": ["library://playlist/1"]},
        }
    )
    assert (await client.receive_json())["success"]
    assert mass.saved[-1] == {
        "command": "player_queues/play_media",
        "queue_id": "kitchen",
        "media": ["library://playlist/1"],
    }
    await client.send_json_auto_id(
        {
            "type": f"{DOMAIN}/music_assistant/command",
            "entity_id": "media_player.x",
            "command": "config/providers/save",
        }
    )
    result = await client.receive_json()
    assert not result["success"]


async def test_the_queue_lists_what_plays_and_what_comes_next(
    hass, hass_ws_client, monkeypatch
) -> None:
    """From the item playing on, with names, makers and thumbnails Music Assistant makes."""
    await _setup(hass, monkeypatch, FakeMass())
    client = await hass_ws_client(hass)
    await client.send_json_auto_id(
        {
            "type": f"{DOMAIN}/music_assistant/queue",
            "entity_id": "media_player.x",
            "player_id": "kitchen",
        }
    )
    result = await client.receive_json()
    assert result["success"], result
    queue = result["result"]
    assert (queue["queue_id"], queue["current_index"], queue["total"]) == (
        "kitchen",
        2,
        5,
    )
    assert queue["locked_index"] == 3
    now, radio, old = queue["items"]
    assert now == {
        "queue_item_id": "q3",
        "index": 2,
        "name": "Now",
        "artist": "Band / Guest",
        "album": "Record",
        "duration": 200,
        "image": "http://ma:8095/imageproxy/abc?size=160",
        "available": True,
    }
    assert (radio["index"], radio["name"], radio["artist"]) == (
        3,
        "Radio stream",
        None,
    )
    assert radio["image"] == "https://cdn/radio.png"
    assert old["image"] == (
        "http://ma:8095/imageproxy?path=%252Fa%2520b%252Fc.jpg&provider=fs&size=160"
    )


async def test_no_queue_without_music_assistant(
    hass, hass_ws_client, monkeypatch
) -> None:
    await _setup(hass, monkeypatch, None)
    client = await hass_ws_client(hass)
    await client.send_json_auto_id(
        {
            "type": f"{DOMAIN}/music_assistant/queue",
            "entity_id": "media_player.x",
            "player_id": "kitchen",
        }
    )
    result = await client.receive_json()
    assert result["success"]
    assert result["result"]["items"] == []


async def test_a_queue_item_is_played_from_and_removed(
    hass, hass_ws_client, monkeypatch
) -> None:
    mass = FakeMass()
    await _setup(hass, monkeypatch, mass)
    client = await hass_ws_client(hass)
    for command, args in (
        ("player_queues/play_index", {"queue_id": "kitchen", "index": "q4"}),
        (
            "player_queues/delete_item",
            {"queue_id": "kitchen", "item_id_or_index": "q5"},
        ),
        (
            "player_queues/move_item",
            {"queue_id": "kitchen", "queue_item_id": "q5", "pos_shift": 0},
        ),
    ):
        await client.send_json_auto_id(
            {
                "type": f"{DOMAIN}/music_assistant/command",
                "entity_id": "media_player.x",
                "command": command,
                "args": args,
            }
        )
        assert (await client.receive_json())["success"]
        assert mass.saved[-1] == {"command": command, **args}


async def test_the_entry_of_a_player_is_named(
    hass, hass_ws_client, monkeypatch
) -> None:
    """For the library and search, which Home Assistant asks by entry."""
    await _setup(hass, monkeypatch, FakeMass())
    client = await hass_ws_client(hass)
    await client.send_json_auto_id(
        {"type": f"{DOMAIN}/music_assistant/entry", "entity_id": "media_player.kitchen"}
    )
    reply = await client.receive_json()
    assert reply["success"], reply
    assert reply["result"] == {"entry_id": "mass"}
