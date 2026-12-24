import * as T from 'three'

export const $ = s => document.querySelector(s)
export const all = s => [...document.querySelectorAll(s)]
export const esc = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')

export const paths = {
  quiet: 'M3 9h4l5-4v14l-5-4H3Z M16 9l6 6m0-6-6 6',
  sound: 'M3 9h4l5-4v14l-5-4H3Z M16 9q3 3 0 6m3-9q6 6 0 12',
  cube: 'M12 2 21 7v10l-9 5-9-5V7Z M3 7l9 5 9-5M12 12v10',
  hand: 'M9 12V5a1.6 1.6 0 0 1 3.2 0v6-2a1.5 1.5 0 0 1 3 0v2a1.5 1.5 0 0 1 3 0v1a1.5 1.5 0 0 1 3 0v4q0 3-3 6M10 22l-6-8q-1-3 2-2l3 3M5 7a6 6 0 1 1 12-2',
  wrench: 'M14 3a6 6 0 0 0-6 8L2 17a3 3 0 0 0 5 4l6-7a6 6 0 0 0 8-7l-4 4-4-1-1-4 4-4Z',
  plus: 'M3 12h18 M12 3v18',
  down: 'M6 9l6 6 6-6',
  comment: 'M3 21l1-5a10 10 0 1 1 4 4Z',
  share: 'M12 16V2M6 8l6-6 6 6 M3 14v5q0 2 2 2h14q2 0 2-2v-5',
  change: 'M13 20a9 9 0 0 1-6-1l-5 1 1-5A9 9 0 1 1 20 9 M19.5 19.5l3 3 M20 16a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  pointer: 'M4 3 21 10 13 13 10 21Z',
  measure: 'M2 16 16 2l6 6L8 22Z M6 12l3 3 M10 8l2 2 M14 4l3 3',
  edit: 'M3 3h5v5H3zM16 3h5v5h-5zM3 16h5v5H3zM16 16h5v5h-5zM8 5h8M5 8v8M19 8v8M8 19h8',
  explode: 'M4 7 12 3l8 4-8 4Z M4 12l8 4 8-4 M4 16l8 5 8-5 M12 16v5',
  section: 'M4 7 12 3l8 4v10l-8 4-8-4Z M16 1 8 23',
  display: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 2c8 2 8 18 0 20',
  eye: 'M2 12Q12 -3 22 12 12 27 2 12Z M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  off: 'M3 3 21 21 M3 9l-1 3q7 10 15 6 M8 6q8-4 14 6l-2 3',
  list: 'M9 5h13M9 12h13M9 19h13M2 4h2v3M2 11h3l-3 3h3M2 18h3v3H2',
  rotate: 'M5 14a7 7 0 1 1 12 2M5 11c-9 7-1 11 10 4S22 6 20 6M3 14l1 4 4-1',
  check: 'M3 12l6 6L21 5',
  shield: 'M12 2 20 5v6q0 7-8 11-8-4-8-11V5Z M8.5 12l2.5 2.5 4.5-5',
  fit: 'M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6',
  play: 'M6 3 21 12 6 21Z',
  pause: 'M8 4v16M16 4v16',
  reload: 'M21 12a9 9 0 1 1-2.64-6.36L21 8 M21 3v5h-5',
  printer: 'M6 9V3h12v6 M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2 M6 14h12v7H6z',
  layers: 'M12 2 2 7l10 5 10-5-10-5Z M2 12l10 5 10-5 M2 17l10 5 10-5',
  prev: 'M15 18l-6-6 6-6',
  next: 'M9 18l6-6-6-6',
  pcb: 'M4 5h16v14H4z M8 9h8v6H8z M2 9h2M2 15h2M20 9h2M20 15h2M9 3v2M15 3v2M9 19v2M15 19v2',
}

export const icon = k =>
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="' +
  paths[k] +
  '"/></svg>'

export const btn = (id, k, title, cls = 'icon', label = '') =>
  '<button class="' + cls + '" id="' + id + '" aria-label="' + esc(title) + '">' + (k ? icon(k) : '') + esc(label) + '</button>'

export const line = (a, b) => '<div class="line"><span>' + esc(a) + '</span><b>' + esc(b) + '</b></div>'
export const tabs = (key, opts, value) =>
  '<div class="segments">' +
  opts.map((v, i) => '<button data-' + key + '="' + i + '" class="' + (i === value ? 'on' : '') + '">' + v + '</button>').join('') +
  '</div>'
export const toggle = (id, title, checked) =>
  '<label class="field">' + title + '<input type="checkbox" id="' + id + '" ' + (checked ? 'checked' : '') + '></label>'

export const click = (id, f) => { const b = $('#' + id); if (b) b.onclick = f }
export const bind = (sel, k, fn) => all(sel).forEach(b => (b.onclick = () => fn(b.dataset[k], b)))

// People who turn animation off, and capture_views, get each new view at once.
export const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')

export const easeOutCubic = t => 1 - Math.pow(1 - t, 3)
export const easeInOutQuart = t => (t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2)

// Dispose geometries, material arrays, and attached GPU textures cleanly (prevents GLTF leaks)
const TEX_SLOTS = ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'aoMap', 'alphaMap']
export function dispose(g) {
  if (!g) return
  g.traverse(o => {
    o.geometry?.dispose?.()
    for (const mat of [].concat(o.material || [])) {
      if (!mat) continue
      for (const slot of TEX_SLOTS) mat[slot]?.dispose?.()
      mat.dispose?.()
    }
  })
  g.clear()
}

// Pure shared state & action bus (zero imports from feature modules -> zero circular ESM TDZ)
export const S = {
  // DOM refs (assigned in main.js init)
  stage: null,
  side: null,
  popup: null,
  badge: null,
  // Three.js shared objects (assigned in main.js init)
  renderer: null,
  canvas: null,
  scene: null,
  camera: null,
  controls: null,
  sun: null,
  skyLight: null,
  floor: null,
  group: null,
  marks: null,
  pcbGroup: null,
  printerGroup: null,
  asmGuideGroup: null,
  bench: null,
  props: null,
  rig: null,
  wireGroup: null,
  probe: null,
  cut: new T.Plane(),
  printCut: new T.Plane(new T.Vector3(0, 0, -1), 1000),
  ray: new T.Raycaster(),
  // Sets / caches
  hidden: new Set(),
  expanded: new Set(),
  thumbCache: new Map(),
  // Model & UI state
  model: null,
  mode: 0,
  span: 100,
  center: new T.Vector3(),
  bounds: null,
  start: null,
  angle: 0,
  jointValues: {},
  sweptJump: null,
  selected: '',
  down: null,
  points: [],
  busy: false,
  grid: null,
  tool: '',
  float: '',
  measure: false,
  explosion: 0,
  explodeCurrent: 0,
  section: false,
  axis: 0,
  flip: 1,
  plane: 0,
  transparent: false,
  xrayEnclosure: false,
  showGeoSpecOverlay: false,
  showPassingKeepouts: false,
  showPcb3d: false,
  pcbSvgLayer: 'mech', // 'mech' | 'copper'
  pcbZoom: 1,
  edges: true,
  style: 0,
  spacing: -1,
  unit: 0,
  up: 2,
  draft: null,
  pending: true,
  views: [],
  notes: [],
  spin: false,
  stamp: 0,
  keep: false,
  modelStale: false,
  camTween: null,
  cameraReady: false,
  checks: { state: 'loading' },
  checksAbort: null,
  issue: null,
  dampingTicks: 0,
  // Workshop / Reachy study state
  elapsed: 0,
  deskView: 0,
  deskReady: false,
  lampOn: true,
  showTools: true,
  study: null,
  showRig: false,
  inside: false,
  leadsOn: false,
  runSpeed: 1,
  repeat: true,
  poseIndex: 0,
  picked: null,
  checking: false,
  probePts: [],
  setupPromise: null,
  probeDistance: '',
  // Print / Assembly / Slice state
  buildView: 'bed',
  printerId: 'bambu_a1',
  printMat: 'pla',
  rigPrint: {},
  layerH: 0.2,
  infillPct: 20,
  printProgress: 1,
  printPlaying: false,
  printSpeed: 1,
  printLastT: 0,
  bedLayout: null,
  sliceReport: null,
  sliceLoading: false,
  sliceError: null,
  sliceAbort: null,
  builtPrinterKey: '',
  bedObj: null,
  bedSlideY: null, // nozzle Y on printers whose bed moves in Y, else null
  spoolObj: null,
  feedTube: null,
  zCarriageObj: null,
  gantryObj: null,
  headObj: null,
  nozzleRing: null,
  nozzleLight: null,
  hotTrail: null,
  travelLine: null,
  toolpathCache: null,
  toolpathKey: '',
  asmSteps: [],
  asmIndex: 0,
  asmT: 1,
  asmPlaying: false,
  asmLastT: 0,
  asmHold: 0,
  asmDemoT: 0,
  // PCB 3D state
  pcbGlbLoadedFor: '',
  pcbGlbError: null,
  // Notice timer
  _tellTimer: null,
}

export const actions = {}

export const invalidate = () => { S.pending = true }
export const fmt = x => +(x / (S.unit ? 25.4 : 1)).toFixed(S.unit ? 3 : 2)
export const units = () => (S.unit ? 'in' : 'mm')
export const size = v => v.map(fmt).join(' × ') + ' ' + units()
export const exact = x => +(x / (S.unit ? 25.4 : 1)).toFixed(S.unit ? 4 : 3) + ' ' + units()
export const volume = x => (x < 10 ? +x.toFixed(2) : Math.round(x)) + ' mm³'
export const partName = id => S.model?.parts.find(p => p.id === id)?.name || id
export const plural = (n, word) => n + ' ' + word + (n === 1 ? '' : 's')

export function tell(msg, ms = 2700) {
  clearTimeout(S._tellTimer)
  const el = $('#notice')
  if (el) el.textContent = msg
  if (ms) S._tellTimer = setTimeout(() => { if ($('#notice')) $('#notice').textContent = '' }, ms)
}

// Opening line of every prompt the studio copies. It must make sense to any agent, in a fresh chat.
export function agentRequest(task) {
  return 'Use Benchform to ' + task + '.\nProject: ' + S.model.title + ' (v' + S.model.versions.length + '), ' + S.model.project
}

export async function copyText(s) {
  try {
    await navigator.clipboard.writeText(s)
    tell('Copied to clipboard')
    actions.closePop?.()
  } catch {
    if (S.popup) {
      S.popup.innerHTML = '<textarea readonly>' + esc(s) + '</textarea>'
      $('#popup textarea')?.select()
    }
  }
}

export function unitMenu() {
  return '<label class="field">Units<select id="unit"><option>Metric</option><option>Imperial</option></select></label>'
}

export function wireUnits() {
  if ($('#unit')) {
    $('#unit').selectedIndex = S.unit
    $('#unit').onchange = e => {
      S.unit = e.target.selectedIndex
      actions.panel?.()
    }
  }
}
