# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["cadquery==2.6.1","trimesh==4.9.0","mujoco==3.3.7","networkx==3.5","lxml==6.0.2"]
# ///
"""Automated backend, export, caching, concurrency, and live-reload tests for Benchform."""

from __future__ import annotations

import concurrent.futures
import gzip
import importlib.util
import io
import json
import math
import subprocess
import sys
import tempfile
import threading
import time
import unittest
import urllib.error
import urllib.request
import zipfile
from pathlib import Path
from unittest import mock

import cadquery as cq
import trimesh as tm

ROOT = Path(__file__).resolve().parent.parent
STUDIO_PATH = (
    ROOT
    / "outputs"
    / "Benchform"
    / "plugins"
    / "benchform"
    / "skills"
    / "benchform"
    / "scripts"
    / "studio.py"
)

spec = importlib.util.spec_from_file_location("benchform_studio", STUDIO_PATH)
assert spec and spec.loader
studio = importlib.util.module_from_spec(spec)
spec.loader.exec_module(studio)


def _request(
    url: str,
    *,
    method: str = "GET",
    headers: dict[str, str] | None = None,
    body: bytes | None = None,
) -> tuple[int, dict[str, str], bytes]:
    req = urllib.request.Request(url, data=body, headers=headers or {}, method=method)
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            return resp.status, {k.lower(): v for k, v in resp.headers.items()}, resp.read()
    except urllib.error.HTTPError as err:
        return err.code, {k.lower(): v for k, v in err.headers.items()}, err.read()


class BenchformBackendTests(unittest.TestCase):
    def setUp(self) -> None:
        self._tmp = tempfile.TemporaryDirectory()
        self.project_dir = Path(self._tmp.name) / "demo_project"
        self.session = studio.ModelSession(self.project_dir, demo=True)

    def tearDown(self) -> None:
        self._tmp.cleanup()

    def test_default_evaluation_and_mujoco_sweep(self) -> None:
        scene, shapes, meshes = self.session.result
        self.assertEqual(scene["title"], "Twin cable bridge")
        self.assertEqual(len(scene["parts"]), 4)
        self.assertEqual(len(shapes), 4)
        self.assertTrue(all(mesh.is_volume for mesh in meshes.values()))

        track = scene["track"]
        self.assertGreater(max(track), 43.0)
        self.assertLess(min(track), -43.0)
        self.assertLess(abs(track[-1]), 2.0)

    def test_parameter_validation(self) -> None:
        base = dict(self.session.versions[-1])

        with self.assertRaises(ValueError):
            studio.evaluate(self.session.module, {**base, "diameter": True})
        with self.assertRaises(ValueError):
            studio.evaluate(self.session.module, {**base, "diameter": float("nan")})
        with self.assertRaises(ValueError):
            studio.evaluate(self.session.module, {**base, "diameter": 99.0})
        with self.assertRaises(ValueError):
            studio.evaluate(self.session.module, {**base, "opening": 11.5})
        with self.assertRaises(ValueError):
            studio.evaluate(self.session.module, {k: v for k, v in base.items() if k != "wall"})

    def test_export_bundle_geometry_and_caching(self) -> None:
        with mock.patch.object(studio, "package", wraps=studio.package) as spy:
            bundle1 = self.session.get_bundle()
            bundle2 = self.session.get_bundle()
            self.assertEqual(spy.call_count, 1)
            self.assertIs(bundle1, bundle2)

            # Individual exports should reuse cached bundle without re-running package()
            step_bytes, _ = self.session.get_export("assembly.step")
            threemf_bytes, _ = self.session.get_export("plate.3mf")
            parts_zip, _ = self.session.get_export("parts.zip")
            self.assertEqual(spy.call_count, 1)
            self.assertGreater(len(step_bytes), 1000)
            self.assertGreater(len(threemf_bytes), 1000)

            with zipfile.ZipFile(io.BytesIO(parts_zip)) as zf:
                self.assertEqual(sorted(zf.namelist()), ["front.stl", "rear.stl"])

        # Re-import STEP, 3MF, and STLs to verify manufacturing integrity
        with tempfile.TemporaryDirectory() as td:
            out = Path(td)
            with zipfile.ZipFile(io.BytesIO(bundle1)) as zf:
                zf.extractall(out)

            imported_step = cq.importers.importStep(str(out / "assembly.step"))
            self.assertTrue(imported_step.val().isValid())
            self.assertEqual(imported_step.solids().size(), 4)

            plate_scene = tm.load_scene(out / "plate.3mf")
            self.assertEqual(len(plate_scene.geometry), 2)
            self.assertGreaterEqual(float(plate_scene.bounds.min()), -0.001)
            self.assertLess(float(plate_scene.bounds.max()), 256.0)
            for mesh in plate_scene.geometry.values():
                self.assertTrue(mesh.is_volume)

            meta = json.loads((out / "build.json").read_text(encoding="utf8"))
            for part in meta["parts"]:
                self.assertNotIn("v", part)
                self.assertNotIn("f", part)
                if part["role"] == "print":
                    stl_mesh = tm.load_mesh(out / f"{part['id']}.stl")
                    self.assertTrue(stl_mesh.is_volume)
                    self.assertTrue(math.isclose(stl_mesh.volume, part["volume"], rel_tol=0.005))

    def test_http_server_security_gzip_save_concurrency_and_live_reload(self) -> None:
        prefix = "/test-token-123456/"
        host_ref = [""]
        handler_cls = studio.make_handler(self.session, prefix, host_ref)
        server = studio.StudioHTTPServer(("127.0.0.1", 0), handler_cls)
        host = f"127.0.0.1:{server.server_port}"
        host_ref[0] = host
        base_url = f"http://{host}{prefix}"
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()

        try:
            # 1. Wrong prefix -> 404
            status, _, _ = _request(f"http://{host}/wrong/scene")
            self.assertEqual(status, 404)

            # 2. Gzipped /scene and /studio.js
            status, headers, raw = _request(
                base_url + "scene", headers={"Accept-Encoding": "gzip"}
            )
            self.assertEqual(status, 200)
            self.assertEqual(headers.get("content-encoding"), "gzip")
            scene = json.loads(gzip.decompress(raw).decode("utf8"))
            self.assertEqual(scene["title"], "Twin cable bridge")
            self.assertFalse(scene["modelChanged"])

            status, headers, raw_js = _request(
                base_url + "studio.js", headers={"Accept-Encoding": "gzip"}
            )
            self.assertEqual(status, 200)
            self.assertEqual(headers.get("content-encoding"), "gzip")
            self.assertGreater(len(gzip.decompress(raw_js)), 100_000)

            # 3. POST /save security: missing Origin -> 403
            body = json.dumps({"p": {**scene["p"], "diameter": 12}, "revision": 1}).encode("utf8")
            status, _, _ = _request(
                base_url + "save",
                method="POST",
                headers={"Content-Type": "application/json"},
                body=body,
            )
            self.assertEqual(status, 403)

            # 4. Valid POST /save with charset in Content-Type
            status, _, raw = _request(
                base_url + "save",
                method="POST",
                headers={
                    "Origin": f"http://{host}",
                    "Content-Type": "application/json; charset=utf-8",
                },
                body=body,
            )
            self.assertEqual(status, 200)
            saved = json.loads(raw.decode("utf8"))
            self.assertEqual(len(saved["versions"]), 2)
            self.assertEqual(saved["p"]["diameter"], 12)
            self.assertTrue((self.project_dir / "revisions.json").is_file())

            # 5. Stale revision conflict -> 400
            status, _, raw = _request(
                base_url + "save",
                method="POST",
                headers={
                    "Origin": f"http://{host}",
                    "Content-Type": "application/json",
                },
                body=body,
            )
            self.assertEqual(status, 400)
            self.assertIn("latest revision", json.loads(raw)["error"])

            # 6. Concurrent GET requests over ThreadingHTTPServer + printer profile export
            endpoints = [
                "status",
                "scene",
                "assembly.step",
                "plate.3mf",
                "plate.3mf?printer=bambu_a1_mini",
                "parts.zip",
                "download.zip",
            ]
            with concurrent.futures.ThreadPoolExecutor(max_workers=7) as pool:
                futs = [pool.submit(_request, base_url + ep) for ep in endpoints]
                results = {}
                for ep, fut in zip(endpoints, futs):
                    st, _, payload = fut.result()
                    self.assertEqual(st, 200, f"endpoint {ep} failed")
                    self.assertGreater(len(payload), 10)
                    results[ep] = payload

            # Verify custom 180 mm A1 mini 3MF fits within 180 mm bed
            mini_scene = tm.load_scene(io.BytesIO(results["plate.3mf?printer=bambu_a1_mini"]), file_type="3mf")
            self.assertEqual(len(mini_scene.geometry), 2)
            self.assertGreaterEqual(float(mini_scene.bounds.min()), -0.001)
            self.assertLess(float(mini_scene.bounds.max()), 180.0)

            # Invalid printer profile -> 400
            status, _, raw = _request(base_url + "plate.3mf?printer=unknown_printer")
            self.assertEqual(status, 400)
            self.assertIn("Unknown printer", json.loads(raw)["error"])

            # 7. Live reload: detect edit on disk via /status
            status, _, raw = _request(base_url + "status")
            self.assertFalse(json.loads(raw)["modelChanged"])

            model_file = self.project_dir / "model.py"
            original_src = model_file.read_text(encoding="utf8")
            time.sleep(0.02)
            model_file.write_text(
                original_src.replace('title = "Twin cable bridge"', 'title = "Twin cable bridge v2"'),
                encoding="utf8",
            )

            status, _, raw = _request(base_url + "status")
            self.assertTrue(json.loads(raw)["modelChanged"])

            # POST /reload without Origin -> 403
            status, _, _ = _request(base_url + "reload", method="POST")
            self.assertEqual(status, 403)

            # Valid POST /reload updates title and keeps revisions
            status, _, raw = _request(
                base_url + "reload",
                method="POST",
                headers={"Origin": f"http://{host}"},
            )
            self.assertEqual(status, 200)
            reloaded = json.loads(raw.decode("utf8"))
            self.assertEqual(reloaded["title"], "Twin cable bridge v2")
            self.assertTrue(reloaded["reloaded"])
            self.assertFalse(reloaded.get("schemaReset", False))
            self.assertEqual(len(reloaded["versions"]), 2)
            self.assertEqual(reloaded["p"]["diameter"], 12)

            # 8. Broken model.py on disk -> POST /reload returns 400 and rolls back atomically
            time.sleep(0.02)
            model_file.write_text("def broken(:\n", encoding="utf8")
            status, _, raw = _request(
                base_url + "reload",
                method="POST",
                headers={"Origin": f"http://{host}"},
            )
            self.assertEqual(status, 400)
            self.assertIn("error", json.loads(raw))

            # Last good scene still works!
            status, _, raw = _request(base_url + "scene")
            self.assertEqual(status, 200)
            self.assertEqual(json.loads(raw)["title"], "Twin cable bridge v2")

            # 9. Schema change on disk -> POST /reload resets params and backs up revisions.json
            time.sleep(0.02)
            updated_schema = original_src.replace(
                '"opening": ("Clip opening", 9.4, 6, 12, .1)}',
                '"opening": ("Clip opening", 9.4, 6, 12, .1), "fillet": ("Edge fillet", 1.0, 0.2, 3.0, .1)}',
            )
            model_file.write_text(updated_schema, encoding="utf8")
            status, _, raw = _request(
                base_url + "reload",
                method="POST",
                headers={"Origin": f"http://{host}"},
            )
            self.assertEqual(status, 200)
            schema_data = json.loads(raw.decode("utf8"))
            self.assertTrue(schema_data["schemaReset"])
            self.assertIn("fillet", schema_data["p"])
            self.assertEqual(len(schema_data["versions"]), 1)
            self.assertTrue((self.project_dir / "revisions.bak.json").is_file())
        finally:
            server.shutdown()
            server.server_close()

    def test_cli_export_flag(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            proj = Path(td) / "cli_demo"
            out_zip = Path(td) / "export.zip"
            proc = subprocess.run(
                [sys.executable, str(STUDIO_PATH), str(proj), "--demo", "--export", str(out_zip)],
                capture_output=True,
                text=True,
                timeout=60,
                check=False,
            )
            self.assertEqual(proc.returncode, 0, proc.stderr)
            self.assertTrue(out_zip.is_file())
            with zipfile.ZipFile(out_zip) as zf:
                names = set(zf.namelist())
                self.assertTrue({"assembly.step", "plate.3mf", "front.stl", "rear.stl", "build.json"} <= names)


if __name__ == "__main__":
    unittest.main(verbosity=2)
