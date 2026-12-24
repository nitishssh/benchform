"""Proposes the next design of an automatic search, from nothing but the designs measured so far.

It fits smooth surfaces through the goal's measure and through the margins to the limits, then picks a design near the
best one that should pass and win. That needs far fewer designs than trying sizes at random. Standard library only.
"""

from __future__ import annotations

import math
import random
from collections.abc import Callable
from typing import Any

NEAREST = 60  # designs around the best one that the surfaces go through
CANDIDATES = 400


def grid(low: float, high: float, step: float, anchor: float) -> list[float]:
    """Return the sizes from low to high that the studio's slider can reach."""
    first = math.ceil((low - anchor) / step - 1e-9)
    last = math.floor((high - anchor) / step + 1e-9)
    return [round(anchor + i * step, 6) for i in range(first, last + 1)] or [low]


def _surface(points: list[list[float]], values: list[float]) -> Callable[[list[float]], float]:
    """Fit a cubic radial basis surface with a linear part through the points."""
    n, size = len(points), len(points) + len(points[0]) + 1
    rows = []
    for i, point in enumerate(points):
        rows.append([math.dist(point, other) ** 3 for other in points] + [1.0, *point, values[i]])
        rows[i][i] -= 1e-6  # points on a line would leave the linear part open
    for j in range(size - n):
        rows.append([([1.0, *point])[j] for point in points] + [0.0] * (size - n + 1))
        rows[n + j][n + j] += 1e-6
    for i in range(size):
        pivot = max(range(i, size), key=lambda r: abs(rows[r][i]))
        rows[i], rows[pivot] = rows[pivot], rows[i]
        head = rows[i]
        if abs(head[i]) < 1e-14:
            continue
        for r in range(i + 1, size):
            factor = rows[r][i] / head[i]
            if factor:
                rows[r] = [0.0] * (i + 1) + [a - factor * b for a, b in zip(rows[r][i + 1 :], head[i + 1 :])]
    weights = [0.0] * size
    for i in reversed(range(size)):
        rest = rows[i][size] - sum(rows[i][j] * weights[j] for j in range(i + 1, size))
        weights[i] = rest / rows[i][i] if abs(rows[i][i]) > 1e-14 else 0.0
    return lambda x: (
        sum(w * math.dist(x, point) ** 3 for w, point in zip(weights, points))
        + weights[n]
        + sum(w * a for w, a in zip(weights[n + 1 :], x))
    )


def propose(
    sizes: dict[str, list[float]],
    base: dict[str, float],
    tried: list[dict[str, Any]],
    is_taken: Callable[[dict[str, float]], bool],
    measure: str,
    lower: bool,
) -> dict[str, float] | None:
    """Return the next design to measure, or None when every design is taken.

    sizes are the values each dimension may have. base has the best design so far and every dimension that stays.
    tried are the measured designs with params, values, margins and problems.
    """
    keys = [key for key in sizes if len(sizes[key]) > 1]
    if not keys:
        return None if is_taken(base) else dict(base)
    rng = random.Random(len(tried) * 7919 + sum(map(ord, "".join(keys))))
    spans = {key: sizes[key][-1] - sizes[key][0] for key in keys}

    def at(params: dict[str, float]) -> list[float]:
        return [(params[key] - sizes[key][0]) / spans[key] for key in keys]

    def snapped(point: list[float]) -> dict[str, float]:
        picked = {}
        for key, x in zip(keys, point):
            options = sizes[key]
            picked[key] = options[min(len(options) - 1, max(0, round(x * (len(options) - 1))))]
        return {**base, **picked}

    center = at(base)
    fresh: dict[tuple[float, ...], dict[str, float]] = {}

    def offer(params: dict[str, float]) -> None:
        point = tuple(at(params))
        if point not in fresh and not is_taken(params):
            fresh[point] = params

    explore = len(tried) < 2 * len(keys) + 2  # first look around, half of the time close to the best design
    for i in range(CANDIDATES):
        if i % 10 == 0 or (explore and len(tried) % 2):
            offer(snapped([rng.random() for _ in keys]))
            continue
        reach = rng.choice((0.3, 0.12, 0.05, 0.02))
        point = list(center)
        moved = [j for j in range(len(keys)) if rng.random() < max(1.5 / len(keys), 0.35)] or [rng.randrange(len(keys))]
        for j in moved:
            smallest = 1.0 / (len(sizes[keys[j]]) - 1)
            shift = rng.gauss(0, reach)
            point[j] += shift if abs(shift) > smallest else math.copysign(smallest, shift)
        offer(snapped(point))
    if not fresh:  # nearly everything around is taken: walk through all that is left
        total = math.prod(len(sizes[key]) for key in keys)
        for i in range(min(total, 200_000)):
            picked = {}
            for key in keys:
                i, digit = divmod(i, len(sizes[key]))
                picked[key] = sizes[key][digit]
            if not is_taken({**base, **picked}):
                return {**base, **picked}
        return None

    seen = [(at(design["params"]), design) for design in tried if all(key in design["params"] for key in keys)]
    points = [point for point, _design in seen]

    def spacing(point: tuple[float, ...]) -> float:
        return min((math.dist(point, other) for other in points), default=1.0)

    if explore:
        return fresh[max(fresh, key=spacing)] if len(tried) % 2 else fresh[rng.choice(list(fresh))]

    seen.sort(key=lambda item: math.dist(item[0], center))

    def fit(pick: Callable[[dict[str, Any]], float | None]) -> Callable[[list[float]], float] | None:
        known = [(point, pick(design)) for point, design in seen]
        known = [(point, value) for point, value in known if value is not None][:NEAREST]
        return _surface([p for p, _ in known], [v for _, v in known]) if len(known) > len(keys) + 1 else None

    # A margin that never gets small needs no surface. A failure without any margin is a surface of its own.
    margins: dict[str, float] = {}
    for _point, design in seen:
        for key, margin in design["margins"].items():
            margins[key] = min(margin, margins.get(key, math.inf))
    limits = [
        fit(lambda design, key=key: max(-60.0, min(60.0, design["margins"][key])) if key in design["margins"] else None)
        for key, margin in margins.items()
        if margin < 20.0
    ]
    odd = [bool(d["problems"]) and all(m >= 0 for m in d["margins"].values()) for _p, d in seen]
    if any(odd):
        limits.append(
            fit(lambda design: -30.0 if design["problems"] and all(m >= 0 for m in design["margins"].values()) else 30.0)
        )
    limits = [limit for limit in limits if limit]
    value = fit(lambda design: design["values"].get(measure)) or fit(lambda design: design["values"].get("volumeCm3"))

    rated = []
    for point in fresh:
        broken = sum(max(0.0, -limit(point)) for limit in limits)
        rated.append((broken, (value(point) if value else 0.0) * (1 if lower else -1), spacing(point), point))
    passing = [entry for entry in rated if entry[0] <= 0.5] or sorted(rated)[: max(1, len(rated) // 10)]
    low, high = min(e[1] for e in passing), max(e[1] for e in passing)
    far = max(e[2] for e in passing)
    weight = (0.95, 0.8, 0.95, 0.5)[len(tried) % 4]  # now and then look where nothing is known yet
    return fresh[
        min(
            passing,
            key=lambda e: weight * (e[1] - low) / ((high - low) or 1.0) + (1 - weight) * (1 - e[2] / (far or 1.0)),
        )[3]
    ]
