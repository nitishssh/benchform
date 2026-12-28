"""First-draft lower shell for a Beoplay A1 (1st gen), in mm, Z up, open side up.

NOT MEASURED. X/Y positions were read off one photo of the open speaker, scaled by
an assumed 133 mm rim diameter. Heights, wall and hole sizes are guesses.
Print fit_template first, correct the values, and only then print lower_shell.
The view is into the open shell with the button side at the top (+Y).
"""

import math

import cadquery as cq

title = "Beoplay A1 Gen 1 lower shell (unmeasured draft)"

# Photo pixels: rim centre and rim diameter, as read from the image.
_CENTRE = (752.0, 1138.0)
_RIM_PX = 1212.0
_POSTS_PX = [(440, 690), (840, 600), (493, 1628), (905, 1670)]  # housing screws
_MAYBE_POST_PX = (1305, 1100)  # broken area behind the battery, may not be a post
_BOARD_PX = [(555, 677), (435, 1530), (920, 978), (935, 1232)]  # board and bracket screws
_BUTTONS_PX = [(738, 610), (925, 640), (1090, 730)]

# key: (label, default, lower, upper, increment)
params = {
    "part": ("Part to make (0 template, 1 shell)", 0.0, 0.0, 1.0, 1.0),
    "rim_diameter": ("Rim outside diameter", 133.0, 120.0, 140.0, 0.1),
    "photo_scale": ("Hole position scale", 1.0, 0.9, 1.1, 0.005),
    "shell_height": ("Shell height", 24.0, 14.0, 36.0, 0.5),
    "flat_diameter": ("Flat underside diameter", 90.0, 60.0, 110.0, 1.0),
    "wall": ("Wall thickness", 2.4, 1.6, 4.0, 0.2),
    "post_diameter": ("Housing post diameter", 5.6, 4.5, 8.0, 0.1),
    "post_bore": ("Housing post pilot hole", 2.2, 1.2, 3.5, 0.1),
    "post_drop": ("Post top below rim", 3.0, 0.0, 15.0, 0.5),
    "board_post_height": ("Board support height above floor", 8.0, 3.0, 20.0, 0.5),
    "board_bore": ("Board screw pilot hole", 1.8, 1.0, 3.0, 0.1),
    "button_width": ("Button opening width", 9.0, 3.0, 16.0, 0.5),
    "button_height": ("Button opening height", 4.0, 2.0, 9.0, 0.5),
    "button_drop": ("Button centre below rim", 6.0, 3.0, 16.0, 0.5),
}

steps = [
    "With part at 0, print fit_template flat and lay it on the open speaker, notches at the buttons.",
    "Correct the rim diameter and hole positions until every hole lines up.",
    "Measure the heights, port and strap openings, then update the shell.",
    "Set part to 1 and print lower_shell with its flat underside on the bed and supports outside the curve.",
]


def _xy(point, p):
    k = p["rim_diameter"] / _RIM_PX * p["photo_scale"]
    return ((point[0] - _CENTRE[0]) * k, (_CENTRE[1] - point[1]) * k)


def _arc_radius(run, rise):
    return (run * run + rise * rise) / (2 * rise)


def _bowl(flat_r, rim_r, z0, curve_top, top):
    # Arc tangent to the floor, so nothing dips below the flat underside.
    radius = _arc_radius(rim_r - flat_r, curve_top - z0)
    half = math.asin((rim_r - flat_r) / radius) / 2
    mid = (flat_r + radius * math.sin(half), z0 + radius * (1 - math.cos(half)))
    return (
        cq.Workplane("XZ")
        .moveTo(0, z0)
        .lineTo(flat_r, z0)
        .threePointArc(mid, (rim_r, curve_top))
        .lineTo(rim_r, top)
        .lineTo(0, top)
        .close()
        .revolve(360, (0, 0, 0), (0, 1, 0))
    )


def _rod(xy, d, z0, z1):
    return cq.Workplane("XY").circle(d / 2).extrude(z1 - z0).translate((xy[0], xy[1], z0))


def build(p):
    r, h, t = p["rim_diameter"] / 2, p["shell_height"], p["wall"]
    run = r - p["flat_diameter"] / 2
    curve_top = min(h - min(8.0, h / 3), run)
    arc = _arc_radius(run, curve_top)
    outer = _bowl(p["flat_diameter"] / 2, r, 0.0, curve_top, h)
    shell = outer.cut(_bowl(p["flat_diameter"] / 2, r - t, t, curve_top, h + 1))

    posts = [_xy(q, p) for q in _POSTS_PX]
    boards = [_xy(q, p) for q in _BOARD_PX]
    post_top, board_top = h - p["post_drop"], t + p["board_post_height"]
    for xys, d, bore, top in (
        (posts, p["post_diameter"], p["post_bore"], post_top),
        (boards, p["post_diameter"], p["board_bore"], board_top),
    ):
        for xy in xys:
            shell = shell.union(_rod(xy, d, 0.0, top).intersect(outer))
        for xy in xys:
            # Blind holes: stop 8 mm down, or where the curved wall would get thin.
            radius = math.hypot(*xy) + bore / 2 + t
            u = min(run, max(0.0, radius - (r - run)))
            skin = arc - math.sqrt(arc * arc - u * u) + t
            bottom = max(top - 8.0, skin)
            if top - bottom < 3.0:
                raise ValueError("A screw hole would be under 3 mm deep: raise that post.")
            shell = shell.cut(_rod(xy, bore, bottom, top + 1))

    angles = [math.degrees(math.atan2(y, x)) for x, y in (_xy(q, p) for q in _BUTTONS_PX)]
    for a in angles:
        slot = (
            cq.Workplane("XY")
            .box(t * 2 + 2, p["button_width"], p["button_height"])
            .translate((r - t / 2, 0, h - p["button_drop"]))
            .rotate((0, 0, 0), (0, 0, 1), a)
        )
        shell = shell.cut(slot)

    # Flat gauge: outer edge = rim, holes = screws, edge notches = buttons.
    gauge = cq.Workplane("XY").circle(r).circle(r - 19).extrude(1.6)
    for xy in posts + [_xy(_MAYBE_POST_PX, p)]:
        gauge = gauge.cut(_rod(xy, p["post_diameter"] + 0.4, -1, 3))
    for xy in boards[:2]:
        gauge = gauge.cut(_rod(xy, 5.0, -1, 3))
    for a in angles:
        notch = cq.Workplane("XY").box(3, 1.6, 6).translate((r, 0, 0))
        gauge = gauge.cut(notch.rotate((0, 0, 0), (0, 0, 1), a))

    # Both are too wide to share a 256 mm bed, so build one at a time.
    if p["part"] < 0.5:
        return [("fit_template", "Fit template", gauge.val(), "#ef7d32", "print")]
    return [("lower_shell", "Lower shell", shell.val(), "#3b4047", "print")]
