import * as T from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { S, actions, agentRequest, $, click, copyText, dispose, esc, exact, invalidate, line, toggle } from './state.js'

const gltfLoader = new GLTFLoader()

export function hasPcb() {
  return !!(S.model?.hasPcb || S.model?.pcbFactsPresent)
}

// A hole is [x, y], as verify_pcb writes it, or { x, y, diameter }, as agents often write it by hand.
function mountingHoles(pcb) {
  const list = Array.isArray(pcb?.mountingHolesMm) ? pcb.mountingHolesMm : []
  return list
    .map(h => Array.isArray(h) ? { x: h[0], y: h[1] } : { x: h?.x, y: h?.y, d: h?.diameter })
    .filter(h => Number.isFinite(h.x) && Number.isFinite(h.y))
}

export function buildMechanicalPcbSvg(pcb) {
  const outline = pcb?.boardOutlineMm || [50, 30]
  const bw = Math.max(1, Number(outline[0]) || 50)
  const bh = Math.max(1, Number(outline[1]) || 30)
  const pad = Math.max(bw, bh) * 0.16
  const vx = -bw / 2 - pad
  const vy = -bh / 2 - pad
  const vw = bw + pad * 2
  const vh = bh + pad * 2

  const gridStep = Math.max(bw, bh) > 80 ? 10 : 5
  const gridLines = []
  for (let x = Math.ceil((-bw / 2) / gridStep) * gridStep; x <= bw / 2; x += gridStep) {
    gridLines.push(`<line x1="${x}" y1="${-bh / 2}" x2="${x}" y2="${bh / 2}" stroke="#ffffff14" stroke-width="0.2"/>`)
  }
  for (let y = Math.ceil((-bh / 2) / gridStep) * gridStep; y <= bh / 2; y += gridStep) {
    gridLines.push(`<line x1="${-bw / 2}" y1="${-y}" x2="${bw / 2}" y2="${-y}" stroke="#ffffff14" stroke-width="0.2"/>`)
  }

  const holes = mountingHoles(pcb).map(({ x, y, d }) =>
    `<g><circle cx="${x}" cy="${-y}" r="${d > 0 ? Number(d) / 2 : 1.45}" fill="#0c0c0c" stroke="#d8b96a" stroke-width="0.45"/><title>Hole (${x}, ${y}) mm</title></g>`
  ).join('')

  const comps = (pcb?.components || []).map(c => {
    const cx = Number(c.centerMm?.[0] ?? 0)
    const cy = Number(c.centerMm?.[1] ?? 0)
    const cw = Math.max(1.2, Number(c.sizeMm?.[0] ?? 2))
    const ch = Math.max(1.2, Number(c.sizeMm?.[1] ?? 2))
    const x0 = cx - cw / 2
    const y0 = -cy - ch / 2
    return (
      `<g>` +
      `<rect x="${x0}" y="${y0}" width="${cw}" height="${ch}" rx="0.4" fill="#2b2923" stroke="#f54e00" stroke-width="0.35"/>` +
      `<text x="${cx}" y="${-cy + 0.7}" fill="#edecec" font-size="${Math.min(2.3, Math.max(1.2, cw * 0.35))}" text-anchor="middle" font-family="CursorGothic,Geist,sans-serif">${esc(c.name)}</text>` +
      `<title>${esc(c.name)} · ${cw}×${ch}×${c.sizeMm?.[2] ?? 1.5} mm (${esc(c.layer || 'top')})</title>` +
      `</g>`
    )
  }).join('')

  const keepouts = (pcb?.keepOutsMm || []).map(z => {
    if (!Array.isArray(z.bounds) || z.bounds.length !== 2) return ''
    const [lo, hi] = z.bounds
    const kx0 = Number(lo[0]), ky0 = Number(lo[1]), kx1 = Number(hi[0]), ky1 = Number(hi[1])
    const kw = kx1 - kx0, kh = ky1 - ky0
    if (!(kw > 0 && kh > 0)) return ''
    return (
      `<g>` +
      `<rect x="${kx0}" y="${-ky1}" width="${kw}" height="${kh}" fill="#ff6b5b24" stroke="#ff8f75" stroke-width="0.4" stroke-dasharray="1.4 0.8"/>` +
      `<title>Keep-out: ${esc(z.name || 'zone')} [${lo.join(', ')}]..[${hi.join(', ')}]</title>` +
      `</g>`
    )
  }).join('')

  return (
    `<svg viewBox="${vx} ${vy} ${vw} ${vh}" width="100%" height="100%" role="img" aria-label="2D PCB mechanical layout (${bw} by ${bh} mm)">` +
    `<rect x="${-bw / 2}" y="${-bh / 2}" width="${bw}" height="${bh}" rx="1.2" fill="#174d33" stroke="#5cc48c" stroke-width="0.6"/>` +
    gridLines.join('') +
    keepouts +
    comps +
    holes +
    `<text x="${-bw / 2}" y="${bh / 2 + pad * 0.55}" fill="#b5b4b1" font-size="${Math.max(1.8, Math.min(3.2, bh * 0.09))}" font-family="Consolas,monospace">${bw} × ${bh} mm · T=${pcb?.thicknessMm ?? 1.6} mm</text>` +
    `</svg>`
  )
}

function applyPcbTransform(obj, pcb) {
  const pl = pcb?.placement || S.model?.pcbPlacement
  const origin = pl?.originMm || [0, 0, 0]
  const rot = pl?.rotationDeg || [0, 0, 0]
  obj.position.set(origin[0], origin[1], origin[2])
  obj.rotation.set(
    (rot[0] * Math.PI) / 180,
    (rot[1] * Math.PI) / 180,
    (rot[2] * Math.PI) / 180,
    'XYZ'
  )
}

function buildProceduralPcbSilhouette(pcb) {
  const g = new T.Group()
  const [bw, bh] = pcb?.boardOutlineMm || [50, 30]
  const t = Number(pcb?.thicknessMm || 1.6)
  const boardMesh = new T.Mesh(
    new T.BoxGeometry(bw, bh, t),
    new T.MeshStandardMaterial({ color: 0x1d6b43, roughness: 0.55, metalness: 0.12 })
  )
  boardMesh.position.set(0, 0, t / 2)
  g.add(boardMesh)
  for (const c of pcb?.components || []) {
    const cx = Number(c.centerMm?.[0] ?? 0)
    const cy = Number(c.centerMm?.[1] ?? 0)
    const cw = Math.max(1, Number(c.sizeMm?.[0] ?? 2))
    const ch = Math.max(1, Number(c.sizeMm?.[1] ?? 2))
    const cz = Math.max(0.6, Number(c.sizeMm?.[2] ?? 1.5))
    const m = new T.Mesh(
      new T.BoxGeometry(cw, ch, cz),
      new T.MeshStandardMaterial({ color: 0x2a3138, roughness: 0.45, metalness: 0.35 })
    )
    m.position.set(cx, cy, c.layer === 'bottom' ? -cz / 2 : t + cz / 2)
    g.add(m)
  }
  applyPcbTransform(g, pcb)
  return g
}

export function clearPcb3d() {
  if (S.pcbGroup) dispose(S.pcbGroup)
  S.pcbGlbLoadedFor = ''
  S.pcbGlbError = null
}

export async function ensurePcb3d() {
  if (!S.pcbGroup || !S.model) return
  const pcb = S.model.pcb
  const key = (pcb?.glbFile || 'fallback') + '|' + S.model.modelMtime + '|' + JSON.stringify(pcb?.placement || S.model.pcbPlacement || null)
  if (S.pcbGlbLoadedFor === key && S.pcbGroup.children.length) return

  dispose(S.pcbGroup)
  S.pcbGlbLoadedFor = key
  S.pcbGlbError = null

  if (!pcb?.glbFile) {
    S.pcbGroup.add(buildProceduralPcbSilhouette(pcb))
    applyPcbClipping()
    invalidate()
    return
  }

  try {
    const gltf = await new Promise((resolve, reject) => {
      gltfLoader.load('pcb/' + encodeURIComponent(pcb.glbFile), resolve, undefined, reject)
    })
    if (S.pcbGlbLoadedFor !== key) {
      dispose(gltf.scene)
      return
    }
    const root = new T.Group()
    const inner = gltf.scene
    // Normalize glTF 2.0 (+Y up) to Benchform (+Z up)
    inner.rotation.x = Math.PI / 2
    inner.updateMatrixWorld(true)
    const bb = new T.Box3().setFromObject(inner)
    const sz = bb.getSize(new T.Vector3())
    const expectedW = Number(pcb.boardOutlineMm?.[0] || 0)
    if (expectedW > 5 && sz.x > 0 && sz.x < expectedW * 0.05) {
      inner.scale.setScalar(1000) // meters -> mm
      inner.updateMatrixWorld(true)
    }
    const bb2 = new T.Box3().setFromObject(inner)
    const c2 = bb2.getCenter(new T.Vector3())
    inner.position.set(-c2.x, -c2.y, -bb2.min.z)
    root.add(inner)
    applyPcbTransform(root, pcb)
    S.pcbGroup.add(root)
    applyPcbClipping()
    invalidate()
  } catch (err) {
    S.pcbGlbError = String(err?.message || err)
    S.pcbGroup.add(buildProceduralPcbSilhouette(pcb))
    applyPcbClipping()
    invalidate()
    if (S.tool === 'pcb') actions.panel?.()
  }
}

export function applyPcbClipping() {
  if (!S.pcbGroup) return
  const active = S.mode === 0 && S.showPcb3d && S.explodeCurrent < 0.5
  S.pcbGroup.visible = active
  if (!active) return
  const planes = S.section && S.mode === 0 ? [S.cut] : []
  S.pcbGroup.traverse(o => {
    for (const mat of [].concat(o.material || [])) {
      if (mat) mat.clippingPlanes = planes
    }
  })
}

export function pcbPanel() {
  const pcb = S.model?.pcb || {}
  const stale = !!S.model?.pcbFactsStale
  const factsPresent = !!S.model?.pcbFactsPresent
  const ercCount = (pcb.ercErrors || []).length
  const drcCount = (pcb.drcErrors || []).length
  const pill = !factsPresent
    ? '<span class="pill-amber">⚠ Rig outline</span>'
    : stale
      ? '<span class="pill-amber">⚠ Stale</span>'
      : ercCount + drcCount > 0
        ? '<span class="pill-warn">✕ ' + (ercCount + drcCount) + ' ERC/DRC</span>'
        : '<span class="pill-ok">✓ Verified</span>'

  const canCopper = !!pcb.svgFile
  const svgContent =
    S.pcbSvgLayer === 'copper' && canCopper
      ? `<img class="pcb-copper-img" alt="2D copper PCB preview" src="pcb/${encodeURIComponent(pcb.svgFile)}?t=${S.model.modelMtime}">`
      : buildMechanicalPcbSvg(pcb)

  const bomRows = (pcb.bom || []).map(b =>
    line((b.refs || []).join(', ') || b.type, (b.value ? b.value + ' · ' : '') + '×' + (b.qty || 1))
  ).join('')

  const fixPrompt =
    agentRequest('run verify_pcb' + (pcb.entry ? ' on ' + pcb.entry : '') + ' and re-check GeoSpec')

  S.side.innerHTML =
    '<div class="row checkhead"><h3>PCB Inspector</h3>' + pill + '</div>' +
    (stale
      ? '<div class="pcb-banner"><span class="pill-amber">⚠ ' + esc(pcb.entry || 'carrier.tsx') + ' edited since verify_pcb</span><button id="copyPcbFix" class="soft">Copy fix prompt</button></div>'
      : !factsPresent
        ? '<p>Showing board outline from <code>rig.json</code>. Run <code>verify_pcb</code> to compile <code>' + esc(pcb.entry || 'pcb/carrier.tsx') + '</code> for 3D GLB, copper SVG, and Gerbers.</p><button id="copyPcbFix" class="soft menu">Copy verify_pcb prompt</button>'
        : '') +
    (S.pcbGlbError ? '<p><span class="pill-amber">⚠ GLB fallback</span> ' + esc(S.pcbGlbError) + '</p>' : '') +
    '<div class="row pcb-bar">' +
    (canCopper
      ? '<div class="segments" style="margin:0;flex:1"><button data-pcblayer="mech" class="' + (S.pcbSvgLayer === 'mech' ? 'on' : '') + '">Mechanical</button><button data-pcblayer="copper" class="' + (S.pcbSvgLayer === 'copper' ? 'on' : '') + '">Copper SVG</button></div>'
      : '<small class="grow">2D Mechanical Footprint</small>') +
    '<button class="soft" id="pcbZoomOut" aria-label="Zoom out 2D PCB">−</button>' +
    '<button class="soft" id="pcbZoomFit" aria-label="Fit 2D PCB">Fit</button>' +
    '<button class="soft" id="pcbZoomIn" aria-label="Zoom in 2D PCB">+</button>' +
    '<button class="soft" id="pcbExpand">Expand 2D</button>' +
    '</div>' +
    '<div class="pcb-svg-wrap"><div class="pcb-svg-inner" style="transform:scale(' + S.pcbZoom + ')">' + svgContent + '</div></div>' +
    toggle('showPcb3d', 'Show 3D PCB inside assembly', S.showPcb3d) +
    toggle('xrayEnclosure', 'X-ray enclosure shells', S.xrayEnclosure) +
    '<hr>' +
    line('Board outline', pcb.boardOutlineMm ? exact(pcb.boardOutlineMm[0]) + ' × ' + exact(pcb.boardOutlineMm[1]) : 'Not set') +
    line('Thickness', exact(pcb.thicknessMm ?? 1.6)) +
    line('Mounting holes', String(mountingHoles(pcb).length)) +
    line('Keep-out zones', String((pcb.keepOutsMm || []).length)) +
    (bomRows ? '<hr><details><summary><b>BOM</b> <small>' + (pcb.bom || []).length + ' lines</small></summary>' + bomRows + '</details>' : '')

  S.side.querySelectorAll('[data-pcblayer]').forEach(b => {
    b.onclick = () => { S.pcbSvgLayer = b.dataset.pcblayer; actions.panel?.() }
  })
  click('pcbZoomIn', () => { S.pcbZoom = Math.min(3, +(S.pcbZoom * 1.25).toFixed(2)); actions.panel?.() })
  click('pcbZoomOut', () => { S.pcbZoom = Math.max(0.5, +(S.pcbZoom / 1.25).toFixed(2)); actions.panel?.() })
  click('pcbZoomFit', () => { S.pcbZoom = 1; actions.panel?.() })
  click('pcbExpand', () => {
    S.float = 'pcbModal'
    S.popup.className = 'modal-2d'
    S.popup.innerHTML =
      '<div class="row checkhead"><h3>PCB 2D Inspector · ' + esc(pcb.entry || 'rig.json') + '</h3><button id="closePcbModal" class="soft">Close</button></div>' +
      '<div class="pcb-svg-modal">' + svgContent + '</div>'
    click('closePcbModal', () => actions.closePop?.())
  })
  click('copyPcbFix', () => copyText(fixPrompt))
  if ($('#showPcb3d')) {
    $('#showPcb3d').onchange = e => {
      S.showPcb3d = e.target.checked
      if (S.showPcb3d) {
        S.xrayEnclosure = true
        ensurePcb3d()
      }
      actions.refresh?.()
      actions.panel?.()
    }
  }
  if ($('#xrayEnclosure')) {
    $('#xrayEnclosure').onchange = e => {
      S.xrayEnclosure = e.target.checked
      actions.refresh?.()
    }
  }
}
