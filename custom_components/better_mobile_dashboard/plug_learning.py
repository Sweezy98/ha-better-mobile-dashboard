"""An appliance behind a smart plug: when it runs, which program, and when it is done.

A dishwasher that is not smart still tells a plug that measures its power a
great deal. It runs while it draws more than a standby's few watts; it is
done once it has drawn next to nothing for a while -- not at the first dip,
for it pauses between its phases. And a program draws the same pattern
every time: a dishwasher's pumps at fifty watts, its heater at two
kilowatts for a quarter of an hour, twice, then the fan drying for most of
an hour. So each run is kept as its power minute by minute; runs alike are
one program; and a run under way, matched against those, tells which it
is, where in it the machine is, and so when it will be done.

Pure, without Home Assistant, so every rule tests on real runs.
"""

from __future__ import annotations

import math
import statistics
from dataclasses import dataclass, field
from typing import Any, Final

KINDS: Final = ("dishwasher", "washer", "dryer")

# How many finished runs are kept, all programs together: enough for a
# household's dozen programs to keep several runs each.
MAX_RUNS: Final = 80
# The runs a program's picture is drawn from: its latest, so it follows a
# machine that changes with the seasons.
TEMPLATE_RUNS: Final = 12


@dataclass(frozen=True)
class Thresholds:
    """Where a run begins and ends, in watts and seconds.

    The defaults suit all three kinds: standby draws one or two watts, a run
    never less than five for long. A dishwasher between its phases dips to
    three and a half watts for up to five minutes; twelve quiet minutes are
    beyond any pause seen.
    """

    start_w: float = 10.0
    end_w: float = 5.0
    end_after_s: float = 12 * 60
    # Shorter or lighter is a spike, a test press, the door opened on a
    # program's last seconds -- not a run worth learning from.
    min_duration_s: float = 10 * 60
    min_energy_wh: float = 30.0


DEFAULT_THRESHOLDS: Final = Thresholds()


@dataclass
class Run:
    """One run: when it began, how long it took, and its power minute by minute."""

    start: float
    duration_s: float
    energy_wh: float
    profile: list[float]
    program: str | None = None

    def as_dict(self) -> dict[str, Any]:
        return {
            "start": round(self.start, 1),
            "duration": round(self.duration_s),
            "energy": round(self.energy_wh, 1),
            "profile": [round(value) for value in self.profile],
            "program": self.program,
        }

    @classmethod
    def from_dict(cls, raw: Any) -> Run | None:
        if not isinstance(raw, dict):
            return None
        try:
            profile = [float(value) for value in raw.get("profile") or []]
            run = cls(
                start=float(raw["start"]),
                duration_s=float(raw["duration"]),
                energy_wh=float(raw["energy"]),
                profile=profile,
                program=raw.get("program")
                if isinstance(raw.get("program"), str)
                else None,
            )
        except KeyError, TypeError, ValueError:
            return None
        return run if run.profile and run.duration_s > 0 else None

    @property
    def minutes(self) -> float:
        return self.duration_s / 60


class Recording:
    """A run under way: its energy summed into one bucket per minute.

    The plug reports when the power changes, not on a clock, so each value
    holds until the next: the watt-seconds between two reports fall into the
    minutes they span.
    """

    def __init__(self, start: float, watts: float) -> None:
        self.start = start
        self._until = start
        self._watts = watts
        self._buckets: list[float] = []

    def advance(self, at: float, watts: float | None = None) -> None:
        """Count the power held since the last report up to `at`, then take the new value."""
        t = self._until
        while t < at:
            index = int((t - self.start) // 60)
            bucket_end = self.start + (index + 1) * 60
            step = min(at, bucket_end) - t
            while len(self._buckets) <= index:
                self._buckets.append(0.0)
            self._buckets[index] += self._watts * step
            t += step
        self._until = max(self._until, at)
        if watts is not None:
            self._watts = watts

    @property
    def elapsed_s(self) -> float:
        return self._until - self.start

    @property
    def energy_wh(self) -> float:
        return sum(self._buckets) / 3600

    def profile(self, until: float | None = None) -> list[float]:
        """Mean watts of each minute; the last one as far as it has run."""
        end = self._until if until is None else min(until, self._until)
        minutes = max(0, math.ceil((end - self.start) / 60))
        result = []
        for index in range(min(minutes, len(self._buckets))):
            length = min(60.0, end - (self.start + index * 60))
            result.append(self._buckets[index] / length if length > 0 else 0.0)
        return result

    def energy_until(self, until: float) -> float:
        """Watt-hours from the start to `until`, a whole number of minutes in or not."""
        total = 0.0
        for index, bucket in enumerate(self._buckets):
            begin = self.start + index * 60
            if begin >= until:
                break
            share = min(1.0, (until - begin) / 60)
            total += bucket * share
        return total / 3600


@dataclass
class Event:
    """What a report or the passing of time meant: a run began, or ended (and was kept or not)."""

    kind: str  # "started" | "ended" | "discarded"
    at: float
    run: Run | None = None


class Detector:
    """Idle or running, from the plug's reports: the edge of a run and its recording."""

    def __init__(self, thresholds: Thresholds = DEFAULT_THRESHOLDS) -> None:
        self.thresholds = thresholds
        self.recording: Recording | None = None
        self._quiet_since: float | None = None
        self._last: float | None = None

    @property
    def running(self) -> bool:
        return self.recording is not None

    def sample(self, at: float, watts: float) -> Event | None:
        """A report from the plug."""
        if self._last is not None and at < self._last:
            return None  # out of order: an older report arriving late
        self._last = at
        th = self.thresholds
        if self.recording is None:
            if watts > th.start_w:
                self.recording = Recording(at, watts)
                self._quiet_since = None
                return Event("started", at)
            return None
        self.recording.advance(at, watts)
        if watts <= th.end_w:
            if self._quiet_since is None:
                self._quiet_since = at
        else:
            self._quiet_since = None
        return self._check_end(at)

    def tick(self, now: float) -> Event | None:
        """Time passing without a report: a plug says nothing while the power holds."""
        if self.recording is None:
            return None
        if self._last is not None and now > self._last:
            self.recording.advance(now)
        return self._check_end(now)

    def quiet_for(self, now: float) -> float:
        """Seconds the power has been down at standby, mid-run."""
        return (
            now - self._quiet_since
            if self.recording is not None and self._quiet_since is not None
            else 0.0
        )

    def end(self) -> Event | None:
        """End the run where the power went down, without waiting out the quiet: the
        program it is, known well, is at its end."""
        if self.recording is None or self._quiet_since is None:
            return None
        return self._check_end(self._quiet_since + self.thresholds.end_after_s)

    def _check_end(self, now: float) -> Event | None:
        th = self.thresholds
        if self.recording is None or self._quiet_since is None:
            return None
        if now - self._quiet_since < th.end_after_s:
            return None
        recording, end = self.recording, self._quiet_since
        self.recording, self._quiet_since = None, None
        duration = end - recording.start
        energy = recording.energy_until(end)
        if duration < th.min_duration_s or energy < th.min_energy_wh:
            return Event("discarded", end)
        return Event(
            "ended", end, Run(recording.start, duration, energy, recording.profile(end))
        )


def replay(
    samples: list[tuple[float, float]],
    thresholds: Thresholds = DEFAULT_THRESHOLDS,
    now: float | None = None,
) -> tuple[list[Run], Detector]:
    """Runs in a stretch of history, and the detector as it stands at its end -- mid-run, perhaps."""
    detector = Detector(thresholds)
    runs: list[Run] = []
    for at, watts in sorted(samples):
        event = detector.sample(at, watts)
        if event and event.kind == "ended" and event.run:
            runs.append(event.run)
    if now is not None:
        event = detector.tick(now)
        if event and event.kind == "ended" and event.run:
            runs.append(event.run)
    return runs, detector


# --- Programs ---------------------------------------------------------------


def resample(profile: list[float], points: int = 60) -> list[float]:
    """A run's shape over its own length: comparable whatever it lasted."""
    if not profile:
        return [0.0] * points
    if len(profile) == 1:
        return [profile[0]] * points
    result = []
    last = len(profile) - 1
    for index in range(points):
        x = index * last / (points - 1)
        low = int(x)
        high = min(last, low + 1)
        frac = x - low
        result.append(profile[low] * (1 - frac) + profile[high] * frac)
    return result


def shape_distance(a: list[float], b: list[float]) -> float:
    """How unalike two runs' shapes are: 0 the same, 1 or more nothing alike."""
    ra, rb = resample(a), resample(b)
    scale = max(20.0, (statistics.fmean(ra) + statistics.fmean(rb)) / 2)
    return statistics.fmean(abs(x - y) for x, y in zip(ra, rb, strict=True)) / scale


def _ratio_apart(x: float, y: float) -> float:
    return abs(x - y) / max(x, y, 1e-9)


def alike(a: Run, b: Run) -> float | None:
    """How far apart two runs are, or None where they cannot be one program."""
    if _ratio_apart(a.duration_s, b.duration_s) > 0.15:
        return None
    if _ratio_apart(a.energy_wh, b.energy_wh) > 0.3:
        return None
    distance = shape_distance(a.profile, b.profile)
    return distance if distance <= 0.45 else None


@dataclass
class Template:
    """A program as learned: its typical run, and what it is called."""

    id: str
    number: int
    name: str
    count: int
    minutes: float
    energy_wh: float
    profile: list[float]
    phases: list[tuple[float, float, str]] = field(default_factory=list)

    def as_dict(self, with_profile: bool = False) -> dict[str, Any]:
        result: dict[str, Any] = {
            "id": self.id,
            "number": self.number,
            "name": self.name,
            "runs": self.count,
            "minutes": round(self.minutes, 1),
            "energy": round(self.energy_wh),
            "phases": [
                [round(start, 1), round(end, 1), key] for start, end, key in self.phases
            ],
        }
        if with_profile:
            result["profile"] = [round(value) for value in self.profile]
        return result


def medoid(runs: list[Run]) -> Run:
    """The run most like the others: a program's picture, a real one, not an average of shifted curves."""
    if len(runs) <= 2:
        return runs[-1]
    best, best_sum = runs[-1], math.inf
    for candidate in runs:
        total = sum(
            shape_distance(candidate.profile, other.profile)
            for other in runs
            if other is not candidate
        )
        if total < best_sum:
            best, best_sum = candidate, total
    return best


def build_templates(
    runs: list[Run], programs: dict[str, dict[str, Any]], kind: str
) -> list[Template]:
    """Each program with runs, as its typical run."""
    templates = []
    for program_id, meta in programs.items():
        members = [run for run in runs if run.program == program_id][-TEMPLATE_RUNS:]
        if not members:
            continue
        typical = medoid(members)
        minutes = statistics.median(run.minutes for run in members)
        templates.append(
            Template(
                id=program_id,
                number=int(meta.get("number") or 0),
                name=str(meta.get("name") or ""),
                count=sum(1 for run in runs if run.program == program_id),
                minutes=minutes,
                energy_wh=statistics.median(run.energy_wh for run in members),
                profile=typical.profile,
                phases=phases_of(typical.profile, kind),
            )
        )
    templates.sort(key=lambda template: template.number)
    return templates


def assign(
    run: Run, runs: list[Run], programs: dict[str, dict[str, Any]], kind: str
) -> str:
    """The program a finished run belongs to; a new one where it is like none.

    Compared with each program's typical run, and joined to the closest.
    Programs come numbered as they are first seen; their names are the
    owner's to give.
    """
    best: tuple[float, str] | None = None
    for template in build_templates(runs, programs, kind):
        typical = Run(0, template.minutes * 60, template.energy_wh, template.profile)
        distance = alike(run, typical)
        if distance is not None and (best is None or distance < best[0]):
            best = (distance, template.id)
    if best:
        return best[1]
    number = (
        max((int(meta.get("number") or 0) for meta in programs.values()), default=0) + 1
    )
    program_id = f"p{number}"
    while program_id in programs:
        number += 1
        program_id = f"p{number}"
    programs[program_id] = {"number": number, "name": ""}
    return program_id


# --- Phases -----------------------------------------------------------------

HEATING_W: Final = 800.0
DRYING_W: Final = 35.0


def _blocks(profile: list[float], threshold: float) -> list[tuple[int, int]]:
    """Stretches of minutes above a power, a minute or two's gap closed."""
    blocks: list[list[int]] = []
    for index, value in enumerate(profile):
        if value > threshold:
            if blocks and index - blocks[-1][1] <= 2:
                blocks[-1][1] = index + 1
            else:
                blocks.append([index, index + 1])
    return [(start, end) for start, end in blocks if end - start >= 2]


def phases_of(profile: list[float], kind: str) -> list[tuple[float, float, str]]:
    """A dishwasher's run in its phases, by where it heats.

    Before the first heating it pre-washes with cold water; from it to the
    last heating it cleans; the last heating is the hot rinse; then it dries
    -- a fan, a few dozen watts, to the end. Washers and dryers are not told
    apart this way and get none.
    """
    if kind != "dishwasher" or not profile:
        return []
    end = float(len(profile))
    heats = _blocks(profile, HEATING_W)
    if not heats:
        return [(0.0, end, "wash")]
    last_heat_end = heats[-1][1]
    drying = next(
        (
            index
            for index in range(last_heat_end, len(profile))
            if all(value < DRYING_W for value in profile[index:])
        ),
        len(profile),
    )
    phases: list[tuple[float, float, str]] = []
    first = heats[0][0]
    if first >= 2:
        phases.append((0.0, float(first), "prewash"))
    if len(heats) >= 2:
        rinse_start = heats[-1][0]
        phases.append((float(first), float(rinse_start), "wash"))
        phases.append((float(rinse_start), float(drying), "rinse"))
    else:
        phases.append((float(first), float(drying), "wash"))
    if drying < len(profile):
        phases.append((float(drying), end, "drying"))
    return [phase for phase in phases if phase[1] > phase[0]]


def phase_at(phases: list[tuple[float, float, str]], minute: float) -> str | None:
    for start, end, key in phases:
        if start <= minute < end:
            return key
    return phases[-1][2] if phases and minute >= phases[-1][1] else None


# --- The run under way ------------------------------------------------------


@dataclass
class Guess:
    """What the run under way most likely is."""

    program: Template | None
    elapsed_min: float
    # Where in the program's typical run the machine is, which can be ahead
    # of or behind the clock by the few minutes a run starts sooner or later.
    position_min: float
    remaining_min: float | None
    confidence: float
    phase: str | None


MAX_SHIFT: Final = 6
# Past this, a run is none of the programs learned. A run of a known program
# lies within a tenth or two of it; another program, once it heats or spins
# where this one does not, far beyond.
UNLIKE: Final = 0.6


def _distance(current: list[float], template: list[float], shift: int) -> float:
    """How unlike the run so far is to a program's start, read `shift` minutes on."""
    total = 0.0
    for index, value in enumerate(current):
        at = index + shift
        expected = template[at] if 0 <= at < len(template) else 0.0
        total += abs(value - expected)
    scale = max(
        20.0,
        (
            statistics.fmean(current)
            + statistics.fmean(template[: len(current)] or [0.0])
        )
        / 2,
    )
    return total / len(current) / scale


def guess(
    profile: list[float],
    elapsed_s: float,
    templates: list[Template],
    kind: str = "dishwasher",
) -> Guess:
    """The program the run under way is, by its power so far.

    Each learned program's typical run is laid over the minutes run so far,
    shifted a few minutes either way, and the closest wins. In the first
    minutes, before anything tells programs apart, the most used one is
    taken. A run longer than a program by far is not that program.
    """
    elapsed = elapsed_s / 60
    if not templates:
        return Guess(None, elapsed, elapsed, None, 0.0, None)
    # Whole minutes only: the one under way is still filling.
    whole = list(profile[: int(elapsed)])
    scored: list[tuple[float, int, Template]] = []
    for template in templates:
        if len(whole) < 3:
            distance, shift = 0.0, 0
        else:
            distance, shift = min(
                (_distance(whole, template.profile, s), s)
                for s in range(-MAX_SHIFT, MAX_SHIFT + 1)
            )
        if elapsed > template.minutes + 15:
            distance += 1.0
        # Between equals, the program used most.
        distance -= 0.01 * min(template.count, 10)
        scored.append((distance, shift, template))
    scored.sort(key=lambda item: item[0])
    distance, shift, best = scored[0]
    if len(whole) >= 10 and distance > UNLIKE:
        # Like none of them: a program not seen yet, learned once it is done.
        return Guess(None, elapsed, elapsed, None, 0.0, None)
    position = elapsed + shift
    remaining = max(0.0, best.minutes - position)
    if len(whole) < 3:
        confidence = 0.3 if len(templates) == 1 else 0.15
    else:
        confidence = max(0.0, min(1.0, 1 - distance / 0.6))
        if len(scored) > 1:
            margin = scored[1][0] - distance
            confidence *= min(1.0, 0.5 + margin)
    return Guess(
        best,
        elapsed,
        position,
        remaining,
        round(confidence, 2),
        phase_at(best.phases, position),
    )
