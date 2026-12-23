import * as T from 'three'
import { S, actions, esc, fmt, units } from './state.js'

const _vAxis = new T.Vector3()
const _vPivot = new T.Vector3()
const _mT1 = new T.Matrix4()
const _mRot = new T.Matrix4()
const _mT2 = new T.Matrix4()

export function getJoints() {
  if (!S.model) return []
  if (Array.isArray(S.model.joints) && S.model.joints.length) return S.model.joints
  if (S.model.joint) {
    const j = S.model.joint
    return [{
      id: 'yaw',
      name: j.name || 'Joint',
      parent: null,
      type: 'hinge',
      parts: j.moving || [],
      pivotMm: [0, 0, 0],
      axis: [0, 0, 1],
      limits: [-j.limit, j.limit],
      initial: 0,
      damping: j.damping ?? 0.004,
      torque: j.torque ?? 0.03,
      unit: 'deg',
    }]
  }
  return []
}

export function hasJoints() {
  return getJoints().length > 0
}

export function resetJointValues() {
  S.jointValues = {}
  for (const j of getJoints()) S.jointValues[j.id] = j.initial ?? 0
  S.angle = getJoints()[0]?.initial ?? 0
  S.sweptJump = null
}

export function anyJointMoved() {
  for (const j of getJoints()) {
    const cur = S.jointValues[j.id] ?? j.initial ?? 0
    if (Math.abs(cur - (j.initial ?? 0)) > 1e-4) return true
  }
  return Math.abs(S.angle) > 1e-4
}

export function formatJointVal(j, val) {
  if (j.type === 'slide') return fmt(val) + ' ' + units()
  return Number(val).toFixed(1) + '°'
}

// Canonical rest-to-posed rigid delta matrix M_delta(q) matching geospec.py:compute_fk_deltas
function jointLocalDelta(j, value) {
  const m = new T.Matrix4()
  _vAxis.set(j.axis[0], j.axis[1], j.axis[2]).normalize()
  if (j.type === 'slide') {
    return m.makeTranslation(_vAxis.x * value, _vAxis.y * value, _vAxis.z * value)
  }
  const rad = (value * Math.PI) / 180
  _vPivot.set(j.pivotMm[0], j.pivotMm[1], j.pivotMm[2])
  _mT1.makeTranslation(_vPivot.x, _vPivot.y, _vPivot.z)
  _mRot.makeRotationAxis(_vAxis, rad)
  _mT2.makeTranslation(-_vPivot.x, -_vPivot.y, -_vPivot.z)
  return m.multiplyMatrices(_mT1, _mRot).multiply(_mT2)
}

export function computePartDeltas(joints, values) {
  const byId = new Map(joints.map(j => [j.id, j]))
  const resolved = new Map()
  const resolveJoint = jid => {
    if (resolved.has(jid)) return resolved.get(jid)
    const j = byId.get(jid)
    const val = Number(values[jid] ?? j.initial ?? 0)
    const local = jointLocalDelta(j, val)
    const world = j.parent ? new T.Matrix4().multiplyMatrices(resolveJoint(j.parent), local) : local
    resolved.set(jid, world)
    return world
  }
  const partMap = new Map()
  for (const j of joints) {
    const mat = resolveJoint(j.id)
    for (const pid of j.parts) partMap.set(pid, mat)
  }
  return partMap
}

export function applyJointPoseToMesh(mesh, partId, baseOffset = null) {
  const joints = getJoints()
  if (!joints.length) {
    if (baseOffset) mesh.position.copy(baseOffset)
    else mesh.position.set(0, 0, 0)
    mesh.quaternion.identity()
    mesh.scale.set(1, 1, 1)
    return
  }
  const deltas = computePartDeltas(joints, S.jointValues)
  const mat = deltas.get(partId)
  if (mat) {
    const pos = new T.Vector3()
    const quat = new T.Quaternion()
    const scl = new T.Vector3()
    mat.decompose(pos, quat, scl)
    if (baseOffset) pos.add(baseOffset)
    mesh.position.copy(pos)
    mesh.quaternion.copy(quat)
    mesh.scale.copy(scl)
  } else {
    if (baseOffset) mesh.position.copy(baseOffset)
    else mesh.position.set(0, 0, 0)
    mesh.quaternion.identity()
    mesh.scale.set(1, 1, 1)
  }
}

export function setPoseFromMotionFrame(frameFloat) {
  const joints = getJoints()
  const motion = S.model?.motion
  if (motion?.qpos?.length && joints.length) {
    const last = motion.qpos.length - 1
    const clamped = Math.max(0, Math.min(last, frameFloat))
    const i0 = Math.floor(clamped)
    const i1 = Math.min(last, i0 + 1)
    const alpha = clamped - i0
    const f0 = motion.qpos[i0]
    const f1 = motion.qpos[i1]
    joints.forEach((j, idx) => {
      const v0 = f0[idx] ?? j.initial ?? 0
      const v1 = f1[idx] ?? v0
      S.jointValues[j.id] = v0 + (v1 - v0) * alpha
    })
    S.angle = S.jointValues[joints[0].id] ?? 0
    return
  }
  if (S.model?.track?.length && joints.length) {
    const last = S.model.track.length - 1
    const clamped = Math.max(0, Math.min(last, frameFloat))
    const i0 = Math.floor(clamped)
    const i1 = Math.min(last, i0 + 1)
    const alpha = clamped - i0
    const val = S.model.track[i0] + (S.model.track[i1] - S.model.track[i0]) * alpha
    S.angle = val
    S.jointValues[joints[0].id] = val
  }
}

export function renderJointSlidersHtml(compact = false) {
  const joints = getJoints()
  if (!joints.length) return ''
  const rows = joints.map(j => {
    const val = S.jointValues[j.id] ?? j.initial ?? 0
    const step = j.type === 'slide' ? 0.2 : 0.5
    const label = esc(j.name)
    const readout = formatJointVal(j, val)
    if (compact) {
      return (
        '<div class="joint-row">' +
        '<div class="line"><span>' + label + '</span><b data-jval="' + esc(j.id) + '">' + esc(readout) + '</b></div>' +
        '<input type="range" data-jslider="' + esc(j.id) + '" aria-label="' + label + '" aria-valuetext="' + esc(readout) + '" min="' + j.limits[0] + '" max="' + j.limits[1] + '" step="' + step + '" value="' + val + '">' +
        '</div>'
      )
    }
    return (
      '<div class="joint-row">' +
      '<div class="line"><span>' + label + '</span><b data-jval="' + esc(j.id) + '">' + esc(readout) + '</b></div>' +
      '<input type="range" data-jslider="' + esc(j.id) + '" aria-label="' + label + '" aria-valuetext="' + esc(readout) + '" min="' + j.limits[0] + '" max="' + j.limits[1] + '" step="' + step + '" value="' + val + '">' +
      '</div>'
    )
  }).join('')
  const resetBtn = anyJointMoved() ? '<button class="soft menu" id="resetJoints">Reset all joints</button>' : ''
  return rows + resetBtn
}

export function wireJointSliders() {
  const joints = getJoints()
  const byId = new Map(joints.map(j => [j.id, j]))
  document.querySelectorAll('[data-jslider]').forEach(el => {
    el.oninput = e => {
      const jid = e.target.dataset.jslider
      const j = byId.get(jid)
      if (!j) return
      const val = Number(e.target.value)
      S.start = null
      S.elapsed = 0
      S.sweptJump = null
      S.jointValues[jid] = val
      if (joints[0]?.id === jid) S.angle = val
      const readout = formatJointVal(j, val)
      const label = document.querySelector('[data-jval="' + CSS.escape(jid) + '"]')
      if (label) label.textContent = readout
      e.target.setAttribute('aria-valuetext', readout)
      actions.refresh?.()
      actions.bars?.()
    }
  })
  const resetBtn = document.querySelector('#resetJoints')
  if (resetBtn) {
    resetBtn.onclick = () => {
      resetJointValues()
      S.start = null
      S.elapsed = 0
      if (S.badge) S.badge.textContent = ''
      actions.refresh?.()
      actions.bars?.()
      actions.panel?.()
    }
  }
}

export function syncJointReadouts() {
  const joints = getJoints()
  for (const j of joints) {
    const val = S.jointValues[j.id] ?? j.initial ?? 0
    const readout = formatJointVal(j, val)
    const slider = document.querySelector('[data-jslider="' + CSS.escape(j.id) + '"]')
    if (slider) {
      slider.value = val
      slider.setAttribute('aria-valuetext', readout)
    }
    const label = document.querySelector('[data-jval="' + CSS.escape(j.id) + '"]')
    if (label) label.textContent = readout
  }
}
