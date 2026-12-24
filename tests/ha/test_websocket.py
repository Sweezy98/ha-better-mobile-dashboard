"""The websocket API the phone talks to."""

from __future__ import annotations

from homeassistant.core import HomeAssistant
from homeassistant.setup import async_setup_component
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.better_mobile_dashboard.const import DOMAIN


async def _setup(hass: HomeAssistant) -> MockConfigEntry:
    assert await async_setup_component(hass, "http", {})
    entry = MockConfigEntry(domain=DOMAIN, title="Better Mobile Dashboard", data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


async def _subscribe(client):
    await client.send_json_auto_id({"type": f"{DOMAIN}/subscribe"})
    result = await client.receive_json()
    assert result["success"], result
    return (await client.receive_json())["event"]


async def _call(client, **message):
    """Send a command and return its result.

    A save notifies the subscriptions before it answers, so on the
    connection that saved, the echo comes first: it is kept for _event, on
    the client itself. (Kept in a module dict by `id(client)`, a later test's
    client could reuse the id and read an earlier test's leftover echo.)
    """
    await client.send_json_auto_id(message)
    while True:
        reply = await client.receive_json()
        if reply["type"] == "result":
            return reply
        _queue(client).append(reply["event"])


def _queue(client) -> list:
    if not hasattr(client, "_bmd_events"):
        client._bmd_events = []
    return client._bmd_events


async def _event(client):
    """The next pushed layout, whether it came before a result or after."""
    queued = _queue(client)
    if queued:
        return queued.pop(0)
    return (await client.receive_json())["event"]


async def test_a_new_user_gets_the_config_and_the_admins_favorites(
    hass, hass_ws_client
) -> None:
    await _setup(hass)
    view = await _subscribe(await hass_ws_client(hass))
    assert view["custom"] is False
    assert view["is_admin"] is True
    assert view["config"]["pages"][0] == "home"
    assert view["personal"]["favorites"] == []


async def test_a_save_reaches_the_same_users_other_devices(
    hass, hass_ws_client
) -> None:
    """Pinned on the phone, there on the tablet too, without a reload."""
    await _setup(hass)
    tablet = await hass_ws_client(hass)
    await _subscribe(tablet)

    phone = await hass_ws_client(hass)
    saved = await _call(
        phone,
        type=f"{DOMAIN}/save_personal",
        personal={"favorites": ["light.kitchen"]},
    )
    assert saved["success"], saved

    pushed = await _event(tablet)
    assert pushed["personal"]["favorites"] == ["light.kitchen"]
    assert pushed["custom"] is True


async def test_an_ordinary_user_saves_their_own_but_not_the_config(
    hass, hass_ws_client, hass_read_only_access_token
) -> None:
    await _setup(hass)
    user = await hass_ws_client(hass, hass_read_only_access_token)
    view = await _subscribe(user)
    assert view["is_admin"] is False

    own = await _call(
        user, type=f"{DOMAIN}/save_personal", personal={"quick_actions": ["scene.a"]}
    )
    assert own["success"], own

    config = view["config"]
    config["hidden_pages"] = ["system"]
    refused = await _call(user, type=f"{DOMAIN}/save_config", config=config)
    assert not refused["success"]
    assert refused["error"]["code"] == "unauthorized"


async def test_one_users_favorites_are_not_anothers(
    hass, hass_ws_client, hass_read_only_access_token
) -> None:
    await _setup(hass)
    admin = await hass_ws_client(hass)
    other = await hass_ws_client(hass, hass_read_only_access_token)
    await _subscribe(admin)
    await _subscribe(other)

    assert (
        await _call(
            admin,
            type=f"{DOMAIN}/save_personal",
            personal={"favorites": ["light.mine"]},
        )
    )["success"]
    # The admin's own echo; the other user hears nothing of it.
    assert (await _event(admin))["personal"]["favorites"] == ["light.mine"]
    assert (await _call(other, type=f"{DOMAIN}/version"))["success"]


async def test_the_config_reaches_everyone_and_reset_returns_to_the_admins_start(
    hass, hass_ws_client, hass_read_only_access_token
) -> None:
    await _setup(hass)
    admin = await hass_ws_client(hass)
    other = await hass_ws_client(hass, hass_read_only_access_token)
    view = await _subscribe(admin)
    await _subscribe(other)

    config = view["config"]
    config["home"]["quick_actions"] = ["scene.evening"]
    config["openings"] = ["sensor.balcony_door"]
    saved = await _call(admin, type=f"{DOMAIN}/save_config", config=config)
    assert saved["success"], saved
    assert (await _event(admin))["config"]["openings"] == ["sensor.balcony_door"]
    pushed = await _event(other)
    assert pushed["config"]["openings"] == ["sensor.balcony_door"]
    assert pushed["personal"]["quick_actions"] == ["scene.evening"]
    assert pushed["custom"] is False

    mine = {"quick_actions": ["scene.mine"]}
    assert (await _call(other, type=f"{DOMAIN}/save_personal", personal=mine))[
        "success"
    ]
    assert (await _event(other))["custom"] is True

    assert (await _call(other, type=f"{DOMAIN}/reset_personal"))["success"]
    back = await _event(other)
    assert back["custom"] is False
    assert back["personal"]["quick_actions"] == ["scene.evening"]


async def test_start_page_is_read_and_set_per_user(hass, hass_ws_client) -> None:
    await _setup(hass)
    client = await hass_ws_client(hass)
    assert (await _call(client, type=f"{DOMAIN}/start_page"))["result"] == {
        "enabled": False
    }
    set_on = await _call(client, type=f"{DOMAIN}/start_page", enable=True)
    assert set_on["result"] == {"enabled": True}
    assert (await _call(client, type=f"{DOMAIN}/start_page"))["result"] == {
        "enabled": True
    }


async def test_version_names_the_build_on_disk(hass, hass_ws_client) -> None:
    await _setup(hass)
    result = await _call(await hass_ws_client(hass), type=f"{DOMAIN}/version")
    assert result["success"]
    assert result["result"]["version"]
    assert len(result["result"]["app"]) == 12
