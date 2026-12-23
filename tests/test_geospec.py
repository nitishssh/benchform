# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["cadquery==2.6.1","trimesh==4.9.0","mujoco==3.3.7","networkx==3.5","lxml==6.0.2"]
# ///
"""GeoSpec pass/fail tests: a report may only pass when every limit holds and every check completed."""

from __future__ import annotations

import json
import sys
import tempfile
import threading
import unittest
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from types import SimpleNamespace
from unittest import mock

import cadquery as cq
from OCP.TopoDS import TopoDS_Shape

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "outputs/Benchform/plugins/benchform/skills/benchform/scripts"))

import geospec as gs
import studio


def box(x: float, y: float, z: float, at: tuple[float, float, float] = (0, 0, 0)) -> cq.Workplane:
    return cq.Workplane("XY").box(x, y, z).translate(at)


def tube(outer: float, wall: float) -> cq.Workplane:
    return cq.Workplane("XY").circle(outer).circle(outer - wall).extrude(20)


def evaluate(*shapes: cq.Workplane, roles: tuple[str, ...] = ()):
    parts = [
        (f"p{i}", f"Part {i}", s.val(), "#aabbcc", roles[i] if roles else "print")
        for i, s in enumerate(shapes)
    ]
    module = SimpleNamespace(title="T", params={}, steps=[], build=lambda p: parts)
    return studio.evaluate(module, {})


def check(*shapes: cq.Workplane, roles: tuple[str, ...] = (), pcb: dict | None = None, **limits):
    rig = gs._deep_merge(gs.DEFAULT_RIG, {"geospec": limits, "pcb": pcb or {}})
    report = gs.run_geospec(*evaluate(*shapes, roles=roles), rig=rig)
    json.dumps(report, allow_nan=False)  # must stay serialisable for the CLI, HTTP and MCP
    return report


class ClearanceTests(unittest.TestCase):
    def pair(self, gap: float, **limits):
        return check(box(10, 10, 10), box(10, 10, 10, (10 + gap, 0, 0)), minClearanceMm=0.2, **limits)

    def test_gap_below_limit_fails(self) -> None:
        report = self.pair(0.05)
        self.assertFalse(report["passed"])
        self.assertEqual(report["summary"]["clearanceViolations"], 1)
        self.assertEqual(report["clearances"][0]["status"], "tight")

    def test_gap_at_or_above_limit_passes(self) -> None:
        for gap in (0.2, 0.5):
            with self.subTest(gap=gap):
                report = self.pair(gap)
                self.assertTrue(report["passed"], report)
                self.assertEqual(report["clearances"][0]["status"], "ok")

    def test_contact_passes(self) -> None:
        report = self.pair(0.0)
        self.assertTrue(report["passed"], report)
        self.assertEqual(report["clearances"][0]["status"], "contact")

    def test_overlap_fails(self) -> None:
        report = self.pair(-1.0)
        self.assertFalse(report["passed"])
        self.assertAlmostEqual(report["interferences"][0]["overlapVolumeMm3"], 100.0, places=2)

    def test_ignored_pair_passes(self) -> None:
        self.assertTrue(self.pair(0.05, ignorePairs=[["p1", "p0"]])["passed"])


class WallTests(unittest.TestCase):
    def assert_wall(self, shape: cq.Workplane, limit: float, expected: float | None) -> None:
        report = check(shape, minWallMm=limit)
        item = report["printability"][0]
        self.assertEqual(report["errors"], [])
        self.assertEqual(report["passed"], expected is None, item)
        self.assertEqual(report["summary"]["wallViolations"], 0 if expected is None else 1)
        if expected is None:
            self.assertIsNone(item["thinnestWallMm"])
        else:
            self.assertAlmostEqual(item["thinnestWallMm"], expected, places=2)

    def test_thin_shell_inside_large_part_fails(self) -> None:
        shell = box(20, 20, 20).cut(box(19.8, 19.8, 19.8, (0, 0, 1)))
        self.assert_wall(shell, 1.2, 0.1)

    def test_one_thin_side_of_a_thick_block_fails(self) -> None:
        # 0.5 mm of material left between a pocket and the +X face
        self.assert_wall(box(40, 40, 20).cut(box(4, 6, 30, (17.5, 0, 0))), 1.2, 0.5)

    def test_flat_plate_thinner_than_limit_fails(self) -> None:
        self.assert_wall(box(30, 30, 0.6), 0.8, 0.6)

    def test_wall_at_limit_passes_including_curved(self) -> None:
        self.assert_wall(box(20, 20, 20).cut(box(17.6, 17.6, 30)), 1.2, None)
        self.assert_wall(tube(10, 1.2), 1.2, None)

    def test_curved_wall_just_below_limit_is_measured_exactly(self) -> None:
        self.assert_wall(tube(10, 1.15), 1.2, 1.15)

    def test_sharp_and_rounded_edges_are_not_thin_walls(self) -> None:
        self.assert_wall(box(20, 20, 20).edges().chamfer(2), 1.2, None)
        self.assert_wall(box(20, 20, 20).edges("|Z").fillet(0.5), 1.2, None)
        self.assert_wall(cq.Workplane("XZ").polyline([(0, 0), (20, 0), (0, 20)]).close().extrude(10), 1.2, None)

    def test_mesh_sliver_on_a_thick_part_is_not_a_thin_wall(self) -> None:
        # The penguin body meshes with a sliver whose inward ray exits at once; the exact solid is thick there.
        _scene, shapes, meshes = studio.ModelSession(ROOT / "outputs" / "Penguin").result
        self.assertTrue(gs._thin_wall_candidates(meshes["body"], 0.88), "fixture no longer has a sliver")
        self.assertIsNone(gs.find_thin_wall(shapes["body"], meshes["body"], 0.8))

    def test_only_printed_parts_are_checked(self) -> None:
        report = check(box(30, 30, 0.2), roles=("buy",), minWallMm=1.2)
        self.assertTrue(report["passed"], report)


class KernelErrorTests(unittest.TestCase):
    ZONE = {"keepOutsMm": [{"name": "usb", "bounds": [[50, 50, 50], [51, 51, 51]]}]}

    def failing(self, target: str, *shapes: cq.Workplane, pcb: dict | None = None):
        with mock.patch.object(gs, target, side_effect=RuntimeError("kernel boom")):
            report = check(*shapes, pcb=pcb)
        self.assertFalse(report["passed"])
        self.assertEqual(report["summary"]["errorCount"], len(report["errors"]))
        self.assertIn("kernel boom", report["errors"][0]["message"])
        return report

    def test_interference_error_fails(self) -> None:
        report = self.failing("_common_volume", box(10, 10, 10), box(10, 10, 10, (5, 0, 0)))
        self.assertEqual(report["errors"][0]["check"], "interference")
        self.assertEqual(report["errors"][0]["subjects"], ["p0", "p1"])
        self.assertEqual(report["clearances"][0]["status"], "error")

    def test_distance_error_fails(self) -> None:
        report = self.failing("_exact_distance", box(10, 10, 10), box(10, 10, 10, (10.5, 0, 0)))
        self.assertEqual(report["errors"][0]["check"], "clearance")
        self.assertIsNone(report["clearances"][0]["distanceMm"])

    def test_keep_out_error_fails(self) -> None:
        report = self.failing("_common_volume", box(10, 10, 10), pcb=self.ZONE)
        self.assertEqual(report["errors"][0]["subjects"], ["usb", "p0"])
        self.assertFalse(report["keepOutChecks"][0]["passed"])

    def test_wall_error_fails(self) -> None:
        report = self.failing("find_thin_wall", box(10, 10, 10))
        self.assertEqual(report["errors"][0]["check"], "wall")
        self.assertFalse(report["printability"][0]["wallOk"])

    def test_real_kernel_failure_raises(self) -> None:
        null = SimpleNamespace(wrapped=TopoDS_Shape())
        solid = box(1, 1, 1).val()
        for measure in (gs._common_volume, gs._exact_distance):
            with self.subTest(measure=measure.__name__), self.assertRaises(Exception):
                measure(solid, null)

    def test_malformed_keep_out_fails_instead_of_being_skipped(self) -> None:
        for bounds in (None, [[0, 0, 0]], [[0, 0, 0], [1, 1]], [[5, 5, 5], [0, 0, 0]], [[0, 0, 0], ["x", 1, 1]]):
            with self.subTest(bounds=bounds):
                report = check(box(10, 10, 10), pcb={"keepOutsMm": [{"name": "z", "bounds": bounds}]})
                self.assertFalse(report["passed"])
                self.assertEqual(report["errors"][0]["check"], "keepOut")

    def test_valid_keep_out_passes(self) -> None:
        self.assertTrue(check(box(10, 10, 10), pcb=self.ZONE)["passed"])


class SessionTests(unittest.TestCase):
    def test_edits_are_not_blocked_and_reports_name_their_revision(self) -> None:
        started, release = threading.Event(), threading.Event()
        real = gs.run_geospec

        def slow(*args, **kwargs):
            started.set()
            self.assertTrue(release.wait(20))
            return real(*args, **kwargs)

        with tempfile.TemporaryDirectory() as td, ThreadPoolExecutor() as pool:
            session = studio.ModelSession(Path(td) / "demo", demo=True)
            try:
                with mock.patch.object(gs, "run_geospec", side_effect=slow):
                    first = pool.submit(session.geospec_payload)
                    self.assertTrue(started.wait(10))
                    params = {**session.versions[-1], "diameter": 12}
                    pool.submit(session.save_params, params, 1).result(timeout=10)
                    release.set()
                    self.assertEqual(first.result(timeout=20)["revision"], 1)
                    self.assertEqual(session.geospec_payload()["revision"], 2)
            finally:
                release.set()


class SliceTests(unittest.TestCase):
    def test_thin_wall_is_warned_about_when_slicing(self) -> None:
        with mock.patch.object(gs, "find_orcaslicer_cli", return_value=None):
            report = gs.slice_plate_analysis(*evaluate(box(30, 30, 0.6)), studio.pack_plate)
        self.assertTrue(any("0.600 mm" in w for w in report["warnings"]), report["warnings"])


if __name__ == "__main__":
    unittest.main(verbosity=2)
