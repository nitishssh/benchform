import { isLive, enterLive, paintLive, stopLive } from './reachy.js'
import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { S, actions, $, bind, btn, click, dispose, esc, icon, invalidate, line, size, tell, toggle } from './state.js'
import { hasJoints } from './joints.js'

let bulb, shade, taskLamp

export function initWorkshopGroups() {
  S.bench = new T.Group()
  S.props = new T.Group()
  S.bench.add(S.props)
  S.bench.visible = false
  taskLamp = new T.SpotLight(0xffe3ab, 1, 3, Math.PI * 0.33, 0.92, 2)
  taskLamp.position.set(-0.97, 0.56, 0.92)
  taskLamp.target.position.set(-0.38, -0.02, 0)
  S.bench.add(taskLamp, taskLamp.target)
  S.scene.add(S.bench)

  S.rig = new T.Group()
  S.wireGroup = new T.Group()
  S.probe = new T.Group()
  S.rig.add(S.wireGroup, S.probe)
  S.rig.rotation.z = -Math.PI / 2
  S.rig.visible = false
  S.scene.add(S.rig)
}

export function activeRig() {
  return S.mode === 1 && S.showRig && !!S.study
}

export function lightDesk() {
  if (!taskLamp) return
  taskLamp.visible = S.showTools && S.lampOn
  S.props.visible = S.showTools
  if (bulb) bulb.material.color.set(S.lampOn ? 0xfff3ce : 0x87857c)
  taskLamp.intensity = S.span * S.span * 2.25
  taskLamp.distance = S.span * 3.3
  invalidate()
}

export function workshop() {
  if (S.deskReady) return
  S.deskReady = true
  let seed = 143
  const rand = () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296)
  function texture(w, h, paint) {
    const c = document.createElement('canvas')
    c.width = w
    c.height = h
    paint(c.getContext('2d'), w, h)
    const t = new T.CanvasTexture(c)
    t.colorSpace = T.SRGBColorSpace
    t.anisotropy = Math.min(S.renderer.capabilities.getMaxAnisotropy(), 8)
    return t
  }
  const wood = texture(2048, 1024, (ctx, w, h) => {
    const image = ctx.createImageData(w, h), data = image.data
    const waves = Array.from({ length: 8192 }, () => rand() * 2 - 1)
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const strip = Math.floor(y / 128), v = y + 3 * Math.sin(x * 0.006 + strip) + 1.6 * Math.sin(x * 0.011 + y * 0.024) + 6 * Math.cos(0.004 * x + 0.023 * y)
      const n = waves[100 + Math.floor(v * 3)] + waves[100 + Math.floor(v)] * 0.7
      const a = 1 + 0.048 * n + 0.021 * Math.sin(v * 0.38) + 0.035 * Math.sin(v * 0.093) + 0.042 * (rand() - 0.5) + 0.04 * waves[strip] - (y % 128 === 0 ? 0.12 : 0)
      const i = (y * w + x) * 4
      data[i] = 193 * a; data[i + 1] = 136 * a; data[i + 2] = 85 * a; data[i + 3] = 255
    }
    ctx.putImageData(image, 0, 0)
  })
  const mat = texture(1800, 1400, (ctx, w, h) => {
    ctx.fillStyle = '#164e50'; ctx.fillRect(0, 0, w, h)
    function drawLine(a, b, c, d, alpha = 0.3, weight = 1.8) {
      ctx.strokeStyle = 'rgba(192,231,210,' + alpha + ')'; ctx.lineWidth = weight
      ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke()
    }
    ctx.font = '21px Consolas'; ctx.fillStyle = '#acd0bc'; ctx.textAlign = 'center'
    for (let x = 50; x <= 1750; x += 50) {
      drawLine(x, 50, x, 1350, x % 250 === 50 ? 0.53 : 0.25)
      for (let k = 0; k < 5 && x < 1750; k++) drawLine(x + 10 * k, 50, x + 10 * k, 50 + (k ? 9 : 19), 0.6)
      if ((x - 50) % 100 === 0) ctx.fillText((x - 50) / 100, x, 36)
    }
    for (let y = 50; y <= 1350; y += 50) {
      drawLine(50, y, 1750, y, y % 250 === 50 ? 0.53 : 0.25)
      if ((y - 50) % 100 === 0) ctx.fillText((y - 50) / 100, 25, y + 7)
    }
    for (const x of [100, 1700]) for (const y of [100, 1300]) {
      drawLine(x - 20, y, x + 20, y, 0.95, 3); drawLine(x, y - 20, x, y + 20, 0.95, 3)
      ctx.beginPath(); ctx.arc(x, y, 13, 0, Math.PI * 2); ctx.stroke()
    }
    for (const x of [50, 1750]) for (const y of [50, 1350]) drawLine(x, y, x + (x === 50 ? 300 : -300), y + (y === 50 ? 300 : -300), 0.36)
    ctx.textAlign = 'left'; ctx.font = '21px Geist, sans-serif'; ctx.fillText('B E N C H F O R M', 55, 1382)
    ctx.textAlign = 'right'; ctx.font = '18px Geist, sans-serif'; ctx.fillText('CUTTING MAT    /    MODEL SPACE', 1745, 1382)
  })
  const metal = 0x9da7ae, ink = 0x242b32, brass = 0xd19a52, accent = 0xe38b3e
  function mesh(geo, c, x, y, z, parent = S.props, m = 0) {
    const mm = c.isMaterial ? c : new T.MeshStandardMaterial({ color: c, roughness: m ? 0.35 : 0.63, metalness: m })
    const obj = new T.Mesh(geo, mm); obj.position.set(x, y, z); obj.castShadow = obj.receiveShadow = true; parent.add(obj); return obj
  }
  const box = (x, y, z, w, d, h, c, r = 0, p = S.props, m = 0) => mesh(r ? new RoundedBoxGeometry(w, d, h, 3, r) : new T.BoxGeometry(w, d, h), c, x, y, z, p, m)
  const cylinder = (x, y, z, r, h, c, p = S.props, n = 32, r2 = r, m = 0) => { const o = mesh(new T.CylinderGeometry(r, r2, h, n), c, x, y, z, p, m); o.rotation.x = Math.PI / 2; return o }
  const shaft = (a, b, r, c, p = S.props, r2 = r, n = 24, m = 0) => {
    const v = new T.Vector3(...a), u = new T.Vector3(...b), d = u.clone().sub(v), mid = v.add(u).multiplyScalar(0.5)
    const obj = mesh(new T.CylinderGeometry(r2, r, d.length(), n), c, mid.x, mid.y, mid.z, p, m)
    obj.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); return obj
  }
  const groupAt = (x, y, z, rz = 0) => { const o = new T.Group(); S.props.add(o); o.position.set(x, y, z); o.rotation.z = rz; return o }
  function top(x, y, z, w, h, map, parent = S.bench) {
    const o = mesh(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({ map, roughness: 0.77 }), x, y, z, parent); o.castShadow = false; return o
  }
  const shadow = texture(256, 256, ctx => { const g = ctx.createRadialGradient(128, 128, 20, 128, 128, 128); g.addColorStop(0, '#0009'); g.addColorStop(1, '#0000'); ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256) })
  function contact(x, y, z, w, h, p = S.props) {
    const o = mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: shadow, transparent: true, depthWrite: false, opacity: 0.68 }), x, y, z, p)
    o.castShadow = o.receiveShadow = false; return o
  }
  const topZ = -0.023
  const plank = new T.MeshStandardMaterial({ map: wood, roughness: 0.59 })
  box(0, 0.04, -0.088, 3.65, 2.08, 0.13, plank, 0.027, S.bench)
  box(0, 0, -0.012, 1.82, 1.42, 0.022, 0x143a39, 0.01, S.bench)
  top(0, 0, -0.0006, 1.8, 1.4, mat)
  for (const x of [-1.57, 1.57]) {
    for (const y of [-0.79, 0.87]) box(x, y, -0.83, 0.115, 0.115, 1.37, ink, 0.009, S.bench, 0.22)
    box(x, 0.04, -0.206, 0.122, 1.78, 0.118, ink, 0.009, S.bench)
    box(x, 0.04, -1.47, 0.125, 1.78, 0.1, ink, 0.01, S.bench)
  }
  box(0, 0.855, -0.32, 3.1, 0.09, 0.22, ink, 0.008, S.bench)
  box(0, -0.31, -0.249, 2.73, 1.08, 0.19, 0x57351f, 0.008, S.bench)
  for (const x of [-0.69, 0.69]) {
    box(x, -0.865, -0.248, 1.36, 0.069, 0.169, plank, 0.009, S.bench)
    box(x, -0.923, -0.24, 0.38, 0.032, 0.025, ink, 0.006, S.bench, 0.3)
    for (const i of [-1, 1]) box(x + i * 0.16, -0.906, -0.24, 0.021, 0.05, 0.022, ink, 0.003, S.bench)
  }
  box(0, 0, -1.546, 60, 60, 0.04, 0x32383e, 0, S.bench)
  contact(0, 0, -1.524, 6.1, 3.6, S.bench)
  const rule = texture(1400, 122, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#909ca2'); g.addColorStop(0.45, '#e3e5e4'); g.addColorStop(1, '#acb2b6')
    c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = '#41484c'; c.font = 'bold 19px Consolas'; c.textAlign = 'center'
    for (let i = 0; i <= 130; i++) { const x = 30 + i * 10; c.fillRect(x, 0, 2, i % 10 === 0 ? 40 : i % 5 === 0 ? 30 : 17); c.fillRect(x, h - 14, 2, 14); if (!(i % 10)) c.fillText(i / 10, x, 69) }
  })
  const ruler = groupAt(-0.11, -0.85, topZ, 0.026)
  box(0, 0, 0.008, 1.42, 0.134, 0.016, metal, 0.005, ruler, 0.35); top(0, 0, 0.0162, 1.41, 0.126, rule, ruler)
  cylinder(0.67, 0, 0.017, 0.017, 0.002, ink, ruler)
  const tray = groupAt(1.285, 0.48, topZ, -0.06)
  contact(0, 0, 0.001, 1, 0.91, tray)
  box(0, 0, 0.025, 0.61, 0.59, 0.046, ink, 0.021, tray)
  for (const i of [-1, 1]) {
    box(0.294 * i, 0, 0.065, 0.024, 0.595, 0.114, 0x434b52, 0.009, tray)
    box(0, 0.284 * i, 0.065, 0.61, 0.024, 0.114, 0x434b52, 0.009, tray)
  }
  box(0, 0, 0.066, 0.018, 0.57, 0.09, 0x555f69, 0.005, tray)
  box(0, 0, 0.066, 0.57, 0.018, 0.09, 0x555f69, 0.005, tray)
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (let i = 0; i < 4; i++) {
    const a = x * 0.143 + ((i % 2) - 0.5) * 0.115, b = y * 0.143 + (Math.floor(i / 2) - 0.5) * 0.113, c = x * y > 0 ? brass : metal
    if (y > 0) {
      cylinder(a, b, 0.071, 0.046, 0.044, c, tray, 6, 0.046, 0.53).rotation.y = rand()
      cylinder(a, b, 0.094, 0.021, 0.003, 0x27262a, tray)
    } else {
      const m = mesh(new T.TorusGeometry(0.031, 0.009, 8, 28), c, a, b, 0.059, tray, 0.45)
      m.scale.z = 0.7
      if (x < 0) cylinder(a, b, 0.079, 0.017, 0.06, metal, tray, 18, 0.017, 0.5)
    }
  }
  const driver = groupAt(1.23, -0.364, topZ + 0.079, 1.11)
  const rod = (a, b, r, c, r2 = r, m = 0) => shaft([a, 0, 0], [b, 0, 0], r, c, driver, r2, 32, m)
  contact(-0.16, 0, -0.078, 0.85, 0.21, driver)
  rod(-0.53, -0.5, 0.059, ink, 0.079); rod(-0.5, -0.155, 0.079, 0x263039)
  rod(-0.478, -0.453, 0.081, accent); rod(-0.17, -0.1, 0.079, ink, 0.046)
  rod(-0.106, -0.054, 0.061, accent); rod(-0.054, -0.028, 0.044, ink); rod(-0.028, 0.46, 0.017, metal, 0.017, 0.6); rod(0.46, 0.51, 0.017, 0x626e78, 0.004, 0.58)
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6
    box(-0.305, 0.076 * Math.cos(a), 0.076 * Math.sin(a), 0.235, 0.011, 0.014, 0x49545a, 0.004, driver).rotation.x = a
  }
  const pencil = groupAt(-1.172, -0.346, topZ + 0.027, 1.3)
  shaft([-0.405, 0, 0], [0.385, 0, 0], 0.027, 0xf3b63a, pencil, 0.027, 6)
  shaft([-0.464, 0, 0], [-0.402, 0, 0], 0.026, 0xc86853, pencil)
  shaft([-0.414, 0, 0], [-0.366, 0, 0], 0.028, metal, pencil, 0.028, 16, 0.5)
  shaft([0.385, 0, 0], [0.465, 0, 0], 0.027, 0xf4cf8d, pencil, 0.006)
  shaft([0.456, 0, 0], [0.483, 0, 0], 0.009, 0x25282a, pencil, 0.001)
  const lx = -1.48, ly = 0.64
  contact(lx, ly, topZ + 0.001, 0.66, 0.61)
  cylinder(lx, ly, 0.014, 0.214, 0.074, ink, S.props, 56, 0.231, 0.29)
  cylinder(lx, ly, 0.053, 0.156, 0.015, 0x434c53)
  cylinder(lx + 0.085, ly - 0.071, 0.067, 0.029, 0.021, brass)
  const a = [lx, ly, 0.075], b = [-1.665, 0.79, 0.649], c = [-1.108, 0.656, 1.0]
  for (const i of [-1, 1]) {
    const off = v => [v[0], v[1] + i * 0.034, v[2]]
    shaft(off(a), off(b), 0.018, ink); shaft(off(b), off(c), 0.018, ink)
  }
  for (const v of [a, b, c]) {
    const [x, y, z] = v
    shaft([x, y - 0.061, z], [x, y + 0.061, z], 0.044, ink)
    shaft([x, y - 0.065, z], [x, y + 0.065, z], 0.021, brass)
  }
  const head = groupAt(...c); head.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), new T.Vector3(-0.46, 0.28, 0.84).normalize())
  cylinder(0, 0, -0.074, 0.084, 0.152, ink, head, 48, 0.084, 0.26)
  cylinder(0, 0, -0.119, 0.088, 0.021, brass, head)
  shade = cylinder(0, 0, -0.218, 0.09, 0.148, 0x293139, head, 64, 0.202, 0.3)
  cylinder(0, 0, -0.29, 0.206, 0.018, brass, head, 64)
  bulb = cylinder(0, 0, -0.301, 0.196, 0.008, 0xffffff, head, 64)
  bulb.material = new T.MeshBasicMaterial({ color: 0xfff3ce })
  taskLamp.position.copy(new T.Vector3(0, 0, -0.32).applyQuaternion(head.quaternion).add(head.position))
  const wall = 0x42505b, back = 0x566570, slate = 0x29323b, white = 0xdadcd5, teal = 0x247e81, orange = 0xe7833e, red = 0xb94835
  const room = new T.Group(); S.bench.add(room)
  const rear = new T.Group(), left = new T.Group(); room.add(rear, left)
  room.userData = { rear, left }
  const panelBox = (x, y, z, w, d, h, col, r = 0) => box(x, y, z, w, d, h, col, r, rear)
  const sideBox = (x, y, z, w, d, h, col, r = 0) => box(x, y, z, w, d, h, col, r, left)
  const face = (x, y, z, w, h, map) => { const o = top(x, y, z, w, h, map, rear); o.rotation.x = Math.PI / 2; return o }
  const lettering = (txt, bg = '#263238', color = '#f9e6bb') => texture(512, 90, (ctx, w, h) => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h); ctx.fillStyle = color; ctx.font = '600 47px Geist, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(txt, w / 2, 61, 480)
  })
  panelBox(0, 1.93, 0.78, 8.54, 0.12, 4.62, back)
  sideBox(-4.22, -0.42, 0.78, 0.12, 4.7, 4.62, wall)
  for (let x = -4; x < 4.15; x += 0.54) panelBox(x, 1.86, 0.75, 0.012, 0.012, 4.55, 0x45545e)
  for (const z of [-1.44, 3.03]) {
    panelBox(0, 1.83, z, 8.5, 0.1, 0.135, slate); sideBox(-4.13, -0.46, z, 0.1, 4.7, 0.135, slate)
  }
  const tile = texture(1024, 1024, (ctx, w, h) => {
    ctx.fillStyle = '#454d52'; ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 25000; i++) { ctx.fillStyle = rand() > 0.5 ? '#ffffff0a' : '#00000010'; ctx.fillRect(rand() * w, rand() * h, 2, 2) }
    ctx.strokeStyle = '#343c41'; ctx.lineWidth = 3
    for (let i = 0; i <= 1024; i += 128) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 1024); ctx.moveTo(0, i); ctx.lineTo(1024, i); ctx.stroke() }
  })
  top(0, -1.98, -1.525, 8.5, 8, tile, room)
  const pegTex = texture(2048, 1024, (ctx, w, h) => {
    ctx.fillStyle = '#263239'; ctx.fillRect(0, 0, w, h)
    for (let i = 20; i < w; i += 40) for (let k = 20; k < h; k += 40) {
      ctx.fillStyle = '#58616a'; ctx.beginPath(); ctx.arc(i, k + 2, 6, 0, 7); ctx.fill()
      ctx.fillStyle = '#10191f'; ctx.beginPath(); ctx.arc(i, k, 6, 0, 7); ctx.fill()
    }
  })
  panelBox(0, 1.8, 1.38, 4.56, 0.1, 2.31, plank, 0.024)
  face(0, 1.747, 1.38, 4.43, 2.18, pegTex)
  panelBox(0, 1.563, 2.57, 4.76, 0.55, 0.082, plank, 0.014)
  const barLight = new T.MeshBasicMaterial({ color: 0xffedc9 })
  panelBox(0, 1.333, 2.512, 4.55, 0.038, 0.036, barLight)
  const fill = new T.PointLight(0xffe1b5, 1, 3.5, 2); fill.position.set(0, 0.98, 2.3); rear.add(fill)
  room.userData.light = fill
  const hang = (x, z) => { shaft([x, 1.74, z], [x, 1.57, z], 0.014, metal, rear); shaft([x, 1.57, z], [x, 1.57, z + 0.035], 0.014, metal, rear) }
  function ring(x, z, r, t, col, y = 1.636, arc = Math.PI * 2) {
    const o = mesh(new T.TorusGeometry(r, t, 8, 32, arc), col, x, y, z, rear, 0.34); o.rotation.x = Math.PI / 2; return o
  }
  for (let i = 0; i < 5; i++) {
    const x = -1.99 + i * 0.241, z = 2.21, L = 0.88 - i * 0.071
    hang(x, z + 0.058); ring(x, z, 0.065, 0.021, 0xc8d0d1)
    panelBox(x, 1.64, z - L * 0.5, 0.075, 0.039, L - 0.09, 0xbec7cc, 0.015)
    panelBox(x, 1.614, z - L * 0.5, 0.036, 0.009, L - 0.24, 0x86939b, 0.004)
    const r = ring(x, z - L, 0.081 - i * 0.005, 0.032, 0xc8d0d1, 1.64, 4.7); r.rotation.z = -0.76
  }
  for (let i = 0; i < 2; i++) {
    const x = -0.72 + 0.36 * i, z = 1.97
    for (const q of [-1, 1]) {
      hang(x + q * 0.061, z + 0.032)
      shaft([x + q * 0.1, 1.64, z - 0.48], [x, 1.64, z], 0.046, i ? orange : teal, rear, 0.032)
      shaft([x, 1.64, z], [x - q * 0.044, 1.64, z + 0.245], 0.051, metal, rear, 0.015)
    }
    shaft([x, 1.58, z], [x, 1.69, z], 0.058, 0xc1c8cf, rear)
  }
  panelBox(1.49, 1.605, 1.95, 1.2, 0.23, 0.065, 0x151d22, 0.012)
  for (let i = 0; i < 6; i++) {
    const x = 0.994 + 0.197 * i
    cylinder(x, 1.602, 2.12, 0.061, 0.31, i % 2 ? orange : ink, rear)
    cylinder(x, 1.602, 2.248, 0.064, 0.048, i % 2 ? ink : orange, rear)
    cylinder(x, 1.602, 1.68, 0.016, 0.58, metal, rear)
  }
  hang(0.45, 2.06); panelBox(0.45, 1.64, 1.79, 0.1, 0.08, 0.85, plank, 0.02)
  panelBox(0.45, 1.64, 2.18, 0.44, 0.135, 0.15, 0x939da4, 0.024)
  panelBox(0.64, 1.64, 2.18, 0.072, 0.17, 0.18, ink, 0.01)
  for (const [x, col] of [[-1.88, teal], [-1.25, 0xad4536], [1.67, 0xe1a344]]) {
    hang(x, 1.114)
    for (let i = 0; i < 4; i++) ring(x, 0.883, 0.19 + 0.015 * i, 0.021, col, 1.64 - i * 0.024)
    shaft([x + 0.21, 1.6, 0.91], [x + 0.15, 1.57, 0.492], 0.016, col, rear)
    cylinder(x + 0.15, 1.57, 0.46, 0.023, 0.086, ink, rear)
  }
  for (let i = 0; i < 5; i++) {
    const x = -0.755 + i * 0.407
    panelBox(x, 1.59, 0.76, 0.382, 0.29, 0.25, i === 3 ? orange : 0x24708b, 0.019)
    panelBox(x, 1.588, 0.887, 0.335, 0.24, 0.01, 0x14252b)
    face(x, 1.441, 0.77, 0.24, 0.05, lettering(['M2   /   6', 'M3   /   8', 'M3   /   12', 'INSERTS', 'WASHERS'][i], '#e0decf', '#1f2a30'))
  }
  function cabinet(x, w) {
    panelBox(x, 1.079, -0.84, w, 0.94, 1.28, 0x1e292f, 0.025)
    panelBox(x, 1.05, -0.147, w + 0.06, 1.04, 0.091, plank, 0.018)
    for (let i = 0; i < 5; i++) {
      const z = -0.335 - i * 0.245
      panelBox(x, 0.592, z, w - 0.07, 0.044, 0.218, x < 0 ? teal : red, 0.009)
      panelBox(x, 0.558, z + 0.062, w - 0.15, 0.045, 0.037, metal, 0.006)
      panelBox(x - w * 0.33, 0.563, z - 0.025, 0.18, 0.015, 0.056, white)
    }
  }
  cabinet(-3.069, 1.34); cabinet(3.06, 1.53)
  panelBox(3.07, 1.14, 0.291, 1.22, 0.52, 0.73, 0xc2c9c6, 0.055)
  const scope = texture(512, 336, (ctx, w, h) => {
    ctx.fillStyle = '#102633'; ctx.fillRect(0, 0, w, h)
    ctx.lineWidth = 1; ctx.strokeStyle = '#335362'
    for (let i = 0; i < w; i += 32) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.moveTo(0, i); ctx.lineTo(w, i); ctx.stroke() }
    for (let i = 0; i < 2; i++) {
      ctx.lineWidth = 4; ctx.strokeStyle = i ? '#94f2ec' : '#f7be4f'; ctx.beginPath()
      for (let x = 0; x < w; x++) ctx.lineTo(x, 105 + i * 140 + 48 * Math.sin(x * 0.048 + i * 2)); ctx.stroke()
    }
    ctx.fillStyle = '#a9eeda'; ctx.font = '18px Consolas'; ctx.fillText('CH1     CH2       5 ms/div', 16, 28)
  })
  panelBox(2.91, 0.875, 0.307, 0.776, 0.04, 0.53, ink, 0.014); face(2.91, 0.852, 0.307, 0.73, 0.48, scope)
  for (const x of [3.405, 3.55]) for (const z of [0.17, 0.34, 0.51]) shaft([x, 0.88, z], [x, 0.806, z], 0.049, z === 0.51 ? teal : ink, rear)
  for (const x of [2.62, 3.48]) panelBox(x, 1.1, -0.061, 0.16, 0.34, 0.08, ink)
  for (let i = 0; i < 3; i++) {
    const z = 1.02 + i * 0.606
    panelBox(-3.12, 1.549, z, 1.526, 0.56, 0.058, plank, 0.012)
    for (let k = 0; k < 3; k++) {
      const x = -3.608 + k * 0.492
      if (i === 1) {
        shaft([x, 1.36, z + 0.237], [x, 1.661, z + 0.237], 0.177, [orange, white, teal][k], rear)
        for (const y of [1.34, 1.67]) { shaft([x, y, z + 0.237], [x, y + 0.026, z + 0.237], 0.211, ink, rear); shaft([x, y - 0.012, z + 0.237], [x, y, z + 0.237], 0.064, metal, rear) }
      } else {
        panelBox(x, 1.56, z + 0.224, 0.45, 0.45, 0.375, k === 2 ? 0x596a74 : 0x333e46, 0.024)
        panelBox(x, 1.56, z + 0.404, 0.465, 0.46, 0.04, ink, 0.009)
        face(x, 1.329, z + 0.237, 0.26, 0.06, lettering(['TOOLS', 'CABLES', 'PARTS'][k], '#dfdfd6', '#33414a'))
      }
    }
  }
  const plan = texture(660, 830, (ctx, w, h) => {
    ctx.fillStyle = '#1c4358'; ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#d0e8e6'; ctx.lineWidth = 3; ctx.strokeRect(25, 25, 610, 780)
    ctx.fillStyle = '#e3eeea'; ctx.font = '620 34px Geist, sans-serif'; ctx.fillText('BENCHFORM   /   01', 64, 100)
    ctx.font = '22px Geist, sans-serif'; ctx.fillText('ROTARY STAGE     •     ASSEMBLY', 64, 144)
    for (let i = 0; i < 4; i++) {
      const y = 260 + i * 105
      for (const j of [0, 18]) { ctx.beginPath(); ctx.ellipse(325, y + j, 192, 57, 0, 0, 7); ctx.stroke() }
      ctx.beginPath(); ctx.ellipse(325, y, 85, 27, 0, 0, 7); ctx.stroke()
    }
    ctx.setLineDash([11, 9]); for (const x of [180, 325, 470]) { ctx.beginPath(); ctx.moveTo(x, 188); ctx.lineTo(x, 702); ctx.stroke() }
    ctx.fillText('MECHANICAL STUDY      REV. J', 68, 760)
  })
  panelBox(3.08, 1.809, 1.827, 1.32, 0.09, 1.628, ink, 0.02); face(3.08, 1.76, 1.827, 1.23, 1.55, plan)
  sideBox(-4.135, -0.425, 1.33, 0.054, 3.58, 2.54, slate)
  sideBox(-4.095, -0.425, 1.33, 0.025, 3.42, 2.389, new T.MeshBasicMaterial({ color: 0xbdd6de }))
  for (const y of [-1.32, -0.425, 0.47]) sideBox(-4.053, y, 1.33, 0.078, 0.053, 2.395, slate)
  sideBox(-4.05, -0.425, 1.43, 0.078, 3.42, 0.058, slate)
  sideBox(-4.01, -0.425, 0.095, 0.35, 3.64, 0.08, plank)
  S.bench.userData.room = room
  const pot = groupAt(-1.515, -0.395, topZ)
  contact(0, 0, 0.001, 0.55, 0.47, pot)
  cylinder(0, 0, 0.129, 0.162, 0.25, 0xddd6c7, pot, 44, 0.121)
  cylinder(0, 0, 0.243, 0.169, 0.037, 0xf1e9d7, pot, 48)
  cylinder(0, 0, 0.263, 0.146, 0.006, 0x41332b, pot)
  for (let i = 0; i < 23; i++) {
    const theta = i * 2.4, tilt = 1.22 - i * 0.046, len = 0.246 - i * 0.0035
    const leaf = mesh(new T.SphereGeometry(1, 14, 10), [0x55835a, 0x719864, 0x3f7156, 0x99b372][i % 4], 0, 0, 0, pot)
    const v = new T.Vector3(Math.cos(theta) * Math.sin(tilt), Math.sin(theta) * Math.sin(tilt), Math.cos(tilt))
    leaf.position.copy(v).multiplyScalar(len * 0.52); leaf.position.z += 0.253
    leaf.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), v); leaf.scale.set(0.041, 0.046, len * 0.55)
  }
  lightDesk()
}

async function loadStudy() {
  const r = await fetch('motion.bin'); if (!r.ok) throw Error('Cannot load the assembly motion file.')
  const buf = await r.arrayBuffer(), n = new DataView(buf).getUint32(0, true), offset = n + 4
  const info = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n)))
  const floats = (pos, len) => new Float32Array(buf, offset + pos, len)
  for (const p of info.parts) {
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.BufferAttribute(floats(p.v, p.n), 3))
    geo.setIndex(new T.BufferAttribute(new Uint32Array(buf, offset + p.f, p.count), 1)); geo.computeVertexNormals(); geo.computeBoundingBox()
    const paint = /^Shell|Head faceplate|Head head_(mic|back)|Fixed skirt/.test(p.name) ? '#e2e6e5' : /eye_rings|camera_ring/.test(p.name) ? '#24292d' : p.name === 'Head display_pack' ? '#23566c' : p.c
    const obj = new T.Mesh(geo, new T.MeshStandardMaterial({ color: paint, roughness: 0.54, metalness: /race|M3|M2|Rod/.test(p.name) ? 0.38 : 0.04, side: T.DoubleSide }))
    obj.name = p.name; obj.matrixAutoUpdate = false; obj.castShadow = true; obj.receiveShadow = !/^Shell|Head faceplate|Fixed skirt/.test(p.name); p.object = obj
    p.keys = floats(p.track, info.frames * 16); p.outer = /^Shell|^Fixed skirt|^Head (faceplate|head_back|head_mic)|Body cover/.test(p.name)
    S.rig.add(obj)
  }
  for (const [i, w] of info.wires.entries()) {
    w.points = floats(w.pos, info.frames * w.n * 3)
    w.obj = new T.InstancedMesh(new T.CylinderGeometry(w.r, w.r, 1, 7), new T.MeshStandardMaterial({ color: [0x3ac1a6, 0xe69138, 0x438dec, 0xcbd0e1, 0xf35439, 0x49a88a, 0xeaba38, 0x986fdd, 0x2996c3][i] }), w.n - 1)
    w.obj.frustumCulled = false; S.wireGroup.add(w.obj)
  }
  S.study = info
}

export async function chooseRig(on) {
  if (on && !S.study) {
    tell('Loading Revision J…', 0)
    try { await (S.setupPromise ??= loadStudy()) } catch (err) { tell(err.message); S.setupPromise = null; return }
    tell('')
  }
  if (S.mode !== 1) return
  stopLive(); actions.resetTrial(); S.showRig = on; S.elapsed = 0; S.angle = 0; S.start = null; S.spin = false; S.tool = ''; S.poseIndex = 0; S.selected = ''; S.checking = false; clearProbe()
  actions.refresh?.(); actions.fit?.(); actions.bars?.(); actions.panel?.()
  if (isLive()) enterLive()
}

const dummy = new T.Object3D(), yaxis = new T.Vector3(0, 1, 0), a0 = new T.Vector3(), a1 = new T.Vector3(), b0 = new T.Vector3(), b1 = new T.Vector3(), dv = new T.Vector3()
const mA = new T.Matrix4(), mB = new T.Matrix4(), pA = new T.Vector3(), pB = new T.Vector3(), qA = new T.Quaternion(), qB = new T.Quaternion(), sA = new T.Vector3(), sB = new T.Vector3()

export function applyStudy(frameFloat) {
  if (isLive()) {paintLive();return}
  if (!activeRig()) return
  const clamped = Math.max(0, Math.min(S.study.frames - 1, frameFloat))
  const f0 = Math.floor(clamped), f1 = Math.min(S.study.frames - 1, f0 + 1), alpha = clamped - f0
  S.poseIndex = Math.round(clamped)
  for (const p of S.study.parts) {
    const obj = p.object; obj.visible = !(S.inside && p.outer)
    if (alpha < 0.001 || f0 === f1) {
      obj.matrix.fromArray(p.keys, f0 * 16).transpose()
    } else {
      mA.fromArray(p.keys, f0 * 16).transpose().decompose(pA, qA, sA)
      mB.fromArray(p.keys, f1 * 16).transpose().decompose(pB, qB, sB)
      pA.lerp(pB, alpha); qA.slerp(qB, alpha)
      obj.matrix.compose(pA, qA, sA)
    }
    obj.matrixWorldNeedsUpdate = true
    obj.material.emissive.set(S.picked === p ? 0x80411b : 0)
  }
  S.wireGroup.visible = S.leadsOn
  if (S.leadsOn) for (const w of S.study.wires) {
    let k0 = f0 * w.n * 3, k1 = f1 * w.n * 3
    for (let i = 0; i < w.n - 1; i++, k0 += 3, k1 += 3) {
      a0.fromArray(w.points, k0); a1.fromArray(w.points, k0 + 3)
      if (alpha >= 0.001 && f0 !== f1) {
        b0.fromArray(w.points, k1); b1.fromArray(w.points, k1 + 3)
        a0.lerp(b0, alpha); a1.lerp(b1, alpha)
      }
      dv.subVectors(a1, a0)
      dummy.position.lerpVectors(a0, a1, 0.5); dummy.scale.set(1, dv.length() + 0.22, 1); dummy.quaternion.setFromUnitVectors(yaxis, dv.normalize()); dummy.updateMatrix(); w.obj.setMatrixAt(i, dummy.matrix)
    }
    w.obj.instanceMatrix.needsUpdate = true
  }
  if ($('#scrub')) {
    const totalSec = +((S.study.frames - 1) / S.study.fps).toFixed(2)
    $('#scrub').value = S.poseIndex; $('#time').textContent = (clamped / S.study.fps).toFixed(2) + ' / ' + totalSec + ' s'
    const r0 = S.study.angles[f0], r1 = S.study.angles[f1]
    const lerpA = idx => r0[idx] + (r1[idx] - r0[idx]) * alpha
    $('#readout').textContent = 'Body ' + lerpA(0).toFixed(1) + '°  ·  Head R ' + lerpA(1).toFixed(1) + '°  P ' + lerpA(2).toFixed(1) + '°  Y ' + lerpA(3).toFixed(1) + '°'
    if ($('#motors')) $('#motors').innerHTML = [4, 5, 6, 7, 8, 9].map((idx, i) => line('Motor ' + i, lerpA(idx).toFixed(2) + '°')).join('')
  }
  invalidate()
}

export function showWorkshop() {
  const active = activeRig()
  S.rig.visible = active; S.group.visible = !active; S.stage.classList.toggle('study', active)
  if (active) {
    S.rig.scale.setScalar(S.span / 330); S.rig.position.copy(S.bench.position); S.rig.position.z += (67 * S.span) / 330
    applyStudy(S.poseIndex)
  }
  $('#share').hidden = active; $('#history').hidden = active; $('#print').hidden = active; $('#reload').hidden = active
  $('#test').hidden = S.mode === 1 || (!hasJoints() && !S.model.hasStudy)
}

export function clearProbe() {
  dispose(S.probe); S.probePts = []; S.probeDistance = ''; if (S.badge) S.badge.textContent = ''
}

export function inspectHit(e) {
  const r = S.canvas.getBoundingClientRect()
  S.ray.setFromCamera({ x: (2 * (e.clientX - r.left)) / r.width - 1, y: 1 - (2 * (e.clientY - r.top)) / r.height }, S.camera)
  const hit = S.ray.intersectObjects(S.study.parts.filter(p => p.object.visible).map(p => p.object), false)[0]
  S.picked = S.study.parts.find(p => p.object === hit?.object)
  if (!S.picked) { S.badge.textContent = ''; applyStudy(S.poseIndex); return }
  if (S.checking) {
    if (S.probePts.length === 2) clearProbe()
    const pt = S.rig.worldToLocal(hit.point.clone()); S.probePts.push(pt)
    const dot = new T.Mesh(new T.SphereGeometry(2.4, 16, 8), new T.MeshBasicMaterial({ color: 0xffb84c, depthTest: false }))
    dot.position.copy(pt); dot.renderOrder = 7; S.probe.add(dot)
    if (S.probePts.length === 2) {
      const l = new T.Line(new T.BufferGeometry().setFromPoints(S.probePts), new T.LineBasicMaterial({ color: 0xffd55c, depthTest: false })); l.renderOrder = 6; S.probe.add(l)
      S.probeDistance = 'Mesh distance ≈ ' + S.probePts[0].distanceTo(S.probePts[1]).toFixed(2) + ' mm'
    }
    S.badge.textContent = S.probeDistance || 'Pick the second point'
  } else S.badge.textContent = S.picked.name + ' · ' + size(S.picked.object.geometry.boundingBox.getSize(new T.Vector3()).toArray())
  applyStudy(S.poseIndex)
}

export function rigPanel() {
  const source = $('#source')
  source.hidden = S.mode !== 1
  if (S.mode !== 1) return
  const jCount = S.model.joints?.length || (S.model.joint ? 1 : 0)
  source.innerHTML =
    (S.model.hasStudy ? '<select id="subject" aria-label="Simulation model"><option value="rig">Reachy 120% · Rev J</option><option value="model">' + esc(S.model.title) + '</option></select>' : '<span>' + esc(S.model.title) + '</span>') +
    '<small>' + (activeRig() ? 'Recorded · ' + S.study.frames + ' poses' : jCount ? 'MuJoCo · ' + jCount + (jCount === 1 ? ' joint' : ' joints') : 'MuJoCo · rigid body') + '</small>'
  if ($('#subject')) { $('#subject').value = activeRig() ? 'rig' : 'model'; $('#subject').onchange = e => chooseRig(e.target.value === 'rig') }
  if (!activeRig() || isLive()) return
  $('#bottom').innerHTML =
    '<div class="row playback">' + btn('restart', '', 'Restart', '', 'Restart') + btn('play', S.start === null ? 'play' : 'pause', S.start === null ? 'Play motion' : 'Pause', '', '') +
    '<input id="scrub" aria-label="Motion frame" type="range" min="0" max="' + (S.study.frames - 1) + '" value="' + S.poseIndex + '"><span id="time"></span>' +
    '<select id="rate" aria-label="Speed">' + [0.25, 0.5, 1, 2].map(n => '<option value="' + n + '" ' + (n === S.runSpeed ? 'selected' : '') + '>' + n + '×</option>').join('') + '</select></div>' +
    '<div class="row lower"><span id="readout"></span><button id="cutaway" class="' + (S.inside ? 'on' : '') + '">Cutaway</button><button id="probe" class="' + (S.checking ? 'on' : '') + '">Measure</button></div>'
  click('restart', () => { S.start = null; S.elapsed = 0; S.checking = false; clearProbe(); S.spin = false; applyStudy(0); actions.fit?.(); actions.bars?.(); actions.panel?.() })
  click('play', () => actions.play?.())
  click('cutaway', () => { S.inside = !S.inside; S.leadsOn = S.inside; clearProbe(); S.picked = null; actions.bars?.(); actions.panel?.() })
  click('probe', () => { S.checking = !S.checking; S.start = null; clearProbe(); actions.bars?.(); if (S.checking) S.badge.textContent = 'Pick two points · paused' })
  $('#rate').onchange = e => { S.runSpeed = +e.target.value; if (S.start !== null) S.start = performance.now() - S.elapsed / S.runSpeed }
  $('#scrub').oninput = e => {
    actions.dismissGuide(); S.start = null; S.elapsed = (+e.target.value * 1000) / S.study.fps; clearProbe(); applyStudy(+e.target.value)
    $('#play').innerHTML = icon('play'); $('#play').setAttribute('aria-label', 'Play motion')
  }
  applyStudy(S.poseIndex)
}

export function motionSettings() {
  S.side.innerHTML =
    '<h3>Motion study</h3><p>Jump to a recorded pose</p><div class="segments"><button data-pose="0">Home</button><button data-pose="30">Left</button><button data-pose="60">Right</button><button data-pose="90">Tilt</button></div>' +
    toggle('loop', 'Loop playback', S.repeat) + toggle('wires', 'Cable paths', S.leadsOn) + toggle('spin', 'Orbit camera', S.spin) + toggle('props', 'Desk accessories', S.showTools) + toggle('lamp', 'Task lamp', S.lampOn) +
    '<hr><h3>Motor angles</h3><div id="motors"></div><p>Revision J · 20 frames/s. Recorded CAD poses and routed cables. No live hardware, contact or load analysis.</p>'
  bind('[data-pose]', 'pose', v => { actions.dismissGuide(); S.start = null; S.checking = false; clearProbe(); S.elapsed = (+v * 1000) / S.study.fps; applyStudy(+v); actions.bars?.() })
  $('#loop').onchange = e => (S.repeat = e.target.checked)
  $('#wires').onchange = e => { S.leadsOn = e.target.checked; applyStudy(S.poseIndex) }
  $('#spin').onchange = e => { S.spin = e.target.checked; S.stamp = 0; invalidate() }
  $('#lamp').disabled = !S.showTools
  $('#props').onchange = e => { S.showTools = e.target.checked; $('#lamp').disabled = !S.showTools; lightDesk() }
  $('#lamp').onchange = e => { S.lampOn = e.target.checked; lightDesk() }
  applyStudy(S.poseIndex)
}

export function roomFacing() {
  if (S.mode !== 1 || !S.bench?.userData?.room) return
  const room = S.bench.userData.room
  room.visible = S.deskView !== 2
  room.userData.rear.visible = S.camera.position.y < S.bench.position.y + S.span * 1.8
  room.userData.left.visible = S.camera.position.x > S.bench.position.x - S.span * 4
  room.userData.light.intensity = S.span * S.span * 1.15; room.userData.light.distance = S.span * 3.5
}
