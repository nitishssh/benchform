"""Parametric multi-part 3D-printable Penguin figurine in mm (Z up, front faces -Y)."""

import math
import cadquery as cq

title = "Arctic Penguin"

# key: (label, default, lower, upper, increment)
params = {
    "height": ("Total height", 85.0, 55.0, 140.0, 1.0),
    "chubbiness": ("Body plumpness", 1.0, 0.8, 1.3, 0.05),
    "head_scale": ("Head size ratio", 1.0, 0.8, 1.25, 0.05),
    "beak_length": ("Beak length", 11.0, 6.0, 18.0, 0.5),
    "wing_angle": ("Flipper flare (°)", 22.0, 8.0, 48.0, 1.0),
    "clearance": ("Joint clearance", 0.35, 0.15, 0.8, 0.05),
}

steps = [
    "Print all parts on the PEI build plate (feet, belly, cheeks, and bowtie sit flat with zero supports).",
    "Seat the charcoal torso onto the orange webbed feet alignment boss.",
    "Press the white belly shield, flared flippers, and red bowtie into place on the torso.",
    "Assemble the white cheek mask, glossy eyes, and orange beak onto the head, then insert the head peg into the neck socket to test ±40° rotation.",
]

assembly = [
    {
        "title": "Place webbed feet base",
        "description": "Set the orange webbed feet base flat on your workbench with the toes pointing forward.",
        "parts": ["feet"],
    },
    {
        "title": "Seat penguin torso",
        "description": "Align the torso base recess over the central feet boss and press firmly until flush.",
        "parts": ["body"],
    },
    {
        "title": "Snap in white belly",
        "description": "Seat the flat-backed white belly shield onto the front chest pocket.",
        "parts": ["belly"],
    },
    {
        "title": "Attach flippers",
        "description": "Mount the left and right tapered flippers along the torso shoulders.",
        "parts": ["left_wing", "right_wing"],
    },
    {
        "title": "Add red bowtie",
        "description": "Position the red bowtie centered at the front neck collar.",
        "parts": ["bowtie"],
    },
    {
        "title": "Mount swiveling head & face",
        "description": "Insert the head pivot peg into the torso neck bore, then seat the cheek mask, eyes, and orange beak.",
        "parts": ["head", "cheeks", "beak", "left_eye", "right_eye"],
    },
    {
        "title": "Complete penguin & test head turn",
        "description": "Verify smooth ±40° head rotation on the neck pivot and check all trim clearances.",
        "parts": [],
    },
]

joint = dict(
    name="Head turn",
    limit=40,
    moving=["head", "cheeks", "beak", "left_eye", "right_eye"],
    inertia=0.00014,
    damping=0.0035,
    torque=0.025,
)


def _ellipse_poly(rx: float, ry: float, n: int = 28) -> list[tuple[float, float]]:
    return [
        (rx * math.cos(2 * math.pi * i / n), ry * math.sin(2 * math.pi * i / n))
        for i in range(n)
    ]


def _foot_half(s: float, chub: float, sign: float) -> cq.Workplane:
    """Build one smooth webbed penguin foot pointing toward -Y."""
    h = 4.8 * s
    outline = [
        (-4.6 * s, 2.8 * s),
        (-7.6 * s, -8.8 * s),
        (-3.6 * s, -11.4 * s),
        (0.0, -12.8 * s),
        (3.6 * s, -11.4 * s),
        (7.6 * s, -8.8 * s),
        (4.6 * s, 2.8 * s),
    ]
    foot = (
        cq.Workplane("XY")
        .polyline(outline)
        .close()
        .extrude(h)
        .edges("|Z")
        .fillet(1.6 * s)
        .edges(">Z")
        .fillet(0.9 * s)
    )
    foot = foot.rotate((0, 0, 0), (0, 0, 1), -sign * 20.0)
    return foot.translate((sign * 9.8 * s * chub, -3.5 * s * chub, 0.0))


def _flipper(s: float, body_rx: float, body_z0: float, body_h: float, wing_deg: float, sign: float) -> cq.Workplane:
    """Build one sculpted tapered penguin flipper using a watertight ruled polygon loft."""
    length = 30.0 * s
    top_pts = _ellipse_poly(3.4 * s, 7.0 * s, 24)
    mid_pts = _ellipse_poly(2.8 * s, 8.6 * s, 24)
    tip_pts = _ellipse_poly(1.2 * s, 3.4 * s, 24)
    upper = (
        cq.Workplane("XY")
        .polyline(top_pts)
        .close()
        .workplane(offset=-length * 0.45)
        .center(sign * 1.8 * s, -0.6 * s)
        .polyline(mid_pts)
        .close()
        .loft(ruled=True)
    )
    lower = (
        cq.Workplane("XY")
        .workplane(offset=-length * 0.45)
        .center(sign * 1.8 * s, -0.6 * s)
        .polyline(mid_pts)
        .close()
        .workplane(offset=-length * 0.55)
        .center(sign * 1.4 * s, -1.2 * s)
        .polyline(tip_pts)
        .close()
        .loft(ruled=True)
    )
    wing = upper.union(lower)
    wing = wing.rotate((0, 0, 0), (0, 1, 0), -sign * wing_deg)
    wing = wing.rotate((0, 0, 0), (0, 0, 1), sign * 8.0)
    return wing.translate((sign * (body_rx * 0.80), -0.8 * s, body_z0 + body_h * 0.76))


def _eye_dome(r: float) -> cq.Workplane:
    """Watertight glossy eye pill using filleted cylinder (avoids sphere pole artifacts)."""
    return (
        cq.Workplane("XZ")
        .circle(r)
        .extrude(r * 1.75)
        .edges()
        .fillet(r * 0.72)
    )


def build(p: dict[str, float]):
    H = p["height"]
    chub = p["chubbiness"]
    hs = p["head_scale"]
    beak_len = p["beak_length"]
    wing_deg = p["wing_angle"]
    clr = p["clearance"]

    s = H / 85.0
    feet_h = 4.8 * s
    body_rx = 22.0 * s * chub
    body_h = 48.0 * s
    body_z0 = feet_h
    body_z1 = body_z0 + body_h
    head_r = 16.6 * s * hs
    neck_r = min(body_rx * 0.55, head_r * 0.80)
    head_h = head_r * 1.78
    head_z0 = body_z1 + 0.35
    head_cz = head_z0 + head_h * 0.48

    # 1. Webbed feet base (single watertight solid with recessed sole & alignment boss)
    left_foot = _foot_half(s, chub, -1.0)
    right_foot = _foot_half(s, chub, 1.0)
    sole = cq.Workplane("XY").ellipse(12.8 * s * chub, 7.6 * s * chub).extrude(feet_h * 0.82)
    boss = cq.Workplane("XY").circle(8.0 * s).extrude(feet_h + 3.2 * s)
    feet = left_foot.union(right_foot).union(sole).union(boss)

    # 2. Plump penguin torso via smooth 3-point arc revolve + cute tail + mounting sockets
    body = (
        cq.Workplane("XZ")
        .moveTo(0.0, body_z0)
        .lineTo(body_rx * 0.68, body_z0)
        .threePointArc((body_rx, body_z0 + body_h * 0.42), (neck_r, body_z1))
        .lineTo(0.0, body_z1)
        .close()
        .revolve(360, (0, 0, 0), (0, 1, 0))
    )
    # Cute tapered rear tail (+Y)
    tail = (
        cq.Workplane("XZ")
        .center(0, body_z0 + 8.5 * s)
        .polyline(_ellipse_poly(5.6 * s, 3.8 * s, 20))
        .close()
        .workplane(offset=-10.5 * s)
        .center(0, 2.2 * s)
        .polyline(_ellipse_poly(1.5 * s, 1.1 * s, 20))
        .close()
        .loft(ruled=True)
        .translate((0, body_rx * 0.68, 0))
    )
    body = body.union(tail)

    peg_r = 5.0 * s
    body = body.cut(cq.Workplane("XY").circle(8.0 * s + clr).extrude(3.6 * s).translate((0, 0, body_z0 - 0.1)))
    body = body.cut(cq.Workplane("XY").circle(peg_r + clr).extrude(8.2 * s).translate((0, 0, body_z1 - 8.0 * s)))

    # 3. White belly patch (smooth pillowy front shield with flat back for support-free printing)
    belly_depth = 6.4 * s * chub
    belly_y_back = -body_rx * 0.72
    belly = (
        cq.Workplane("XZ")
        .center(0, body_z0 + body_h * 0.44)
        .ellipse(body_rx * 0.62, body_h * 0.41)
        .extrude(belly_depth)
        .edges("<Y")
        .fillet(belly_depth * 0.62)
        .translate((0, belly_y_back, 0))
    )
    # Flat-backed chest pocket in torso so belly seats cleanly with zero overlap
    belly_pocket = (
        cq.Workplane("XZ")
        .center(0, body_z0 + body_h * 0.44)
        .ellipse(body_rx * 0.62 + clr * 0.5, body_h * 0.41 + clr * 0.5)
        .extrude(belly_depth + 4.0)
        .translate((0, belly_y_back, 0))
    )
    body = body.cut(belly_pocket)

    # 4. Left & right sculpted flippers
    left_wing = _flipper(s, body_rx, body_z0, body_h, wing_deg, -1.0)
    right_wing = _flipper(s, body_rx, body_z0, body_h, wing_deg, 1.0)

    # 5. Cute red bowtie at front collar
    bow_z = body_z1 - 2.4 * s
    bow_y = -neck_r * 0.96
    bow_l = (
        cq.Workplane("XZ")
        .polyline([(0, 0), (-7.2 * s, 3.6 * s), (-7.2 * s, -3.6 * s)])
        .close()
        .extrude(3.2 * s)
        .edges("|Y")
        .fillet(0.9 * s)
    )
    bow_r = (
        cq.Workplane("XZ")
        .polyline([(0, 0), (7.2 * s, 3.6 * s), (7.2 * s, -3.6 * s)])
        .close()
        .extrude(3.2 * s)
        .edges("|Y")
        .fillet(0.9 * s)
    )
    bow_knot = cq.Workplane("XZ").circle(2.1 * s).extrude(3.8 * s)
    bowtie = bow_l.union(bow_r).union(bow_knot).translate((0, bow_y, bow_z))

    # 6. Swiveling head via smooth 3-point arc revolve + coaxial neck pivot peg
    head = (
        cq.Workplane("XZ")
        .moveTo(0.0, head_z0)
        .lineTo(neck_r * 0.90, head_z0)
        .threePointArc((head_r, head_z0 + head_h * 0.46), (head_r * 0.28, head_z0 + head_h))
        .lineTo(0.0, head_z0 + head_h)
        .close()
        .revolve(360, (0, 0, 0), (0, 1, 0))
        .edges(">Z")
        .fillet(head_r * 0.24)
    )
    peg = cq.Workplane("XY").circle(peg_r).extrude(7.4 * s).translate((0, 0, body_z1 - 7.0 * s))
    head = head.union(peg)

    # 7. White face/cheek mask (nested cleanly into front curvature of the head)
    cheek_depth = 5.4 * s * hs
    cheek_y_back = -head_r * 0.63
    cheek_z = head_cz - 1.0 * s * hs
    cheeks = (
        cq.Workplane("XZ")
        .center(0, cheek_z)
        .ellipse(head_r * 0.68, head_r * 0.50)
        .extrude(cheek_depth)
        .edges("<Y")
        .fillet(cheek_depth * 0.58)
        .translate((0, cheek_y_back, 0))
    )

    # 8. Tapered orange penguin beak pointing toward -Y
    beak_y0 = cheek_y_back - cheek_depth * 0.48
    beak_z = head_cz - 2.3 * s * hs
    beak = (
        cq.Workplane("XZ")
        .center(0, beak_z)
        .polyline(_ellipse_poly(4.5 * s * hs, 3.0 * s * hs, 24))
        .close()
        .workplane(offset=beak_len * 0.58)
        .center(0, -0.6 * s)
        .polyline(_ellipse_poly(2.6 * s * hs, 1.8 * s * hs, 24))
        .close()
        .loft(ruled=True)
    )
    beak_front = (
        cq.Workplane("XZ")
        .workplane(offset=beak_len * 0.58)
        .center(0, beak_z - 0.6 * s)
        .polyline(_ellipse_poly(2.6 * s * hs, 1.8 * s * hs, 24))
        .close()
        .workplane(offset=beak_len * 0.42)
        .center(0, -1.0 * s)
        .polyline(_ellipse_poly(0.8 * s * hs, 0.55 * s * hs, 24))
        .close()
        .loft(ruled=True)
    )
    beak = beak.union(beak_front).translate((0, beak_y0, 0))

    # 9. Glossy black left & right eye domes
    eye_r = 2.1 * s * hs
    eye_x = head_r * 0.35
    eye_y = cheek_y_back - cheek_depth * 0.54
    eye_z = head_cz + 2.0 * s * hs
    left_eye = _eye_dome(eye_r).translate((-eye_x, eye_y, eye_z))
    right_eye = _eye_dome(eye_r).translate((eye_x, eye_y, eye_z))

    return [
        ("feet", "Webbed feet base", feet.val(), "#ee8b2e", "print"),
        ("body", "Penguin torso", body.val(), "#232a34", "print"),
        ("belly", "White belly", belly.val(), "#f3f4f6", "print"),
        ("left_wing", "Left flipper", left_wing.val(), "#2d3744", "print"),
        ("right_wing", "Right flipper", right_wing.val(), "#2d3744", "print"),
        ("bowtie", "Red bowtie", bowtie.val(), "#d94336", "print"),
        ("head", "Swiveling head", head.val(), "#232a34", "print"),
        ("cheeks", "White cheek mask", cheeks.val(), "#f3f4f6", "print"),
        ("beak", "Orange beak", beak.val(), "#f08024", "print"),
        ("left_eye", "Left eye", left_eye.val(), "#12161d", "print"),
        ("right_eye", "Right eye", right_eye.val(), "#12161d", "print"),
    ]
