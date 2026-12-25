"""The plug appliance's rules, on Bad Aussee's real dishwasher.

Ten days of the plug's reports: six runs of Normal 55 °C, and a seventh
under way when they were taken.
"""

from __future__ import annotations

import json
from pathlib import Path

import pytest

from custom_components.better_mobile_dashboard import plug_learning as pl

DATA = json.loads(
    (Path(__file__).parent / "data" / "dishwasher_power.json").read_text("utf-8")
)
SAMPLES = [(float(at), float(watts)) for at, watts in DATA["samples"]]


def learned() -> tuple[list[pl.Run], dict, pl.Detector]:
    runs, detector = pl.replay(SAMPLES)
    programs: dict = {}
    for run in runs:
        run.program = pl.assign(
            run, [r for r in runs if r.program], programs, "dishwasher"
        )
    return runs, programs, detector


def test_six_runs_are_found_and_the_seventh_is_under_way() -> None:
    runs, _, detector = learned()
    assert len(runs) == 6
    # Done when it drops to standby, not at the dips between phases.
    assert all(150 <= run.minutes <= 160 for run in runs)
    assert all(950 <= run.energy_wh <= 1150 for run in runs)
    assert detector.running
    assert (
        detector.recording is not None and 75 < detector.recording.elapsed_s / 60 < 90
    )


def test_alike_runs_are_one_program_with_its_phases() -> None:
    runs, programs, _ = learned()
    assert list(programs) == ["p1"]
    assert {run.program for run in runs} == {"p1"}
    (template,) = pl.build_templates(runs, programs, "dishwasher")
    assert template.count == 6
    assert [key for _, _, key in template.phases] == [
        "prewash",
        "wash",
        "rinse",
        "drying",
    ]


@pytest.mark.parametrize("minute", [5, 15, 30, 60, 90, 120, 140])
def test_each_run_is_foretold_by_the_others_within_minutes(minute: int) -> None:
    runs, _, _ = learned()
    for index, run in enumerate(runs):
        others = [r for i, r in enumerate(runs) if i != index]
        templates = pl.build_templates(
            others, {"p1": {"number": 1, "name": ""}}, "dishwasher"
        )
        guess = pl.guess(run.profile[:minute], minute * 60, templates)
        assert guess.program is not None and guess.remaining_min is not None
        assert abs(minute + guess.remaining_min - run.minutes) <= 4.5


def test_the_run_under_way_is_placed_in_its_phase() -> None:
    runs, programs, detector = learned()
    templates = pl.build_templates(runs, programs, "dishwasher")
    recording = detector.recording
    assert recording is not None
    guess = pl.guess(recording.profile(), recording.elapsed_s, templates)
    assert guess.program is not None and guess.program.id == "p1"
    assert guess.phase == "rinse"
    assert guess.remaining_min is not None and 65 < guess.remaining_min < 80
    assert guess.confidence > 0.5


def test_a_run_like_none_learned_is_not_guessed() -> None:
    runs, programs, _ = learned()
    templates = pl.build_templates(runs, programs, "dishwasher")
    # A program that heats from the start, for half an hour.
    strange = [2000.0] * 30
    guess = pl.guess(strange, 30 * 60, templates)
    assert guess.program is None and guess.remaining_min is None


def test_a_different_program_is_learned_as_a_new_one() -> None:
    runs, programs, _ = learned()
    quick = pl.Run(0, 40 * 60, 600, [50.0] * 5 + [2000.0] * 15 + [50.0] * 20)
    assert pl.assign(quick, runs, programs, "dishwasher") == "p2"
    assert programs["p2"]["number"] == 2


def test_dips_between_phases_do_not_end_a_run() -> None:
    detector = pl.Detector()
    t = 0.0
    detector.sample(t, 80)
    for minute in range(1, 40):
        # Five quiet minutes in the middle, as the dishwasher has before drying.
        watts = 3.5 if 20 <= minute < 25 else 80
        event = detector.sample(t + minute * 60, watts)
        assert event is None
    assert detector.running
    detector.sample(t + 40 * 60, 2)
    assert detector.tick(t + 40 * 60 + 11 * 60) is None
    event = detector.tick(t + 40 * 60 + 12 * 60)
    assert event is not None and event.kind == "ended" and event.run is not None
    assert event.run.minutes == pytest.approx(40)


def test_a_spike_is_no_run() -> None:
    detector = pl.Detector()
    detector.sample(0, 1900)
    detector.sample(20, 2)
    event = detector.tick(20 + 13 * 60)
    assert event is not None and event.kind == "discarded"


def test_runs_round_trip_through_storage() -> None:
    runs, _, _ = learned()
    back = pl.Run.from_dict(runs[0].as_dict())
    assert back is not None and back.program == "p1"
    assert back.minutes == pytest.approx(runs[0].minutes, abs=0.02)
    assert pl.Run.from_dict({"start": "x"}) is None
