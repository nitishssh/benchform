# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = [
#   "ngsolve==6.2.2608",
#   "numpy",
# ]
# ///
"""Strength worker: works out how far a printed part bends and how much stress it sees under one load.

It has its own packages (Netgen and NGSolve, LGPL-2.1), so the first download stays small for everyone who never uses
it, and it runs as a separate process. loads.py starts it and prepares its input.
"""

from __future__ import annotations

import math
import sys
from pathlib import Path
from typing import Any

SCRIPTS_DIR = Path(__file__).resolve().parent
if str(SCRIPTS_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPTS_DIR))

import netgen.meshing as nm
import ngsolve as ng
import numpy as np
from netgen.occ import OCCGeometry

from worker_loop import serve

POISSON = 0.35
# Stress is highest in points of no size, such as a sharp inner corner, where it only depends on the mesh. So this
# reports the stress that at least this much plastic reaches: about 25 mm of one printed line.
HOT_VOLUME_MM3 = 2.0
MAX_ELEMENTS = 40_000  # about 180,000 unknowns and 5 s
# Netgen's steps from fine to coarse, for parts with many small holes and curves
DETAIL = (
    {"curvaturesafety": 2.0, "segmentsperedge": 1.0, "grading": 0.3},
    {"curvaturesafety": 1.5, "segmentsperedge": 0.5, "grading": 0.5},
    {"curvaturesafety": 1.0, "segmentsperedge": 0.3, "grading": 0.7},
)


def _mesh(brep: str) -> nm.Mesh:
    """Divide a part into tetrahedra about as large as its walls are thick."""
    geometry = OCCGeometry(brep)
    area = sum(face.mass for face in geometry.shape.faces)
    volume = sum(solid.mass for solid in geometry.shape.solids)
    size = max(2.5 * volume / area, math.sqrt(area / 4300.0))
    for detail in DETAIL[min(len(geometry.shape.faces) // 70, len(DETAIL) - 1) :]:
        mesh = geometry.GenerateMesh(maxh=size, **detail)
        if len(mesh.Elements3D()) <= MAX_ELEMENTS:
            break
    if not len(mesh.Elements3D()):
        raise RuntimeError("The part could not be divided into small pieces for the strength check.")
    if len(mesh.Elements3D()) > 4 * MAX_ELEMENTS:
        raise RuntimeError("The part has too many small details for the strength check.")
    return mesh


def _hottest(stress: np.ndarray, volume: np.ndarray, points: np.ndarray) -> tuple[float, list[float]]:
    """Return the stress that the hottest HOT_VOLUME_MM3 reach, and where its highest point is."""
    order = np.argsort(-stress, kind="stable")
    enough = min(HOT_VOLUME_MM3, 0.01 * float(volume.sum()))
    at = int(np.searchsorted(np.cumsum(volume[order]), enough))
    return float(stress[order[at]]), [round(float(c), 1) for c in points[order[0]]]


def solve(
    brep: str, hold: list[int], push: list[int], force: list[float], stiffness: float, layer: list[float]
) -> dict[str, Any]:
    """Hold some faces of a part still, push on others, and return the bend in mm and the stress in MPa.

    Faces go by their number in the BREP file. layer is the direction in which the part's layers are stacked.
    """
    raw = _mesh(brep)
    names = {**dict.fromkeys(hold, "hold"), **dict.fromkeys(push, "push")}
    for index in range(1, raw.GetNFaceDescriptors() + 1):
        face = raw.FaceDescriptor(index)
        raw.SetBCName(face.bc - 1, names.get(face.surfnr, "free"))
    mesh = ng.Mesh(raw)
    mesh.Curve(2)  # a round rod meshed with straight edges is thinner, and bends 6% further

    space = ng.VectorH1(mesh, order=2, dirichlet="hold")
    u, v = space.TnT()
    mu = stiffness / (2.0 * (1.0 + POISSON))
    lam = stiffness * POISSON / ((1.0 + POISSON) * (1.0 - 2.0 * POISSON))

    def strain(w: Any) -> Any:
        return 0.5 * (ng.Grad(w) + ng.Grad(w).trans)

    def stress(w: Any) -> Any:
        return 2.0 * mu * strain(w) + lam * ng.Trace(strain(w)) * ng.Id(3)

    matrix = ng.BilinearForm(ng.InnerProduct(stress(u), strain(v)) * ng.dx, symmetric=True).Assemble()
    pushed = ng.Integrate(ng.CF(1) * ng.ds("push"), mesh)
    held = ng.Integrate(ng.CF(1) * ng.ds("hold"), mesh)
    if pushed <= 0 or held <= 0:
        raise RuntimeError("The mesh lost the area where the part is held or pushed.")
    load = ng.InnerProduct(ng.CF(tuple(f / pushed for f in force)), v) * ng.ds("push")
    vector = ng.LinearForm(load).Assemble()
    moved = ng.GridFunction(space)
    moved.vec.data = matrix.mat.Inverse(space.FreeDofs(), "sparsecholesky") * vector.vec

    corners = np.stack([part.vec.FV().NumPy()[: mesh.nv] for part in moved.components])
    bend = float(np.linalg.norm(corners, axis=0).max())
    if not math.isfinite(bend):
        raise RuntimeError("The strength check gave no usable numbers for this part.")

    rule = ng.IntegrationRule(ng.TET, 2)
    points = mesh.MapToAllElements(rule, ng.VOL)
    tensor = stress(moved)(points).reshape(-1, 3, 3)
    where = ng.CF((ng.x, ng.y, ng.z))(points)
    volume = np.repeat(np.array(ng.Integrate(ng.CF(1), mesh, element_wise=True)), len(rule)) / len(rule)
    even = np.trace(tensor, axis1=1, axis2=2)[:, None, None] * np.eye(3) / 3.0
    mises = np.sqrt(1.5 * ((tensor - even) ** 2).sum(axis=(1, 2)))
    up = np.asarray(layer, dtype=float)
    pull = np.einsum("i,kij,j->k", up, tensor, up)  # what tries to tear one layer off the next
    peak, peak_at = _hottest(mises, volume, where)
    layers, layers_at = _hottest(pull, volume, where)
    return {
        "bendMm": bend,
        "stressMpa": peak,
        "stressAt": peak_at,
        "layerStressMpa": max(0.0, layers),
        "layerStressAt": layers_at,
        "elements": mesh.ne,
    }


if __name__ == "__main__":
    serve({"solve": solve})
