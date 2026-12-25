"""What the config and a user's own choices may contain: the rules deciding what reaches storage."""

from __future__ import annotations

from custom_components.better_mobile_dashboard import model


def test_a_fresh_config_has_every_page_section_and_chip_in_order() -> None:
    config = model.default_config()
    assert config["pages"] == list(model.PAGES)
    assert config["home"]["sections"] == list(model.HOME_SECTIONS)
    assert config["home"]["chips"] == list(model.CHIPS)
    assert config["hidden_pages"] == []
    assert config["openings"] == []
    assert config["home"]["weather"] == ""
    assert config["battery_threshold"] == 20
    assert config["confirm_unlock"] is True


def test_a_stored_order_comes_first_and_new_items_follow() -> None:
    """A page added by an upgrade appears at the end of an older config."""
    config = model.normalize_config({"pages": ["system", "home", "nonsense", "home"]})
    assert config["pages"][:2] == ["system", "home"]
    assert sorted(config["pages"]) == sorted(model.PAGES)
    assert len(config["pages"]) == len(model.PAGES)


def test_unknown_and_malformed_items_are_dropped_not_the_save() -> None:
    config = model.normalize_config(
        {
            "hidden_pages": ["media", "bogus"],
            "home": {
                "favorites": ["light.kitchen", "Light.Kitchen", "not an id", 7],
                "hidden_chips": ["lights", "weather_that_never_was"],
                "weather": "not an entity",
            },
            "openings": ["sensor.balcony_door", "nope"],
            "rooms": {"order": ["kitchen", "bad id!", "kitchen"], "hidden": "x"},
            "battery_threshold": 500,
            "confirm_unlock": "yes",
        }
    )
    assert config["hidden_pages"] == ["media"]
    # Lower-cased, and only once.
    assert config["home"]["favorites"] == ["light.kitchen"]
    assert config["home"]["hidden_chips"] == ["lights"]
    assert config["home"]["weather"] == ""
    assert config["openings"] == ["sensor.balcony_door"]
    assert config["rooms"] == {
        "order": ["kitchen"],
        "hidden": [],
        "lighting": {},
        "show_settings": False,
    }
    assert config["battery_threshold"] == 90
    assert config["confirm_unlock"] is True


def test_a_config_cannot_hide_every_page() -> None:
    """Hiding them all would leave no bar to bring them back from."""
    config = model.normalize_config({"hidden_pages": list(model.PAGES)})
    assert "home" not in config["hidden_pages"]
    assert len(config["hidden_pages"]) == len(model.PAGES) - 1


def test_lists_are_bounded() -> None:
    many = [f"light.l{i}" for i in range(200)]
    personal = model.normalize_personal({"favorites": many, "quick_actions": many})
    assert len(personal["favorites"]) == model.MAX_FAVORITES
    assert len(personal["quick_actions"]) == model.MAX_QUICK_ACTIONS
    config = model.normalize_config({"home": {"outside": many}})
    assert len(config["home"]["outside"]) == model.MAX_OUTSIDE


def test_quick_actions_keep_names_only_for_themselves() -> None:
    raw = {
        "quick_actions": ["input_boolean.night", "lock.door"],
        "quick_action_names": {
            "input_boolean.night": "  Gute Nacht ",
            "lock.door": "",
            "scene.gone": "Weg",
            "lock.x": 5,
        },
    }
    personal = model.normalize_personal(raw)
    assert personal["quick_action_names"] == {"input_boolean.night": "Gute Nacht"}
    config = model.normalize_config({"home": raw})
    assert config["home"]["quick_action_names"] == {"input_boolean.night": "Gute Nacht"}
    assert model.normalize_personal({})["quick_action_names"] == {}


def test_a_background_is_a_picture_somewhere_or_the_one_shipped() -> None:
    def image(value):
        return model.normalize_personal({"background": {"image": value}})["background"][
            "image"
        ]

    assert image("/local/phone.jpg") == "/local/phone.jpg"
    assert image("media-source://media_source/local/a.jpg").startswith("media-source")
    assert image("javascript:alert(1)") == ""
    assert image(7) == ""
    dim = model.normalize_personal({"background": {"dim": 3, "blur": -2}})
    assert dim["background"]["dim"] == 0.95
    assert dim["background"]["blur"] == 0


def test_a_user_sees_their_own_choices_or_the_admins() -> None:
    document = model.normalize_document(
        {
            "config": {"home": {"favorites": ["light.a"]}},
            "users": {"u1": {"favorites": ["light.b"]}, "bad id!": {}},
        }
    )
    assert list(document["users"]) == ["u1"]
    own, custom = model.personal_for(document, "u1")
    assert own["favorites"] == ["light.b"]
    assert custom is True
    default, custom = model.personal_for(document, "u2")
    assert default["favorites"] == ["light.a"]
    assert custom is False


def test_a_document_of_whole_layouts_per_user_is_carried_over() -> None:
    """0.1 stored a whole layout per user: the default becomes the config,
    each user keeps their favourites and quick actions."""
    document = model.normalize_document(
        {
            "default": {
                "hidden_pages": ["intercom"],
                "home": {"glance": ["sensor.outside"], "favorites": ["light.a"]},
            },
            "users": {
                "u1": {
                    "hidden_pages": ["media"],
                    "home": {"favorites": ["light.b"], "quick_actions": ["scene.x"]},
                }
            },
        }
    )
    assert document["config"]["hidden_pages"] == ["intercom"]
    assert document["config"]["home"]["outside"] == ["sensor.outside"]
    assert document["config"]["home"]["favorites"] == ["light.a"]
    assert document["users"]["u1"]["favorites"] == ["light.b"]
    assert document["users"]["u1"]["quick_actions"] == ["scene.x"]


def test_normalising_twice_changes_nothing() -> None:
    """What was stored reads back exactly: a save is never a migration."""
    document = model.normalize_document(
        {
            "config": {
                "pages": ["media"],
                "home": {"weather": "weather.home", "outside": ["sensor.t"]},
                "system": {"zigbee": ["switch.permit_join"]},
                "battery_threshold": 30,
            },
            "users": {"u1": {"favorites": ["switch.x"], "background": {"blur": 4}}},
        }
    )
    assert model.normalize_document(document) == document


def test_status_badges_are_entities_with_their_own_name_and_icon() -> None:
    config = model.normalize_config(
        {
            "home": {
                "status": [
                    {"entity": "input_boolean.away", "name": "Away", "icon": "mdi:car"},
                    {"entity": "input_boolean.away"},
                    {"entity": "not an id"},
                    "switch.zigbee2mqtt_bridge_permit_join",
                    {"entity": "switch.zigbee2mqtt_bridge_permit_join", "name": 5},
                ]
            }
        }
    )
    on = {"when": "on", "days": 2, "color": ""}
    assert config["home"]["status"] == [
        {"entity": "input_boolean.away", "name": "Away", "icon": "mdi:car", **on},
        {
            "entity": "switch.zigbee2mqtt_bridge_permit_join",
            "name": "",
            "icon": "",
            **on,
        },
    ]
    waste = model.normalize_config(
        {
            "home": {
                "status": [
                    {
                        "entity": "sensor.nachster_restmull",
                        "when": "soon",
                        "days": 3,
                        "color": "grey",
                    },
                    {"entity": "sensor.x", "when": "sometimes", "color": "#123"},
                ]
            }
        }
    )["home"]["status"]
    assert (waste[0]["when"], waste[0]["days"], waste[0]["color"]) == (
        "soon",
        3,
        "grey",
    )
    assert (waste[1]["when"], waste[1]["color"]) == ("on", "")


def test_a_home_cinema_keeps_its_options_as_plain_json() -> None:
    config = model.normalize_config(
        {
            "media": {
                "cinemas": [
                    {
                        "entity": "media_player.avr",
                        "options": {
                            "players": ["media_player.shield"],
                            "speakers": "7.4.4",
                            "presets": [{"name": "Plex", "kind": "source"}],
                            "weird": {1, 2},
                        },
                    },
                    {"entity": "not one"},
                ]
            },
            "rooms": {
                "lighting": {
                    "light.wohnzimmer": {
                        "hidden_scenes": ["Romance", 4],
                        "button": "switch.home_cinema",
                    },
                    "switch.not_a_light": {},
                }
            },
        }
    )
    cinema = config["media"]["cinemas"]
    assert len(cinema) == 1
    assert cinema[0]["options"]["speakers"] == "7.4.4"
    assert cinema[0]["options"]["weird"] is None
    assert config["rooms"]["lighting"] == {
        "light.wohnzimmer": {
            "hidden_scenes": ["Romance"],
            "button": "switch.home_cinema",
        }
    }
    assert model.normalize_config(config) == config


def test_plug_appliances_of_old_are_dropped() -> None:
    # WashData learns appliances behind a smart plug now; the dashboard kept them until 0.2.10.
    config = model.normalize_config(
        {"plug_appliances": [{"id": "dishwasher", "power": "sensor.plug_power"}]}
    )
    assert "plug_appliances" not in config


def test_web_pages_keep_an_address_and_a_height() -> None:
    config = model.normalize_config(
        {
            "home": {
                "web": [
                    {
                        "name": " Webcam ",
                        "url": "/local/webcam/webcam.html",
                        "ratio": 50,
                    },
                    {"url": "https://example.com/cam", "ratio": True},
                    {"url": "javascript:alert(1)"},
                    {"url": "media-source://media_source/local/x.png"},
                    {"name": "far too tall", "url": "/local/x.html", "ratio": 900},
                ]
            }
        }
    )
    assert config["home"]["web"] == [
        {"name": "Webcam", "url": "/local/webcam/webcam.html", "ratio": 50},
        {"name": "", "url": "https://example.com/cam", "ratio": 56},
        {"name": "far too tall", "url": "/local/x.html", "ratio": 200},
    ]
    assert model.normalize_config({})["home"]["web"] == []
