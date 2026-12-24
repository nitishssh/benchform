import { S, $, actions, click, esc, line, plural, tell } from './state.js'

let brief = null // from the status poll: null while the project has no goal
let shown = ''   // the state on screen, so that a poll does not redraw under the pointer
let timer = 0

const post = body => fetch('lab', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })

export function paintLab(next) {
  if (next !== undefined) brief = next
  const b = $('#lab')
  if (!b) return
  b.hidden = !brief
  b.className = (brief?.needsUser ? 'needs' : '') + (S.tool === 'lab' ? ' on' : '')
  b.setAttribute('aria-expanded', String(S.tool === 'lab'))
  b.setAttribute('aria-label', brief?.needsUser ? 'Lab: something needs you' : brief?.working ? 'Lab: measuring designs' : 'Lab')
  b.querySelector('.word').textContent = brief?.needsUser ? 'Lab needs you' : brief?.working ? 'Lab working' : 'Lab'
}

export function openLab() {
  if (!S.model || S.busy) return
  if (S.mode) { actions.switchMode?.(0); S.tool = '' }
  actions.openTool?.('lab')
}

export function labPanel() {
  S.side.innerHTML = '<div class="row checkhead"><h3>Lab</h3><small>Loading…</small></div>'
  shown = ''
  poll()
}

async function poll() {
  clearTimeout(timer)
  if (S.tool !== 'lab') return
  if (document.visibilityState === 'visible' && !S.busy) {
    try {
      const r = await fetch('lab'), data = await r.json()
      if (!r.ok) throw Error(data.error)
      if (S.tool === 'lab' && JSON.stringify(data) !== shown) draw(data)
    } catch (e) { if (S.tool === 'lab' && !shown) S.side.innerHTML = '<h3>Lab</h3><p>' + esc(e.message) + '</p>' }
  }
  timer = setTimeout(poll, 2000)
}

async function act(body, done) {
  if (S.busy) return
  S.busy = true; S.side.inert = true
  try {
    const r = await post(body), data = await r.json()
    if (!r.ok) throw Error(data.error)
    done(data)
  } catch (e) { tell(e.message, 5500) }
  finally { S.busy = false; S.side.inert = false; poll() }
}

function draw(d) {
  shown = JSON.stringify(d)
  const working = d.approved && d.studies.some(s => !s.ended)
  const pill = working ? '<span class="pill-ok">' + (d.running ? 'Measuring ' + d.running : 'Starting') + '</span>'
    : d.goal.length && !d.approved ? '<span class="pill-amber">Not approved</span>' : '<small>Idle</small>'
  let html = '<div class="row checkhead"><h3>Lab</h3>' + pill + '</div>'
  if (d.problem) html += '<p><span class="pill-warn">Problem</span> ' + esc(d.problem) + '</p>'
  if (d.goal.length) {
    html += '<details id="labgoal" ' + (d.approved ? '' : 'open') + '><summary><b>Goal: ' + esc(d.title) + '</b></summary>' + d.goal.map(([a, b]) => line(a, b)).join('') +
      '<p>All checks in rig.json have to pass as well.</p></details>'
    if (!d.approved) html += '<p>The agent may try designs within these bounds. Your own design stays as it is until you choose another one here.</p><button class="white" id="labApprove" ' + (d.canApprove ? '' : 'disabled') + '>Approve this goal</button>'
  }
  if (d.report.length && (d.designs || d.approved)) {
    html += '<hr>' + d.report.map(([a, b]) => '<div class="check"><div class="row"><b class="wrap">' + esc(a) + '</b></div>' + (b ? '<p>' + esc(b) + '</p>' : '') + '</div>').join('')
  }
  if (d.slicerNote) html += '<p>OrcaSlicer could not slice the starting design, so filament and time are rough estimates.</p>'
  if (d.winner?.confirmed && !working) {
    html += d.winner.used ? '<p>You use ' + esc(d.winner.id) + ' now.</p>'
      : '<button class="white" id="labUse">Use design ' + esc(d.winner.id) + '</button><p>' +
        (d.winner.model ? 'It has a new shape. Your model file is kept under another name.' : 'It becomes a new version. Version history has the old one.') + '</p>'
  }
  if (d.studies.length) {
    html += '<hr><p>' + esc(d.designs + ' of ' + d.budget + ' designs used') + '</p>' + d.studies.map(s =>
      '<details class="check"><summary><b>' + esc(s.id) + '</b> <small>' + esc(plural(s.designs, 'design') + ', ' + s.kept + ' kept' + (s.ended ? '' : ' · open')) + '</small></summary><p>' + esc(s.reason) + '</p><p>Expected: ' + esc(s.prediction) + '</p>' + (s.ended ? '<p>Ended: ' + esc(s.ended) + '.</p>' : '') + '</details>').join('')
  }
  if (working) html += '<p>It goes on when you close this page. It stops when the computer is off, and continues when the studio or your agent starts again.</p><button class="soft" id="labStop">Stop the lab</button>'
  const top = S.side.scrollTop
  S.side.innerHTML = html
  S.side.scrollTop = top
  click('labApprove', () => act({ action: 'approve', approval: d.approval }, next => { draw(next); tell('Goal approved') }))
  click('labStop', () => act({ action: 'stop' }, next => { draw(next); tell('Lab stopped. Approve the goal again to go on.') }))
  click('labUse', () => act({ action: 'use', design: d.winner.id, revision: S.model.versions.length }, data => {
    S.model = data; S.draft = null; actions.draw?.(); tell('Now using ' + d.winner.id + ' · v' + data.versions.length)
  }))
}
