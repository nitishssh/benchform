# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["cadquery==2.6.1","trimesh==4.9.0","mujoco==3.3.7","networkx==3.5","lxml==6.0.2","python-fcl==0.7.0.11"]
# ///
"""Tests for the strength check: textbook bending, exact load areas, the weak lid from the 0.9 research, and clear errors."""

from __future__ import annotations

import json
import math
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SCRIPTS_DIR = ROOT / "outputs/Benchform/plugins/benchform/skills/benchform/scripts"
sys.path.insert(0, str(SCRIPTS_DIR))

import cadquery as cq
import geospec as gs
import loads
import mcp_worker
import studio

ENCLOSURE = ROOT / "outputs" / "ESP32-Enclosure"
# Found by a search that only knew the other checks: 25% less filament, and a lid that bends 2.8 times as far
WEAK = {"wall": 1.6, "clearance": 0.7, "inner_height": 14.0, "lid_height": 2.2, "usb_width": 15.5, "usb_height": 7.2}
LID_PUSH = {
    "name": "lid_push",
    "part": "top_lid",
    "newtons": 30,
    "hold": "bottom_shell",
    "push": {"side": "+Z", "at": [0, -8], "radius": 7},
    "maxBendMm": 0.06,
}


def box(x: float, y: float, z: float, at: tuple[float, float, float] = (0, 0, 0)) -> cq.Shape:
    return cq.Workplane("XY").box(x, y, z).translate(at).val()


def check(shapes: dict[str, cq.Shape], load: dict, material: str = "petg", rotation: list | None = None) -> dict:
    """Work out one load on plain shapes and return its result."""
    parts = []
    for key, shape in shapes.items():
        size = shape.BoundingBox()
        part = {"id": key, "role": "print", "size": [size.xlen, size.ylen, size.zlen]}
        parts.append({**part, "printRotation": rotation} if rotation else part)
    rig = {"print": {"material": material}, "loads": [{"name": "load", **load}]}
    return loads.check_loads({"parts": parts}, shapes, rig, mcp_worker._solve)["loads"][0]


def tearDownModule() -> None:
    mcp_worker.STRENGTH.close()


class Formulas(unittest.TestCase):
    """Held at one end and pushed sideways at the other, a straight bar follows the textbook beam formula."""

    E, FORCE, LENGTH = 1900.0, 10.0, 100.0  # PETG

    def bend(self, shape: cq.Shape, inertia: float, shear_area: float, rotation: list | None = None) -> dict:
        load = {"part": "bar", "newtons": self.FORCE, "hold": {"side": "-X"}, "push": {"side": "+X"}, "direction": "-Z"}
        result = check({"bar": shape}, load, rotation=rotation)
        shear = self.FORCE * self.LENGTH / (shear_area * self.E / (2 * (1 + 0.35)))
        formula = self.FORCE * self.LENGTH**3 / (3 * self.E * inertia) + shear
        self.assertAlmostEqual(result["bendMm"] / formula, 1.0, delta=0.025)
        return result

    def test_square_bar(self) -> None:
        result = self.bend(box(self.LENGTH, 10, 10), 10**4 / 12, 5 / 6 * 100)
        root_stress = self.FORCE * self.LENGTH * 5 / (10**4 / 12)
        self.assertAlmostEqual(result["stressMpa"] / root_stress, 1.0, delta=0.15)
        self.assertLess(result["weakestAt"][0], -40, "the bar breaks where it is held")
        self.assertEqual(result["breaks"], "in the plastic")

    def test_round_bar_and_tube(self) -> None:
        for outer, inner, shear in ((6.0, 0.0, 0.9), (10.0, 8.0, 0.5)):
            circle = cq.Workplane("YZ").circle(outer)
            shape = (circle.circle(inner) if inner else circle).extrude(self.LENGTH).val()
            self.bend(shape, math.pi * (outer**4 - inner**4) / 4, shear * math.pi * (outer**2 - inner**2))

    def test_layers_are_weaker_when_the_bar_is_printed_standing(self) -> None:
        lying = self.bend(box(self.LENGTH, 10, 10), 10**4 / 12, 5 / 6 * 100)
        standing = self.bend(box(self.LENGTH, 10, 10), 10**4 / 12, 5 / 6 * 100, rotation=[0, -90, 0])
        self.assertEqual(standing["breaks"], "between two layers")
        self.assertLess(standing["safety"], 0.75 * lying["safety"])


class Enclosure(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.session = studio.ModelSession(ENCLOSURE, eager_eval=False)

    def lid(self, **sizes: float) -> tuple[dict, dict]:
        params = {**self.session.versions[-1], **sizes}
        scene, shapes, meshes = studio.evaluate(self.session.module, params)
        rig = self.session.effective_rig(scene)
        self.assertTrue(gs.run_geospec(scene, shapes, meshes, rig=rig)["passed"], "all other checks pass")
        return loads.check_loads(scene, shapes, {**rig, "loads": [LID_PUSH]}, mcp_worker._solve), scene

    def test_the_weak_lid_is_rejected(self) -> None:
        shipped, better = self.lid()[0], self.lid(clearance=0.4, inner_height=12.5)[0]
        weak = self.lid(**WEAK)[0]
        first, second, third = (report["loads"][0] for report in (shipped, better, weak))
        self.assertTrue(shipped["passed"] and better["passed"])
        self.assertLess(second["bendMm"], first["bendMm"])
        self.assertFalse(weak["passed"])
        self.assertAlmostEqual(third["bendMm"] / first["bendMm"], 2.8, delta=0.15)
        self.assertRegex(third["problem"], r"lid_push bends top_lid by 0\.1\d+ mm, the limit is 0\.06 mm")
        # The lid rests on the whole rim of the housing: its outline less the opening, with rounded corners
        rim = 58.8 * 34.8 - (4 - math.pi) * 3.0**2 - (54.0 * 30.0 - (4 - math.pi) * 1.4**2)
        self.assertAlmostEqual(first["heldMm2"], rim, delta=1.0)

    def test_the_same_design_gives_the_same_numbers(self) -> None:
        self.assertEqual(self.lid()[0]["loads"], self.lid()[0]["loads"])

    def test_tool_and_missing_loads(self) -> None:
        with self.assertRaisesRegex(ValueError, "has no loads yet.*lid_push"):
            loads.check_loads({"parts": []}, {}, {}, mcp_worker._solve)
        report = json.loads(mcp_worker.check_strength(str(ENCLOSURE), params={"clearance": 0.4}))
        self.assertTrue(report["passed"], report)
        self.assertEqual(report["params"]["clearance"], 0.4)
        self.assertEqual([load["name"] for load in report["loads"]], ["lid_push"])


class Areas(unittest.TestCase):
    """Where a load holds and pushes, on shapes that are easy to get wrong."""

    def surface(self, shape: cq.Shape, **area: object) -> float:
        return sum(face.Area() for face in loads._surface(shape, loads._read_area(area)))

    def test_disc_lands_on_the_first_surface(self) -> None:
        step = box(60, 20, 4).fuse(box(20, 20, 10, (20, 0, 3)))
        self.assertAlmostEqual(self.surface(step, side="+Z", at=[-10, 0], radius=5), math.pi * 25, places=2)
        self.assertAlmostEqual(self.surface(step, side="+Z", at=[20, 0], radius=5), math.pi * 25, places=2)
        slotted = box(40, 40, 4).cut(box(2, 20, 10))
        self.assertAlmostEqual(self.surface(slotted, side="+Z", at=[0, 0], radius=5), math.pi * 25 - 19.86, places=1)
        hollow = cq.Workplane("XY").box(60, 40, 30).faces("<X").shell(-3).val()  # its floor faces up as well
        self.assertAlmostEqual(self.surface(hollow, side="+Z", at=[0, 0], radius=15), math.pi * 225, places=1)
        self.assertEqual(self.surface(step, side="+Z", at=[90, 0], radius=5), 0)

    def test_round_surfaces(self) -> None:
        rod = cq.Workplane("YZ").circle(6).extrude(80).val()
        self.assertGreater(self.surface(rod, side="+Z", at=[70, 0], radius=4), math.pi * 16)
        self.assertAlmostEqual(self.surface(rod, side="-X"), math.pi * 36, places=2)
        self.assertGreater(self.surface(rod, side="+Z"), 80)

    def test_box(self) -> None:
        self.assertAlmostEqual(self.surface(box(60, 20, 4), box=[[25, -11, -3], [31, 11, 3]]), 80 + 2 * 100 + 2 * 20, places=3)
        self.assertAlmostEqual(self.surface(box(60, 20, 4), side="+Z", box=[[25, -11, -3], [31, 11, 3]]), 100, places=3)

    def test_parts_that_do_not_connect(self) -> None:
        push = {"part": "a", "newtons": 5, "push": {"side": "+Z"}}
        far = check({"a": box(20, 20, 5, (0, 0, 20)), "b": box(60, 60, 10)}, {**push, "hold": "b"})
        self.assertRegex(far["problem"], "does not press a onto b")
        apart = cq.Compound.makeCompound([box(20, 20, 5), box(20, 20, 5, (40, 0, 0))])
        side = {"part": "a", "newtons": 5, "hold": {"side": "-X"}, "push": {"side": "+X"}, "direction": "-Z"}
        self.assertRegex(check({"a": apart}, side)["problem"], "not connected to where the part is held")
        together = cq.Compound.makeCompound([box(20, 20, 5), box(20, 20, 5, (20, 0, 0))])
        self.assertTrue(check({"a": together}, side)["passed"])
        self.assertRegex(check({"a": together}, {**side, "push": {"side": "-X"}})["problem"], "held and pushed overlap")

    def test_large_bending_is_flagged(self) -> None:
        soft = {"part": "a", "newtons": 1, "hold": {"side": "-X"}, "push": {"side": "+X"}, "direction": "-Z"}
        self.assertIn("rough guide", check({"a": box(100, 10, 10)}, soft, material="tpu")["warning"])


class BadInput(unittest.TestCase):
    ROLES = {"top_lid": "print", "bottom_shell": "print", "pcb_board": "reference"}

    def test_messages_name_the_load_and_the_fix(self) -> None:
        cases = [
            ({**LID_PUSH, "part": "lid"}, "'lid' is not a printed part. Printed parts: top_lid, bottom_shell"),
            ({**LID_PUSH, "part": "pcb_board"}, "not a printed part"),
            ({**LID_PUSH, "hold": "shell"}, "Other parts: bottom_shell, pcb_board"),
            ({**LID_PUSH, "hold": []}, "hold must name another part or an area"),
            ({**LID_PUSH, "hold": {"side": "back"}}, "side 'back' must be one of"),
            ({**LID_PUSH, "newtons": 0}, "must be a number above 0"),
            ({**LID_PUSH, "newtons": True}, "must be a number above 0"),
            ({**LID_PUSH, "maxBend": 1}, "Unknown \\['maxBend'\\]"),
            ({**LID_PUSH, "push": {"side": "+Z", "at": [0, 0]}}, "at and radius belong together"),
            ({**LID_PUSH, "push": {"box": [[0, 0, 0], [1, 1, 1]]}}, "needs a direction"),
            ({**LID_PUSH, "push": {"side": "+Z", "box": [[0, 0, 0], [1, 1, 0]]}}, "each max above its min"),
            ({**LID_PUSH, "direction": "down"}, "not a direction"),
            ({**LID_PUSH, "name": "lid push"}, "must start with a letter"),
            ({"name": "lid_push", "part": "top_lid"}, "needs newtons, hold, push"),
            ("lid", "Each load looks like"),
        ]
        for load, message in cases:
            with self.subTest(message=message), self.assertRaisesRegex(ValueError, message):
                loads.read_loads({"loads": [load]}, self.ROLES)
        with self.assertRaisesRegex(ValueError, "Two loads have this name"):
            loads.read_loads({"loads": [LID_PUSH, LID_PUSH]}, self.ROLES)

    def test_defaults(self) -> None:
        load = loads.read_loads({"loads": [LID_PUSH]}, self.ROLES)[0]
        self.assertEqual(load["direction"].tolist(), [0, 0, -1])
        self.assertEqual(load["minSafety"], 2.0)


if __name__ == "__main__":
    unittest.main(verbosity=2)
