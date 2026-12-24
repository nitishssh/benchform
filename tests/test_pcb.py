# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["cadquery==2.6.1","trimesh==4.9.0","mujoco==3.3.7","networkx==3.5","lxml==6.0.2","python-fcl==0.7.0.11"]
# ///
"""PCB sidecar, ECAD-agnostic pcb-facts.json overlay, staleness, failure-path, and timeout tests."""

from __future__ import annotations

import json
import os
import shutil
import subprocess
import sys
import tempfile
import time
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SCRIPTS_DIR = ROOT / "outputs/Benchform/plugins/benchform/skills/benchform/scripts"
sys.path.insert(0, str(SCRIPTS_DIR))

import geospec as gs
import pcb_bridge
import studio

ESP32_PROJECT = ROOT / "outputs" / "ESP32-Enclosure"
STUDIO_PATH = SCRIPTS_DIR / "studio.py"


def _copy_esp32(dst: Path) -> Path:
    shutil.copytree(
        ESP32_PROJECT,
        dst,
        ignore=shutil.ignore_patterns(".benchform", "__pycache__", "revisions.json", "revisions.bak.json"),
    )
    return dst


class PcbSidecarAndOverlayTests(unittest.TestCase):
    def test_offline_verify_esp32_enclosure_and_facts_contract(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            proj = _copy_esp32(Path(td) / "esp32")
            old_offline = os.environ.get("BENCHFORM_OFFLINE")
            os.environ["BENCHFORM_OFFLINE"] = "1"
            try:
                res = pcb_bridge.verify_pcb_project(proj)
            finally:
                if old_offline is None:
                    os.environ.pop("BENCHFORM_OFFLINE", None)
                else:
                    os.environ["BENCHFORM_OFFLINE"] = old_offline

            self.assertTrue(res["passed"], res)
            self.assertEqual(res.get("ercErrors"), [])
            self.assertEqual(res.get("drcErrors"), [])
            self.assertGreater(res.get("gerberFileCount", 0), 0)
            self.assertEqual(res.get("svgFile"), "pcb.svg")
            self.assertEqual(res.get("glbFile"), "pcb.glb")

            facts_path = proj / ".benchform" / "pcb-facts.json"
            self.assertTrue(facts_path.is_file())
            facts = json.loads(facts_path.read_text(encoding="utf8"))
            self.assertEqual(facts["schemaVersion"], "1.0")
            self.assertEqual(facts["boardOutlineMm"], [52.0, 28.0])
            self.assertEqual(len(facts["mountingHolesMm"]), 4)
            self.assertEqual(len(facts["sourceSha256"]), 64)
            self.assertTrue((proj / ".benchform" / "pcb" / "pcb.svg").is_file())
            self.assertTrue((proj / ".benchform" / "pcb" / "pcb.glb").is_file())
            self.assertTrue((proj / ".benchform" / "pcb" / "circuit.json").is_file())

            # Overlay loaded into rig without staleness warning
            rig = gs.load_rig(proj)
            self.assertTrue(rig.get("_pcbFactsPresent"))
            self.assertFalse(rig.get("_pcbFactsStale", False))
            self.assertIsNone(rig.get("_pcbFactsWarning"))
            self.assertGreaterEqual(len(rig["pcb"]["keepOutsMm"]), 1)

            # Manual rig.json keep-outs are preserved alongside pcb-facts.json keep-outs (union merge)
            rig_path = proj / "rig.json"
            raw_rig = json.loads(rig_path.read_text(encoding="utf8"))
            raw_rig["pcb"].setdefault("keepOutsMm", []).append(
                {"name": "manual_probe_zone", "bounds": [[50.0, 50.0, 50.0], [52.0, 52.0, 52.0]]}
            )
            rig_path.write_text(json.dumps(raw_rig, indent=2), encoding="utf8")
            merged_rig = gs.load_rig(proj)
            ko_names = {ko["name"] for ko in merged_rig["pcb"]["keepOutsMm"]}
            self.assertIn("manual_probe_zone", ko_names)

            # Dynamic pcb_placement(p) shifts derived keep-outs cleanly when wall changes
            session = studio.ModelSession(proj)
            base_params = dict(session.versions[-1])
            base_scene, base_shapes, base_meshes = studio.evaluate(session.module, base_params)
            base_rig = gs.load_rig(proj, placement_override=session.module.pcb_placement(base_params))
            base_report = gs.run_geospec(base_scene, base_shapes, base_meshes, rig=base_rig)
            self.assertTrue(base_report["passed"], base_report)

            thick_params = {**base_params, "wall": 3.2}
            placement = session.module.pcb_placement(thick_params)
            self.assertAlmostEqual(placement["originMm"][2], 3.2 + 4.0 + 0.25, places=3)
            dyn_rig = gs.load_rig(proj, placement_override=placement)
            base_u1 = next(z for z in base_rig["pcb"]["keepOutsMm"] if z["name"] == "comp_u1")
            dyn_u1 = next(z for z in dyn_rig["pcb"]["keepOutsMm"] if z["name"] == "comp_u1")
            self.assertAlmostEqual(dyn_u1["bounds"][0][2] - base_u1["bounds"][0][2], 0.8, places=3)
            self.assertAlmostEqual(dyn_u1["bounds"][1][2] - base_u1["bounds"][1][2], 0.8, places=3)

    def test_sha256_staleness_detection_and_refresh(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            proj = _copy_esp32(Path(td) / "esp32_stale")
            old_offline = os.environ.get("BENCHFORM_OFFLINE")
            os.environ["BENCHFORM_OFFLINE"] = "1"
            try:
                first = pcb_bridge.verify_pcb_project(proj)
                self.assertTrue(first["passed"], first)
                self.assertFalse(gs.load_rig(proj).get("_pcbFactsStale", False))

                # Modify source TSX without re-running verify_pcb
                tsx = proj / "pcb" / "carrier.tsx"
                tsx.write_text(tsx.read_text(encoding="utf8") + "\n// edited after verify\n", encoding="utf8")
                stale_rig = gs.load_rig(proj)
                self.assertTrue(stale_rig.get("_pcbFactsStale"))
                self.assertTrue(stale_rig.get("_pcbFactsWarning"))
                self.assertIn("changed since", stale_rig["_pcbFactsWarning"])

                # Re-running verify_pcb clears staleness
                second = pcb_bridge.verify_pcb_project(proj)
                self.assertTrue(second["passed"], second)
                fresh_rig = gs.load_rig(proj)
                self.assertFalse(fresh_rig.get("_pcbFactsStale", False))
                self.assertIsNone(fresh_rig.get("_pcbFactsWarning"))
            finally:
                if old_offline is None:
                    os.environ.pop("BENCHFORM_OFFLINE", None)
                else:
                    os.environ["BENCHFORM_OFFLINE"] = old_offline

    def test_failure_paths_and_corrupt_facts(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            proj = _copy_esp32(Path(td) / "esp32_fail")

            # 1. Missing Node binary
            old_node = os.environ.get("BENCHFORM_NODE")
            os.environ["BENCHFORM_NODE"] = str(Path(td) / "does-not-exist-node")
            try:
                res = pcb_bridge.verify_pcb_project(proj)
            finally:
                if old_node is None:
                    os.environ.pop("BENCHFORM_NODE", None)
                else:
                    os.environ["BENCHFORM_NODE"] = old_node
            self.assertFalse(res["passed"])
            self.assertEqual(res["errorCode"], "NODE_NOT_FOUND")
            self.assertIn("fix", res)

            # 2. Missing @tscircuit/core in isolated worker directory (copied out of repo tree)
            isolated_dir = Path(td) / "isolated_worker"
            isolated_dir.mkdir()
            isolated_worker = isolated_dir / "pcb_worker.mjs"
            shutil.copy2(SCRIPTS_DIR / "pcb_worker.mjs", isolated_worker)
            env_backup = {k: os.environ.get(k) for k in ("BENCHFORM_PCB_WORKER", "BENCHFORM_PCB_NODE_MODULES", "HOME", "USERPROFILE")}
            os.environ["BENCHFORM_PCB_WORKER"] = str(isolated_worker)
            os.environ["BENCHFORM_PCB_NODE_MODULES"] = str(isolated_dir / "empty_nm")
            os.environ["HOME"] = str(isolated_dir)
            os.environ["USERPROFILE"] = str(isolated_dir)
            try:
                missing_res = pcb_bridge.verify_pcb_project(proj)
            finally:
                for k, v in env_backup.items():
                    if v is None:
                        os.environ.pop(k, None)
                    else:
                        os.environ[k] = v
            self.assertFalse(missing_res["passed"])
            self.assertEqual(missing_res["errorCode"], "TSCIRCUIT_NOT_INSTALLED")
            self.assertTrue(missing_res.get("searchedPaths"))
            self.assertIn("npm install --prefix ~/.benchform/pcb-runtime", missing_res.get("fix", ""))

            # 3. TSX syntax error preserves previous valid pcb-facts.json intact
            old_offline = os.environ.get("BENCHFORM_OFFLINE")
            os.environ["BENCHFORM_OFFLINE"] = "1"
            try:
                ok_res = pcb_bridge.verify_pcb_project(proj)
                self.assertTrue(ok_res["passed"], ok_res)
                facts_path = proj / ".benchform" / "pcb-facts.json"
                before_bytes = facts_path.read_bytes()

                (proj / "pcb" / "carrier.tsx").write_text("export default () => (<board><broken);\n", encoding="utf8")
                bad_res = pcb_bridge.verify_pcb_project(proj)
                self.assertFalse(bad_res["passed"])
                self.assertIn(bad_res.get("errorCode"), ("TSX_SYNTAX_ERROR", "TSX_COMPILE_ERROR"))
                self.assertEqual(facts_path.read_bytes(), before_bytes)
            finally:
                if old_offline is None:
                    os.environ.pop("BENCHFORM_OFFLINE", None)
                else:
                    os.environ["BENCHFORM_OFFLINE"] = old_offline

            # 4. Corrupt pcb-facts.json causes GeoSpec to fail explicitly with check == "pcbFacts"
            (proj / ".benchform" / "pcb-facts.json").write_text("{corrupt json", encoding="utf8")
            rig = gs.load_rig(proj)
            self.assertTrue(rig.get("_pcbFactsError"))
            session = studio.ModelSession(proj)
            report = session.geospec_payload()
            self.assertFalse(report["passed"])
            self.assertTrue(any(e.get("check") == "pcbFacts" for e in report["errors"]), report["errors"])

    def test_worker_process_tree_timeout_does_not_hang(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            proj = _copy_esp32(Path(td) / "esp32_timeout")
            hung_worker = Path(td) / "hung_worker.mjs"
            # Spawns a grandchild Node process inheriting stdio so naive proc.kill() would hang on Windows
            hung_worker.write_text(
                "import { spawn } from 'node:child_process';\n"
                "spawn(process.execPath, ['-e', 'setTimeout(() => {}, 60000)'], { stdio: 'inherit' });\n"
                "setTimeout(() => {}, 60000);\n",
                encoding="utf8",
            )
            old_worker = os.environ.get("BENCHFORM_PCB_WORKER")
            os.environ["BENCHFORM_PCB_WORKER"] = str(hung_worker)
            t0 = time.perf_counter()
            try:
                res = pcb_bridge.verify_pcb_project(proj, timeout_sec=1)
            finally:
                if old_worker is None:
                    os.environ.pop("BENCHFORM_PCB_WORKER", None)
                else:
                    os.environ["BENCHFORM_PCB_WORKER"] = old_worker
            elapsed = time.perf_counter() - t0
            self.assertFalse(res["passed"])
            self.assertEqual(res["errorCode"], "PCB_TIMEOUT")
            self.assertLess(elapsed, 8.0, f"Process-tree timeout took too long ({elapsed:.2f}s)")

    def test_studio_cli_verify_pcb_flag(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            proj = _copy_esp32(Path(td) / "esp32_cli")
            env = {**os.environ, "BENCHFORM_OFFLINE": "1"}
            proc = subprocess.run(
                [sys.executable, str(STUDIO_PATH), str(proj), "--verify-pcb"],
                capture_output=True,
                text=True,
                env=env,
                timeout=60,
                check=False,
            )
            self.assertEqual(proc.returncode, 0, proc.stderr)
            payload = json.loads(proc.stdout)
            self.assertTrue(payload["passed"], payload)
            self.assertTrue((proj / ".benchform" / "pcb-facts.json").is_file())


if __name__ == "__main__":
    unittest.main(verbosity=2)
