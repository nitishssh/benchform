import * as T from 'three'
import { S, actions, $, bind, click, copyText, dispose, easeInOutQuart, easeOutCubic, esc, icon, invalidate, line, size, unitMenu, wireUnits } from './state.js'
import { getJoints } from './joints.js'
import { buildA1, feedA1 } from './a1.js'

const FALLBACK_PRINTERS = [
  { id: 'bambu_a1', name: 'Bambu Lab A1', bed: [256, 256, 256] },
  { id: 'bambu_p1s', name: 'Bambu Lab P1S / X1C', bed: [256, 256, 256] },
  { id: 'bambu_a1_mini', name: 'Bambu Lab A1 mini', bed: [180, 180, 180] },
  { id: 'prusa_mk4', name: 'Prusa MK4S', bed: [250, 210, 220] },
  { id: 'voron_350', name: 'Voron 2.4 350', bed: [350, 350, 350] },
]

const FALLBACK_MATERIALS = [
  { id: 'pla', name: 'PLA', density: 1.24, temp: '210C/60C', speed: 1 },
  { id: 'petg', name: 'PETG', density: 1.27, temp: '245C/75C', speed: 0.82 },
  { id: 'abs', name: 'ABS', density: 1.04, temp: '260C/100C', speed: 0.88 },
  { id: 'tpu', name: 'TPU', density: 1.21, temp: '225C/45C', speed: 0.55 },
]

export function initBuildGroups() {
  S.printerGroup = new T.Group()
  S.asmGuideGroup = new T.Group()
  S.printerGroup.visible = false
  S.asmGuideGroup.visible = false
  S.scene.add(S.printerGroup, S.asmGuideGroup)
}

// Start from rig.json, then keep on-screen choices until the matching rig.json value itself changes
export function applyPrintSettings() {
  const next = S.model.print || {}
  for (const [key, field] of [['printer', 'printerId'], ['material', 'printMat'], ['layerHeightMm', 'layerH'], ['infillPct', 'infillPct']]) {
    if (next[key] !== undefined && next[key] !== S.rigPrint[key]) S[field] = next[key]
  }
  S.rigPrint = next
}

const withCurrent = (list, v) => [...new Set([...list, v])].sort((a, b) => a - b)

export function getPrinters() {
  return S.model?.printers?.length ? S.model.printers : FALLBACK_PRINTERS
}

export function getPrinter() {
  const list = getPrinters()
  return list.find(p => p.id === S.printerId) || list[0]
}

export function getMaterials() {
  return S.model?.materials?.length ? S.model.materials : FALLBACK_MATERIALS
}

export function getMaterial() {
  const list = getMaterials()
  return list.find(m => m.id === S.printMat) || list[0]
}

// Rotation from model.py print_rotation: about X, then Y, then Z, like the exported plate
export function printTurn(p) {
  const [x, y, z] = (p.printRotation || [0, 0, 0]).map(T.MathUtils.degToRad)
  return new T.Quaternion().setFromEuler(new T.Euler(x, y, z, 'ZYX'))
}

function printGeometry(p, obj) {
  return p.printRotation ? obj.geometry.clone().applyQuaternion(printTurn(p)) : obj.geometry
}

function sliceMeshAtZ(posArr, ox, oy, oz, zCut) {
  const segs = []
  for (let i = 0; i < posArr.length; i += 9) {
    const ax = posArr[i] + ox, ay = posArr[i + 1] + oy, az = posArr[i + 2] + oz
    const bx = posArr[i + 3] + ox, by = posArr[i + 4] + oy, bz = posArr[i + 5] + oz
    const cx = posArr[i + 6] + ox, cy = posArr[i + 7] + oy, cz = posArr[i + 8] + oz
    const lo = Math.min(az, bz, cz), hi = Math.max(az, bz, cz)
    if (zCut <= lo || zCut >= hi) continue
    const pts = []
    const hit = (x1, y1, z1, x2, y2, z2) => {
      if ((z1 < zCut && z2 >= zCut) || (z2 < zCut && z1 >= zCut)) {
        const t = (zCut - z1) / (z2 - z1)
        pts.push(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t)
      }
    }
    hit(ax, ay, az, bx, by, bz); hit(bx, by, bz, cx, cy, cz); hit(cx, cy, cz, ax, ay, az)
    if (pts.length >= 4) {
      const dx = pts[2] - pts[0], dy = pts[3] - pts[1]
      if (dx * dx + dy * dy > 1e-4) segs.push([pts[0], pts[1], pts[2], pts[3]])
    }
  }
  return segs
}

function orderSegments(segs) {
  if (segs.length <= 1) return segs
  const used = new Uint8Array(segs.length), out = []
  let idx = 0
  for (let k = 0; k < segs.length; k++) {
    used[idx] = 1
    const s = segs[idx]; out.push(s)
    let best = -1, bestD = 1e12, flipBest = false
    const ex = s[2], ey = s[3]
    for (let j = 0; j < segs.length; j++) {
      if (used[j]) continue
      const c = segs[j]
      const d1 = (c[0] - ex) * (c[0] - ex) + (c[1] - ey) * (c[1] - ey)
      const d2 = (c[2] - ex) * (c[2] - ex) + (c[3] - ey) * (c[3] - ey)
      if (d1 < bestD) { bestD = d1; best = j; flipBest = false }
      if (d2 < bestD) { bestD = d2; best = j; flipBest = true }
    }
    if (best < 0) break
    if (flipBest) { const c = segs[best]; segs[best] = [c[2], c[3], c[0], c[1]] }
    idx = best
  }
  return out
}

function buildInfill(segs, layerIdx, spacing) {
  if (segs.length < 3) return []
  const ang = layerIdx % 2 === 0 ? Math.PI / 4 : -Math.PI / 4, ca = Math.cos(ang), sa = Math.sin(ang)
  const rsegs = segs.map(s => [s[0] * ca - s[1] * sa, s[0] * sa + s[1] * ca, s[2] * ca - s[3] * sa, s[2] * sa + s[3] * ca])
  let minY = 1e9, maxY = -1e9
  for (const s of rsegs) { if (s[1] < minY) minY = s[1]; if (s[3] < minY) minY = s[3]; if (s[1] > maxY) maxY = s[1]; if (s[3] > maxY) maxY = s[3] }
  const hatches = []; let row = 0
  for (let y = minY + spacing * 0.6; y < maxY - spacing * 0.4; y += spacing, row++) {
    const xs = []
    for (const s of rsegs) {
      if ((s[1] < y && s[3] >= y) || (s[3] < y && s[1] >= y)) xs.push(s[0] + (s[2] - s[0]) * ((y - s[1]) / (s[3] - s[1])))
    }
    if (xs.length < 2) continue
    xs.sort((a, b) => a - b)
    const pairs = []
    for (let k = 0; k + 1 < xs.length; k += 2) { if (xs[k + 1] - xs[k] > 1.2) pairs.push([xs[k] + 0.35, xs[k + 1] - 0.35]) }
    if (row % 2 === 1) pairs.reverse()
    for (const [x0, x1] of pairs) {
      const a = row % 2 === 1 ? x1 : x0, b = row % 2 === 1 ? x0 : x1
      hatches.push([a * ca + y * sa, -a * sa + y * ca, b * ca + y * sa, -b * sa + y * ca])
    }
  }
  return hatches
}

export function ensureToolpaths() {
  if (!S.bedLayout || !S.model) return null
  const key = S.printerId + ':' + S.layerH + ':' + S.infillPct + ':' + S.model.versions.length + ':' + S.model.modelMtime
  if (S.toolpathCache && S.toolpathKey === key) return S.toolpathCache
  S.toolpathKey = key
  const maxZ = S.bedLayout.maxZ, est = estimatePrint()
  // The A1 traces fewer, slower slices: its bed would otherwise shake instead of slide
  const nSlices = Math.min(S.bedSlideY === null ? 64 : 12, Math.max(1, est.totalLayers))
  const infillStep = Math.max(2.6, 11.5 - S.infillPct * 0.085)
  const layers = []
  const turned = S.model.parts.map((p, i) => p.role === 'print' && S.group.children[i] ? printGeometry(p, S.group.children[i]) : null)
  for (let L = 0; L < nSlices; L++) {
    const zCut = Math.min(maxZ - 0.04, (L + 0.5) * (maxZ / nSlices))
    const moves = []
    let prevX = null, prevY = null
    for (let i = 0; i < S.model.parts.length; i++) {
      const p = S.model.parts[i]; if (p.role !== 'print') continue
      const off = S.bedLayout.offsets[p.id], geometry = turned[i]
      if (!off || !geometry) continue
      const raw = sliceMeshAtZ(geometry.attributes.position.array, off[0], off[1], off[2], zCut)
      if (!raw.length) continue
      const ordered = orderSegments(raw)
      const infill = buildInfill(raw, L, infillStep)
      for (const s of [...ordered, ...infill]) {
        if (prevX !== null) {
          const gap = Math.hypot(s[0] - prevX, s[1] - prevY)
          if (gap > 2.2) moves.push({ x0: prevX, y0: prevY, x1: s[0], y1: s[1], len: gap * 0.55, travel: true })
        }
        const len = Math.hypot(s[2] - s[0], s[3] - s[1])
        if (len > 0.05) { moves.push({ x0: s[0], y0: s[1], x1: s[2], y1: s[3], len, travel: false }); prevX = s[2]; prevY = s[3] }
      }
    }
    let total = 0
    for (const mv of moves) total += mv.len
    layers.push({ z: zCut, moves, total: Math.max(0.001, total) })
  }
  S.toolpathCache = layers
  return layers
}

export function computeBedLayout(serverSlice = null) {
  S.toolpathCache = null
  if (!S.model) { S.bedLayout = null; return }
  const [bx, by, bz] = serverSlice?.printer?.bed || getPrinter().bed
  const serverOffsets = serverSlice?.plateOffsets || null
  const margin = 5, gap = 6
  let x = margin, y = margin, row = 0, maxX = margin, maxY = margin, maxZ = 0, totalVol = 0
  const placed = [], overflowIds = new Set()

  for (let i = 0; i < S.model.parts.length; i++) {
    const p = S.model.parts[i]; if (p.role !== 'print') continue
    const obj = S.group.children[i]; if (!obj) continue
    const geometry = printGeometry(p, obj)
    geometry.computeBoundingBox()
    const bb = geometry.boundingBox, sz = bb.getSize(new T.Vector3())
    const w = sz.x, l = sz.y, h = sz.z
    if (x > margin && x + w > bx - margin) { x = margin; y += row + gap; row = 0 }
    const over = serverSlice ? !serverSlice.passed : (x + w > bx - margin || y + l > by - margin || h > bz)
    if (over) overflowIds.add(p.id)
    placed.push({ id: p.id, name: p.name, x, y, w, l, h, min: bb.min.clone() })
    maxX = Math.max(maxX, x + w); maxY = Math.max(maxY, y + l); maxZ = Math.max(maxZ, h); totalVol += p.volume
    x += w + gap; row = Math.max(row, l)
  }

  const usedW = Math.max(0, maxX - margin), usedL = Math.max(0, maxY - margin)
  const shiftX = Math.max(margin, (bx - usedW) / 2) - margin, shiftY = Math.max(margin, (by - usedL) / 2) - margin
  const offsets = {}, boxes = []
  for (const item of placed) {
    const off = serverOffsets?.[item.id]
    const ox = off ? off[0] : item.x + shiftX - item.min.x
    const oy = off ? off[1] : item.y + shiftY - item.min.y
    const oz = off ? off[2] : -item.min.z
    offsets[item.id] = [ox, oy, oz]
    boxes.push({ id: item.id, name: item.name, x0: ox + item.min.x, y0: oy + item.min.y, x1: ox + item.min.x + item.w, y1: oy + item.min.y + item.l, h: item.h })
  }
  const footprint = serverSlice?.footprintMm || [usedW, usedL]
  const fits = serverSlice ? !!serverSlice.passed : overflowIds.size === 0
  S.bedLayout = { fits, bed: [bx, by, bz], offsets, boxes, maxZ: serverSlice?.maxHeightMm ?? maxZ, totalVol, footprint, overflowIds }
}

function setSlicing(on) {
  S.sliceLoading = on
  document.body.toggleAttribute('data-slicing', on)
}

export function fetchSlice(fitOnDone = false) {
  if (!S.model) return
  if (S.sliceAbort) S.sliceAbort.abort()
  const ctrl = new AbortController()
  S.sliceAbort = ctrl
  const target = S.model
  setSlicing(true)
  S.sliceError = null
  S.printPlaying = false
  if (S.tool === 'steps') actions.panel?.()
  const q = new URLSearchParams({
    printer: S.printerId,
    material: S.printMat,
    layer_height_mm: String(S.layerH),
    infill_pct: String(S.infillPct),
  })
  const ask = async more => {
    const r = await fetch('slice?' + q.toString() + more, { signal: ctrl.signal })
    const data = await r.json()
    if (!r.ok) throw Error(data.error || 'Slice request failed')
    return data
  }
  const show = (data, slicing) => {
    if (S.model !== target) return
    S.sliceReport = data
    setSlicing(slicing)
    computeBedLayout(data)
    if (S.mode === 2 && S.buildView === 'bed') {
      ensurePrinterScene()
      if (fitOnDone) actions.fit?.()
      fitOnDone = false
      actions.refresh?.()
      actions.bars?.()
    }
    if (S.tool === 'steps') actions.panel?.()
  }
  ask('')
    .then(async data => {
      // OrcaSlicer needs seconds. Show the estimate until then, and wait for the settings to stop changing.
      const slicing = data.orcaAvailable && data.passed
      show(data, slicing)
      if (!slicing) return
      await new Promise(done => setTimeout(done, 300))
      show(await ask('&orca=1'), false)
    })
    .catch(err => {
      if (err.name === 'AbortError' || S.model !== target) return
      setSlicing(false)
      S.sliceError = err.message
      if (S.tool === 'steps') actions.panel?.()
    })
}

export function estimatePrint() {
  const mat = getMaterial()
  const sr = S.sliceReport
  if (sr && sr.printer?.id === S.printerId && sr.material?.id === S.printMat && Math.abs((sr.layerHeightMm || 0) - S.layerH) < 1e-4 && sr.infillPct === S.infillPct) {
    const minutes = sr.estimatedPrintMinutes || 0
    const hrs = Math.floor(minutes / 60), mins = minutes % 60
    return {
      mat,
      totalLayers: sr.layers || 1,
      massG: sr.estimatedFilamentG || 0,
      filamentM: sr.estimatedFilamentM || 0,
      minutes,
      timeStr: hrs ? hrs + 'h ' + mins + 'm' : mins + ' min',
      maxZ: sr.maxHeightMm || S.bedLayout?.maxZ || 0,
      backend: sr.slicerBackend || 'benchform-analytical',
      orcaError: sr.orcaError || null,
      orcaPreset: sr.orcaPresets?.process || null,
    }
  }
  const maxZ = S.bedLayout?.maxZ || 0, volCm3 = (S.bedLayout?.totalVol || 0) / 1000
  const totalLayers = Math.max(1, Math.ceil(maxZ / S.layerH))
  const fillFrac = Math.min(1, 0.34 + 0.66 * (S.infillPct / 100))
  const massG = volCm3 * mat.density * fillFrac
  const filamentM = massG / (mat.density * Math.PI * 0.875 * 0.875)
  const minutes = volCm3 > 0 ? Math.max(4, Math.round((volCm3 * (0.2 / S.layerH) * (0.55 + (0.45 * S.infillPct) / 100) * 1.65) / mat.speed + 4)) : 0
  const hrs = Math.floor(minutes / 60), mins = minutes % 60
  return { mat, totalLayers, massG, filamentM, minutes, timeStr: hrs ? hrs + 'h ' + mins + 'm' : mins + ' min', maxZ, backend: 'benchform-analytical', orcaError: null, orcaPreset: null }
}

// Put the nozzle at (x, y, z) in bed coordinates using the axes this printer really moves
function moveNozzle(x, y, z) {
  const slide = S.bedSlideY === null ? 0 : S.bedSlideY - y
  S.bedObj.position.y = slide
  S.zCarriageObj.position.set(0, 0, z); S.gantryObj.position.set(0, S.bedSlideY ?? y, 0); S.headObj.position.set(x, 0, 0)
  for (const o of S.group.children) {
    const off = S.bedLayout.offsets[o.name]
    if (off) o.position.y = off[1] + slide
  }
  if (S.feedTube) feedA1(S.bedLayout.bed, x, z)
}

// Generic gantry printer: the head carries X and Y above a fixed bed
function buildFrame([bx, by, bz], addBox) {
  const cage = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(bx, by, bz)), new T.LineBasicMaterial({ color: 0xf54e00, transparent: true, opacity: 0.22 }))
  cage.position.set(bx / 2, by / 2, bz / 2); S.printerGroup.add(cage)
  const colH = bz + 34
  for (const sideX of [-16, bx + 16]) {
    addBox(14, 18, colH, sideX, by * 0.52, colH / 2 - 12, 0x252a30, 0.55, 0.38)
    const screw = new T.Mesh(new T.CylinderGeometry(3.2, 3.2, colH - 16, 12), new T.MeshStandardMaterial({ color: 0xa8b3bc, metalness: 0.75, roughness: 0.28 }))
    screw.rotation.x = Math.PI / 2; screw.position.set(sideX + (sideX < 0 ? 10 : -10), by * 0.52, colH / 2 - 12); S.printerGroup.add(screw)
  }
  addBox(bx + 46, 18, 14, bx / 2, by * 0.52, bz + 22, 0x252a30, 0.55, 0.38)
  addBox(bx + 46, by + 34, 12, bx / 2, by / 2, -16, 0x191d22, 0.35, 0.55)
  for (const sideX of [-12, bx + 12]) {
    addBox(8, by + 24, 8, sideX, by / 2, 34, 0x2e353d, 0.55, 0.38, S.zCarriageObj)
    addBox(3, by + 16, 3, sideX + (sideX < 0 ? 4.5 : -4.5), by / 2, 34, 0xb8c3cc, 0.8, 0.24, S.zCarriageObj)
  }
  S.gantryObj = new T.Group(); S.zCarriageObj.add(S.gantryObj)
  addBox(bx + 26, 10, 12, bx / 2, 0, 34, 0x343b43, 0.6, 0.35, S.gantryObj)
  addBox(bx + 20, 4, 4, bx / 2, -6, 34, 0xc2ccd4, 0.8, 0.25, S.gantryObj)
  S.headObj = new T.Group(); S.gantryObj.add(S.headObj)
  addBox(24, 22, 28, 0, 0, 28, 0x2b323b, 0.25, 0.48, S.headObj)
  addBox(26, 6, 5, 0, -10, 34, 0xf54e00, 0.1, 0.3, S.headObj)
  addBox(14, 14, 8, 0, 0, 12, 0x9ea8b0, 0.75, 0.3, S.headObj)
}

export function ensurePrinterScene() {
  const prof = getPrinter(), key = prof.id + ':' + prof.bed.join('x')
  if (S.builtPrinterKey === key && S.printerGroup.children.length) return
  dispose(S.printerGroup); S.builtPrinterKey = key
  const [bx, by, bz] = prof.bed
  const c = document.createElement('canvas'); c.width = 1024; c.height = 1024
  const ctx = c.getContext('2d')
  ctx.fillStyle = '#24211c'; ctx.fillRect(0, 0, 1024, 1024)
  let s = 77; const r = () => ((s = (Math.imul(1664525, s) + 1013904223) >>> 0) / 4294967296)
  for (let i = 0; i < 18000; i++) { ctx.fillStyle = r() > 0.45 ? 'rgba(218,176,105,.075)' : 'rgba(0,0,0,.14)'; ctx.fillRect(r() * 1024, r() * 1024, 2, 2) }
  const sx = 1024 / bx, sy = 1024 / by
  for (let x = 0; x <= bx; x += 10) {
    const px = x * sx; ctx.strokeStyle = x % 50 === 0 ? 'rgba(235,198,125,.30)' : 'rgba(235,198,125,.10)'; ctx.lineWidth = x % 50 === 0 ? 1.6 : 1
    ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px, 1024); ctx.stroke()
  }
  for (let y = 0; y <= by; y += 10) {
    const py = 1024 - y * sy; ctx.strokeStyle = y % 50 === 0 ? 'rgba(235,198,125,.30)' : 'rgba(235,198,125,.10)'; ctx.lineWidth = y % 50 === 0 ? 1.6 : 1
    ctx.beginPath(); ctx.moveTo(0, py); ctx.lineTo(1024, py); ctx.stroke()
  }
  ctx.save(); ctx.setLineDash([8, 6]); ctx.strokeStyle = 'rgba(245,170,82,.42)'; ctx.lineWidth = 2
  ctx.strokeRect(5 * sx, 5 * sy, (bx - 10) * sx, (by - 10) * sy); ctx.restore()
  ctx.fillStyle = 'rgba(245,196,120,.82)'; ctx.font = '600 24px Geist, sans-serif'; ctx.textAlign = 'left'
  ctx.fillText(prof.name.toUpperCase(), 28, 996)
  ctx.textAlign = 'right'; ctx.fillText(bx + ' × ' + by + ' × ' + bz + ' mm  ·  TEXTURED PEI', 996, 996)
  ctx.textAlign = 'left'; ctx.font = '18px Consolas'; ctx.fillStyle = 'rgba(255,185,117,.86)'; ctx.fillText('0,0', 14, 964)
  ctx.fillStyle = '#3b3d42'; ctx.fillRect(420, 10, 184, 22)
  const peiTex = new T.CanvasTexture(c); peiTex.colorSpace = T.SRGBColorSpace; peiTex.anisotropy = Math.min(S.renderer.capabilities.getMaxAnisotropy(), 8)
  const addBox = (w, d, h, x, y, z, color, metalness = 0.2, roughness = 0.55, parent = S.printerGroup) => {
    const m = new T.Mesh(new T.BoxGeometry(w, d, h), color.isMaterial ? color : new T.MeshStandardMaterial({ color, metalness, roughness }))
    m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m
  }
  S.bedSlideY = prof.id === 'bambu_a1' ? by / 2 : null; S.spoolObj = S.feedTube = null
  S.bedObj = new T.Group(); S.zCarriageObj = new T.Group(); S.printerGroup.add(S.bedObj, S.zCarriageObj)
  const lip = S.bedSlideY === null ? 14 : 4
  addBox(bx + lip, by + lip, 7, bx / 2, by / 2, -5.5, 0x272b30, 0.45, 0.45, S.bedObj)
  addBox(bx, by, 2, bx / 2, by / 2, -1, 0x3a3226, 0.35, 0.5, S.bedObj)
  const peiTop = new T.Mesh(new T.PlaneGeometry(bx, by), new T.MeshStandardMaterial({ map: peiTex, roughness: 0.62, metalness: 0.22 }))
  peiTop.position.set(bx / 2, by / 2, 0.05); peiTop.receiveShadow = true; S.bedObj.add(peiTop)
  addBox(46, 12, 2.2, bx / 2, -6, -1, 0x2b251c, 0.3, 0.55, S.bedObj)
  for (const cx of [10, bx - 10]) for (const cy of [10, by - 10]) addBox(12, 12, 2.5, cx, cy, -8.2, 0x555c63, 0.5, 0.4, S.bedObj)
  if (S.bedSlideY !== null) buildA1(prof.bed, addBox)
  else buildFrame(prof.bed, addBox)
  const nozzle = new T.Mesh(new T.ConeGeometry(3.2, 7, 14), new T.MeshStandardMaterial({ color: 0xd9a148, metalness: 0.85, roughness: 0.25 }))
  nozzle.rotation.x = -Math.PI / 2; nozzle.position.set(0, 0, 3.5); S.headObj.add(nozzle)
  S.nozzleRing = new T.Mesh(new T.TorusGeometry(2.6, 0.75, 8, 20), new T.MeshBasicMaterial({ color: 0xff9d3b }))
  S.nozzleRing.position.set(0, 0, 0.4); S.headObj.add(S.nozzleRing)
  S.nozzleLight = new T.PointLight(0xff9a3c, 0, 70, 2); S.nozzleLight.position.set(0, 0, 3); S.headObj.add(S.nozzleLight)
  S.hotTrail = new T.LineSegments(new T.BufferGeometry(), new T.LineBasicMaterial({ color: 0xff9838, transparent: true, opacity: 0.95 }))
  S.hotTrail.renderOrder = 4; S.bedObj.add(S.hotTrail)
  S.travelLine = new T.Line(new T.BufferGeometry(), new T.LineBasicMaterial({ color: 0xffd6a0, transparent: true, opacity: 0.65 }))
  S.travelLine.renderOrder = 5; S.bedObj.add(S.travelLine)
}

export function updatePrinterSim() {
  if (!S.bedLayout || !S.gantryObj || !S.headObj) return
  const [bx, by, bz] = S.bedLayout.bed, est = estimatePrint(), maxZ = Math.max(0.1, S.bedLayout.maxZ)
  const parkZ = Math.min(bz - 34, Math.max(46, maxZ + 28)), parkY = S.bedSlideY ?? by - 18, parkX = S.bedSlideY === null ? 22 : -12
  const layers = ensureToolpaths()
  if (S.printProgress >= 0.999 || !S.bedLayout.boxes.length || !layers?.length) {
    S.printCut.constant = maxZ + 2
    moveNozzle(parkX, parkY, parkZ)
    if (S.nozzleRing) S.nozzleRing.visible = false
    if (S.nozzleLight) S.nozzleLight.intensity = 0
    if (S.hotTrail) S.hotTrail.visible = false
    if (S.travelLine) S.travelLine.visible = false
    if ($('#printScrub')) $('#printScrub').value = 1000
    if ($('#printLayer')) $('#printLayer').textContent = 'Layer ' + est.totalLayers + ' / ' + est.totalLayers + ' · ' + maxZ.toFixed(1) + ' mm'
    if ($('#printMeta')) $('#printMeta').textContent = getPrinter().name + ' · ' + est.mat.name + ' · ~' + est.massG.toFixed(1) + ' g · ~' + est.timeStr
    return
  }
  const pBody = Math.max(0, Math.min(1, (S.printProgress - 0.04) / 0.92))
  const layerFloat = pBody * layers.length
  const sliceIdx = Math.min(layers.length - 1, Math.floor(layerFloat))
  const layerPhase = Math.min(1, layerFloat - sliceIdx)
  const layer = layers[sliceIdx]
  const curZ = Math.max(0.08, pBody * maxZ)
  S.printCut.constant = curZ + 0.04

  let nx = bx / 2, ny = by / 2, nz = curZ, extruding = false
  const trailPts = []
  let travelPts = null

  if (S.printProgress < 0.04) {
    const u = easeOutCubic(S.printProgress / 0.04)
    const first = layers[0].moves[0]
    const tx = first ? first.x0 : bx / 2, ty = first ? first.y0 : by / 2
    nx = parkX + (tx - parkX) * u; ny = parkY + (ty - parkY) * u; nz = parkZ + (layers[0].z - parkZ) * u
    S.printCut.constant = 0.05
  } else if (S.printProgress > 0.96) {
    const u = easeInOutQuart((S.printProgress - 0.96) / 0.04)
    const lastM = layers[layers.length - 1].moves
    const last = lastM[lastM.length - 1]
    const fx = last ? last.x1 : bx / 2, fy = last ? last.y1 : by / 2
    nx = fx + (parkX - fx) * u; ny = fy + (parkY - fy) * u; nz = maxZ + (parkZ - maxZ) * u
    S.printCut.constant = maxZ + 2
  } else {
    const targetDist = layerPhase * layer.total
    let acc = 0
    for (const mv of layer.moves) {
      if (acc + mv.len <= targetDist) {
        if (!mv.travel) trailPts.push(mv.x0, mv.y0, curZ + 0.16, mv.x1, mv.y1, curZ + 0.16)
        acc += mv.len; nx = mv.x1; ny = mv.y1
      } else {
        const segT = Math.max(0, Math.min(1, (targetDist - acc) / Math.max(0.0001, mv.len)))
        nx = mv.x0 + (mv.x1 - mv.x0) * segT; ny = mv.y0 + (mv.y1 - mv.y0) * segT
        if (mv.travel) {
          const hop = Math.sin(segT * Math.PI) * 2.0
          nz = curZ + hop; extruding = false
          travelPts = [mv.x0, mv.y0, curZ + 0.2, nx, ny, nz + 0.2, mv.x1, mv.y1, curZ + 0.2]
        } else {
          extruding = true
          trailPts.push(mv.x0, mv.y0, curZ + 0.16, nx, ny, curZ + 0.16)
        }
        break
      }
    }
  }
  moveNozzle(nx, ny, nz)
  if (S.nozzleRing) { S.nozzleRing.visible = extruding; if (extruding) S.nozzleRing.scale.setScalar(0.86 + 0.2 * Math.sin(performance.now() * 0.028)) }
  if (S.nozzleLight) S.nozzleLight.intensity = extruding ? 320 : 45
  if (S.hotTrail) {
    S.hotTrail.visible = trailPts.length >= 6
    if (S.hotTrail.visible) { S.hotTrail.geometry.dispose(); S.hotTrail.geometry = new T.BufferGeometry(); S.hotTrail.geometry.setAttribute('position', new T.Float32BufferAttribute(trailPts, 3)) }
  }
  if (S.travelLine) {
    S.travelLine.visible = !!travelPts
    if (travelPts) { S.travelLine.geometry.dispose(); S.travelLine.geometry = new T.BufferGeometry(); S.travelLine.geometry.setAttribute('position', new T.Float32BufferAttribute(travelPts, 3)) }
  }
  const curLayer = Math.min(est.totalLayers, Math.max(1, Math.ceil(pBody * est.totalLayers)))
  if ($('#printScrub')) $('#printScrub').value = Math.round(S.printProgress * 1000)
  if ($('#printLayer')) $('#printLayer').textContent = 'Layer ' + curLayer + ' / ' + est.totalLayers + ' · ' + curZ.toFixed(1) + ' mm'
  if ($('#printMeta')) $('#printMeta').textContent = getPrinter().name + ' · ' + est.mat.name + ' · ~' + est.massG.toFixed(1) + ' g · ~' + est.timeStr
}

export function buildAssemblySteps() {
  S.asmSteps = []; S.asmIndex = 0; S.asmT = 1; S.asmPlaying = false
  if (!S.model) return
  if (Array.isArray(S.model.assembly) && S.model.assembly.length) {
    S.asmSteps = S.model.assembly.map((s, i) => ({ title: s.title || 'Step ' + (i + 1), note: s.description || '', parts: s.parts || [] }))
    return
  }
  const moving = new Set(getJoints().flatMap(j => j.parts))
  const refs = S.model.parts.filter(p => p.role === 'reference' && !moving.has(p.id))
  const prints = S.model.parts.filter(p => p.role === 'print')
  const buys = S.model.parts.filter(p => p.role === 'buy')
  const movers = S.model.parts.filter(p => moving.has(p.id) && p.role !== 'print')
  if (refs.length) S.asmSteps.push({ title: 'Position ' + refs.map(p => p.name).join(' & '), note: 'Place ' + refs.map(p => p.name).join(' and ') + ' flat on the workbench and verify mounting dimensions.', parts: refs.map(p => p.id) })
  prints.forEach((p, idx) => {
    S.asmSteps.push({ title: 'Install ' + p.name, note: idx === 0 ? 'Check printed fit on ' + p.name + ' first, then seat it cleanly onto its mating features.' : 'Align and seat ' + p.name + ' symmetrically opposite the previous part.', parts: [p.id] })
  })
  for (const p of buys) S.asmSteps.push({ title: 'Add ' + p.name, note: 'Install hardware component: ' + p.name + ' and check alignment.', parts: [p.id] })
  if (movers.length) S.asmSteps.push({ title: 'Seat ' + movers.map(p => p.name).join(' & '), note: 'Seat ' + movers.map(p => p.name).join(' and ') + ' onto the pivot axis and confirm smooth rotation.', parts: movers.map(p => p.id) })
  S.asmSteps.push({ title: 'Complete assembly', note: (S.model.steps && S.model.steps[S.model.steps.length - 1]) || 'Verify full travel, cable slack, and clearances before use.', parts: [] })
}

export function assemblyPartStates() {
  const map = new Map()
  const activeIds = new Set(S.asmSteps[S.asmIndex]?.parts || [])
  const doneIds = new Set()
  for (let i = 0; i < S.asmIndex; i++) for (const id of S.asmSteps[i].parts) doneIds.add(id)
  const lift = Math.max(18, S.span * 0.42)
  const moving = new Set(getJoints().flatMap(j => j.parts))
  S.group.children.forEach((o, i) => {
    const id = o.name, p = S.model.parts[i]
    if (doneIds.has(id) || S.asmIndex >= S.asmSteps.length - 1) { map.set(id, { phase: 'done', off: null }); return }
    if (activeIds.has(id)) {
      const isBase = p.role === 'reference' && !moving.has(id)
      const off = isBase ? new T.Vector3(0, -S.span * 0.16, S.span * 0.14) : (o.userData.split ? o.userData.split.clone().multiplyScalar(0.75) : new T.Vector3())
      if (!isBase) off.z = Math.max(lift, Math.abs(off.z) + lift * 0.65)
      map.set(id, { phase: 'active', off, tiltX: isBase ? 0 : i % 2 ? 1 : -1, tiltY: isBase ? 0 : 0.5 })
      return
    }
    map.set(id, { phase: 'future', off: null })
  })
  return map
}

export function updateAssemblyGuides(asmState) {
  dispose(S.asmGuideGroup)
  if (!asmState) return
  const pulse = (performance.now() * 0.003) % 1
  S.group.children.forEach(o => {
    const st = asmState.get(o.name)
    if (!st || st.phase !== 'active' || !st.off) return
    o.geometry.computeBoundingBox()
    const bb = o.geometry.boundingBox, c = bb.getCenter(new T.Vector3()), sz = bb.getSize(new T.Vector3())
    if (S.asmT < 0.86) {
      const fade = Math.max(0, 1 - S.asmT / 0.86)
      const from = c.clone().add(st.off), to = c.clone(), dir = to.clone().sub(from).normalize()
      S.asmGuideGroup.add(new T.Line(new T.BufferGeometry().setFromPoints([from, to]), new T.LineBasicMaterial({ color: 0xf54e00, transparent: true, opacity: 0.65 * fade })))
      const arrowPos = from.clone().lerp(to, 0.25 + pulse * 0.65)
      const tip = new T.Mesh(new T.ConeGeometry(Math.max(1.5, S.span * 0.018), Math.max(4, S.span * 0.046), 12), new T.MeshBasicMaterial({ color: 0xf54e00, transparent: true, opacity: 0.9 * fade }))
      tip.position.copy(arrowPos); tip.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dir)
      S.asmGuideGroup.add(tip)
    }
    if (S.asmT >= 0.74 && S.asmT < 0.995) {
      const u = (S.asmT - 0.74) / 0.26
      const baseR = Math.max(6, Math.hypot(sz.x, sz.y) * 0.42)
      const ring = new T.Mesh(new T.RingGeometry(baseR * (0.82 + u * 0.38), baseR * (0.9 + u * 0.42), 36), new T.MeshBasicMaterial({ color: 0xffc485, side: T.DoubleSide, transparent: true, opacity: (1 - u) * 0.78, depthWrite: false }))
      ring.position.set(c.x, c.y, bb.min.z + 0.25)
      S.asmGuideGroup.add(ring)
    }
  })
}

export function setBuildView(view, openSide) {
  if (!S.model) return
  S.buildView = view
  if (openSide) S.tool = openSide
  S.printPlaying = false; S.asmPlaying = false
  S.stage.style.background = S.mode === 2 && S.buildView === 'bed' ? 'radial-gradient(ellipse at 48% 54%,#26241e,#14120b)' : ''
  if (view === 'bed') { computeBedLayout(S.sliceReport); ensurePrinterScene(); if (S.printProgress === 0) S.printProgress = 1; fetchSlice(false) }
  if (view === 'assembly') { if (!S.asmSteps.length) buildAssemblySteps(); S.asmT = 0; S.asmLastT = 0 }
  S.hidden.clear(); S.selected = ''; actions.reset?.(); actions.fit?.(); actions.refresh?.(); actions.bars?.(); actions.panel?.()
}

export function jumpAsm(idx) {
  S.asmIndex = Math.max(0, Math.min(S.asmSteps.length - 1, idx))
  S.asmT = S.asmIndex === S.asmSteps.length - 1 ? 1 : 0; S.asmHold = 0; S.asmLastT = 0; S.asmDemoT = 0
  if (S.asmIndex === S.asmSteps.length - 1 && getJoints().length) S.angle = 0
  actions.refresh?.(); actions.bars?.(); actions.panel?.()
}

export function togglePrintPlay() {
  if (S.printProgress >= 0.995) S.printProgress = 0
  S.printPlaying = !S.printPlaying; S.printLastT = 0; actions.bars?.(); invalidate()
}

export function toggleAsmPlay() {
  if (S.asmIndex >= S.asmSteps.length - 1 && S.asmT >= 1) { S.asmIndex = 0; S.asmT = 0 }
  S.asmPlaying = !S.asmPlaying; S.asmLastT = 0; S.asmHold = 0; actions.bars?.(); invalidate()
}

export function buildPartsPanel() {
  const ps = S.model.parts, est = estimatePrint(), fillFrac = Math.min(1, 0.34 + 0.66 * (S.infillPct / 100))
  const renderGroup = (title, list, badgeTxt) => {
    if (!list.length) return ''
    return '<div class="role-head"><span>' + esc(title) + '</span><span>' + esc(badgeTxt) + '</span></div>' + list.map(p => {
      const i = ps.indexOf(p), wG = (p.volume / 1000) * est.mat.density * fillFrac
      return '<div class="row part ' + (S.selected === p.id ? 'sel ' : '') + (S.expanded.has(p.id) ? 'open ' : '') + (S.hidden.has(p.id) ? 'dim' : '') + '" data-id="' + p.id + '"><button class="tiny" data-expand="' + i + '" aria-label="Details of ' + esc(p.name) + '">' + icon('down') + '</button><button class="pick" data-pick="' + i + '"><i class="swatch" style="background:' + esc(p.color) + ';margin:0"></i><span>' + esc(p.name) + '</span></button><small>' + (p.role === 'print' ? wG.toFixed(1) + ' g' : p.role === 'buy' ? 'Buy' : 'Ref') + '</small><button class="eye icon" data-eye="' + i + '" aria-label="' + (S.hidden.has(p.id) ? 'Show ' : 'Hide ') + esc(p.name) + '">' + icon(S.hidden.has(p.id) ? 'off' : 'eye') + '</button></div>' + (S.expanded.has(p.id) ? '<div class="partdata">' + line('Size', size(p.size)) + line('Volume', (p.volume / 1000).toFixed(2) + ' cm³') + (p.role === 'print' ? line('Est. filament', wG.toFixed(1) + ' g (' + est.mat.name + ')') : '') + '<div class="row"><button class="soft" data-only="' + i + '">Isolate</button>' + (p.role === 'print' ? '<button class="soft" data-onbed="' + i + '">View on bed</button>' : '') + '</div></div>' : '')
    }).join('')
  }
  const prints = ps.filter(p => p.role === 'print'), buys = ps.filter(p => p.role === 'buy'), refs = ps.filter(p => p.role === 'reference')
  S.side.innerHTML =
    '<h3>Build parts</h3>' +
    renderGroup('3D Printable', prints, prints.length + ' · ~' + est.massG.toFixed(1) + ' g') +
    renderGroup('Hardware / Buy', buys, buys.length + ' items') +
    renderGroup('Reference / Existing', refs, refs.length + ' parts') +
    '<div class="stack">' + line('Overall size', size(S.bounds.getSize(new T.Vector3()).toArray())) + unitMenu() + '</div>' +
    (S.hidden.size ? '<button id="all" class="menu">Show all parts</button>' : '') +
    (prints.length ? '<hr><button id="goBed" class="white menu">' + icon('printer') + ' Open 3D printer simulation</button>' : '') +
    '<button id="goAsm" class="menu">' + icon('layers') + ' Open parts assembly</button>'
  bind('[data-expand]', 'expand', i => { const id = ps[i].id; S.expanded.has(id) ? S.expanded.delete(id) : S.expanded.add(id); actions.panel?.() })
  bind('[data-pick]', 'pick', i => actions.select?.(ps[i].id))
  bind('[data-eye]', 'eye', i => { const id = ps[i].id; S.hidden.has(id) ? S.hidden.delete(id) : S.hidden.add(id); actions.refresh?.(); actions.bars?.(); actions.panel?.() })
  bind('[data-only]', 'only', i => { S.hidden.clear(); ps.forEach((p, n) => { if (n !== +i) S.hidden.add(p.id) }); S.selected = ps[+i].id; actions.refresh?.(); actions.bars?.(); actions.panel?.() })
  bind('[data-onbed]', 'onbed', i => { S.selected = ps[+i].id; setBuildView('bed', 'steps') })
  click('all', () => { S.hidden.clear(); actions.refresh?.(); actions.bars?.(); actions.panel?.() })
  click('goBed', () => setBuildView('bed', 'steps'))
  click('goAsm', () => setBuildView('assembly', 'steps'))
  wireUnits()
}

export function steps() {
  const ps = S.model.parts, prints = ps.filter(p => p.role === 'print'), others = ps.filter(p => p.role !== 'print'), buys = ps.filter(p => p.role === 'buy')
  const image = list => '<img alt="" src="' + actions.thumb(list.map(p => p.id)) + '">'
  const est = estimatePrint(), prof = getPrinter(), fits = S.bedLayout ? S.bedLayout.fits : true
  const source = est.orcaError
    ? '<details class="stack"><summary><span class="pill-amber">⚠ Rough estimate · OrcaSlicer could not slice this</span></summary><p>' + esc(est.orcaError) + '</p></details>'
    : '<p id="printSource">' + (est.orcaPreset ? 'Sliced by OrcaSlicer · ' + esc(est.orcaPreset) : S.sliceLoading ? 'Slicing…' : 'Rough estimate, not sliced') + '</p>'
  const sliceErrRow = S.sliceError
    ? '<div class="row stack"><span class="pill-warn">✕ ' + esc(S.sliceError) + '</span><button id="retrySlice" class="soft">Retry</button></div>'
    : ''
  const printerCard = prints.length
    ? '<div class="buildrow clickable ' + (S.buildView === 'bed' ? 'active' : '') + '" id="cardPrint"><div class="row">' + image(prints) + '<div class="grow"><b>Make the ' + esc(prints[0].name.toLowerCase()) + (prints.length > 1 ? ' and ' + (prints.length - 1) + ' more' : '') + '</b><div class="row"><span class="' + (fits ? 'pill-ok' : 'pill-warn') + '">' + (fits ? '✓ Fits ' + prof.bed[0] + '×' + prof.bed[1] + ' mm' : '✕ Exceeds bed') + '</span></div><div class="row actions"><button class="white" id="download">Download ' + icon('down') + '</button><button id="simPrint">' + (S.buildView === 'bed' ? 'Simulate' : 'View bed') + '</button><button id="how">Guide</button></div></div></div>' +
      (S.buildView === 'bed'
        ? '<div class="stack"><label class="field">Printer<select id="printerSel">' + getPrinters().map(p => '<option value="' + p.id + '" ' + (p.id === S.printerId ? 'selected' : '') + '>' + esc(p.name) + '</option>').join('') + '</select></label>' +
          '<label class="field">Material<select id="matSel">' + getMaterials().map(m => '<option value="' + m.id + '" ' + (m.id === S.printMat ? 'selected' : '') + '>' + esc(m.name) + ' (' + esc(m.temp) + ')</option>').join('') + '</select></label>' +
          '<div class="row"><label class="field grow">Layer<select id="layerSel">' + withCurrent([0.12, 0.16, 0.2, 0.28], S.layerH).map(v => '<option value="' + v + '" ' + (v === S.layerH ? 'selected' : '') + '>' + (+v.toFixed(2) === v ? v.toFixed(2) : v) + ' mm</option>').join('') + '</select></label><label class="field grow">Infill<select id="infillSel">' + withCurrent([15, 20, 40, 100], S.infillPct).map(v => '<option value="' + v + '" ' + (v === S.infillPct ? 'selected' : '') + '>' + v + '%</option>').join('') + '</select></label></div>' +
          '<div class="statgrid' + (S.sliceLoading ? ' busy' : '') + '" aria-live="polite" aria-busy="' + S.sliceLoading + '"><div class="stat"><small>Est. filament</small><b>' + est.massG.toFixed(1) + ' g · ' + est.filamentM.toFixed(1) + ' m</b></div><div class="stat"><small>Est. print time</small><b>~' + est.timeStr + '</b></div><div class="stat"><small>Layers</small><b>' + est.totalLayers + ' (' + est.maxZ.toFixed(1) + ' mm)</b></div><div class="stat"><small>Plate footprint</small><b>' + (S.bedLayout ? S.bedLayout.footprint[0].toFixed(0) + '×' + S.bedLayout.footprint[1].toFixed(0) : '0×0') + ' mm</b></div></div>' +
          (S.model.print?.warnings || []).map(w => '<p>' + esc(w) + '</p>').join('') +
          source + sliceErrRow + '</div>'
        : '<div class="row stack"><span class="num">1</span><div><b>Print ' + prints.length + ' parts</b><p>' + prints.map(p => esc(p.name)).join(', ') + '</p></div></div>') +
      '</div>'
    : '<div class="buildrow"><p>No printable parts (<code>role="print"</code>) in this model.</p></div>'

  const asmCard =
    '<div class="buildrow clickable ' + (S.buildView === 'assembly' ? 'active' : '') + '" id="cardAsm"><div class="row">' + image(ps) + '<div class="grow"><b>Put it together</b><small>' + S.asmSteps.length + ' interactive assembly steps</small><div class="row"><button class="' + (S.buildView === 'assembly' ? 'white' : 'soft') + '" id="openAsm">' + (S.buildView === 'assembly' ? (S.asmPlaying ? 'Pause' : 'Play assembly') : 'Animate assembly') + '</button></div></div></div>' +
    (S.buildView === 'assembly' ? '<div class="stack">' + S.asmSteps.map((s, idx) => '<button class="asm-step ' + (idx === S.asmIndex ? 'on' : idx < S.asmIndex ? 'done' : '') + '" data-asm="' + idx + '"><span class="num">' + (idx + 1) + '</span><div class="grow"><b>' + esc(s.title) + '</b><small>' + esc(s.note) + '</small></div></button>').join('') + '</div>' : '<ol>' + S.model.steps.map(v => '<li>' + esc(v) + '</li>').join('') + '</ol>') + '</div>'

  S.side.innerHTML =
    printerCard + asmCard +
    '<div class="buildrow row"><div class="tile">' + icon('list') + '</div><div class="grow"><b>What to buy</b><div class="row"><button id="copy" class="soft">Copy BOM ' + icon('down') + '</button></div></div><small>' + buys.length + ' items</small></div>' +
    (others.length ? '<div class="row buildrow clickable" id="cardParts">' + image(others) + '<div class="grow"><b>Parts list (' + ps.length + ')</b><small>' + prints.length + ' print · ' + buys.length + ' buy · ' + others.filter(p => p.role === 'reference').length + ' ref</small></div></div>' : '') +
    '<button id="package" class="menu">' + icon('share') + 'Download build ZIP (' + prof.bed[0] + ' mm bed)</button>'

  click('download', e => { e?.stopPropagation(); actions.pop?.('share') })
  click('simPrint', e => { e?.stopPropagation(); if (S.buildView !== 'bed') setBuildView('bed', 'steps'); else { S.printProgress = 0; S.printPlaying = true; S.printLastT = 0; actions.refresh?.(); actions.bars?.() } })
  click('openAsm', e => { e?.stopPropagation(); if (S.buildView !== 'assembly') setBuildView('assembly', 'steps'); else toggleAsmPlay() })
  click('cardPrint', e => { if (!e.target.closest('button,select,input') && S.buildView !== 'bed') setBuildView('bed', 'steps') })
  click('cardAsm', e => { if (!e.target.closest('button,select,input') && S.buildView !== 'assembly') setBuildView('assembly', 'steps') })
  click('cardParts', () => setBuildView('parts', 'parts'))
  click('retrySlice', () => fetchSlice(false))
  if ($('#printerSel')) $('#printerSel').onchange = e => { S.printerId = e.target.value; computeBedLayout(); ensurePrinterScene(); actions.fit?.(); actions.refresh?.(); actions.bars?.(); actions.panel?.(); fetchSlice(true) }
  if ($('#matSel')) $('#matSel').onchange = e => { S.printMat = e.target.value; updatePrinterSim(); actions.panel?.(); fetchSlice(false) }
  if ($('#layerSel')) $('#layerSel').onchange = e => { S.layerH = +e.target.value; updatePrinterSim(); actions.panel?.(); fetchSlice(false) }
  if ($('#infillSel')) $('#infillSel').onchange = e => { S.infillPct = +e.target.value; updatePrinterSim(); actions.panel?.(); fetchSlice(false) }
  bind('[data-asm]', 'asm', idx => { S.asmPlaying = false; jumpAsm(+idx) })
  click('package', () => actions.download?.('download.zip'))
  click('copy', () => copyText(ps.map(p => p.role + ' · ' + p.name + ' (' + size(p.size) + ')').join('\n')))
  click('how', e => { e?.stopPropagation(); S.popup.innerHTML = '<h3>How to print</h3><p>Download the 3MF packed for <b>' + esc(prof.name) + '</b> (' + prof.bed.join(' × ') + ' mm) and open it in Bambu Studio or OrcaSlicer. Confirm material (' + esc(est.mat.name) + '), ' + S.layerH.toFixed(2) + ' mm layer height, ' + S.infillPct + '% infill, supports and clearances before printing.</p>' })
}
