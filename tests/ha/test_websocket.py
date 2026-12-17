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


async def test_a_new_user_gets_the_default(hass, hass_ws_client) -> None:
    await _setup(hass)
    view = await _subscribe(await hass_ws_client(hass))
    assert view["custom"] is False
    assert view["is_admin"] is True
    assert view["layout"]["pages"][0] == "home"


async def test_a_save_reaches_the_same_users_other_devices(
    hass, hass_ws_client
) -> None:
    """Pinned on the phone, there on the tablet too, without a reload."""
    await _setup(hass)
    tablet = await hass_ws_client(hass)
    view = await _subscribe(tablet)

    phone = await hass_ws_client(hass)
    layout = view["layout"]
    layout["home"]["favorites"] = ["light.kitchen"]
    saved = await _call(phone, type=f"{DOMAIN}/save", layout=layout)
    assert saved["success"], saved

    pushed = await _event(tablet)
    assert pushed["layout"]["home"]["favorites"] == ["light.kitchen"]
    assert pushed["custom"] is True


async def test_an_ordinary_user_saves_their_own_but_not_the_default(
    hass, hass_ws_client, hass_read_only_access_token
) -> None:
    await _setup(hass)
    user = await hass_ws_client(hass, hass_read_only_access_token)
    view = await _subscribe(user)
    assert view["is_admin"] is False

    layout = view["layout"]
    layout["hidden_pages"] = ["system"]
    own = await _call(user, type=f"{DOMAIN}/save", layout=layout)
    assert own["success"], own

    default = await _call(user, type=f"{DOMAIN}/save", layout=layout, default=True)
    assert not default["success"]
    assert default["error"]["code"] == "unauthorized"


async def test_one_users_layout_is_not_anothers(
    hass, hass_ws_client, hass_read_only_access_token
) -> None:
    await _setup(hass)
    admin = await hass_ws_client(hass)
    other = await hass_ws_client(hass, hass_read_only_access_token)
    admin_view = await _subscribe(admin)
    await _subscribe(other)

    layout = admin_view["layout"]
    layout["home"]["favorites"] = ["light.mine"]
    assert (await _call(admin, type=f"{DOMAIN}/save", layout=layout))["success"]
    # The admin's own echo; the other user hears nothing of it.
    assert (await _event(admin))["layout"]["home"]["favorites"] == ["light.mine"]
    assert (await _call(other, type=f"{DOMAIN}/version"))["success"]


async def test_the_default_reaches_users_without_their_own_and_reset_returns_to_it(
    hass, hass_ws_client
) -> None:
    await _setup(hass)
    admin = await hass_ws_client(hass)
    view = await _subscribe(admin)

    layout = view["layout"]
    layout["home"]["quick_actions"] = ["scene.evening"]
    saved = await _call(admin, type=f"{DOMAIN}/save", layout=layout, default=True)
    assert saved["success"], saved
    pushed = await _event(admin)
    assert pushed["layout"]["home"]["quick_actions"] == ["scene.evening"]
    assert pushed["custom"] is False

    layout["home"]["quick_actions"] = ["scene.mine"]
    assert (await _call(admin, type=f"{DOMAIN}/save", layout=layout))["success"]
    assert (await _event(admin))["custom"] is True

    assert (await _call(admin, type=f"{DOMAIN}/reset"))["success"]
    back = await _event(admin)
    assert back["custom"] is False
    assert back["layout"]["home"]["quick_actions"] == ["scene.evening"]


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
