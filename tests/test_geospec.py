# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["cadquery==2.6.1","trimesh==4.9.0","mujoco==3.3.7","networkx==3.5","lxml==6.0.2"]
# ///
"""GeoSpec pass/fail tests: a report may only pass when every limit holds and every check completed."""

from __future__ import annotations

import io
import json
import sys
import tempfile
import threading
import unittest
import zipfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from types import SimpleNamespace
from unittest import mock

import cadquery as cq
import numpy as np
import trimesh as tm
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


class PrintRotationTests(unittest.TestCase):
    def cap(self, rotation: list | None = None):
        """An upside-down tray, 30 x 20 x 10 mm, that sits at an offset in the assembly."""
        shape = box(30, 20, 10, (50, 7, 3)).cut(box(26, 16, 8, (50, 7, 2)))
        module = SimpleNamespace(
            title="T", params={}, steps=[], build=lambda p: [("cap", "Cap", shape.val(), "#aabbcc", "print")]
        )
        if rotation is not None:
            module.print_rotation = {"cap": rotation}
        return studio.evaluate(module, {})

    def test_checks_suggest_a_rotation_that_removes_the_overhang(self) -> None:
        before = gs.run_geospec(*self.cap())["printability"][0]
        self.assertGreater(before["overhangPct"], 10)
        self.assertEqual(before["suggestedRotationDeg"], [180, 0, 0])
        after = gs.run_geospec(*self.cap(before["suggestedRotationDeg"]))["printability"][0]
        self.assertEqual(after["overhangPct"], before["suggestedOverhangPct"])
        self.assertLess(after["overhangPct"], 1)
        self.assertIsNone(after["suggestedRotationDeg"])

    def test_exports_and_slicing_turn_the_part_but_the_assembly_stays(self) -> None:
        plain, turned = self.cap(), self.cap([90, 0, 90])
        self.assertEqual(turned[0]["parts"][0]["bounds"], plain[0]["parts"][0]["bounds"])
        with zipfile.ZipFile(io.BytesIO(studio.package(turned))) as zf:
            stl = tm.load(io.BytesIO(zf.read("cap.stl")), file_type="stl")
            plate = tm.load(io.BytesIO(zf.read("plate.3mf")), file_type="3mf")
        for mesh in (stl, plate):
            # X first, then Z: the 20 mm side stands up and the 10 mm side runs along X
            np.testing.assert_allclose(mesh.extents, [10, 30, 20], atol=0.01)
            self.assertAlmostEqual(float(mesh.bounds[0][2]), 0, places=3)
        report = gs.slice_plate_analysis(*turned, studio.pack_plate, run_orca=False)
        self.assertEqual((report["maxHeightMm"], report["footprintMm"]), (20.0, [10.0, 30.0]))

    def test_bad_rotations_are_rejected(self) -> None:
        for bad in ([180, 0], [180, 0, "0"], [float("nan"), 0, 0], 180):
            with self.subTest(bad=bad), self.assertRaisesRegex(ValueError, "print_rotation"):
                self.cap(bad)
        with self.assertRaisesRegex(ValueError, "not a printable part"):
            studio._print_rotations({"nope": [180, 0, 0]}, {"cap": "print"})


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

    def test_slice_validation_rejects_bad_inputs(self) -> None:
        ev = evaluate(box(20, 20, 10))
        with mock.patch.object(gs, "find_orcaslicer_cli", return_value=None):
            for bad_lh in (0.0, -0.2, float("nan"), 5.0):
                with self.subTest(layer_height_mm=bad_lh), self.assertRaises(ValueError):
                    gs.slice_plate_analysis(*ev, studio.pack_plate, layer_height_mm=bad_lh)
            for bad_inf in (-1, 101, 999):
                with self.subTest(infill_pct=bad_inf), self.assertRaises(ValueError):
                    gs.slice_plate_analysis(*ev, studio.pack_plate, infill_pct=bad_inf)

    # Regression: ISSUE-004 — the size check used a fixed 256 mm cube whatever printer was chosen
    # Found by /qa on 2026-12-24
    # Report: .gstack/qa-reports/qa-report-benchform-2026-12-24.md
    def test_size_limit_follows_the_printer_bed(self) -> None:
        for size, print_rig, limit, fits in (
            (200, {"printer": "bambu_a1_mini"}, None, False),
            (200, {}, None, True),
            (300, {}, None, False),
            (300, {"printer": "voron_350"}, None, True),
            (100, {"bedMm": [90, 90, 90]}, None, False),
            (100, {}, [90, 90, 90], False),
            (300, {}, [400, 400, 400], True),
        ):
            with self.subTest(size=size, rig=print_rig, limit=limit):
                overrides = {"print": print_rig, "geospec": {"maxBoundsMm": limit} if limit else {}}
                rig = gs._deep_merge(gs.DEFAULT_RIG, overrides)
                report = gs.run_geospec(*evaluate(box(size, 10, 10)), rig=rig)
                self.assertEqual((report["summary"]["boundsOk"], report["passed"]), (fits, fits))
        # A printer chosen for one check (the --printer flag, or a tool's printer argument) counts too.
        _profile, bed = gs.resolve_bed_dims(gs.DEFAULT_RIG, printer="bambu_a1_mini")
        report = gs.run_geospec(*evaluate(box(200, 10, 10)), rig=gs.DEFAULT_RIG, bed=bed)
        self.assertFalse(report["passed"])
    def test_custom_bed_dims_override_from_rig(self) -> None:
        rig = gs._deep_merge(gs.DEFAULT_RIG, {"print": {"bedMm": [120.0, 120.0, 120.0]}})
        with mock.patch.object(gs, "find_orcaslicer_cli", return_value=None):
            report = gs.slice_plate_analysis(*evaluate(box(140, 20, 10)), studio.pack_plate, rig=rig)
        self.assertTrue(report["fitError"])
        self.assertFalse(report["passed"])

    def test_orca_errors_populated_on_nonzero_timeout_and_corrupt_xml(self) -> None:
        ev = evaluate(box(20, 20, 10))
        fake_orca = Path("fake-orca-cli")

        # 1. Non-zero exit
        fake_proc = SimpleNamespace(returncode=2, stdout="", stderr="orca exploded")
        with mock.patch.object(gs, "find_orcaslicer_cli", return_value=fake_orca), mock.patch.object(
            gs.subprocess, "run", return_value=fake_proc
        ):
            rep1 = gs.slice_plate_analysis(*ev, studio.pack_plate, run_orca=True)
        self.assertEqual(rep1["slicerBackend"], "benchform-analytical")
        self.assertIn("orca exploded", rep1.get("orcaError") or "")

        # 2. Timeout
        with mock.patch.object(gs, "find_orcaslicer_cli", return_value=fake_orca), mock.patch.object(
            gs.subprocess, "run", side_effect=gs.subprocess.TimeoutExpired("orca", 10)
        ):
            rep2 = gs.slice_plate_analysis(*ev, studio.pack_plate, run_orca=True)
        self.assertIn("timed out", (rep2.get("orcaError") or "").lower())

        # 3. Corrupt slice_info.config inside produced .3mf
        import zipfile

        def write_corrupt_3mf(cmd, **_kwargs):
            out_dir = Path(cmd[cmd.index("--outputdir") + 1])
            with zipfile.ZipFile(out_dir / "plate.gcode.3mf", "w") as zf:
                zf.writestr("Metadata/slice_info.config", "<corrupt><xml")
            return SimpleNamespace(returncode=0, stdout="", stderr="")

        with mock.patch.object(gs, "find_orcaslicer_cli", return_value=fake_orca), mock.patch.object(
            gs.subprocess, "run", side_effect=write_corrupt_3mf
        ):
            rep3 = gs.slice_plate_analysis(*ev, studio.pack_plate, run_orca=True)
        self.assertIn("slice_info.config", rep3.get("orcaError") or "")


    # Regression: ISSUE-008 — with OrcaSlicer's weight, the filament length still came from the estimate
    # Found by /qa on 2026-12-24
    # Report: .gstack/qa-reports/qa-report-benchform-2026-12-24.md
    def test_orca_weight_and_filament_length_agree(self) -> None:
        def slice_ok(cmd, **_kwargs):
            out_dir = Path(cmd[cmd.index("--outputdir") + 1])
            info = '<config><metadata key="prediction" value="3600"/><metadata key="weight" value="50"/></config>'
            with zipfile.ZipFile(out_dir / "plate.gcode.3mf", "w") as zf:
                zf.writestr("Metadata/slice_info.config", info)
            return SimpleNamespace(returncode=0, stdout="", stderr="")

        with mock.patch.object(gs, "find_orcaslicer_cli", return_value=Path("fake-orca-cli")), mock.patch.object(
            gs.subprocess, "run", side_effect=slice_ok
        ):
            report = gs.slice_plate_analysis(*evaluate(box(20, 20, 10)), studio.pack_plate, run_orca=True)
        self.assertEqual((report["slicerBackend"], report["estimatedFilamentG"]), ("orcaslicer-cli", 50))
        # 50 g of 1.24 g/cm3 PLA as 1.75 mm filament
        self.assertAlmostEqual(report["estimatedFilamentM"], 16.76, places=2)
class MultiJointAndSweptTests(unittest.TestCase):
    def _two_joint_module(self, *, colliding: bool = False):
        def build(p):
            base = box(20, 20, 10, (0, 0, 5))
            arm = box(40, 8, 8, (25, 0, 16))
            tip = box(10, 8, 8, (52, 0, 16))
            parts = [
                ("base", "Base", base.val(), "#556677", "print"),
                ("arm", "Arm", arm.val(), "#cc7733", "print"),
                ("tip", "Tip", tip.val(), "#33aa88", "print"),
            ]
            if colliding:
                # Post located at ~45 deg sweep arc of the arm (clear at 0 deg, collides at +45 deg)
                post = box(12, 12, 30, (22, 22, 15))
                parts.append(("post", "Post", post.val(), "#aa3344", "print"))
            return parts

        return SimpleNamespace(
            title="Two-Joint Rig",
            params={},
            steps=["Print."],
            joints=[
                {
                    "id": "shoulder",
                    "name": "Shoulder",
                    "parts": ["arm"],
                    "pivotMm": [5.0, 0.0, 16.0],
                    "axis": [0, 0, 1],
                    "limits": [-60, 60],
                },
                {
                    "id": "wrist",
                    "name": "Wrist slide",
                    "parent": "shoulder",
                    "type": "slide",
                    "parts": ["tip"],
                    "pivotMm": [45.0, 0.0, 16.0],
                    "axis": [1, 0, 0],
                    "limits": [0, 15],
                },
            ],
            build=build,
        )

    def test_three_way_fk_numerical_parity_and_mujoco_motion(self) -> None:
        import subprocess
        import numpy as np

        mod = self._two_joint_module(colliding=False)
        scene, shapes, meshes = studio.evaluate(mod, {})
        self.assertIn("joints", scene)
        self.assertEqual(len(scene["joints"]), 2)
        self.assertIn("motion", scene)
        self.assertIsInstance(scene["track"], list)
        self.assertGreater(len(scene["motion"]["qpos"]), 20)

        # 1. Identity at zero pose
        zero_deltas = gs.compute_fk_deltas(scene["joints"], {"shoulder": 0.0, "wrist": 0.0})
        for pid in ("arm", "tip"):
            self.assertTrue(np.allclose(zero_deltas[pid], np.eye(4), atol=1e-9))

        # 2. Non-zero pose: compare geospec.compute_fk_deltas (OCCT) vs MuJoCo recorded frame vs Node joints.js
        q = {"shoulder": 35.0, "wrist": 10.0}
        occt_deltas = gs.compute_fk_deltas(scene["joints"], q)

        # Evaluate JS computePartDeltas directly using Node + local three
        js_code = f"""
import * as T from 'three';
const joints = {json.dumps(scene['joints'])};
const values = {json.dumps(q)};
function jointLocalDelta(j, value) {{
  const m = new T.Matrix4();
  const axis = new T.Vector3(j.axis[0], j.axis[1], j.axis[2]).normalize();
  if (j.type === 'slide') return m.makeTranslation(axis.x * value, axis.y * value, axis.z * value);
  const rad = (value * Math.PI) / 180;
  const p = new T.Vector3(j.pivotMm[0], j.pivotMm[1], j.pivotMm[2]);
  return m.multiplyMatrices(
    new T.Matrix4().makeTranslation(p.x, p.y, p.z),
    new T.Matrix4().makeRotationAxis(axis, rad)
  ).multiply(new T.Matrix4().makeTranslation(-p.x, -p.y, -p.z));
}}
const byId = new Map(joints.map(j => [j.id, j]));
const resolved = new Map();
function resolve(id) {{
  if (resolved.has(id)) return resolved.get(id);
  const j = byId.get(id);
  const local = jointLocalDelta(j, values[id] ?? 0);
  const world = j.parent ? new T.Matrix4().multiplyMatrices(resolve(j.parent), local) : local;
  resolved.set(id, world);
  return world;
}}
const out = {{}};
for (const j of joints) {{
  const m = resolve(j.id);
  for (const pid of j.parts) out[pid] = Array.from(m.elements);
}}
console.log(JSON.stringify(out));
"""
        proc = subprocess.run(
            ["node", "--input-type=module", "-e", js_code],
            cwd=str(ROOT),
            capture_output=True,
            text=True,
            timeout=15,
            check=True,
        )
        js_deltas = json.loads(proc.stdout)
        for pid in ("arm", "tip"):
            col_occt = gs.matrix4_to_col_major(occt_deltas[pid])
            max_err = max(abs(a - b) for a, b in zip(col_occt, js_deltas[pid]))
            self.assertLess(max_err, 1e-4, f"FK parity mismatch on {pid}: {max_err}")

        # Verify MuJoCo frame 10 partTransforms matches geospec.compute_fk_deltas at frame 10 q
        motion = scene["motion"]
        frame_pose = dict(zip(motion["joints"], motion["qpos"][10], strict=True))
        fr_deltas = gs.compute_fk_deltas(scene["joints"], frame_pose)
        for pid in ("arm", "tip"):
            expected = gs.matrix4_to_col_major(fr_deltas[pid])
            actual = motion["transforms"][pid][10]
            max_err = max(abs(a - b) for a, b in zip(expected, actual))
            self.assertLess(max_err, 1e-4, f"MuJoCo frame parity mismatch on {pid}: {max_err}")

    def test_joint_validation_errors(self) -> None:
        # 1. Mutual exclusion: both joint and joints
        both_mod = SimpleNamespace(
            title="Both",
            params={},
            steps=[],
            joint={"moving": ["p0"], "limit": 30},
            joints=[{"id": "j1", "parts": ["p0"], "limits": [-30, 30]}],
            build=lambda p: [("p0", "P0", box(10, 10, 10).val(), "#aabbcc", "print")],
        )
        with self.assertRaises(ValueError):
            studio.evaluate(both_mod, {})

        # 2. Cyclic parent chain a -> b -> a
        cycle_mod = SimpleNamespace(
            title="Cycle",
            params={},
            steps=[],
            joints=[
                {"id": "a", "parent": "b", "parts": ["p0"], "limits": [-30, 30]},
                {"id": "b", "parent": "a", "parts": ["p1"], "limits": [-30, 30]},
            ],
            build=lambda p: [
                ("p0", "P0", box(10, 10, 10).val(), "#aabbcc", "print"),
                ("p1", "P1", box(10, 10, 10, (20, 0, 0)).val(), "#aabbcc", "print"),
            ],
        )
        with self.assertRaises(ValueError):
            studio.evaluate(cycle_mod, {})

    # Regression: ISSUE-002 — with four or more joints only the first joint's collision was reported
    # Found by /qa on 2026-12-24
    # Report: .gstack/qa-reports/qa-report-benchform-2026-12-24.md
    def test_every_joint_is_swept_across_its_whole_range(self) -> None:
        """Each arm hits its own post only near 150 degrees of a 0 to 180 range."""
        for count, samples in ((1, 41), (6, 7)):
            parts, joints = [], []
            for i in range(count):
                y = 60.0 * i
                parts.append((f"arm{i}", f"Arm {i}", box(20, 4, 4, (10, y, 0)).val(), "#aabbcc", "print"))
                parts.append((f"post{i}", f"Post {i}", box(3, 3, 4, (-13.9, y + 8, 0)).val(), "#ddaa55", "print"))
                joints.append(
                    {"id": f"j{i}", "name": f"J{i}", "type": "hinge", "axis": [0, 0, 1], "pivotMm": [0, y, 0],
                     "limits": [0, 180], "parts": [f"arm{i}"]}
                )
            module = SimpleNamespace(title="Arms", params={}, steps=[], build=lambda p: parts, joints=joints)
            rig = gs._deep_merge(gs.DEFAULT_RIG, {"geospec": {"sweptSamples": samples, "maxBoundsMm": [999, 999, 999]}})
            report = gs.run_geospec(*studio.evaluate(module, {}), rig=rig)
            hits = sorted(h["partA"] for h in report["sweptInterferences"])
            self.assertEqual(hits, [f"arm{i}" for i in range(count)], (count, samples))
            self.assertGreaterEqual(report["summary"]["sweptPosesChecked"], count * (samples - 1))
    def test_swept_pose_interference_fails_and_opt_out_passes(self) -> None:
        mod = self._two_joint_module(colliding=True)
        scene, shapes, meshes = studio.evaluate(mod, {})

        # At rest pose (0 deg), arm and post do NOT overlap; swept check catches collision at +45 deg
        report = gs.run_geospec(scene, shapes, meshes, rig=gs.DEFAULT_RIG)
        self.assertEqual(report["summary"]["interferenceCount"], 0)
        self.assertFalse(report["passed"])
        self.assertGreater(report["summary"]["sweptViolations"], 0)
        hit = report["sweptInterferences"][0]
        self.assertIn("pose", hit)
        self.assertIn("pointMm", hit)

        # Opting out of swept checks skips them
        rig_skip = gs._deep_merge(gs.DEFAULT_RIG, {"geospec": {"checkSweptJoints": False}})
        report_skip = gs.run_geospec(scene, shapes, meshes, rig=rig_skip)
        self.assertEqual(report_skip["sweptInterferences"], [])
        self.assertTrue(report_skip["passed"], report_skip)


class RigFileTests(unittest.TestCase):
    # Regression: ISSUE-006 — a BOM, a null section or a text keep-out in rig.json stopped the project opening
    # Found by /qa on 2026-12-24
    # Report: .gstack/qa-reports/qa-report-benchform-2026-12-24.md
    def report(self, rig: bytes) -> dict:
        with tempfile.TemporaryDirectory() as td:
            (Path(td) / "rig.json").write_bytes(rig)
            session = studio.ModelSession(Path(td), demo=True)
            json.dumps(session.scene_payload(), allow_nan=False)
            return session.geospec_payload()

    def test_harmless_rig_files_open(self) -> None:
        for rig in (
            b'\xef\xbb\xbf{"print": {"material": "petg"}}',  # as saved by Notepad and PowerShell
            b'{"cad": null, "print": null, "geospec": null, "pcb": null}',
            b'{"pcb": {"keepOutsMm": null}}',
        ):
            with self.subTest(rig):
                self.assertTrue(self.report(rig)["passed"])

    def test_wrong_types_are_named(self) -> None:
        for section in ("cad", "print", "geospec", "pcb"):
            with self.subTest(section), self.assertRaisesRegex(ValueError, f"rig.json: '{section}' must be an object"):
                self.report(json.dumps({section: "text"}).encode())

    def test_a_malformed_keep_out_fails_the_check(self) -> None:
        for zones in (["usb"], [None], [[1, 2]], "usb"):
            with self.subTest(zones):
                report = self.report(json.dumps({"pcb": {"keepOutsMm": zones}}).encode())
                self.assertFalse(report["passed"])
                self.assertEqual({e["check"] for e in report["errors"]}, {"keepOut"})
class PrintSettingsTests(unittest.TestCase):
    def session(self, td: str, print_rig: dict) -> studio.ModelSession:
        root = Path(td)
        (root / "rig.json").write_text(json.dumps({"print": print_rig}), encoding="utf8")
        return studio.ModelSession(root, demo=True)

    def test_scene_print_settings_follow_rig(self) -> None:
        rig = {"printer": "bambu_a1_mini", "material": "PETG", "layerHeightMm": 0.15, "infillPct": 25}
        with tempfile.TemporaryDirectory() as td:
            scene = self.session(td, rig).scene_payload()
        self.assertEqual(scene["print"], {**rig, "material": "petg", "warnings": []})
        self.assertEqual([p["id"] for p in scene["printers"]], list(gs.PRINTER_PROFILES))

    def test_custom_bed_is_offered_and_selected(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            session = self.session(td, {"bedMm": [300, 200, 150]})
            scene = session.scene_payload()
            sliced = session.slice_payload(printer=scene["print"]["printer"])
        self.assertEqual(scene["print"]["printer"], "custom")
        self.assertEqual(scene["printers"][0]["bed"], [300.0, 200.0, 150.0])
        self.assertEqual(sliced["printer"], scene["printers"][0])

    def test_invalid_values_open_with_warnings_but_do_not_slice(self) -> None:
        bad = {"printer": "nope", "material": ["x"], "layerHeightMm": 0, "infillPct": 140}
        with tempfile.TemporaryDirectory() as td:
            session = self.session(td, bad)
            settings = session.scene_payload()["print"]
            self.assertRaises(ValueError, session.slice_payload)
        self.assertEqual(len(settings.pop("warnings")), 4)
        self.assertEqual(settings, {k: gs.DEFAULT_RIG["print"][k] for k in bad})
        self.assertEqual(gs.print_settings({"print": None})[0]["warnings"], [])


if __name__ == "__main__":
    unittest.main(verbosity=2)
