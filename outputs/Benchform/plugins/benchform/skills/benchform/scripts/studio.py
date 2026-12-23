# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["cadquery==2.6.1","trimesh==4.9.0","mujoco==3.3.7","networkx==3.5","lxml==6.0.2"]
# ///
"""Benchform local 3D CAD studio server and manufacturing exporter."""

from __future__ import annotations

import argparse
import gzip
import io
import json
import math
import re
import runpy
import secrets
import shutil
import sys
import tempfile
import threading
import urllib.parse
import webbrowser
import zipfile
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from types import SimpleNamespace
from typing import Any

import cadquery as cq
import mujoco as mj
import trimesh as tm

SCRIPTS_DIR = Path(__file__).resolve().parent
if str(SCRIPTS_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPTS_DIR))
import geospec as gs

ASSETS = SCRIPTS_DIR.parent / "assets"
HEX_COLOR_RE = re.compile(r"^#[0-9a-fA-F]{6}$")
PART_KEY_RE = re.compile(r"^[a-z][a-z0-9_-]*$")
MAX_POST_BYTES = 65_536
GZIP_MIN_BYTES = 4_096

PRINTER_PROFILES = gs.PRINTER_PROFILES
DEFAULT_BED: tuple[float, float, float] = (256.0, 256.0, 256.0)


def motion(j: dict[str, Any] | None) -> list[float]:
    """Run the MuJoCo world-Z hinge trajectory sweep for a single joint."""
    if not j:
        return []
    limit = j["limit"]
    xml = f"""<mujoco><option timestep="0.002"/><worldbody><body>
    <inertial pos="0 0 0" mass="0.1" diaginertia="{j['inertia']} {j['inertia']} {j['inertia']}"/>
    <joint name="yaw" axis="0 0 1" type="hinge" range="{-limit} {limit}" limited="true" damping="{j['damping']}"/>
    </body></worldbody></mujoco>"""
    model = mj.MjModel.from_xml_string(xml)
    data = mj.MjData(model)
    track = [0.0]
    for target in (limit, -limit, 0):
        for step in range(750):
            err = math.radians(target) - data.qpos[0]
            tau = 0.08 * err - 0.004 * data.qvel[0]
            data.qfrc_applied[0] = max(-j["torque"], min(j["torque"], tau))
            mj.mj_step(model, data)
            if step % 10 == 9:
                track.append(round(math.degrees(data.qpos[0]), 4))
    return track


def evaluate(m: SimpleNamespace, p: dict[str, Any]) -> tuple[dict[str, Any], dict[str, Any], dict[str, Any]]:
    """Validate parameters, build CadQuery shapes, tessellate meshes, and simulate motion."""
    if not isinstance(p, dict) or p.keys() != m.params.keys():
        raise ValueError("Parameter list changed. Start a new revision file.")
    for key, (label, _default, lo, hi, _step) in m.params.items():
        val = p[key]
        if type(val) not in (float, int) or not math.isfinite(val) or not lo <= val <= hi:
            raise ValueError(f"{label} must be within {lo} to {hi} mm.")

    parts: list[dict[str, Any]] = []
    shapes: dict[str, Any] = {}
    meshes: dict[str, Any] = {}

    for key, name, shape, color, role in m.build(p):
        if not PART_KEY_RE.fullmatch(key) or key in shapes or role not in ("print", "reference", "buy"):
            raise ValueError("Invalid part key or role")
        if not isinstance(color, str) or not HEX_COLOR_RE.fullmatch(color):
            raise ValueError(f"{name} has an invalid hex color: {color!r}")
        if not shape.isValid() or not shape.Solids() or shape.Volume() <= 0:
            raise ValueError(f"{name} has invalid geometry")

        vertices, faces = shape.tessellate(0.04, 0.12)
        mesh = tm.Trimesh([v.toTuple() for v in vertices], faces)
        if not mesh.is_volume:
            raise ValueError(f"{name} needs a closed, oriented mesh")

        shapes[key] = shape
        meshes[key] = mesh
        parts.append(
            dict(
                id=key,
                name=name,
                color=color,
                role=role,
                volume=round(shape.Volume(), 2),
                size=mesh.extents.round(2).tolist(),
                bounds=[mesh.bounds[0].round(3).tolist(), mesh.bounds[1].round(3).tolist()],
                v=mesh.vertices.flatten().tolist(),
                f=mesh.faces.flatten().tolist(),
            )
        )

    joint = getattr(m, "joint", None)
    if joint and not set(joint["moving"]) <= shapes.keys():
        raise ValueError("Unknown moving part")

    scene = dict(
        title=m.title,
        params=m.params,
        p=p,
        parts=parts,
        steps=m.steps,
        assembly=getattr(m, "assembly", None),
        printers=list(PRINTER_PROFILES.values()),
        joint=joint,
        track=motion(joint),
    )
    return scene, shapes, meshes


def pack_plate(
    parts: list[dict[str, Any]],
    meshes: dict[str, Any],
    bed: tuple[float, float, float] = DEFAULT_BED,
    margin: float = 5.0,
    gap: float = 6.0,
) -> dict[str, list[float]]:
    """Pack printable parts onto a build plate in rows, centered on the bed."""
    bed_x, bed_y, bed_z = bed
    x = margin
    y = margin
    row_depth = 0.0
    placed: list[tuple[str, float, float, float, float]] = []
    max_x = margin
    max_y = margin

    for part in parts:
        if part["role"] != "print":
            continue
        key = part["id"]
        mesh = meshes[key]
        w, l, h = (float(v) for v in mesh.extents)
        if x > margin and x + w > bed_x - margin:
            x = margin
            y += row_depth + gap
            row_depth = 0.0
        if x + w > bed_x - margin or y + l > bed_y - margin or h > bed_z:
            raise ValueError(
                f"Parts exceed the {int(bed_x)} × {int(bed_y)} × {int(bed_z)} mm build plate."
            )
        placed.append((key, x, y, w, l))
        max_x = max(max_x, x + w)
        max_y = max(max_y, y + l)
        x += w + gap
        row_depth = max(row_depth, l)

    if not placed:
        return {}

    used_w = max_x - margin
    used_l = max_y - margin
    shift_x = max(margin, (bed_x - used_w) / 2.0) - margin
    shift_y = max(margin, (bed_y - used_l) / 2.0) - margin

    offsets: dict[str, list[float]] = {}
    for key, px, py, _w, _l in placed:
        bmin = meshes[key].bounds[0]
        offsets[key] = [
            round(px + shift_x - float(bmin[0]), 4),
            round(py + shift_y - float(bmin[1]), 4),
            round(-float(bmin[2]), 4),
        ]
    return offsets


def package(
    result: tuple[dict[str, Any], dict[str, Any], dict[str, Any]],
    bed: tuple[float, float, float] = DEFAULT_BED,
) -> bytes:
    """Pack STEP assembly, per-part STLs, 3MF build plate, and build.json into a ZIP."""
    scene, shapes, meshes = result
    plate = tm.Scene()
    offsets = pack_plate(scene["parts"], meshes, bed=bed)

    with tempfile.TemporaryDirectory() as tmp_dir:
        folder = Path(tmp_dir)
        assy = cq.Assembly(name="Model")
        for part in scene["parts"]:
            key = part["id"]
            rgb = tuple(v / 255 for v in bytes.fromhex(part["color"].lstrip("#")))
            assy.add(shapes[key], name=key, color=cq.Color(*rgb))
            if part["role"] != "print":
                continue

            mesh = meshes[key].copy()
            mesh.apply_translation(offsets[key])
            mesh.export(folder / f"{key}.stl")
            plate.add_geometry(mesh, node_name=key, geom_name=key)

        if len(plate.geometry):
            plate.export(file_obj=str(folder / "plate.3mf"))
        assy.export(str(folder / "assembly.step"))
        build_meta = {
            **scene,
            "bed": list(bed),
            "plateOffsets": offsets,
            "parts": [
                {k: v for k, v in part.items() if k not in ("v", "f")}
                for part in scene["parts"]
            ],
        }
        (folder / "build.json").write_text(json.dumps(build_meta, indent=2), encoding="utf8")

        buf = io.BytesIO()
        with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as zf:
            for item in sorted(folder.iterdir()):
                zf.write(item, item.name)
        return buf.getvalue()


def _atomic_write_json(path: Path, data: Any) -> None:
    """Atomically write UTF-8 JSON to disk without leaking temp files on failure."""
    tmp_path: Path | None = None
    try:
        with tempfile.NamedTemporaryFile(
            mode="w",
            encoding="utf8",
            dir=path.parent,
            prefix=".revisions-",
            suffix=".tmp",
            delete=False,
        ) as tmp:
            tmp_path = Path(tmp.name)
            json.dump(data, tmp, indent=2)
            tmp.flush()
        tmp_path.replace(path)
        tmp_path = None
    finally:
        if tmp_path is not None and tmp_path.exists():
            try:
                tmp_path.unlink()
            except OSError:
                pass


def _file_signature(path: Path) -> tuple[int, int]:
    """Return a fast (mtime_ns, size) signature for change detection."""
    if not path.exists():
        return (0, 0)
    st = path.stat()
    return (st.st_mtime_ns, st.st_size)


def _load_model_module(model_path: Path, rig: dict[str, Any] | None = None) -> SimpleNamespace:
    """Execute a local model.py file with optional RIG context and validate required attributes."""
    init_globals = {"RIG": rig} if rig is not None else {}
    ns = SimpleNamespace(**runpy.run_path(str(model_path), init_globals=init_globals))
    for required in ("title", "params", "steps", "build"):
        if not hasattr(ns, required):
            raise ValueError(f"model.py is missing required attribute '{required}'.")
    return ns


def _default_params(m: SimpleNamespace) -> dict[str, Any]:
    return {k: v[1] for k, v in m.params.items()}


class ModelSession:
    """Thread-safe state holder for a Benchform project, rig.json, revisions, live reload, and export cache."""

    def __init__(self, root: Path, demo: bool = False) -> None:
        self.root = root.resolve()
        self.rig_path = self.root / "rig.json"
        self.history_path = self.root / "revisions.json"
        self._lock = threading.RLock()
        self._geospec_lock = threading.Lock()

        if demo and not (self.root / "model.py").exists() and not (self.root / "cad" / "model.py").exists():
            self.root.mkdir(exist_ok=True, parents=True)
            shutil.copyfile(ASSETS / "model.py", self.root / "model.py")

        self.rig = gs.load_rig(self.root)
        self.model_path = gs.resolve_model_path(self.root, self.rig)
        if not self.model_path.is_file():
            raise FileNotFoundError(f"Model file not found: {self.model_path}")

        self.module = _load_model_module(self.model_path, self.rig)
        self._model_sig = (_file_signature(self.model_path), _file_signature(self.rig_path))

        if self.history_path.exists():
            try:
                loaded = json.loads(self.history_path.read_text(encoding="utf8"))
            except json.JSONDecodeError as exc:
                raise ValueError(f"Invalid JSON in {self.history_path.name}: {exc}") from exc
            if not isinstance(loaded, list) or not loaded:
                raise ValueError(f"{self.history_path.name} must contain a non-empty list of parameter snapshots.")
            self.versions: list[dict[str, Any]] = loaded
        else:
            self.versions = [_default_params(self.module)]

        self.result = evaluate(self.module, self.versions[-1])
        self._bundle_cache: dict[tuple[Any, int, tuple[float, float, float]], bytes] = {}
        self._parts_zip_cache: dict[tuple[Any, int, tuple[float, float, float]], bytes] = {}
        self._geospec_cache: dict[tuple[Any, int], dict[str, Any]] = {}

    def _invalidate_cache(self) -> None:
        self._bundle_cache.clear()
        self._parts_zip_cache.clear()
        self._geospec_cache.clear()

    def has_study(self) -> bool:
        motion_file = self.root / "motion.bin"
        return motion_file.is_file() and not motion_file.is_symlink()

    def _current_sig(self) -> tuple[tuple[int, int], tuple[int, int]]:
        return (_file_signature(self.model_path), _file_signature(self.rig_path))

    def model_changed(self) -> bool:
        try:
            return self._current_sig() != self._model_sig
        except OSError:
            return False

    def status_payload(self) -> dict[str, Any]:
        with self._lock:
            return {
                "revision": len(self.versions),
                "modelMtime": self._model_sig[0][0],
                "modelChanged": self.model_changed(),
                "hasStudy": self.has_study(),
                "hasRig": bool(self.rig.get("_hasRigFile")),
            }

    def scene_payload(self, *, reloaded: bool = False, schema_reset: bool = False) -> dict[str, Any]:
        with self._lock:
            payload = dict(
                self.result[0],
                versions=self.versions,
                hasStudy=self.has_study(),
                hasRig=bool(self.rig.get("_hasRigFile")),
                modelMtime=self._model_sig[0][0],
                modelChanged=self.model_changed(),
            )
            if reloaded:
                payload["reloaded"] = True
            if schema_reset:
                payload["schemaReset"] = True
            return payload

    def geospec_payload(self) -> dict[str, Any]:
        """Return the GeoSpec report for the current revision, tagged with the revision it describes.

        The checks can take seconds, so they run on a snapshot without holding the session lock.
        """
        with self._geospec_lock:
            with self._lock:
                key = (self._model_sig, len(self.versions))
                cached = self._geospec_cache.get(key)
                if cached is not None:
                    return cached
                (scene, shapes, meshes), rig = self.result, self.rig
            report = gs.run_geospec(scene, shapes, meshes, rig=rig)
            report["revision"] = key[1]
            report["modelMtime"] = key[0][0][0]
            with self._lock:
                if key == (self._model_sig, len(self.versions)):
                    self._geospec_cache[key] = report
            return report

    def save_params(self, params: dict[str, Any], expected_revision: int) -> dict[str, Any]:
        with self._lock:
            if expected_revision != len(self.versions):
                raise ValueError("Reload to get the latest revision.")
            candidate = evaluate(self.module, params)
            if params != self.versions[-1]:
                next_versions = self.versions + [params]
                _atomic_write_json(self.history_path, next_versions)
                self.versions = next_versions
            self.result = candidate
            self._invalidate_cache()
            return self.scene_payload()

    def reload_model(self) -> dict[str, Any]:
        """Re-execute rig.json + model.py atomically; rolls back cleanly on errors."""
        with self._lock:
            new_rig = gs.load_rig(self.root)
            new_model_path = gs.resolve_model_path(self.root, new_rig)
            sig = (_file_signature(new_model_path), _file_signature(self.rig_path))
            new_module = _load_model_module(new_model_path, new_rig)
            defaults = _default_params(new_module)

            schema_reset = False
            next_versions = self.versions

            if self.versions[-1].keys() == new_module.params.keys():
                try:
                    candidate = evaluate(new_module, self.versions[-1])
                except ValueError:
                    candidate = evaluate(new_module, defaults)
                    next_versions = [defaults]
                    schema_reset = True
            else:
                candidate = evaluate(new_module, defaults)
                next_versions = [defaults]
                schema_reset = True

            if schema_reset and self.history_path.exists():
                backup = self.root / "revisions.bak.json"
                shutil.copyfile(self.history_path, backup)
                _atomic_write_json(self.history_path, next_versions)

            self.rig = new_rig
            self.model_path = new_model_path
            self.module = new_module
            self._model_sig = sig
            self.versions = next_versions
            self.result = candidate
            self._invalidate_cache()
            return self.scene_payload(reloaded=True, schema_reset=schema_reset)

    def get_bundle(self, bed: tuple[float, float, float] = DEFAULT_BED) -> bytes:
        with self._lock:
            cache_key = (self._model_sig, len(self.versions), bed)
            cached = self._bundle_cache.get(cache_key)
            if cached is not None:
                return cached
            bundle = package(self.result, bed=bed)
            self._bundle_cache[cache_key] = bundle
            return bundle

    def get_export(self, route: str, bed: tuple[float, float, float] = DEFAULT_BED) -> tuple[bytes, str]:
        bundle_bytes = self.get_bundle(bed=bed)
        if route == "download.zip":
            return bundle_bytes, "application/zip"

        if route == "parts.zip":
            with self._lock:
                cache_key = (self._model_sig, len(self.versions), bed)
                cached = self._parts_zip_cache.get(cache_key)
                if cached is not None:
                    return cached, "application/zip"
                with zipfile.ZipFile(io.BytesIO(bundle_bytes)) as bundle:
                    stl_names = [item for item in bundle.namelist() if item.endswith(".stl")]
                    if not stl_names:
                        raise ValueError("This assembly has no printable STL parts.")
                    buf = io.BytesIO()
                    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as out:
                        for item in stl_names:
                            out.writestr(item, bundle.read(item))
                    payload = buf.getvalue()
                    self._parts_zip_cache[cache_key] = payload
                    return payload, "application/zip"

        with zipfile.ZipFile(io.BytesIO(bundle_bytes)) as bundle:
            if route not in bundle.namelist():
                raise ValueError(f"{route} is not available for this assembly.")
            return bundle.read(route), "application/octet-stream"


class StudioHTTPServer(ThreadingHTTPServer):
    daemon_threads = True
    allow_reuse_address = True


def make_handler(session: ModelSession, prefix: str, host_ref: list[str]) -> type[BaseHTTPRequestHandler]:
    """Build a scoped HTTP request handler bound to a loopback session and token prefix."""

    class Handler(BaseHTTPRequestHandler):
        def log_message(self, *args: Any) -> None:
            pass

        def send_payload(
            self,
            data: bytes,
            mime: str = "application/json",
            status: int = 200,
            compressible: bool = False,
        ) -> None:
            encoding = None
            if (
                compressible
                and len(data) >= GZIP_MIN_BYTES
                and "gzip" in (self.headers.get("Accept-Encoding") or "").lower()
            ):
                data = gzip.compress(data, compresslevel=6)
                encoding = "gzip"

            try:
                self.send_response(status)
                self.send_header("Content-Type", mime)
                self.send_header("Cache-Control", "no-store")
                self.send_header("X-Frame-Options", "DENY")
                if encoding:
                    self.send_header("Content-Encoding", encoding)
                    self.send_header("Vary", "Accept-Encoding")
                self.send_header("Content-Length", str(len(data)))
                self.end_headers()
                self.wfile.write(data)
            except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError):
                pass

        def _send_json(self, obj: Any, status: int = 200) -> None:
            raw = json.dumps(obj).encode("utf8")
            self.send_payload(raw, "application/json", status=status, compressible=True)

        def _read_json_body(self) -> dict[str, Any]:
            raw_len = self.headers.get("Content-Length")
            try:
                length = int(raw_len) if raw_len is not None else -1
            except ValueError:
                raise PermissionError("invalid_length")
            if not 0 < length < MAX_POST_BYTES:
                raise OverflowError("payload_too_large")
            return json.loads(self.rfile.read(length))

        def dispatch(self, is_post: bool) -> None:
            host = host_ref[0]
            if self.headers.get("Host") != host or not self.path.startswith(prefix):
                return self.send_error(404)
            path_part, _, query_str = self.path[len(prefix) :].partition("?")
            route = path_part
            query = urllib.parse.parse_qs(query_str)

            try:
                if is_post:
                    if self.headers.get("Origin") != f"http://{host}":
                        return self.send_error(403)
                    if route == "reload":
                        payload = session.reload_model()
                        return self._send_json(payload)
                    if route != "save":
                        return self.send_error(403)
                    ctype = (self.headers.get("Content-Type") or "").split(";", 1)[0].strip().lower()
                    if ctype != "application/json":
                        return self.send_error(403)
                    try:
                        req = self._read_json_body()
                    except PermissionError:
                        return self.send_error(411)
                    except OverflowError:
                        return self.send_error(413)
                    if not isinstance(req, dict) or "p" not in req or "revision" not in req:
                        raise ValueError("Request must include 'p' and 'revision'.")
                    payload = session.save_params(req["p"], req["revision"])
                    return self._send_json(payload)

                if route == "status":
                    return self._send_json(session.status_payload())
                if route == "scene":
                    return self._send_json(session.scene_payload())
                if route == "geospec":
                    return self._send_json(session.geospec_payload())
                if route == "motion.bin":
                    motion_file = session.root / "motion.bin"
                    if motion_file.is_file() and not motion_file.is_symlink():
                        return self.send_payload(motion_file.read_bytes(), "application/octet-stream")
                    return self.send_error(404)
                if route in ("download.zip", "plate.3mf", "assembly.step", "parts.zip"):
                    printer_id = (query.get("printer") or [""])[0]
                    bed = DEFAULT_BED
                    if printer_id:
                        profile = PRINTER_PROFILES.get(printer_id)
                        if not profile:
                            raise ValueError(f"Unknown printer profile: {printer_id}")
                        bed = tuple(float(v) for v in profile["bed"])
                    data, mime = session.get_export(route, bed=bed)
                    return self.send_payload(data, mime)
                if route in ("", "studio.js"):
                    target = ASSETS / (route or "index.html")
                    mime = "text/javascript; charset=utf-8" if route else "text/html; charset=utf-8"
                    return self.send_payload(target.read_bytes(), mime, compressible=True)
                return self.send_error(404)
            except Exception as exc:
                self._send_json({"error": str(exc)}, status=400)

        def do_GET(self) -> None:
            self.dispatch(False)

        def do_POST(self) -> None:
            self.dispatch(True)

    return Handler


def main() -> None:
    parser = argparse.ArgumentParser(description="Benchform local 3D CAD studio server")
    parser.add_argument("project", type=Path, help="Project directory containing model.py")
    parser.add_argument("--workshop", action="store_true", help="Open directly in Try it workshop mode")
    parser.add_argument("--demo", action="store_true", help="Create demo model.py if missing")
    parser.add_argument("--export", type=Path, help="Write build ZIP to this new file path and exit")
    parser.add_argument("--geospec", action="store_true", help="Print JSON GeoSpec verification report and exit")
    parser.add_argument("--no-browser", action="store_true", help="Do not automatically launch a browser")
    parser.add_argument("--port", type=int, default=0, help="Loopback TCP port (default: ephemeral)")
    args = parser.parse_args()

    session = ModelSession(args.project, demo=args.demo)
    if args.geospec:
        print(json.dumps(session.geospec_payload(), indent=2))
        return
    if args.export:
        payload = session.get_bundle()
        with args.export.open("xb") as fh:
            fh.write(payload)
        return

    prefix = f"/{secrets.token_urlsafe(20)}/"
    host_ref = [""]
    handler_cls = make_handler(session, prefix, host_ref)

    with StudioHTTPServer(("127.0.0.1", args.port), handler_cls) as server:
        host_ref[0] = f"127.0.0.1:{server.server_port}"
        url = f"http://{host_ref[0]}{prefix}"
        print(url, flush=True)
        if not args.no_browser:
            webbrowser.open(url + ("#workshop" if args.workshop else ""))
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
