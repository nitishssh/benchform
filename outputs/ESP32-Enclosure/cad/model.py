"""Parametric 2-piece ESP32-S3 carrier enclosure driven by rig.json PCB specs (mm, Z up)."""

import cadquery as cq

title = "ESP32-S3 Carrier Enclosure"

# Read cross-domain PCB parameters injected from rig.json (with safe fallback)
_PCB = (globals().get("RIG") or {}).get("pcb") or {}
_BOARD = _PCB.get("boardOutlineMm") or [52.0, 28.0]
_HOLES = _PCB.get("mountingHolesMm") or [[-22.5, -10.5], [22.5, -10.5], [-22.5, 10.5], [22.5, 10.5]]
_PCB_T = float(_PCB.get("thicknessMm", 1.6))
_STANDOFF_H = float(_PCB.get("standoffHeightMm", 4.0))

# key: (label, default, lower, upper, increment)
params = {
    "wall": ("Wall thickness", 2.4, 1.6, 4.0, 0.2),
    "clearance": ("PCB side clearance", 1.0, 0.4, 2.5, 0.1),
    "inner_height": ("Internal cavity height", 14.0, 10.0, 24.0, 0.5),
    "lid_height": ("Lid skirt height", 3.6, 2.2, 6.0, 0.2),
    "usb_width": ("USB-C cutout width", 12.2, 10.5, 16.0, 0.2),
    "usb_height": ("USB-C cutout height", 6.2, 5.0, 9.0, 0.2),
}

steps = [
    "Print the bottom housing and snap-on lid flat on the PEI plate (PETG recommended).",
    "Drop the ESP32-S3 carrier PCB onto the four M2.5 standoffs with the USB-C port facing the front cutout.",
    "Fasten the PCB with four M2.5 × 5 mm screws, then seat the orange top lid flush onto the enclosure rim.",
]

assembly = [
    {
        "title": "Place bottom housing",
        "description": "Set the printed bottom shell flat on the bench with the USB-C slot facing forward.",
        "parts": ["bottom_shell"],
    },
    {
        "title": "Mount ESP32-S3 carrier PCB",
        "description": "Align the four PCB mounting holes over the integral standoffs and seat the board flat.",
        "parts": ["pcb_board"],
    },
    {
        "title": "Snap on top lid",
        "description": "Seat the vented orange lid over the housing rim while verifying clearance above the RF shield.",
        "parts": ["top_lid"],
    },
    {
        "title": "Complete enclosure check",
        "description": "Confirm unobstructed USB-C plug insertion and clean lid seating around all four walls.",
        "parts": [],
    },
]


def pcb_placement(p: dict[str, float]) -> dict[str, list[float]]:
    """Return dynamic world-space PCB placement so derived keep-outs track wall thickness edits."""
    return {
        "originMm": [0.0, 0.0, round(float(p["wall"]) + _STANDOFF_H + 0.25, 4)],
        "rotationDeg": [0.0, 0.0, 0.0],
    }


# The lid prints with its flat outer face on the bed.
print_rotation = {"top_lid": [180, 0, 0]}


def build(p: dict[str, float]):
    wall = p["wall"]
    clr = p["clearance"]
    cavity_h = p["inner_height"]
    lid_h = p["lid_height"]
    usb_w = p["usb_width"]
    usb_h = p["usb_height"]

    bw, bd = float(_BOARD[0]), float(_BOARD[1])
    floor_t = wall
    in_w = bw + 2.0 * clr
    in_d = bd + 2.0 * clr
    out_w = in_w + 2.0 * wall
    out_d = in_d + 2.0 * wall
    base_h = floor_t + cavity_h
    pcb_z = floor_t + _STANDOFF_H + 0.25  # +0.25 mm clearance above standoff tops

    if usb_w >= in_w - 4.0:
        raise ValueError("USB-C cutout width exceeds available front wall span.")

    # 1. Bottom enclosure shell (watertight box with cavity, standoffs, and USB-C cutout)
    outer = (
        cq.Workplane("XY")
        .box(out_w, out_d, base_h, centered=(True, True, False))
        .edges("|Z")
        .fillet(3.0)
    )
    cavity = (
        cq.Workplane("XY")
        .box(in_w, in_d, cavity_h + 1.0, centered=(True, True, False))
        .edges("|Z")
        .fillet(1.4)
        .translate((0, 0, floor_t))
    )
    bottom = outer.cut(cavity)

    # Integral M2.5 standoffs placed directly from rig.json pcb.mountingHolesMm
    for hx, hy in _HOLES:
        post = (
            cq.Workplane("XY")
            .circle(2.8)
            .extrude(_STANDOFF_H)
            .translate((float(hx), float(hy), floor_t))
        )
        bore = (
            cq.Workplane("XY")
            .circle(1.15)
            .extrude(_STANDOFF_H + 0.6)
            .translate((float(hx), float(hy), floor_t + 0.4))
        )
        bottom = bottom.union(post).cut(bore)

    # Front (-Y) USB-C cutout clearing the rig.json usb_c_port keep-out zone
    usb_z0 = pcb_z + _PCB_T - 1.2
    usb_slot = (
        cq.Workplane("XY")
        .box(usb_w, wall + 4.0, usb_h, centered=(True, True, False))
        .translate((0, -in_d / 2.0 - wall / 2.0, usb_z0))
    )
    bottom = bottom.cut(usb_slot)

    # 2. Reference ESP32-S3 PCB assembly (for mechanical-electrical collision verification)
    pcb = (
        cq.Workplane("XY")
        .box(bw, bd, _PCB_T, centered=(True, True, False))
        .edges("|Z")
        .fillet(1.2)
        .translate((0, 0, pcb_z))
    )
    for hx, hy in _HOLES:
        pcb = pcb.cut(
            cq.Workplane("XY")
            .circle(1.35)
            .extrude(_PCB_T + 1.0)
            .translate((float(hx), float(hy), pcb_z - 0.5))
        )
    # USB-C receptacle + ESP32 RF shield can
    usbc = (
        cq.Workplane("XY")
        .box(9.0, 7.2, 3.2, centered=(True, True, False))
        .translate((0, -bd / 2.0 + 3.0, pcb_z + _PCB_T))
    )
    rf_can = (
        cq.Workplane("XY")
        .box(16.0, 12.0, 3.0, centered=(True, True, False))
        .translate((0, 3.5, pcb_z + _PCB_T))
    )
    pcb = pcb.union(usbc).union(rf_can)

    # 3. Snap-on vented top lid (sits +0.25 mm above bottom rim with inner alignment lip)
    lid_z0 = base_h + 0.25
    lid_plate = (
        cq.Workplane("XY")
        .box(out_w, out_d, wall, centered=(True, True, False))
        .edges("|Z")
        .fillet(3.0)
        .translate((0, 0, lid_z0))
    )
    lip_outer = (
        cq.Workplane("XY")
        .box(in_w - 0.6, in_d - 0.6, lid_h - wall, centered=(True, True, False))
        .edges("|Z")
        .fillet(1.1)
        .translate((0, 0, lid_z0 - (lid_h - wall)))
    )
    lip_inner = (
        cq.Workplane("XY")
        .box(in_w - 3.6, in_d - 3.6, lid_h, centered=(True, True, False))
        .translate((0, 0, lid_z0 - lid_h))
    )
    lid = lid_plate.union(lip_outer.cut(lip_inner))

    # Cooling vent slots over the ESP32 module
    for vx in (-12.0, -6.0, 0.0, 6.0, 12.0):
        vent = (
            cq.Workplane("XY")
            .box(2.4, 10.0, wall + 2.0, centered=(True, True, False))
            .translate((vx, 3.5, lid_z0 - 1.0))
        )
        lid = lid.cut(vent)

    return [
        ("bottom_shell", "Bottom housing", bottom.val(), "#34495e", "print"),
        ("top_lid", "Vented top lid", lid.val(), "#e67836", "print"),
        ("pcb_board", "ESP32-S3 carrier PCB", pcb.val(), "#1f7a4c", "reference"),
    ]
