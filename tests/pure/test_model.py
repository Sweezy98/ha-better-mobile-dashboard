"""What a layout may contain: the rules deciding what reaches storage."""

from __future__ import annotations

from custom_components.better_mobile_dashboard import model


def test_a_fresh_layout_has_every_page_section_and_chip_in_order() -> None:
    layout = model.default_layout()
    assert layout["pages"] == list(model.PAGES)
    assert layout["home"]["sections"] == list(model.HOME_SECTIONS)
    assert layout["home"]["chips"] == list(model.CHIPS)
    assert layout["hidden_pages"] == []
    assert layout["battery_threshold"] == 20
    assert layout["confirm_unlock"] is True


def test_a_stored_order_comes_first_and_new_items_follow() -> None:
    """A page added by an upgrade appears at the end of an older layout."""
    layout = model.normalize_layout({"pages": ["system", "home", "nonsense", "home"]})
    assert layout["pages"][:2] == ["system", "home"]
    assert sorted(layout["pages"]) == sorted(model.PAGES)
    assert len(layout["pages"]) == len(model.PAGES)


def test_unknown_and_malformed_items_are_dropped_not_the_save() -> None:
    layout = model.normalize_layout(
        {
            "hidden_pages": ["media", "bogus"],
            "home": {
                "favorites": ["light.kitchen", "Light.Kitchen", "not an id", 7],
                "hidden_chips": ["lights", "weather_that_never_was"],
            },
            "rooms": {"order": ["kitchen", "bad id!", "kitchen"], "hidden": "x"},
            "battery_threshold": 500,
            "confirm_unlock": "yes",
        }
    )
    assert layout["hidden_pages"] == ["media"]
    # Lower-cased, and only once.
    assert layout["home"]["favorites"] == ["light.kitchen"]
    assert layout["home"]["hidden_chips"] == ["lights"]
    assert layout["rooms"] == {"order": ["kitchen"], "hidden": []}
    assert layout["battery_threshold"] == 90
    assert layout["confirm_unlock"] is True


def test_a_layout_cannot_hide_every_page() -> None:
    """Hiding them all would leave no bar to bring them back from."""
    layout = model.normalize_layout({"hidden_pages": list(model.PAGES)})
    assert "home" not in layout["hidden_pages"]
    assert len(layout["hidden_pages"]) == len(model.PAGES) - 1


def test_lists_are_bounded() -> None:
    many = [f"light.l{i}" for i in range(200)]
    layout = model.normalize_layout(
        {"home": {"favorites": many, "quick_actions": many, "glance": many}}
    )
    assert len(layout["home"]["favorites"]) == model.MAX_FAVORITES
    assert len(layout["home"]["quick_actions"]) == model.MAX_QUICK_ACTIONS
    assert len(layout["home"]["glance"]) == model.MAX_GLANCE


def test_a_user_sees_their_own_layout_or_the_default() -> None:
    document = model.normalize_document(
        {
            "default": {"home": {"favorites": ["light.a"]}},
            "users": {"u1": {"home": {"favorites": ["light.b"]}}, "bad id!": {}},
        }
    )
    assert list(document["users"]) == ["u1"]
    own, custom = model.layout_for(document, "u1")
    assert own["home"]["favorites"] == ["light.b"]
    assert custom is True
    default, custom = model.layout_for(document, "u2")
    assert default["home"]["favorites"] == ["light.a"]
    assert custom is False


def test_normalising_twice_changes_nothing() -> None:
    """What was stored reads back exactly: a save is never a migration."""
    once = model.normalize_layout(
        {
            "pages": ["media"],
            "home": {"favorites": ["switch.x"]},
            "battery_threshold": 30,
        }
    )
    assert model.normalize_layout(once) == once
