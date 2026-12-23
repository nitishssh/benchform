import * as T from 'three'
import { printTurn } from './printer.js'
import { S, actions, agentRequest, $, bind, click, copyText, dispose, esc, exact, invalidate, partName, plural, size, toggle, volume } from './state.js'
import { formatJointVal, getJoints, resetJointValues } from './joints.js'

export function issueList() {
  return S.checks.groups?.flatMap(g => g.issues) || []
}

export function checkGroups(r) {
  const off = !r.interferenceChecked
  const by = s => (r.clearances || []).filter(c => c.status === s)
  const gaps = by('ok')
  const touching = by('contact').length
  const errorNames = {
    interference: 'overlap',
    clearance: 'gap',
    keepOut: 'keep-out zone',
    wall: 'wall thickness',
    sweptInterference: 'swept motion',
    pcbFacts: 'PCB facts',
  }
  const zones = new Map((r.keepOutChecks || []).map(z => [z.zone, z.boundsMm]))
  const swept = r.sweptInterferences || []

  const groups = [
    {
      title: 'Overlaps',
      note: () => (off ? 'Off in rig.json' : 'None'),
      issues: (r.interferences || []).map(i => ({
        kind: 'interference',
        parts: [i.partA, i.partB],
        title: partName(i.partA) + ' and ' + partName(i.partB) + ' overlap',
        detail: () => volume(i.overlapVolumeMm3) + ' shared',
      })),
    },
    {
      title: 'Gaps',
      note: () =>
        off
          ? 'Off in rig.json'
          : [gaps.length ? 'Smallest ' + exact(Math.min(...gaps.map(c => c.distanceMm))) : '', touching ? plural(touching, 'pair') + ' touching' : '']
              .filter(Boolean)
              .join(' · ') || 'No close parts',
      issues: by('tight').map(c => ({
        kind: 'clearance',
        parts: [c.partA, c.partB],
        title: partName(c.partA) + ' is too close to ' + partName(c.partB),
        detail: () => exact(c.distanceMm) + ' gap, needs ' + exact(r.minClearanceMm),
      })),
    },
    {
      title: 'Walls',
      note: () =>
        !(r.minWallMm > 0)
          ? 'Off in rig.json'
          : (r.printability || []).length
            ? 'None found under ' + exact(r.minWallMm)
            : 'No printed parts',
      issues: (r.printability || [])
        .filter(p => p.thinnestWallMm !== null)
        .map(p => ({
          kind: 'wall',
          parts: [p.id],
          point: p.thinnestWallAt,
          title: p.name + ' has a thin wall',
          detail: () => exact(p.thinnestWallMm) + ' at the marker, needs ' + exact(r.minWallMm),
        })),
    },
    {
      title: 'Keep-out zones',
      note: () => ((r.keepOutChecks || []).length ? plural(r.keepOutChecks.length, 'zone') + ' clear' : 'None defined'),
      issues: (r.keepOutChecks || []).flatMap(z =>
        z.violations.map(v => ({
          kind: 'keepOut',
          parts: [v.part],
          zone: z.boundsMm,
          zoneName: z.zone,
          title: partName(v.part) + ' enters ' + z.zone,
          detail: () => volume(v.overlapVolumeMm3) + ' inside the zone',
        }))
      ),
    },
    {
      title: 'Overall size',
      note: () => size(r.boundsMm),
      issues: r.summary.boundsOk
        ? []
        : [{ kind: 'bounds', parts: [], title: 'Assembly is too large', detail: () => size(r.boundsMm) + ', limit ' + size(r.maxBoundsMm) }],
    },
  ]

  if (swept.length || (r.summary?.sweptPosesChecked || 0) > 0) {
    groups.splice(1, 0, {
      title: 'Swept motion',
      note: () => plural(r.summary?.sweptPosesChecked || 0, 'pose') + ' clear',
      issues: swept.map(s => ({
        kind: 'swept',
        parts: [s.partA, s.partB],
        pose: s.pose,
        point: s.pointMm,
        title: partName(s.partA) + ' clashes with ' + partName(s.partB) + ' in motion',
        detail: () => {
          const jList = getJoints()
          const poseTxt = Object.entries(s.pose || {})
            .map(([jid, val]) => {
              const j = jList.find(item => item.id === jid)
              return (j ? j.name : jid) + ' ' + (j ? formatJointVal(j, val) : val)
            })
            .join(', ')
          return volume(s.overlapVolumeMm3) + ' at ' + poseTxt
        },
      })),
    })
  }

  if ((r.errors || []).length) {
    groups.unshift({
      title: 'Could not check',
      note: () => '',
      issues: r.errors.map(e => ({
        kind: 'error',
        parts: (e.subjects || []).filter(s => S.model.parts.some(p => p.id === s)),
        title: 'The ' + (errorNames[e.check] || e.check) + ' check did not finish',
        detail: () => (e.subjects || []).map(s => (zones.has(s) ? s : partName(s))).join(', ') + ': ' + e.message,
      })),
    })
  }
  return groups
}

export function loadChecks() {
  const target = S.model
  if (S.checksAbort) S.checksAbort.abort()
  const ctrl = new AbortController()
  S.checksAbort = ctrl
  S.checks = { state: 'loading' }
  S.issue = null
  if (S.marks) dispose(S.marks)
  paintChecks()
  fetch('geospec', { signal: ctrl.signal })
    .then(async r => {
      const data = await r.json()
      if (!r.ok) throw Error(data.error)
      if (data.revision !== target.versions.length || data.modelMtime !== target.modelMtime) {
        throw Error('The design changed in another tab. Reload this page to check it.')
      }
      return { state: 'done', report: data, groups: checkGroups(data) }
    })
    .catch(e => {
      if (e.name === 'AbortError') return null
      return { state: 'error', message: e.message }
    })
    .then(next => {
      if (!next || S.model !== target) return
      S.checks = next
      paintChecks()
      rebuildGeoSpecMarks()
      if (S.tool === 'checks') actions.panel?.()
    })
}

export function paintChecks() {
  const b = $('#checks')
  if (!b) return
  const n = issueList().length
  const passed = S.checks.report?.passed
  const hasWarn = !!(S.checks.report?.pcbFactsStale || (S.checks.report?.summary?.overhangWarnings || 0) > 0)
  const [text, word] =
    S.checks.state === 'loading'
      ? ['', 'Checking…']
      : S.checks.state === 'error'
        ? ['!', ' Checks did not run']
        : passed
          ? ['', 'Checks passed']
          : [String(n), n === 1 ? ' issue' : ' issues']
  b.disabled = !S.model
  const statusCls = S.checks.state === 'loading' ? '' : passed ? (hasWarn ? 'warn' : 'ok') : 'bad'
  b.className = statusCls + (S.tool === 'checks' ? ' on' : '')
  b.setAttribute('aria-expanded', String(S.tool === 'checks'))
  b.setAttribute('aria-busy', String(S.checks.state === 'loading'))
  b.setAttribute('aria-label', 'Design checks: ' + (text + word).trim())
  b.querySelector('span').innerHTML = esc(text) + '<span class="word">' + esc(word) + '</span>'
}

export function openChecks() {
  if (!S.model || S.busy) return
  if (S.mode) {
    actions.switchMode?.(0)
    S.tool = ''
  }
  actions.openTool?.('checks')
}

function addThinWallPin(pt, partId) {
  const pinGroup = new T.Group()
  const stemH = S.span * 0.08
  const headR = S.span * 0.013
  const stem = new T.Line(
    new T.BufferGeometry().setFromPoints([new T.Vector3(0, 0, 0), new T.Vector3(0, 0, stemH)]),
    new T.LineBasicMaterial({ color: 0xff5a52, depthTest: false, transparent: true })
  )
  const head = new T.Mesh(
    new T.SphereGeometry(headR, 14, 12),
    new T.MeshBasicMaterial({ color: 0xff5a52, depthTest: false, transparent: true })
  )
  head.position.set(0, 0, stemH)
  const halo = new T.Mesh(
    new T.RingGeometry(headR * 1.15, headR * 1.6, 20),
    new T.MeshBasicMaterial({ color: 0x111111, side: T.DoubleSide, depthTest: false, transparent: true, opacity: 0.85 })
  )
  halo.position.set(0, 0, stemH)
  for (const o of [stem, head, halo]) o.renderOrder = 8
  pinGroup.add(stem, head, halo)

  const pos = new T.Vector3(...pt)
  if (S.mode === 2 && S.buildView === 'bed' && S.bedLayout?.offsets?.[partId]) {
    const off = S.bedLayout.offsets[partId]
    pos.applyQuaternion(printTurn(S.model.parts.find(p => p.id === partId))).add(new T.Vector3(off[0], off[1], off[2]))
  } else if (S.mode === 0 && S.explodeCurrent > 0.1) {
    const mesh = S.group?.children.find(c => c.name === partId)
    if (mesh?.userData?.split) pos.addScaledVector(mesh.userData.split, S.explodeCurrent / 75)
  }
  pinGroup.position.copy(pos)
  S.marks.add(pinGroup)
}

function addKeepOutBox(bounds, failing) {
  if (!Array.isArray(bounds) || bounds.length !== 2) return
  const box = new T.Box3(new T.Vector3(...bounds[0]), new T.Vector3(...bounds[1]))
  const sz = box.getSize(new T.Vector3())
  const geo = new T.BoxGeometry(sz.x, sz.y, sz.z)
  const fill = new T.Mesh(
    geo,
    new T.MeshBasicMaterial({
      color: failing ? 0xff6b5b : 0x58b89a,
      transparent: true,
      opacity: failing ? 0.24 : 0.08,
      depthWrite: false,
      depthTest: false,
    })
  )
  const rimMat = failing
    ? new T.LineBasicMaterial({ color: 0xffb4a2, depthTest: false, transparent: true, opacity: 0.95 })
    : new T.LineDashedMaterial({ color: 0x58b89a, depthTest: false, transparent: true, opacity: 0.45, dashSize: 2.5, gapSize: 1.5 })
  const rim = new T.LineSegments(new T.EdgesGeometry(geo), rimMat)
  if (!failing) rim.computeLineDistances()
  for (const o of [fill, rim]) {
    box.getCenter(o.position)
    o.renderOrder = 7
    S.marks.add(o)
  }
}

export function rebuildGeoSpecMarks() {
  if (!S.marks || S.measure) return
  dispose(S.marks)
  const r = S.checks.report
  const inBed = S.mode === 2 && S.buildView === 'bed'
  const exploded = S.mode === 0 && S.explodeCurrent > 0.5

  if (S.issue) {
    if (S.issue.point) addThinWallPin(S.issue.point, S.issue.parts?.[0])
    if (S.issue.zone && !inBed && !exploded) addKeepOutBox(S.issue.zone, true)
    invalidate()
    return
  }

  if (!S.showGeoSpecOverlay || !r) {
    invalidate()
    return
  }

  // Persistent overlay: show all thin-wall pins (coordinate-synced) + keep-out boxes
  for (const p of r.printability || []) {
    if (p.thinnestWallMm !== null && p.thinnestWallAt) {
      addThinWallPin(p.thinnestWallAt, p.id)
    }
  }
  if (!inBed && !exploded && S.mode === 0) {
    for (const z of r.keepOutChecks || []) {
      const failing = (z.violations || []).length > 0
      if (failing || S.showPassingKeepouts) addKeepOutBox(z.boundsMm, failing)
    }
  }
  invalidate()
}

export function showIssue(i) {
  const next = issueList()[i]
  const same = S.issue === next
  const top = S.side.scrollTop
  actions.reset?.()
  if (!same && next) {
    S.explosion = S.explodeCurrent = 0
    S.section = S.measure = false
    S.issue = next
    S.showGeoSpecOverlay = true
    ;(next.parts || []).forEach(id => S.hidden.delete(id))
    if (next.kind === 'keepOut') S.xrayEnclosure = true
    if (next.pose) {
      S.sweptJump = next.pose
      for (const [jid, val] of Object.entries(next.pose)) S.jointValues[jid] = val
      const firstJ = getJoints()[0]
      if (firstJ && firstJ.id in next.pose) S.angle = next.pose[firstJ.id]
      if (S.badge) {
        S.badge.innerHTML =
          'Viewing swept clash pose (' + esc(next.detail()) + ') · <button id="resetSweptPose" class="soft" style="min-height:20px;padding:1px 7px;margin-left:4px">Reset pose</button>'
        click('resetSweptPose', () => {
          resetJointValues()
          S.issue = null
          if (S.badge) S.badge.textContent = ''
          rebuildGeoSpecMarks()
          actions.refresh?.()
          actions.panel?.()
        })
      }
    } else {
      resetJointValues()
      if (next.kind === 'wall' && S.badge) S.badge.textContent = next.detail()
    }
    rebuildGeoSpecMarks()
  }
  actions.refresh?.()
  actions.bars?.()
  actions.panel?.()
  S.side.scrollTop = top
  $('[data-issue="' + i + '"]')?.focus({ preventScroll: true })
}

export function checksPanel() {
  const r = S.checks.report
  const n = issueList().length
  const pill =
    S.checks.state === 'loading'
      ? '<small>Checking…</small>'
      : S.checks.state === 'error'
        ? '<span class="pill-warn">✕ Did not run</span>'
        : r.passed
          ? r.pcbFactsStale
            ? '<span class="pill-amber">⚠ Passed · PCB stale</span>'
            : '<span class="pill-ok">✓ Passed</span>'
          : '<span class="pill-warn">✕ ' + plural(n, 'issue') + '</span>'

  let html = '<div class="row checkhead"><h3>Design checks</h3>' + pill + '</div>'
  if (S.modelStale) html += '<p>model.py changed on disk. These results are for the loaded version.</p>'
  if (r?.pcbFactsStale) {
    html += '<p><span class="pill-amber">⚠ Stale PCB</span> ' + esc(r.pcbFactsWarning || 'Run verify_pcb to refresh.') + '</p>'
  }
  if (S.checks.state === 'loading') html += '<p>Measuring overlaps, gaps, swept joints and walls. Large models can take several seconds.</p>'
  if (S.checks.state === 'error') html += '<p>' + esc(S.checks.message) + '</p><button id="recheck" class="soft">Try again</button>'

  if (r) {
    html += toggle('keepOverlay', 'Pin 3D overlay while editing', S.showGeoSpecOverlay)
    if ((r.keepOutChecks || []).length) {
      html += toggle('showPassingKo', 'Show passing keep-outs', S.showPassingKeepouts)
    }
    let i = 0
    const failing = S.checks.groups.filter(g => g.issues.length)
    const clear = S.checks.groups.filter(g => !g.issues.length)
    for (const g of [...failing, ...clear]) {
      html += '<div class="check"><div class="row"><b>' + esc(g.title) + '</b><small>' + esc(g.issues.length ? plural(g.issues.length, 'issue') : g.note()) + '</small></div>'
      for (const x of g.issues) {
        i = issueList().indexOf(x)
        html += '<button class="issue" data-issue="' + i + '" aria-pressed="' + (S.issue === x) + '"><b>' + esc(x.title) + '</b><small>' + esc(x.detail()) + '</small></button>'
      }
      html += '</div>'
    }
    const props = (r.printability || []).filter(p => p.needsSupports)
    html += '<div class="check"><div class="row"><b>Supports</b><small>' + esc(props.length ? 'Suggested for ' + props.map(p => p.name).join(', ') : 'None suggested') + '</small></div></div>'
    for (const p of (r.printability || []).filter(p => p.suggestedRotationDeg)) {
      html += '<p>' + esc(p.name + ' needs less support printed at ' + p.suggestedRotationDeg.join('°, ') + '°: overhang drops from ' + p.overhangPct + '% to ' + p.suggestedOverhangPct + '%. Set print_rotation in model.py.') + '</p>'
    }
    if ((r.ignoredPairs || []).length) {
      html += '<p>Not checked, ignored in rig.json: ' + esc(r.ignoredPairs.map(p => p.map(partName).join(' and ')).join(', ')) + '.</p>'
    }
    if (n > 0 || r.pcbFactsStale) {
      html += '<button id="copyChecksFix" class="soft menu">Copy fix prompt for agent</button>'
    }
    html += '<p>' + (n ? 'Select an issue to find it on the model. ' : '') + 'Walls are sampled, so a very small thin spot can be missed.</p>'
  }

  S.side.innerHTML = html
  bind('[data-issue]', 'issue', idx => showIssue(+idx))
  click('recheck', () => { loadChecks(); actions.panel?.() })
  if ($('#keepOverlay')) {
    $('#keepOverlay').onchange = e => {
      S.showGeoSpecOverlay = e.target.checked
      rebuildGeoSpecMarks()
      actions.refresh?.()
    }
  }
  if ($('#showPassingKo')) {
    $('#showPassingKo').onchange = e => {
      S.showPassingKeepouts = e.target.checked
      if (S.showPassingKeepouts) S.showGeoSpecOverlay = true
      rebuildGeoSpecMarks()
      actions.panel?.()
    }
  }
  click('copyChecksFix', () => {
    const items = issueList().map(x => '- ' + x.title + ' (' + x.detail() + ')').join('\n')
    const staleNote = r?.pcbFactsStale ? '\n- Refresh stale PCB via verify_pcb first.' : ''
    copyText(agentRequest('fix these GeoSpec findings') + '\n' + items + staleNote)
  })
}
