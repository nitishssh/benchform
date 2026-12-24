import { isLive, liveBar, liveKey, livePanel, stopLive, enterLive } from './reachy.js'
import * as T from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { S, actions, agentRequest, $, all, bind, btn, click, copyText, dispose, easeInOutQuart, esc, fmt, icon, invalidate, line, paths, size, tabs, tell, toggle, unitMenu, units, wireUnits } from './state.js'
import { anyJointMoved, applyJointPoseToMesh, getJoints, hasJoints, renderJointSlidersHtml, resetJointValues, setPoseFromMotionFrame, syncJointReadouts, wireJointSliders } from './joints.js'
import { labPanel, openLab, paintLab } from './lab.js'
import { applyPcbClipping, clearPcb3d, ensurePcb3d, hasPcb, pcbPanel } from './pcb.js'
import { checksPanel, issueList, loadChecks, openChecks, paintChecks, rebuildGeoSpecMarks } from './checks.js'
import { activeRig, applyStudy, chooseRig, clearProbe, initWorkshopGroups, inspectHit, lightDesk, motionSettings, rigPanel, roomFacing, showWorkshop, workshop } from './workshop.js'
import { applyPrintSettings, assemblyPartStates, buildAssemblySteps, buildPartsPanel, computeBedLayout, ensurePrinterScene, fetchSlice, getPrinter, initBuildGroups, jumpAsm, printTurn, setBuildView, steps, toggleAsmPlay, togglePrintPlay, updateAssemblyGuides, updatePrinterSim } from './printer.js'

import { initTrial, resetTrial, applyTrial, tryExtras, trialBar, trialSettings, playTrial, tickTrial, restartTrial, dismissGuide, moveTrial } from './trial.js'

function gridStep() {
  return Math.pow(10, Math.floor(Math.log10(S.span / 12))) * ([1, 2, 5, 10].find(k => k >= S.span / 17 / Math.pow(10, Math.floor(Math.log10(S.span / 12)))) || 10)
}

function animateCamera(toPos, toTarget, toZoom = 1, duration = 420) {
  if (!S.cameraReady || duration <= 0) {
    S.camTween = null; S.camera.position.copy(toPos); S.controls.target.copy(toTarget); S.camera.zoom = toZoom
    S.cameraReady = true; frame(); S.controls.update(); return
  }
  S.camTween = { t0: performance.now(), dur: duration, p0: S.camera.position.clone(), p1: toPos.clone(), tA: S.controls.target.clone(), tB: toTarget.clone(), z0: S.camera.zoom, z1: toZoom }
  frame(); invalidate()
}

function frame() {
  const w = S.stage.clientWidth, h = S.stage.clientHeight, aspect = w / h
  if (!w || !h) return
  const panelWidth = S.side.offsetWidth
  const shift = w > 770 ? (panelWidth ? Math.ceil((panelWidth + 12) / 2) : 0) : 0
  const available = (w - shift * 2) / h
  let extent
  if (S.mode === 1) {
    extent = S.span * Math.max((activeRig() ? [3.35, 2.49, 2.9, 6.09] : [3.05, 1.74, 2.66, 6.09])[S.deskView], [4.4, activeRig() ? 1.28 : 1.94, 3.98, 8.85][S.deskView] / available)
  } else if (S.mode === 2 && S.buildView === 'bed') {
    const [bx, by] = getPrinter().bed
    extent = getPrinter().id === 'bambu_a1' ? Math.max(bx, by) * Math.max(2.72, 2.6 / available) : (Math.max(bx, by) * 1.46) / Math.min(1, available)
  } else {
    const extra = S.mode === 2 && S.buildView === 'assembly' ? 0.32 : S.explodeCurrent * 0.006
    extent = (S.span * (1.6 + extra)) / Math.min(1, available)
  }
  const farDist = S.mode === 2 && S.buildView === 'bed' ? Math.max(S.span, Math.max(...getPrinter().bed)) * 40 : S.span * 100
  Object.assign(S.camera, { left: (-extent * aspect) / 2, right: (extent * aspect) / 2, top: extent / 2, bottom: -extent / 2, near: 0.01, far: farDist })
  S.camera.setViewOffset(w, h, shift, S.mode === 1 && S.deskView === 0 ? -h * 0.018 : 7, w, h)
  S.camera.updateProjectionMatrix(); invalidate()
}

function fit(i = 0, immediate = false) {
  S.camera.up.set(0, S.up === 1 ? 1 : 0, S.up === 2 ? 1 : 0)
  if (S.mode === 2 && S.buildView === 'bed') {
    S.camera.up.set(0, 0, 1)
    const [bx, by, bz] = getPrinter().bed
    const maxZ = S.bedLayout?.maxZ || 20
    const a1 = getPrinter().id === 'bambu_a1'
    const focal = a1 ? new T.Vector3(bx / 2 + 38, by / 2, bz * 0.36) : new T.Vector3(bx / 2, by / 2, Math.min(bz * 0.22, Math.max(18, maxZ * 0.75)))
    const dir = new T.Vector3(a1 ? -0.5 : 0.62, -1, a1 ? 0.5 : 0.62).normalize()
    animateCamera(focal.clone().addScaledVector(dir, Math.max(bx, by) * 4.5), focal, 1, immediate ? 0 : 440); return
  }
  const d = [[0.72, -1, 0.68], [0, -0.0001, 1], [0, -1, 0.0001], [1, 0, 0.0001]][i]
  const dir = new T.Vector3(...(S.mode === 1 ? [[0.33, -1, 0.7], [0.5, -1, activeRig() ? 0.32 : 0.95], [0, -0.00001, 1], [0.36, -1, 0.37]][S.deskView] : d)).normalize()
  if (S.up === 1) dir.applyAxisAngle(new T.Vector3(1, 0, 0), -Math.PI / 2)
  const focal = S.center.clone()
  if (S.mode === 1) focal.z = S.bounds.min.z + S.span * (S.deskView === 3 ? 0.91 : activeRig() ? (S.deskView === 1 ? 0.81 : 0.56) : S.deskView === 0 ? 0.17 : (S.center.z - S.bounds.min.z) / S.span)
  animateCamera(focal.clone().addScaledVector(dir, S.span * 9), focal, 1, immediate ? 0 : 420)
}

function syncSize() {
  const w = S.stage.clientWidth, h = S.stage.clientHeight
  if (!w || !h) return
  const ratio = Math.min(window.devicePixelRatio || 1, 2)
  if (S.renderer.getPixelRatio() !== ratio) S.renderer.setPixelRatio(ratio)
  S.renderer.setSize(w, h, false)
  frame()
}

function reset() {
  invalidate()
  if (S.issue) { S.issue = null; refresh() }
  if (!S.showGeoSpecOverlay) dispose(S.marks)
  else rebuildGeoSpecMarks()
  S.points = []
  S.badge.textContent = S.measure ? 'Pick two surface points' : ''
}

function makeGrid() {
  if (S.grid) { S.scene.remove(S.grid); S.grid.dispose() }
  const step = S.spacing > 0 ? S.spacing : gridStep()
  const n = Math.min(240, Math.max(24, Math.ceil((S.span * 2.5) / step) * 2))
  S.grid = new T.GridHelper(step * n, n, 0xf54e00, 0x3b3a33)
  if (S.up === 2) S.grid.rotation.x = Math.PI / 2
  S.grid.position.copy(S.center); S.grid.position.setComponent(S.up, S.bounds.min.getComponent(S.up) - S.span * 0.002)
  S.grid.material.transparent = true; S.grid.material.opacity = 0.62; S.grid.material.depthWrite = false
  S.grid.material.onBeforeCompile = shader => {
    shader.vertexShader = 'varying vec3 gp;\n' + shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n gp=position;')
    shader.fragmentShader = 'varying vec3 gp;\n' + shader.fragmentShader.replace('#include <opaque_fragment>', 'diffuseColor.a *= 1.0-smoothstep(' + (0.37 * S.span).toFixed(5) + ',' + (1.31 * S.span).toFixed(5) + ',length(gp));\n#include <opaque_fragment>')
  }
  S.grid.material.customProgramCacheKey = () => String(S.span); S.scene.add(S.grid); invalidate()
}

function refresh() {
  if (!S.model) return
  const inBed = S.mode === 2 && S.buildView === 'bed'
  const inAsm = S.mode === 2 && S.buildView === 'assembly'
  const inBuildParts = S.mode === 2 && S.buildView === 'parts'
  S.grid.visible = (S.spacing !== 0 && S.mode === 0) || inAsm || inBuildParts
  S.grid.position.setComponent(S.up, S.bounds.min.getComponent(S.up) - S.span * (0.002 + (S.mode === 0 ? S.explodeCurrent * 0.0045 : 0)))
  S.cut.normal.set(0, 0, 0).setComponent(S.axis, -S.flip); S.cut.constant = S.plane * S.flip
  if (S.mode === 1) workshop()
  S.bench.visible = S.mode === 1; S.bench.scale.setScalar(S.span); S.bench.position.copy(S.center); S.bench.position.z = S.bounds.min.z
  S.printerGroup.visible = inBed; S.asmGuideGroup.visible = inAsm
  S.controls.maxPolarAngle = S.mode === 1 || inBed ? Math.PI * 0.485 : Math.PI
  S.skyLight.intensity = S.mode === 1 ? 1.22 : inBed ? 1.55 : 1.84
  S.sun.intensity = S.mode === 1 ? 2.14 : inBed ? 1.95 : 1.74
  if (S.mode === 1) lightDesk(); showWorkshop()
  if (inBed) {
    ensurePrinterScene()
    const [bx, by, bz] = getPrinter().bed, a1 = getPrinter().id === 'bambu_a1', bs = Math.max(bx, by) * (a1 ? 1.8 : 1)
    S.sun.position.set(bx * 0.12, -by * 0.55, bz * 1.45); S.sun.target.position.set(bx / 2, by / 2, 0)
    if (a1) S.sun.position.sub(S.sun.target.position).multiplyScalar(1.9).add(S.sun.target.position) // clear the taller frame
    Object.assign(S.sun.shadow.camera, { left: -bs * 0.9, right: bs * 0.9, bottom: -bs * 0.9, top: bs * 0.9, near: bs * 0.1, far: bs * 4 })
    S.sun.shadow.normalBias = bs * 0.0022; S.sun.shadow.camera.updateProjectionMatrix()
  } else {
    S.sun.position.copy(S.center).addScaledVector(new T.Vector3(-1, -1.7, 3), S.span); S.sun.target.position.copy(S.center)
    const radius = S.span * (S.mode === 1 ? 3.7 : 1)
    if (S.sun.shadow.camera.right !== radius) {
      Object.assign(S.sun.shadow.camera, { left: -radius, right: radius, bottom: -radius, top: radius, near: S.span * 0.04, far: S.span * 8 })
      S.sun.shadow.camera.updateProjectionMatrix()
    }
    S.sun.shadow.normalBias = S.span * 0.0026
  }
  S.floor.visible = false; S.renderer.shadowMap.enabled = S.mode === 1 || inBed || S.style === 2
  const asmState = inAsm ? assemblyPartStates() : null
  const refPcbId = S.model.pcb?.referencePartId || 'pcb_board'
  const allClashParts = new Set()
  if (S.showGeoSpecOverlay && S.checks.report) {
    for (const x of issueList()) for (const pid of x.parts || []) allClashParts.add(pid)
  }

  S.group.children.forEach((o, i) => {
    const p = S.model.parts[i], m = o.material
    if (inBed) {
      const isPrint = p.role === 'print'
      o.visible = isPrint && !S.hidden.has(o.name)
      const off = S.bedLayout?.offsets[o.name]
      if (off) o.position.set(off[0], off[1], off[2]); else o.position.set(0, 0, 0)
      o.quaternion.copy(printTurn(p)); o.scale.set(1, 1, 1)
      const over = S.bedLayout?.overflowIds.has(o.name)
      m.color.set(over ? '#e85a4f' : p.color)
      m.emissive.set(o.name === S.selected ? 0x733008 : over ? 0x45120c : 0)
      m.metalness = 0.06; m.roughness = 0.52; m.transparent = false; m.opacity = 1; m.depthWrite = true
      o.children[0].visible = S.printProgress >= 0.999
      o.traverse(c => { c.material.clippingPlanes = S.printProgress < 0.999 ? [S.printCut] : [] })
      return
    }
    if (inAsm) {
      const st = asmState.get(o.name) || { phase: 'done', off: null }
      o.visible = !S.hidden.has(o.name)
      if (st.phase === 'active' && st.off) {
        let rem
        if (S.asmT < 0.78) rem = 1 - easeInOutQuart(S.asmT / 0.78)
        else { const u = (S.asmT - 0.78) / 0.22; rem = -Math.sin(u * Math.PI) * Math.exp(-u * 2.8) * 0.04 }
        o.position.copy(st.off).multiplyScalar(rem)
        const tilt = Math.max(0, rem) * 0.095
        o.rotation.set(tilt * (st.tiltX || 0), tilt * (st.tiltY || 0), 0)
      } else if (S.asmIndex === S.asmSteps.length - 1 && hasJoints()) {
        applyJointPoseToMesh(o, o.name)
      } else {
        o.position.set(0, 0, 0); o.quaternion.identity(); o.scale.set(1, 1, 1)
      }
      m.color.set(p.color)
      const seatFlash = st.phase === 'active' && S.asmT >= 0.78 ? Math.sin(((S.asmT - 0.78) / 0.22) * Math.PI) : 0
      m.emissive.set(st.phase === 'active' ? (seatFlash > 0.15 ? 0x98450d : 0x753109) : o.name === S.selected ? 0x733008 : 0)
      m.metalness = 0.08; m.roughness = 0.55
      const ghost = st.phase === 'future'
      m.transparent = ghost; m.opacity = ghost ? 0.14 : 1; m.depthWrite = !ghost
      o.children[0].visible = !ghost
      o.traverse(c => { c.material.clippingPlanes = [] })
      return
    }

    const hideRefPcb = S.mode === 0 && S.showPcb3d && S.explodeCurrent < 0.5 && p.role === 'reference' && o.name === refPcbId
    o.visible = !S.hidden.has(o.name) && !hideRefPcb
    const splitOff = S.mode === 0 && S.explodeCurrent > 0.01 ? o.userData.split.clone().multiplyScalar(S.explodeCurrent / 75) : null
    applyJointPoseToMesh(o, o.name, splitOff)

    m.color.set(S.style === 1 ? ['#cd7741', '#78ada0', '#919cae', '#be8bb7', '#cab674'][i % 5] : p.color)
    m.metalness = S.mode === 1 ? 0.08 : S.style === 2 ? 0.27 : 0
    m.roughness = S.mode === 1 ? 0.48 : S.style === 2 ? 0.37 : 0.82

    const xrayPart = S.mode === 0 && S.xrayEnclosure && p.role === 'print'
    m.transparent = S.transparent || xrayPart
    m.opacity = xrayPart ? 0.24 : S.transparent ? 0.31 : 1
    m.depthWrite = !m.transparent
    o.children[0].visible = S.edges && S.mode !== 1

    // Explicit emissive priority: selected > focusedGeoSpecClash > anyGeoSpecClash > 0
    const focusedClash = !!(S.issue?.parts?.includes(o.name))
    const anyClash = S.showGeoSpecOverlay && allClashParts.has(o.name)
    m.emissive.set(o.name === S.selected ? 0x733008 : focusedClash ? 0x6e1d16 : anyClash ? 0x3d120e : 0)

    if (S.issue?.parts?.length) {
      const on = S.issue.parts.includes(o.name)
      m.transparent = true; m.opacity = on ? 0.65 : 0.12; m.depthWrite = false; o.children[0].visible = on
    }
    o.traverse(c => { c.material.clippingPlanes = S.section && S.mode === 0 ? [S.cut] : [] })
  })

  if (S.mode === 1 && !activeRig()) applyTrial()
  applyPcbClipping()
  if (S.showGeoSpecOverlay || S.issue) rebuildGeoSpecMarks()
  if (inBed) updatePrinterSim()
  if (inAsm) updateAssemblyGuides(asmState)
  invalidate()
}

function draw() {
  resetTrial()
  dispose(S.group); S.thumbCache.clear(); clearPcb3d(); resetJointValues(); S.start = null; S.elapsed = 0
  for (const p of S.model.parts) {
    const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(p.v, 3)); geo.setIndex(p.f)
    const flat = geo.toNonIndexed(); flat.computeVertexNormals()
    const obj = new T.Mesh(flat, new T.MeshStandardMaterial({ color: p.color, side: T.DoubleSide }))
    obj.castShadow = true; obj.receiveShadow = true; obj.material.clipShadows = true; obj.name = p.id
    obj.add(new T.LineSegments(new T.EdgesGeometry(geo, 25), new T.LineBasicMaterial({ color: 0x110e0c, transparent: true, opacity: 0.55 })))
    S.group.add(obj); geo.dispose()
  }
  S.bounds = new T.Box3().setFromObject(S.group); S.bounds.getCenter(S.center)
  S.span = Math.max(...S.bounds.getSize(new T.Vector3()).toArray()); S.plane = S.center.getComponent(S.axis)
  makeGrid()
  S.sun.position.copy(S.center).addScaledVector(new T.Vector3(-1, -1.7, 3), S.span); S.sun.target.position.copy(S.center)
  Object.assign(S.sun.shadow.camera, { left: -S.span, right: S.span, bottom: -S.span, top: S.span, near: S.span * 0.1, far: S.span * 6 })
  S.sun.shadow.normalBias = S.span * 0.0026; S.sun.shadow.bias = -0.00042; S.sun.shadow.camera.updateProjectionMatrix()
  S.floor.scale.setScalar(S.span * 6); S.floor.position.copy(S.center); S.floor.position.z = S.bounds.min.z - 0.025
  const boxes = S.group.children.map(o => new T.Box3().setFromObject(o))
  const ranks = boxes.map((b, i) => i).sort((a, b) => boxes[a].min.z - boxes[b].min.z || boxes[b].max.z - boxes[a].max.z)
  S.group.children.forEach((o, i) => {
    const delta = boxes[i].getCenter(new T.Vector3()).sub(S.center); delta.z = 0
    if (delta.length() > S.span * 0.12) delta.normalize().multiplyScalar(0.17 * S.span)
    delta.z = S.span * (ranks.indexOf(i) / Math.max(1, ranks.length - 1) - 0.5) * 0.62; o.userData.split = delta
  })
  document.title = S.model.title + ' · Benchform'; $('#history').textContent = 'v' + S.model.versions.length
  $('#test').hidden = !hasJoints() && !S.model.hasStudy
  if (S.showPcb3d && hasPcb()) ensurePcb3d()
  S.sliceReport = null
  applyPrintSettings(); computeBedLayout(); buildAssemblySteps()
  if (S.mode === 2 && S.buildView === 'bed') { ensurePrinterScene(); fetchSlice(false) }
  loadChecks()
  fit(0, !S.cameraReady); refresh(); bars(); panel()
}

function setStale(stale, announce = false) {
  const changed = stale && !S.modelStale
  S.modelStale = !!stale
  const b = $('#reload')
  if (b) {
    b.classList.toggle('stale', S.modelStale)
    b.setAttribute('aria-label', S.modelStale ? 'model.py changed · Reload' : 'Reload model.py')
  }
  if (changed && S.tool === 'checks') panel()
  if (announce && changed) tell('Project files updated on disk — click Reload to refresh', 5000)
}

async function load(p) {
  if (S.busy) return
  S.busy = true; S.side.inert = true; tell(p ? 'Updating design…' : 'Loading design…', 0)
  try {
    const r = await fetch(p ? 'save' : 'scene', p ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ p, revision: S.model.versions.length }) } : {})
    const data = await r.json(); if (!r.ok) throw Error(data.error)
    if (!S.model && data.parts.length) S.expanded.add(data.parts[0].id)
    S.model = data; S.draft = null; setStale(data.modelChanged); draw(); tell(p ? 'Saved · v' + S.model.versions.length : '')
    if (!p && ['#try', '#workshop'].includes(location.hash)) queueMicrotask(() => switchMode(1))
  } catch (e) { tell(e.message, S.model ? 4200 : 0) }
  finally { S.busy = false; S.side.inert = false; pollStatus() }
}

async function reloadModel() {
  if (S.busy || !S.model) return
  S.busy = true; S.side.inert = true; tell('Reloading model.py…', 0)
  try {
    const r = await fetch('reload', { method: 'POST' })
    const data = await r.json(); if (!r.ok) throw Error(data.error)
    S.model = data; S.draft = null; setStale(false); draw(); pollStatus()
    tell(data.schemaReset ? 'Reloaded model.py · parameters reset to new defaults' : 'Reloaded model.py · v' + S.model.versions.length)
  } catch (e) { tell(e.message, 5500) }
  finally { S.busy = false; S.side.inert = false }
}

async function pollStatus() {
  if (S.busy || !S.model || document.visibilityState !== 'visible') return
  try {
    const r = await fetch('status'); if (!r.ok) return
    const st = await r.json()
    setStale(st.modelChanged, true)
    paintLab(st.lab)
  } catch {}
}

function bars() {
  const bar = $('#tools'), bottom = $('#bottom')
  $('nav .on')?.classList.remove('on'); all('nav button')[S.mode].classList.add('on')
  const moved = !!(S.explosion || S.section || S.transparent || S.xrayEnclosure || S.hidden.size || S.style || anyJointMoved() || !S.edges || S.spacing !== -1 || S.up !== 2 || S.camera.zoom !== 1)
  if (!S.mode) {
    bar.innerHTML =
      (moved ? btn('reset', '', 'Reset', '', 'Reset') + btn('options', 'down', 'Pose and view options', 'tiny') : '') +
      btn('views', 'cube', 'Views') + btn('explode', 'explode', 'Explode') + btn('section', 'section', 'Section') +
      btn('display', 'display', 'Display') +
      (hasPcb() ? btn('pcb', 'pcb', 'PCB Inspector', '', 'PCB') : '') +
      btn('parts', '', 'Parts', '', 'Parts')
  }
  if (S.mode === 1) {
    bar.innerHTML = ['Desk', 'Close-up', 'Top', 'Room'].map((v, i) => '<button data-desk="' + i + '" aria-pressed="' + (S.deskView === i) + '" class="' + (S.deskView === i ? 'on' : '') + '">' + v + '</button>').join('') + '<i></i>' + btn('rotate', 'rotate', 'Motion and workshop settings', '', 'Motion')
    bar.prepend(bar.querySelector('[data-desk="3"]'))
    bind('[data-desk]', 'desk', i => { S.deskView = +i; S.spin = false; fit(); bars(); panel() })
  }
  if (S.mode === 2) {
    const hasPrint = S.model.parts.some(p => p.role === 'print')
    bar.innerHTML = (hasPrint ? btn('bview-bed', 'printer', '3D Printer simulation', S.buildView === 'bed' ? 'on' : '', 'Print bed') : '') + btn('bview-assembly', 'layers', 'Step-by-step parts assembly', S.buildView === 'assembly' ? 'on' : '', 'Assembly') + btn('bview-parts', 'cube', 'Inspect build parts', S.buildView === 'parts' ? 'on' : '', 'Parts') + '<i></i>' + btn('steps', 'list', 'Build steps', '', 'Steps')
  }
  bottom.hidden = S.mode === 2 && S.buildView === 'parts' && !S.hidden.size
  if (S.mode === 2 && S.buildView === 'bed') {
    bottom.innerHTML = '<div class="row playback">' + btn('printRestart', '', 'Restart print', '', 'Restart') + btn('printPlay', S.printPlaying ? 'pause' : 'play', S.printPlaying ? 'Pause print simulation' : 'Play print simulation', '', '') + '<input id="printScrub" aria-label="Print layer progress" type="range" min="0" max="1000" value="' + Math.round(S.printProgress * 1000) + '"><span id="printLayer"></span><select id="printSpeed" aria-label="Simulation speed">' + [1, 2, 4].map(n => '<option value="' + n + '" ' + (n === S.printSpeed ? 'selected' : '') + '>' + n + '×</option>').join('') + '</select></div><div class="row lower"><span id="printMeta"></span><button id="fitBed">Fit bed</button></div>'
  } else if (S.mode === 2 && S.buildView === 'assembly') {
    const cur = S.asmSteps[S.asmIndex] || { title: 'Assembly' }
    bottom.innerHTML = btn('asmPrev', 'prev', 'Previous step') + btn('asmPlay', S.asmPlaying ? 'pause' : 'play', S.asmPlaying ? 'Pause assembly' : 'Play assembly', '', '') + btn('asmNext', 'next', 'Next step') + '<span id="asmMeta">Step ' + (S.asmIndex + 1) + ' / ' + Math.max(1, S.asmSteps.length) + ' · ' + esc(cur.title) + '</span>' + btn('asmRestart', '', 'Restart assembly', '', 'Restart')
  } else if (S.mode === 2 && S.buildView === 'parts') {
    bottom.innerHTML = S.hidden.size ? btn('showAllBuild', '', 'Show all parts', '', 'Show all parts') : ''
  } else {
    bottom.innerHTML = S.mode === 0
      ? btn('pointer', 'pointer', 'Select') + btn('options2', 'down', 'Pointer tools', 'tiny') + btn('measure', 'measure', 'Measure') + btn('edit', 'edit', 'Edit by hand') + btn('change', 'change', 'Change', '', 'Change')
      : ''
  }
  $('#safety').hidden = S.mode === 1 || (S.mode === 2 && S.buildView !== 'parts')
  for (const k of ['views', 'explode', 'section', 'display', 'pcb', 'parts', 'edit', 'steps', 'rotate']) {
    const b = $('#' + k); if (!b) continue
    b.classList.toggle('on', S.tool === k || (k === 'explode' && !!S.explosion) || (k === 'section' && S.section) || (k === 'display' && (S.transparent || S.xrayEnclosure)) || (k === 'pcb' && S.showPcb3d))
    b.onclick = () => openTool(k)
  }
  click('bview-bed', () => setBuildView('bed', 'steps'))
  click('bview-assembly', () => setBuildView('assembly', 'steps'))
  click('bview-parts', () => setBuildView('parts', 'parts'))
  click('printPlay', togglePrintPlay)
  click('printRestart', () => { S.printPlaying = false; S.printProgress = 0; refresh(); bars(); togglePrintPlay() })
  click('fitBed', () => fit())
  if ($('#printScrub')) $('#printScrub').oninput = e => { S.printPlaying = false; S.printProgress = +e.target.value / 1000; refresh(); $('#printPlay').innerHTML = icon('play') }
  if ($('#printSpeed')) $('#printSpeed').onchange = e => (S.printSpeed = +e.target.value)
  click('asmPrev', () => { S.asmPlaying = false; jumpAsm(S.asmIndex - 1) })
  click('asmNext', () => { S.asmPlaying = false; jumpAsm(S.asmIndex + 1) })
  click('asmPlay', toggleAsmPlay)
  click('asmRestart', () => { S.asmPlaying = false; jumpAsm(0) })
  click('showAllBuild', () => { S.hidden.clear(); refresh(); bars(); panel() })
  if (S.mode === 2 && S.buildView === 'bed') updatePrinterSim()
  $('#pointer')?.classList.toggle('on', !S.measure && S.tool !== 'edit')
  $('#measure')?.classList.toggle('on', S.measure)
  click('pointer', () => { S.measure = false; S.tool = ''; reset(); bars(); panel() })
  click('measure', () => { S.measure = !S.measure; S.tool = ''; reset(); bars(); panel() })
  click('options2', () => pop('pointer', 'low')); click('options', () => pop('options'))
  click('change', () => pop('request', 'low')); click('reset', restore)
  rigPanel()
  S.stage.classList.toggle('trying', S.mode === 1)
  document.title = (activeRig() ? 'Reachy 120% · Rev J' : S.model.title) + ' · Benchform'
  if (S.mode === 1) {
    if (!activeRig()) trialBar()
    if (!isLive()) tryExtras()
    click('restart', restartTrial)
  }
  liveBar()
  paintChecks()
  paintLab()
}

function openTool(k) {
  if (!S.model || S.busy) return
  closePop()
  if (k === 'explode') { S.explosion = S.tool === 'explode' ? 0 : (S.explosion || 75); frame() }
  if (k === 'section') { if (!S.section) S.plane = S.center.getComponent(S.axis); S.section = S.tool !== 'section' }
  S.tool = S.tool === k ? '' : k
  if (k === 'explode') S.tool = S.explosion ? k : ''
  if (k === 'section') S.tool = S.section ? k : ''
  if (k === 'edit') S.measure = false
  if (k === 'pcb' && S.tool === 'pcb' && S.showPcb3d) ensurePcb3d()
  reset(); refresh(); bars(); panel()
}

function restore() {
  S.explosion = 0; S.section = false; S.transparent = false; S.xrayEnclosure = false; S.measure = false; S.style = 0; S.edges = true; S.spacing = -1; S.up = 2; S.flip = 1; S.axis = 0
  resetJointValues()
  S.selected = ''; S.tool = ''; S.hidden.clear(); makeGrid(); reset(); fit(); refresh(); bars(); panel()
}

function switchMode(i) {
  if (!S.model || S.busy) return
  stopLive(); resetTrial(); closePop(); S.mode = i; S.poseIndex = 0; S.checking = false; clearProbe(); S.start = null; S.elapsed = 0; S.spin = false; S.stamp = 0; S.printPlaying = false; S.asmPlaying = false
  S.controls.maxPolarAngle = S.mode === 1 ? Math.PI * 0.465 : Math.PI; restore()
  if (i === 2) {
    S.explodeCurrent = 0
    S.buildView = S.model.parts.some(p => p.role === 'print') ? 'bed' : 'assembly'
    S.printProgress = 1; computeBedLayout(S.sliceReport); buildAssemblySteps(); S.asmIndex = 0; S.asmT = 1; S.asmDemoT = 0
    if (S.buildView === 'bed') { ensurePrinterScene(); fetchSlice(false) }
  }
  S.tool = i === 2 ? 'steps' : ''
  S.stage.style.background = i === 1 ? 'radial-gradient(ellipse at 42% 58%,#2b292380,#14120bbe),repeating-linear-gradient(18deg,#1b1913 0px,#201e18 2px,#1d1b15 5px)' : i === 2 && S.buildView === 'bed' ? 'radial-gradient(ellipse at 48% 54%,#26241e,#14120b)' : ''
  $('#rotateHint').hidden = true
  if (i === 1 && S.model.hasStudy && !S.study) chooseRig(true)
  else if (i === 1 && isLive()) enterLive()
  fit(); refresh(); bars(); panel()
}

function play() {
  if (isLive()) { liveKey("Space"); return }
  dismissGuide()
  if (activeRig()) {
    S.checking = false; clearProbe()
    if (S.elapsed >= (S.study.frames - 1) * 1000 / S.study.fps) S.elapsed = 0
    S.start = S.start === null ? performance.now() - S.elapsed / S.runSpeed : null; bars(); invalidate(); return
  }
  playTrial()
}

function select(id) {
  S.selected = id; refresh()
  all('.part').forEach(r => r.classList.toggle('sel', r.dataset.id === id))
  if (!S.measure && id && S.tool === 'parts') { S.expanded.add(id); panel() }
}

function parts() {
  if (S.mode === 2) { buildPartsPanel(); return }
  const joints = getJoints()
  S.side.innerHTML =
    S.model.parts.map((p, i) => '<div class="row part ' + (S.selected === p.id ? 'sel ' : '') + (S.expanded.has(p.id) ? 'open ' : '') + (S.hidden.has(p.id) ? 'dim' : '') + '" data-id="' + p.id + '"><button class="tiny" data-expand="' + i + '" aria-label="Details of ' + esc(p.name) + '">' + icon('down') + '</button><button class="pick" data-pick="' + i + '"><i class="swatch" style="background:' + esc(p.color) + ';margin:0"></i><span>' + esc(p.name) + '</span></button><small>' + esc(p.role === 'print' ? 'Print' : p.role === 'buy' ? 'Buy' : 'Reference') + '</small><button class="eye icon" data-eye="' + i + '" aria-label="' + (S.hidden.has(p.id) ? 'Show ' : 'Hide ') + esc(p.name) + '">' + icon(S.hidden.has(p.id) ? 'off' : 'eye') + '</button></div>' + (S.expanded.has(p.id) ? '<div class="partdata">' + line('Size', size(p.size)) + line('Volume', (p.volume / 1000).toFixed(2) + ' cm³') + '<button class="menu" data-only="' + i + '">Isolate part</button></div>' : '')).join('') +
    '<div class="stack">' + line('Total solid volume', (S.model.parts.reduce((a, p) => a + p.volume, 0) / 1000).toFixed(1) + ' cm³') + line('Overall size', size(S.bounds.getSize(new T.Vector3()).toArray())) + unitMenu() + '</div>' +
    (S.hidden.size ? '<button id="all" class="menu">Show all</button>' : '') +
    (joints.length ? '<hr><details open><summary><b>Joints</b> <small>' + joints.length + '</small></summary>' + renderJointSlidersHtml(true) + '</details>' : '') +
    (S.mode === 0 ? '<hr><button class="menu" id="dims">' + icon('edit') + ' Edit dimensions</button>' : '')
  bind('[data-expand]', 'expand', i => { const id = S.model.parts[i].id; S.expanded.has(id) ? S.expanded.delete(id) : S.expanded.add(id); panel() })
  bind('[data-pick]', 'pick', i => select(S.model.parts[i].id))
  bind('[data-eye]', 'eye', i => { const id = S.model.parts[i].id; S.hidden.has(id) ? S.hidden.delete(id) : S.hidden.add(id); reset(); refresh(); bars(); panel() })
  bind('[data-only]', 'only', i => { S.hidden.clear(); S.model.parts.forEach((p, n) => { if (n !== +i) S.hidden.add(p.id) }); reset(); refresh(); bars(); panel() })
  click('all', () => { S.hidden.clear(); refresh(); bars(); panel() }); click('dims', () => openTool('edit'))
  wireJointSliders()
  wireUnits()
}

function dimensions() {
  S.side.innerHTML = '<h3>Edit by hand</h3><p>Dimensions · mm</p><form>' + Object.entries(S.model.params).map(([k, [label, d, min, max, step]]) => '<label class="field">' + esc(label) + '<input type="number" name="' + esc(k) + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + esc(S.draft?.[k] ?? S.model.p[k]) + '" required></label>').join('') + '<hr><div class="row right"><button id="undo" type="button">Discard</button><button class="white">Apply dimensions</button></div></form>'
  const update = () => { S.draft = Object.fromEntries(new FormData($('form'))); all('form input').forEach(n => n.parentNode.classList.toggle('edited', +n.value !== S.model.p[n.name])) }
  if (S.draft) update()
  $('form').oninput = update
  $('form').onsubmit = e => { e.preventDefault(); update(); load(Object.fromEntries(Object.entries(S.draft).map(([k, v]) => [k, +v]))) }
  click('undo', () => { S.draft = null; panel() })
}

function thumb(ids, alpha = false) {
  const key = ids.join(',') + '|' + Number(alpha) + '|' + S.style + '|' + Number(S.edges)
  const cached = S.thumbCache.get(key)
  if (cached) return cached
  const shown = S.group.children.map(o => o.visible), old = S.transparent, vis = [S.grid.visible, S.marks.visible, S.floor.visible, S.printerGroup.visible, S.asmGuideGroup.visible, S.pcbGroup.visible]
  const prevPos = S.group.children.map(o => o.position.clone()), prevQuat = S.group.children.map(o => o.quaternion.clone())
  S.transparent = alpha; S.grid.visible = S.marks.visible = S.floor.visible = S.printerGroup.visible = S.asmGuideGroup.visible = S.pcbGroup.visible = false
  S.group.children.forEach((o, i) => {
    o.visible = ids.includes(o.name); o.position.set(0, 0, 0); o.quaternion.identity()
    o.material.transparent = alpha; o.material.opacity = alpha ? 0.31 : 1; o.material.depthWrite = !alpha
    o.material.color.set(S.model.parts[i].color); o.material.emissive.set(0)
    o.children[0].visible = S.edges; o.traverse(c => { c.material.clippingPlanes = [] })
  })
  const cam = S.camera.clone(); cam.clearViewOffset(); cam.left = -S.span * 0.82; cam.right = S.span * 0.82; cam.top = S.span * 0.82; cam.bottom = -S.span * 0.82; cam.zoom = 1; cam.updateProjectionMatrix()
  const box = new T.Box3().setFromObject(S.group), at = box.getCenter(new T.Vector3())
  cam.position.copy(at).addScaledVector(new T.Vector3(0.72, -1, 0.68), S.span * 4); cam.lookAt(at)
  const tw = 160, th = 128
  const out = document.createElement('canvas'); out.width = tw; out.height = th
  const target = new T.WebGLRenderTarget(tw, th); target.texture.colorSpace = T.SRGBColorSpace
  S.renderer.setRenderTarget(target); S.renderer.render(S.scene, cam)
  const bytes = new Uint8Array(tw * th * 4); S.renderer.readRenderTargetPixels(target, 0, 0, tw, th, bytes); S.renderer.setRenderTarget(null); target.dispose()
  const ctx = out.getContext('2d'), img = ctx.createImageData(tw, th)
  for (let j = 0; j < th; j++) img.data.set(bytes.subarray(j * tw * 4, (j + 1) * tw * 4), (th - 1 - j) * tw * 4)
  ctx.putImageData(img, 0, 0); S.transparent = old
  ;[S.grid.visible, S.marks.visible, S.floor.visible, S.printerGroup.visible, S.asmGuideGroup.visible, S.pcbGroup.visible] = vis
  S.group.children.forEach((o, i) => { o.visible = shown[i]; o.position.copy(prevPos[i]); o.quaternion.copy(prevQuat[i]) }); refresh()
  const url = out.toDataURL()
  S.thumbCache.set(key, url)
  return url
}

function cube() {
  return '<svg viewBox="0 0 106 106"><path d="M10 10 17 81 90 102 M17 81 101 15" fill="none" stroke="#8a8982"/><path data-face="1" d="M17 26 55 11 99 23 61 41Z" fill="#edecec"/><path data-face="2" d="M17 26 61 41 61 89 17 71Z" fill="#d7d6d5"/><path data-face="3" d="M61 41 99 23 98 66 61 89Z" fill="#aeada8"/><g font-size="10" fill="#444"><text x="48" y="28">Top</text><text x="25" y="58">Front</text><text x="68" y="59">Right</text></g><circle cx="10" cy="10" r="7" fill="#497db9"/><circle cx="98" cy="12" r="7" fill="#4c914c"/><circle cx="87" cy="98" r="7" fill="#c85d44"/><g fill="white" font-size="10"><text x="7" y="14">Z</text><text x="95" y="15">Y</text><text x="84" y="101">X</text></g></svg>'
}
function wireCube() { bind('[data-face]', 'face', i => fit(+i)) }
function pinCube() {
  $('#pinned')?.remove()
  if (S.keep && S.tool !== 'views' && !S.mode) { S.stage.insertAdjacentHTML('beforeend', '<div id="pinned" class="cube" style="position:absolute;left:10px;top:8px">' + cube() + '</div>'); wireCube() }
}
function fitCurrent() { if (S.mode === 1 || (S.mode === 2 && S.buildView === 'bed')) { fit(); return } const toPos = S.camera.position.clone().sub(S.controls.target).add(S.center); animateCamera(toPos, S.center, 1, 360) }
function saveView() { S.views.push({ p: S.camera.position.clone(), t: S.controls.target.clone(), z: S.camera.zoom }); tell('View ' + S.views.length + ' saved for this session'); panel() }
function recall(i) { const v = S.views[i]; animateCamera(v.p, v.t, v.z, 420); closePop() }

function panel() {
  S.side.innerHTML = ''
  S.side.className = S.tool === 'pcb' ? 'wide' : ['views', 'explode', 'section', 'display', 'rotate'].includes(S.tool) ? 'narrow' : ''
  if (S.tool === 'parts') parts()
  if (S.tool === 'edit') dimensions()
  if (S.tool === 'checks') checksPanel()
  if (S.tool === 'lab') labPanel()
  if (S.tool === 'pcb') pcbPanel()
  if (S.tool === 'views') {
    S.side.innerHTML = '<div class="row"><div class="grow"><h3>Views</h3><button class="menu" id="home">Home <kbd class="push">4</kbd></button><button class="menu" id="fit">Fit <kbd class="push">F</kbd></button>' + toggle('pin', 'Keep cube', S.keep) + '</div><div class="cube">' + cube() + '</div></div><hr><p>Saved views</p>' + S.views.map((v, i) => '<button class="menu" data-restore="' + i + '">View ' + (i + 1) + '</button>').join('') + '<button id="saveview" class="menu">' + icon('plus') + ' Save this view</button>'
    click('home', () => fit()); click('fit', fitCurrent); click('saveview', saveView)
    $('#pin').onchange = e => { S.keep = e.target.checked; pinCube() }
    bind('[data-restore]', 'restore', i => recall(i)); wireCube()
  }
  if (S.tool === 'explode') {
    S.side.innerHTML = '<h3>Explode &nbsp; <kbd>Shift</kbd> <kbd>E</kbd></h3><div class="row"><label class="field">Amount <input style="width:57px" id="amount" type="number" min="0" max="100" value="' + S.explosion + '">%</label><input aria-label="Explode amount" type="range" id="range" min="0" max="100" value="' + S.explosion + '"></div>'
    for (const k of ['amount', 'range']) $('#' + k).oninput = e => { S.explosion = Math.max(0, Math.min(100, +e.target.value)); S.explodeCurrent = S.explosion; $('#' + (k === 'amount' ? 'range' : 'amount')).value = S.explosion; frame(); refresh(); reset() }
  }
  if (S.tool === 'section') {
    const lo = S.bounds.min.getComponent(S.axis), hi = S.bounds.max.getComponent(S.axis)
    S.side.innerHTML = '<div class="row"><div class="grow"><h3>Section &nbsp; <kbd>X</kbd></h3><label class="field">Position <input id="position" type="number" step="any" value="' + fmt(S.plane) + '">' + units() + '</label><div class="line">Axis' + tabs('axis', ['X', 'Y', 'Z'], S.axis) + '</div><div class="row"><button class="soft" id="mid">Center cut</button><button class="soft" id="flip">Flip</button></div></div><input type="range" class="vert" aria-label="Move cut" id="slice" min="' + lo + '" max="' + hi + '" step="any" value="' + S.plane + '"></div>'
    bind('[data-axis]', 'axis', n => { S.axis = +n; S.plane = S.center.getComponent(S.axis); reset(); panel(); refresh() })
    $('#slice').oninput = e => { S.plane = +e.target.value; $('#position').value = fmt(S.plane); reset(); refresh() }
    $('#position').onchange = e => { S.plane = Math.max(lo, Math.min(hi, +e.target.value * (S.unit ? 25.4 : 1))); reset(); panel(); refresh() }
    click('mid', () => { S.plane = S.center.getComponent(S.axis); reset(); panel(); refresh() }); click('flip', () => { S.flip *= -1; reset(); refresh() })
  }
  if (S.tool === 'display') {
    const ids = S.model.parts.map(p => p.id)
    S.side.innerHTML = '<h3>Display &nbsp; <kbd>Shift</kbd> <kbd>T</kbd></h3><div class="thumbs">' + ['Solid', 'Transparent'].map((v, i) => '<button data-alpha="' + i + '" class="' + (+S.transparent === i ? 'on' : '') + '"><img alt="" src="' + thumb(ids, !!i) + '">' + v + '</button>').join('') + '</div>' + tabs('style', ['Standard', 'Part colors', 'Realistic'], S.style) + toggle('edges', 'Show edges', S.edges) + toggle('xrayDisp', 'X-ray enclosure shells', S.xrayEnclosure) + '<hr><label class="field">Floor grid<select id="floor">' + [-1, 0, 1, 5, 10, 20, 50].map(x => '<option value="' + x + '" ' + (S.spacing === x ? 'selected' : '') + '>' + (x < 0 ? 'Auto (' + gridStep() + ' mm)' : x === 0 ? 'Off' : x + ' mm') + '</option>').join('') + '</select></label><div class="line">Up axis' + tabs('up', ['Y', 'Z'], S.up - 1) + '</div>' + unitMenu()
    bind('[data-alpha]', 'alpha', v => { S.transparent = !!+v; refresh(); bars(); panel() })
    bind('[data-style]', 'style', v => { S.style = +v; refresh(); bars(); panel() })
    bind('[data-up]', 'up', v => { S.up = +v + 1; makeGrid(); fit(); refresh(); bars(); panel() })
    $('#edges').onchange = e => { S.edges = e.target.checked; refresh(); bars() }
    $('#xrayDisp').onchange = e => { S.xrayEnclosure = e.target.checked; refresh(); bars() }
    $('#floor').onchange = e => { S.spacing = +e.target.value; makeGrid(); refresh(); bars() }; wireUnits()
  }
  if (S.tool === 'rotate' && isLive()) { livePanel(); return }
  if (S.tool === 'rotate' && activeRig()) { motionSettings(); return }
  if (S.tool === 'rotate') {
    trialSettings()
    $('#lamp').disabled = !S.showTools
    $('#props').onchange = e => { S.showTools = e.target.checked; $('#lamp').disabled = !S.showTools; lightDesk() }
    $('#lamp').onchange = e => { S.lampOn = e.target.checked; lightDesk() }
    $('#spin').onchange = e => { S.spin = e.target.checked; S.stamp = 0; invalidate() }

  }
  if (S.tool === 'steps') steps()
  pinCube()
}

async function download(file) {
  closePop(); tell('Preparing export…', 0)
  try {
    const query = ['download.zip', 'plate.3mf', 'parts.zip'].includes(file) ? '?printer=' + encodeURIComponent(S.printerId) : ''
    const r = await fetch(file + query); if (!r.ok) throw Error((await r.json()).error)
    const a = document.createElement('a'); a.href = URL.createObjectURL(await r.blob()); a.download = file === 'download.zip' ? 'benchform-v' + S.model.versions.length + '.zip' : file; a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 10000); tell('Download started')
  } catch (e) { tell(e.message) }
}

function closePop() { S.popup.innerHTML = ''; S.popup.className = ''; S.float = '' }
function pop(k, pos = '') {
  if (!S.model || S.busy) return
  if (S.float === k) { closePop(); return }
  closePop(); S.float = k; S.popup.className = pos
  if (k === 'share') {
    S.popup.innerHTML = '<h3>Export</h3>' + [['download.zip', 'Build ZIP', 'All files'], ['assembly.step', 'STEP', 'CAD assembly'], ...(S.model.parts.some(p => p.role === 'print') ? [['plate.3mf', '3MF', 'Print plate'], ['parts.zip', 'STL', 'One file per part']] : [])].map(([url, name, sub]) => '<button class="menu" data-file="' + url + '">' + name + '<small class="push">' + sub + '</small></button>').join('') + '<p>Local downloads · v' + S.model.versions.length + '</p>'
    bind('[data-file]', 'file', download)
  }
  if (k === 'history') {
    S.popup.innerHTML = '<h3>Version history</h3>' + S.model.versions.map((p, i) => '<details><summary>v' + (i + 1) + (i === S.model.versions.length - 1 ? ' · Current' : '') + '</summary>' + Object.entries(p).map(([pk, v]) => line(S.model.params[pk][0], v + ' mm')).join('') + (i === S.model.versions.length - 1 ? '' : '<button class="white" data-version="' + i + '">Restore this version</button>') + '</details>').reverse().join('')
    bind('[data-version]', 'version', i => { closePop(); load(S.model.versions[i]) })
  }
  if (k === 'request' || k === 'comment') {
    const part = S.model.parts.find(p => p.id === S.selected), target = part?.name || S.model.title
    S.popup.innerHTML = '<h3>' + (k === 'request' ? 'Ask your agent' : 'Comment') + '</h3><small>' + esc(target) + '</small><textarea aria-label="Message" placeholder="Describe a change…"></textarea><div class="row right"><button id="cancel">Cancel</button><button class="white" id="send">' + (k === 'request' ? 'Copy request' : 'Save note') + '</button></div><p>' + (k === 'request' ? 'Paste the copied request into Claude Code, Codex or another agent.' : 'Notes stay in this tab until reload.') + '</p>'
    const box = $('#popup textarea'); box.focus()
    click('cancel', closePop); click('send', () => { if (!box.value.trim()) return; const text = target + ' · v' + S.model.versions.length + ' — ' + box.value.trim(); if (k === 'request') copyText(agentRequest('update ' + target + (part ? ' (part ' + part.id + ')' : '')) + '\n' + box.value.trim()); else { S.notes.push(text); closePop(); tell('Note saved for this session') } })
  }
  if (k === 'notes') S.popup.innerHTML = '<h3>Session notes</h3>' + (S.notes.length ? S.notes.map(s => '<p>' + esc(s) + '</p>').join('') : '<p>No comments yet.</p>')
  if (k === 'new') {
    S.popup.innerHTML = '<h3>Views</h3><button id="save" class="menu">' + icon('plus') + 'Save this view</button>' + S.views.map((v, i) => '<button class="menu" data-restore="' + i + '">View ' + (i + 1) + '</button>').join('')
    click('save', () => { closePop(); saveView() }); bind('[data-restore]', 'restore', i => recall(i))
  }
  if (k === 'pointer' || k === 'options') {
    S.popup.innerHTML = '<button class="menu" id="home2">Home <kbd class="push">4</kbd></button><button class="menu" id="fit2">Fit <kbd class="push">F</kbd></button><button class="menu" id="zoomIn">Zoom in</button><button class="menu" id="zoomOut">Zoom out</button><button class="menu" id="showAll">Show all parts</button>'
    click('home2', () => { fit(); closePop() }); click('fit2', () => { fitCurrent(); closePop() })
    for (const [id, n] of [['zoomIn', 1.2], ['zoomOut', 1 / 1.2]]) click(id, () => { S.camera.zoom *= n; frame(); bars() })
    click('showAll', () => { S.hidden.clear(); closePop(); refresh(); bars(); panel() })
  }
}

function syncRanges() {
  for (const range of document.querySelectorAll('#side input[type=range],#bottom input[type=range]')) {
    const low = Number(range.min || 0), high = Number(range.max || 100)
    const pct = high > low ? 100 * (range.valueAsNumber - low) / (high - low) : 0
    const progress = pct.toFixed(2) + '%'
    if (range.style.getPropertyValue('--progress') !== progress) range.style.setProperty('--progress', progress)
  }
}

function init() {
  document.addEventListener('input', syncRanges)
  new MutationObserver(syncRanges).observe($('#side'), {childList: true})
  S.stage = $('#stage'); S.side = $('#side'); S.popup = $('#popup'); S.badge = $('#badge')
  all('[data-i]').forEach(b => b.insertAdjacentHTML('afterbegin', icon(b.dataset.i)))

  let hover
  document.addEventListener('pointerover', e => {
    clearTimeout(hover); const t = $('#tip'); t.hidden = true; const b = e.target.closest('button[aria-label]'); if (!b || b.textContent.trim() === b.ariaLabel) return
    hover = setTimeout(() => { if (!b.matches(':hover')) return; t.textContent = b.getAttribute('aria-label'); t.hidden = false; const r = b.getBoundingClientRect(); t.style.left = Math.max(4, Math.min(innerWidth - t.offsetWidth - 4, r.left + r.width / 2 - t.offsetWidth / 2)) + 'px'; t.style.top = (r.bottom > innerHeight - 128 ? r.top - 33 : r.bottom + 6) + 'px' }, 520)
  })

  S.renderer = new T.WebGLRenderer({ antialias: true, alpha: true })
  S.canvas = S.renderer.domElement
  S.stage.prepend(S.canvas); S.renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); S.renderer.localClippingEnabled = true
  S.scene = new T.Scene(); S.camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.01, 1e5); S.camera.up.set(0, 0, 1)
  S.group = new T.Group(); S.marks = new T.Group(); S.pcbGroup = new T.Group(); S.pcbGroup.visible = false
  S.controls = new OrbitControls(S.camera, S.canvas)
  S.controls.enableDamping = true; S.controls.dampingFactor = 0.085
  S.sun = new T.DirectionalLight(0xfff9f6, 1.74); S.sun.position.set(-2, -3, 6)
  S.skyLight = new T.HemisphereLight(0xffffff, 0xe4e4ee, 1.84)
  S.scene.add(S.group, S.marks, S.pcbGroup, S.sun, S.skyLight)

  S.controls.addEventListener('start', () => { S.camTween = null; S.dampingTicks = 48; invalidate() })
  S.controls.addEventListener('change', () => { if (!S.camTween) S.dampingTicks = Math.max(S.dampingTicks, 32); invalidate() })
  S.controls.addEventListener('end', () => { if (S.model) bars() })
  S.canvas.addEventListener('webglcontextrestored', invalidate)
  S.canvas.addEventListener('wheel', () => { S.camTween = null }, { passive: true })

  S.floor = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShadowMaterial({ opacity: 0.28 }))
  S.floor.receiveShadow = true; S.scene.add(S.floor, S.sun.target)
  S.renderer.shadowMap.type = T.PCFShadowMap; S.sun.shadow.radius = 2.3; S.sun.castShadow = true; S.sun.shadow.mapSize.set(2048, 2048)

  initWorkshopGroups()
  initTrial()
  initBuildGroups()

  // Register cross-module actions
  Object.assign(actions, { draw, resetTrial, dismissGuide, frame, fit, refresh, bars, panel, reset, openTool, switchMode, play, select, pop, closePop, thumb, download })

  new ResizeObserver(syncSize).observe(S.stage)
  new ResizeObserver(frame).observe(S.side)
  const watchScale = () => matchMedia('(resolution: ' + window.devicePixelRatio + 'dppx)').addEventListener('change', () => { syncSize(); watchScale() }, { once: true })
  watchScale()
  window.addEventListener('resize', syncSize)

  const fullButton = $('#fullscreen')
  fullButton.hidden = !document.fullscreenEnabled
  fullButton.onclick = async () => {
    try { if (document.fullscreenElement) await document.exitFullscreen(); else await document.documentElement.requestFullscreen() }
    catch { tell('Full screen is unavailable in this window. Try F11.') }
  }
  document.addEventListener('fullscreenchange', () => {
    const active = !!document.fullscreenElement
    fullButton.setAttribute('aria-label', active ? 'Exit full screen' : 'Enter full screen')
    fullButton.setAttribute('aria-pressed', String(active))
    fullButton.querySelector('path').setAttribute('d', active ? 'M3 9h6V3M15 3v6h6M21 15h-6v6M9 21v-6H3' : paths.fit)
    syncSize()
  })

  S.canvas.onpointerdown = e => (S.down = [e.clientX, e.clientY])
  S.canvas.onpointerup = e => {
    invalidate(); if (!S.model || !S.down || Math.hypot(e.clientX - S.down[0], e.clientY - S.down[1]) > 4) return
    if (activeRig()) { inspectHit(e); return }
    const r = S.canvas.getBoundingClientRect(); S.ray.setFromCamera({ x: (2 * (e.clientX - r.left)) / r.width - 1, y: 1 - (2 * (e.clientY - r.top)) / r.height }, S.camera)
    const h = S.ray.intersectObjects(S.group.children, false).find(hit => hit.object.visible && (!S.section || S.cut.distanceToPoint(hit.point) >= 0))
    if (!h) { select(''); return }
    select(h.object.name)
    if (!S.measure) return
    if (S.points.length === 2) reset()
    S.points.push(h.point); const dot = new T.Mesh(new T.SphereGeometry(S.span * 0.009), new T.MeshBasicMaterial({ color: 0xf54e00, depthTest: false })); dot.position.copy(h.point); dot.renderOrder = 5; S.marks.add(dot)
    S.badge.textContent = 'Pick the second point'
    if (S.points.length === 2) {
      const ln = new T.Line(new T.BufferGeometry().setFromPoints(S.points), new T.LineBasicMaterial({ color: 0xf54e00, depthTest: false })); ln.renderOrder = 4; S.marks.add(ln)
      S.badge.textContent = 'Mesh distance ≈ ' + fmt(S.points[0].distanceTo(S.points[1])) + ' ' + units() + (S.explosion ? ' · exploded' : '')
    }
  }

  document.addEventListener('pointerdown', e => { if (!S.popup.contains(e.target) && !e.target.closest('header,#bottom,#tools,footer')) closePop(); $('#tip').hidden = true })
  all('nav button').forEach((b, i) => (b.onclick = () => switchMode(i)))
  click('print', () => switchMode(2)); click('test', async () => {
    switchMode(1)
    if (S.model.hasStudy && !S.study) await S.setupPromise?.catch(() => {})
    if (S.mode === 1 && !isLive() && (!S.model.hasStudy || activeRig())) play()
  })
  click('share', () => pop('share')); click('checks', openChecks); click('lab', openLab); click('history', () => pop('history')); click('reload', reloadModel)
  click('comment', () => pop('comment')); click('commentsMore', () => pop('notes')); click('ask', () => pop('request', 'low')); click('new', () => pop('new', 'left')); click('rotateHint', play)

  // Two-step Escape: first closes drawer/popup/measure; second clears active 3D overlays & swept-pose jump
  window.addEventListener('keydown', e => {
    if (!S.model) return
    if (e.key === 'Escape') {
      if (S.float || S.tool || S.measure) {
        closePop(); S.measure = false; S.tool = ''; reset(); bars(); panel()
      } else if (S.showGeoSpecOverlay || S.issue || S.sweptJump || S.showPcb3d || S.xrayEnclosure) {
        S.showGeoSpecOverlay = false; S.issue = null; S.showPcb3d = false; S.xrayEnclosure = false
        resetJointValues(); dispose(S.marks); if (S.badge) S.badge.textContent = ''; refresh(); bars(); panel()
      }
      return
    }
    if (e.altKey || e.metaKey || e.ctrlKey || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return
    if (isLive() && ['KeyR','ArrowLeft','ArrowRight','Space'].includes(e.code) && !e.target.closest('button')) {
      e.preventDefault(); liveKey(e.code); return
    }
    if (S.mode === 1 && ['ArrowLeft','ArrowRight','KeyR','KeyM'].includes(e.code)) {
      e.preventDefault()
      if (e.repeat) return
      if (isLive()) {liveKey(e.code); return}
      if (e.code === 'KeyR') restartTrial()
      else if (e.code === 'KeyM') $('#mute')?.click()
      else if (activeRig()) moveTrial(e.code === 'ArrowLeft' ? 1 : -1)
      else $(e.code === 'ArrowLeft' ? '#left' : '#right')?.click()
      return
    }
    if (e.code === 'Space' && !e.target.closest('button')) {
      if (S.mode === 1) { e.preventDefault(); play(); return }
      if (S.mode === 2 && S.buildView === 'bed') { e.preventDefault(); togglePrintPlay(); return }
      if (S.mode === 2 && S.buildView === 'assembly') { e.preventDefault(); toggleAsmPlay(); return }
    }
    const k = e.key.toLowerCase()
    if (k === 'f') fitCurrent()
    if (k === '4') fit()
    if (k === '+' || k === '-') { S.camera.zoom *= k === '+' ? 1.2 : 1 / 1.2; frame() }
    if (!S.mode) {
      const action = { m: 'measure', e: 'explode', x: 'section', s: 'section', t: 'display', p: 'parts', c: 'checks', b: 'pcb' }[k]
      if (action) $('#' + action)?.click()
    }
  })

  setInterval(pollStatus, 2500)
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') pollStatus() })

  S.renderer.setAnimationLoop(t => {
    const animAsm = S.mode === 2 && S.buildView === 'assembly' && (S.asmPlaying || S.asmT < 1 || (S.asmIndex === S.asmSteps.length - 1 && hasJoints()))
    const animPrint = S.mode === 2 && S.buildView === 'bed' && S.printPlaying
    const animExplode = S.mode === 0 && Math.abs(S.explosion - S.explodeCurrent) > 0.12
    const animCam = !!S.camTween
    const animDamp = !S.camTween && S.dampingTicks > 0
    if (!S.pending && S.start === null && !S.spin && !animAsm && !animPrint && !animExplode && !animCam && !animDamp) return
    S.pending = false
    if (animCam) {
      const u = Math.min(1, (t - S.camTween.t0) / S.camTween.dur), e = easeInOutQuart(u)
      S.camera.position.lerpVectors(S.camTween.p0, S.camTween.p1, e)
      S.controls.target.lerpVectors(S.camTween.tA, S.camTween.tB, e)
      S.camera.zoom = S.camTween.z0 + (S.camTween.z1 - S.camTween.z0) * e
      S.camera.updateProjectionMatrix(); S.controls.update()
      if (u >= 1) S.camTween = null
    } else if (animDamp) {
      S.dampingTicks--; S.controls.update()
    }
    if (animExplode) {
      S.explodeCurrent += (S.explosion - S.explodeCurrent) * 0.18
      if (Math.abs(S.explosion - S.explodeCurrent) <= 0.2) S.explodeCurrent = S.explosion
      frame(); refresh()
    }
    if (animPrint) {
      const dt = S.printLastT ? Math.min(60, t - S.printLastT) : 16; S.printLastT = t
      S.printProgress = Math.min(1, S.printProgress + (dt / (S.bedSlideY === null ? 14000 : 28000)) * S.printSpeed)
      if (S.printProgress >= 1) { S.printPlaying = false; bars() }
      refresh()
    } else if (animAsm) {
      const dt = S.asmLastT ? Math.min(60, t - S.asmLastT) : 16; S.asmLastT = t
      if (S.asmT < 1) {
        S.asmT = Math.min(1, S.asmT + dt / 1150)
        refresh()
      } else if (S.asmIndex === S.asmSteps.length - 1 && hasJoints()) {
        if (S.asmPlaying) { S.asmPlaying = false; bars() }
        S.asmDemoT += dt * 0.001
        const j0 = getJoints()[0]
        const spanLim = Math.min(28, (j0.limits[1] - j0.limits[0]) * 0.3)
        const mid = (j0.limits[0] + j0.limits[1]) * 0.5
        S.angle = mid + Math.sin(S.asmDemoT * 1.65) * spanLim
        S.jointValues[j0.id] = S.angle
        refresh()
      } else if (S.asmPlaying) {
        S.asmHold += dt
        if (S.asmHold >= 720) {
          S.asmHold = 0
          if (S.asmIndex < S.asmSteps.length - 1) {
            S.asmIndex++; S.asmT = S.asmIndex === S.asmSteps.length - 1 ? 1 : 0; S.asmDemoT = 0
            if (S.asmIndex === S.asmSteps.length - 1) S.asmPlaying = false
            bars(); panel(); refresh()
          } else { S.asmPlaying = false; bars() }
        }
      }
    }
    if (S.start !== null && activeRig()) {
      const totalMs = ((S.study.frames - 1) * 1000) / S.study.fps
      S.elapsed = Math.max(0, t - S.start) * S.runSpeed
      if (S.elapsed >= totalMs) {
        if (S.repeat) { S.elapsed %= totalMs; S.start = t - S.elapsed / S.runSpeed }
        else { S.elapsed = totalMs; S.start = null; bars() }
      }
      applyStudy((S.elapsed * S.study.fps) / 1000)
    } else if (S.start !== null) tickTrial(t)
    if (S.spin) {
      const dt = S.stamp ? Math.min(50, t - S.stamp) : 0; S.stamp = t
      S.camera.position.sub(S.controls.target).applyAxisAngle(S.camera.up, dt * 0.00055).add(S.controls.target); S.controls.update()
    }
    syncRanges()
    roomFacing(); S.renderer.render(S.scene, S.camera)
  })

  // Canvas labels use the same bundled face as the surrounding controls.
  document.fonts.load('14px Geist').catch(() => {}).then(() => load())
}

init()
