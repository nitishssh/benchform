"""Read-only Try it trajectories. Each request owns its state, including across tabs."""
import math
import mujoco as mj
import numpy as np


def vector(req, key, count):
    v = np.asarray(req.get(key), dtype=float)
    if v.shape != (count,) or not np.isfinite(v).all():
        raise ValueError(f"Expected {count} finite values for {key}")
    return v


def free_model(meshes):
    # Preserve real scale. A single convex envelope treats an assembly as bonded.
    points = np.vstack([m.vertices for m in meshes.values()])
    low, high = points.min(axis=0), points.max(axis=0)
    span = float((high - low).max()) / 1000
    centered = (points - (low + high) / 2) / 1000
    # MuJoCo computes the convex hull. Its native mesh buffer avoids huge XML strings.
    header = np.array([len(centered), 0, 0, 0], dtype="<i4")
    binary = header.tobytes() + centered.astype("<f4").tobytes()
    xml = f"""<mujoco>
      <option timestep="0.001" integrator="implicitfast"/>
      <asset><mesh name="shell" file="shell.msh"/></asset>
      <worldbody>
        <geom type="box" size="{1.825*span} {1.04*span} {0.065*span}"
              pos="0 {0.04*span} {-0.065*span}" friction=".65 .002 .0001" solref=".004 1"/>
        <body pos="0 0 {(high[2]-low[2])/2000}">
          <freejoint/>
          <geom type="mesh" mesh="shell" density="650" friction=".55 .002 .0001" solref=".004 1"/>
        </body>
      </worldbody></mujoco>"""
    return mj.MjModel.from_xml_string(xml, {"shell.msh": binary}), span


def release(compiled, req):
    model, span = compiled
    data = mj.MjData(model)
    q = vector(req, "pose", 7)
    v = vector(req, "velocity", 6)
    if np.max(np.abs(q[:3])) > 2 or abs(np.linalg.norm(q[3:])-1) > .001:
        raise ValueError("Invalid release pose")
    data.qpos[:3] += q[:3] * span
    data.qpos[3:] = q[3:]
    data.qvel[:3] = np.clip(v[:3], -4, 4) * span
    data.qvel[3:] = np.clip(v[3:], -9, 9)
    frames, impact = [], None
    for i in range(121):
        if i:
            mj.mj_step(model, data, nstep=20)
        if not np.isfinite(data.qpos).all():
            raise ValueError("Unstable rigid body")
        offset = (data.qpos[:3] - model.qpos0[:3])/span
        if offset[2] < -1:
            return dict(fps=50, frames=frames, impact=impact, fell=True)
        if data.ncon and impact is None:
            impact = i
        frames.append([*offset, *data.qpos[3:]])
        if i > 25 and data.ncon and np.linalg.norm(data.qvel) < .001:
            break
    return dict(fps=50, frames=frames, impact=impact, fell=False)


def drive(model, joints, req):
    data = mj.MjData(model)
    n = len(joints)
    scale = np.array([.001 if j["type"] == "slide" else math.pi/180 for j in joints])
    lo, hi = np.array([j["limits"] for j in joints]).T
    pos = np.clip(vector(req, "pose", n), lo, hi)
    target = np.clip(vector(req, "target", n), lo, hi) * scale
    ids = [model.joint("j_" + j["id"]).id for j in joints]
    qi, vi = model.jnt_qposadr[ids], model.jnt_dofadr[ids]
    data.qpos[qi] = pos * scale
    cap = np.array([j["torque"] for j in joints])
    mj.mj_forward(model, data)
    # Choose gains from effective inertia. Gravity compensation also consumes drive capacity.
    inertia = 1 / np.maximum(model.dof_invweight0[vi], 1e-10)
    # Small links can be overdamped even without controller damping.
    kp = np.maximum(inertia * 14**2, model.dof_damping[vi] * 10)
    kd = np.maximum(0, 28*inertia - model.dof_damping[vi])
    frames = [pos.tolist()]
    for _ in range(75):
        for _ in range(10):
            effort = kp*(target-data.qpos[qi]) - kd*data.qvel[vi] + data.qfrc_bias[vi]
            data.qfrc_applied[vi] = np.clip(effort, -cap, cap)
            mj.mj_step(model, data)
        if not np.isfinite(data.qpos).all():
            raise ValueError("Unstable mechanism")
        frames.append(np.clip(data.qpos[qi]/scale, lo, hi).round(5).tolist())
    return dict(fps=50, frames=frames)
