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
from types import SimpleNamespace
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

    # Regression: ISSUE-007 — a mistyped dimension was answered with advice to replace the revision file
    # Found by /qa on 2026-12-24
    # Report: .gstack/qa-reports/qa-report-benchform-2026-12-24.md
    def test_unknown_and_missing_dimensions_are_named(self) -> None:
        base = dict(self.session.versions[-1])
        for params, message in (
            ({**base, "diamter": 11}, "Unknown dimension 'diamter'. model.py has: diameter, "),
            ({k: v for k, v in base.items() if k != "wall"}, "Missing dimension 'wall'."),
            ([11], "Dimensions must be an object"),
        ):
            with self.subTest(message), self.assertRaises(ValueError) as caught:
                studio.evaluate(self.session.module, params)
            self.assertIn(message, str(caught.exception))
            self.assertNotIn("revision", str(caught.exception))
    # Regression: ISSUE-009 — a build(p) that returned no parts passed every check
    # Found by /qa on 2026-12-24
    # Report: .gstack/qa-reports/qa-report-benchform-2026-12-24.md
    def test_a_model_without_parts_is_rejected(self) -> None:
        for built in ([], None):
            module = SimpleNamespace(title="Empty", params={}, steps=[], build=lambda p: built)
            with self.subTest(built), self.assertRaisesRegex(ValueError, "returned no parts"):
                studio.evaluate(module, {})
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

    def _gap_project(self, root: Path, gap: float) -> Path:
        (root / "model.py").write_text(
            "import cadquery as cq\n"
            'title, steps = "Gap", ["Print."]\n'
            f'params = {{"gap": ("Gap", {gap}, 0, 5, 0.01), "size": ("Size", 10, 5, 20, 1)}}\n'
            "def build(p):\n"
            '    a = cq.Workplane("XY").box(p["size"], 10, 10)\n'
            '    b = a.translate((p["size"] + p["gap"], 0, 0))\n'
            '    return [("a", "A", a.val(), "#aabbcc", "print"), ("b", "B", b.val(), "#aabbcc", "print")]\n',
            encoding="utf8",
        )
        return root

    def test_model_edit_wins_over_an_older_studio_edit(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            root = self._gap_project(Path(td), 1)
            live = studio.ModelSession(root)
            live.save_params({"gap": 3, "size": 12}, 1)
            self.assertEqual(live.saved_edits()["gap"], {"inUse": 3, "modelDefault": 1})
            # An unrelated edit keeps both studio values.
            (root / "model.py").write_text((root / "model.py").read_text(encoding="utf8") + "# note\n", encoding="utf8")
            self.assertEqual(live.reload_model()["p"], {"gap": 3, "size": 12})

            history = (root / "revisions.json").read_bytes()
            self._gap_project(root, 0.05)
            fresh = studio.ModelSession(root)
            for session in (fresh, live):
                if session is live:
                    session.reload_model()
                # The edited default wins; the untouched studio value stays.
                self.assertEqual(session.ensure_result()[0]["p"], {"gap": 0.05, "size": 12})
                self.assertFalse(session.geospec_payload()["passed"])
                self.assertEqual(list(session.saved_edits()), ["size"])
            self.assertEqual((root / "revisions.json").read_bytes(), history, "reading must not rewrite history")

            # A later studio edit wins again, and survives a restart.
            live.save_params({"gap": 2, "size": 12}, len(live.versions))
            self.assertEqual(studio.ModelSession(root).ensure_result()[0]["p"], {"gap": 2, "size": 12})
            # Putting back a default used earlier still counts as an edit.
            self._gap_project(root, 1)
            self.assertEqual(studio.ModelSession(root).ensure_result()[0]["p"], {"gap": 1, "size": 12})

    def test_history_without_a_baseline_file(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            root = self._gap_project(Path(td), 1)
            (root / "revisions.json").write_text('[{"gap": 1, "size": 10}, {"gap": 3, "size": 10}]', encoding="utf8")
            self.assertEqual(studio.ModelSession(root).versions[-1]["gap"], 3)
            self._gap_project(root, 0.5)
            self.assertEqual(studio.ModelSession(root).versions[-1]["gap"], 0.5)

    # Regression: ISSUE-001 — saving a dimension hid a newer model.py and erased another studio's save
    # Found by /qa on 2026-12-24
    # Report: .gstack/qa-reports/qa-report-benchform-2026-12-24.md
    def test_save_refuses_when_the_design_changed_on_disk(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            root = self._gap_project(Path(td), 1)
            live = studio.ModelSession(root)
            self._gap_project(root, 0.05)
            with self.assertRaisesRegex(ValueError, "Reload"):
                live.save_params({"gap": 1, "size": 12}, 1)
            self.assertTrue(live.model_changed(), "a refused save must keep the reload flag")
            self.assertFalse((root / "revisions.json").exists())

            live.reload_model()
            studio.ModelSession(root).save_params({"gap": 2, "size": 10}, 1)
            with self.assertRaisesRegex(ValueError, "Reload"):
                live.save_params({"gap": 3, "size": 10}, 1)
            saved = json.loads((root / "revisions.json").read_text(encoding="utf8"))
            self.assertEqual([v["gap"] for v in saved], [0.05, 2])

            live.reload_model()
            self.assertEqual(len(live.save_params({"gap": 3, "size": 10}, 2)["versions"]), 3)
    # Regression: ISSUE-003 — a saved studio edit stopped the project opening after model.py's parameters changed
    # Found by /qa on 2026-12-24
    # Report: .gstack/qa-reports/qa-report-benchform-2026-12-24.md
    def test_saved_edit_that_no_longer_fits_opens_with_defaults(self) -> None:
        added = '"size": ("Size", 10, 5, 20, 1), "tilt": ("Tilt", 1, 0, 9, 1)}'
        cases = {
            "parameter added": ('"size": ("Size", 10, 5, 20, 1)}', added),
            "range narrowed": ("0, 5, 0.01", "0, 2, 0.01"),
            "geometry rejected": ("def build(p):\n", 'def build(p):\n    if p["gap"] > 2: raise ValueError("too wide")\n'),
        }
        for name, (old, new) in cases.items():
            for eager in (True, False):
                with self.subTest(name, eager=eager), tempfile.TemporaryDirectory() as td:
                    root = self._gap_project(Path(td), 1)
                    studio.ModelSession(root).save_params({"gap": 3, "size": 12}, 1)
                    history = (root / "revisions.json").read_bytes()
                    source = (root / "model.py").read_text(encoding="utf8")
                    self.assertEqual(source.count(old), 1)
                    (root / "model.py").write_text(source.replace(old, new), encoding="utf8")

                    session = studio.ModelSession(root, eager_eval=eager)
                    report = session.geospec_payload()
                    self.assertEqual(report["revision"], 1)
                    self.assertIs(session.geospec_payload(), report, "the report must be cached")
                    scene = session.scene_payload()
                    self.assertEqual((scene["p"]["gap"], scene["p"]["size"]), (1, 10))
                    self.assertTrue(scene["schemaReset"])
                    self.assertEqual((root / "revisions.json").read_bytes(), history, "opening must not rewrite history")

                    # The next save starts a new history but keeps the old one beside it.
                    saved = session.save_params({**scene["p"], "gap": 2}, 1)
                    self.assertFalse(saved.get("schemaReset", False))
                    self.assertEqual((root / "revisions.bak.json").read_bytes(), history)
                    self.assertEqual(studio.ModelSession(root).ensure_result()[0]["p"]["gap"], 2)
    # Regression: ISSUE-013 — adding a second parameter replaced the backup of the user's versions with bare defaults
    # Found by /qa on 2026-12-24
    # Report: .gstack/qa-reports/qa-report-benchform-2026-12-24.md
    def test_adding_parameters_twice_keeps_the_backup_of_saved_versions(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            root = self._gap_project(Path(td), 1)
            live = studio.ModelSession(root)
            live.save_params({"gap": 3, "size": 12}, 1)
            history = (root / "revisions.json").read_bytes()
            for extra in ('"tilt": ("Tilt", 1, 0, 9, 1)', '"lip": ("Lip", 1, 0, 9, 1)'):
                source = (root / "model.py").read_text(encoding="utf8")
                (root / "model.py").write_text(source.replace("params = {", f"params = {{{extra}, "), encoding="utf8")
                self.assertTrue(live.reload_model()["schemaReset"])
                self.assertEqual((root / "revisions.bak.json").read_bytes(), history)
    def test_reload_without_saved_versions_uses_new_defaults(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            session = studio.ModelSession(self._gap_project(Path(td), 1))
            self._gap_project(Path(td), 0.05)
            self.assertEqual(session.reload_model()["p"]["gap"], 0.05)

    # Regression: ISSUE-005 — on Windows two studios could start on the same --port and the second URL gave 404
    # Found by /qa on 2026-12-24
    # Report: .gstack/qa-reports/qa-report-benchform-2026-12-24.md
    def test_a_port_in_use_is_reported(self) -> None:
        handler = studio.make_handler(self.session, "/a/", [""])
        with studio.StudioHTTPServer(("127.0.0.1", 0), handler) as first:
            with self.assertRaises(OSError):
                studio.StudioHTTPServer(("127.0.0.1", first.server_port), handler).server_close()
            res = subprocess.run(
                [sys.executable, str(STUDIO_PATH), str(self.project_dir), "--no-browser", "--port", str(first.server_port)],
                capture_output=True,
                text=True,
                timeout=60,
            )
        self.assertNotEqual(res.returncode, 0)
        self.assertEqual(res.stdout, "", "no URL may be printed")
        self.assertIn(f"Port {first.server_port} is already in use", res.stderr)
        self.assertNotIn("Traceback", res.stderr)
    # Regression: ISSUE-010 — print() in model.py corrupted the JSON that --geospec writes to stdout
    # Found by /qa on 2026-12-24
    # Report: .gstack/qa-reports/qa-report-benchform-2026-12-24.md
    def test_cli_geospec_prints_only_json(self) -> None:
        model = self.project_dir / "model.py"
        source = model.read_text(encoding="utf8").replace("def build(p):\n", 'def build(p):\n    print("building")\n')
        model.write_text('print("loading")\n' + source, encoding="utf8")
        for extra in ([], ["--printer", "bambu_a1_mini"]):
            with self.subTest(extra):
                proc = subprocess.run(
                    [sys.executable, str(STUDIO_PATH), str(self.project_dir), "--geospec", *extra],
                    capture_output=True, text=True, timeout=60,
                )
                self.assertEqual(proc.returncode, 0, proc.stderr)
                self.assertEqual(json.loads(proc.stdout)["bedMm"][0], 180 if extra else 256)
                self.assertIn("loading", proc.stderr)
                self.assertEqual(proc.stderr.count("building"), 1)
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

    def test_slice_endpoint_validation_lru_and_nonblocking_concurrency(self) -> None:
        prefix = "/slice-test-token/"
        host_ref = [""]
        handler_cls = studio.make_handler(self.session, prefix, host_ref)
        server = studio.StudioHTTPServer(("127.0.0.1", 0), handler_cls)
        host = f"127.0.0.1:{server.server_port}"
        host_ref[0] = host
        base_url = f"http://{host}{prefix}"
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()

        try:
            # 1. Input fuzzing -> HTTP 400
            for qs in (
                "layer_height=0",
                "layer_height=-0.2",
                "layer_height=nan",
                "infill=999",
                "infill=-5",
                "printer=not_a_printer",
            ):
                st, _, raw = _request(f"{base_url}slice?{qs}")
                self.assertEqual(st, 400, (qs, raw))
                self.assertIn("error", json.loads(raw))

            # 2. Valid analytical slice succeeds & LRU stays bounded at 16 entries
            for idx in range(20):
                lh = round(0.08 + idx * 0.02, 2)
                st, _, raw = _request(f"{base_url}slice?layer_height={lh}&infill=20&orca=0")
                self.assertEqual(st, 200, raw)
                payload = json.loads(raw)
                self.assertTrue(payload["passed"])
                self.assertIn("slicerBackend", payload)
            self.assertLessEqual(len(self.session._slice_cache), studio.SLICE_CACHE_MAX)

            # 3. Slow Orca slice must NOT block /status or /scene
            started, release = threading.Event(), threading.Event()
            real_slice = studio.gs.slice_plate_analysis

            def slow_slice(*args, **kwargs):
                started.set()
                release.wait(10)
                return real_slice(*args, **kwargs)

            with mock.patch.object(studio.gs, "slice_plate_analysis", side_effect=slow_slice):
                with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
                    fut_slice = pool.submit(_request, f"{base_url}slice?layer_height=0.22&infill=33&orca=1")
                    self.assertTrue(started.wait(5))
                    t0 = time.perf_counter()
                    st_status, _, _ = _request(base_url + "status")
                    status_ms = (time.perf_counter() - t0) * 1000
                    self.assertEqual(st_status, 200)
                    self.assertLess(status_ms, 500.0, f"/status blocked during /slice: {status_ms:.1f} ms")
                    release.set()
                    st_sl, _, _ = fut_slice.result(timeout=10)
                    self.assertEqual(st_sl, 200)
        finally:
            server.shutdown()
            server.server_close()

    def test_pcb_endpoint_security_and_csp_headers(self) -> None:
        pcb_dir = self.project_dir / ".benchform" / "pcb"
        pcb_dir.mkdir(parents=True, exist_ok=True)
        (pcb_dir / "pcb.svg").write_text("<svg xmlns='http://www.w3.org/2000/svg'></svg>", encoding="utf8")
        (pcb_dir / "secret.txt").write_text("nope", encoding="utf8")
        # Huge sparse/byte file > 25 MB to test 413 pre-stat limit
        big_file = pcb_dir / "huge.glb"
        with big_file.open("wb") as fh:
            fh.truncate(26 * 1024 * 1024)

        prefix = "/pcb-sec-token/"
        host_ref = [""]
        handler_cls = studio.make_handler(self.session, prefix, host_ref)
        server = studio.StudioHTTPServer(("127.0.0.1", 0), handler_cls)
        host = f"127.0.0.1:{server.server_port}"
        host_ref[0] = host
        base_url = f"http://{host}{prefix}"
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()

        try:
            # Valid SVG has sandboxed CSP + nosniff
            st, headers, body = _request(base_url + "pcb/pcb.svg")
            self.assertEqual(st, 200)
            self.assertIn("<svg", body.decode("utf8"))
            self.assertIn("sandbox", headers.get("content-security-policy", ""))
            self.assertEqual(headers.get("x-content-type-options"), "nosniff")

            # Traversal and non-whitelisted extension -> 404
            for bad in (
                "pcb/%2e%2e%2fmodel.py",
                "pcb/..%5cmodel.py",
                "pcb/secret.txt",
                "pcb/nested/pcb.svg",
            ):
                st, _, _ = _request(base_url + bad)
                self.assertEqual(st, 404, f"Expected 404 for {bad}, got {st}")

            # Oversized asset -> 413
            st, _, _ = _request(base_url + "pcb/huge.glb")
            self.assertEqual(st, 413)
        finally:
            server.shutdown()
            server.server_close()

    def test_packaging_guardrail_and_manifest_version_parity(self) -> None:
        zip_path = ROOT / "outputs" / "Benchform-plugin.zip"
        self.assertTrue(zip_path.is_file(), "Run npm run pack before running test_studio.py")
        self.assertLess(zip_path.stat().st_size, 1024 * 1024)
        with zipfile.ZipFile(zip_path) as zf:
            names = zf.namelist()
        self.assertTrue(any(n.endswith("/scripts/pcb_worker.mjs") for n in names))
        self.assertTrue(any(n.endswith("/scripts/pcb_bridge.py") for n in names))
        self.assertTrue(any(n.endswith("/assets/studio.js") for n in names))
        self.assertTrue(any(n.endswith("/assets/src/main.js") for n in names))
        for forbidden in ("node_modules/", "/.benchform/", ".map"):
            self.assertFalse(any(forbidden in n for n in names), f"Forbidden entry {forbidden} in plugin zip")

        # All 5 version manifests must agree
        pkg_ver = json.loads((ROOT / "package.json").read_text(encoding="utf8"))["version"]
        claude_ver = json.loads(
            (ROOT / "outputs/Benchform/plugins/benchform/.claude-plugin/plugin.json").read_text(encoding="utf8")
        )["version"]
        codex_ver = json.loads(
            (ROOT / "outputs/Benchform/plugins/benchform/.codex-plugin/plugin.json").read_text(encoding="utf8")
        )["version"]
        mkt = json.loads(
            (ROOT / "outputs/Benchform/.claude-plugin/marketplace.json").read_text(encoding="utf8")
        )
        getting_started = (ROOT / "outputs/Benchform/Getting-started.md").read_text(encoding="utf8").splitlines()[0]
        self.assertEqual(claude_ver, pkg_ver)
        self.assertEqual(codex_ver, pkg_ver)
        self.assertEqual(mkt["version"], pkg_ver)
        self.assertEqual(mkt["plugins"][0]["version"], pkg_ver)
        self.assertIn(pkg_ver, getting_started)

    def test_legacy_projects_evaluate_cleanly(self) -> None:
        for name in ("Twin-Bridge", "Penguin", "Reachy-Workshop"):
            proj = ROOT / "outputs" / name
            if not proj.is_dir():
                continue
            with self.subTest(project=name):
                sess = studio.ModelSession(proj)
                scene, _shapes, _meshes = sess.result
                json.dumps(scene, allow_nan=False)
                report = sess.geospec_payload()
                json.dumps(report, allow_nan=False)


if __name__ == "__main__":
    unittest.main(verbosity=2)
