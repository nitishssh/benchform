import * as T from 'three'
import { S, actions, $, click, bind, esc, invalidate, tell } from './state.js'
import { activeRig, clearProbe, lightDesk } from './workshop.js'

const zero = () => Array(7).fill(0)
const names = ['Body turn','Head roll','Head pitch','Head yaw','Forward','Side','Lift']
const limits = [20,16,16,24,12,12,14]
const neutral = [0,-1.027,1.027,-1.027,1.027,-1.027,1.027]
let live = true, tab = 0, slack = .5, stiffness = .25, selectedCable = '', frozen = false
let state, target = zero(), motorGoal, running = false, generation = 0, change = 0, fault = '', marker
const clamp = (x,l) => Math.max(-l,Math.min(l,x))
export const isLive = () => activeRig() && S.model.hasReachy && live
const setText = (sel,v) => { const el=$(sel); if(el) el.textContent=v }
const fmt = v => Math.abs(v)<.05?'0.0':v.toFixed(1)
const link = name => {
 const k=name.split(' ')[0]
 if(k==='Shell'||k==='Body') return 'Body'
 return k==='Fixed'||k==='Head'?k:k+name.slice(-1)
}
const node = new T.Object3D(), dir = new T.Vector3(), a = new T.Vector3(), b = new T.Vector3(), y = new T.Vector3(0,1,0)
export function paintLive(){
 if(!isLive()) return
 const hit=state?.contacts[0]
 const involved=new Set(state?.contacts.flatMap(h=>[h.a,h.b])||[])
 for(const p of S.study.parts){
  const obj=p.object
  obj.visible=!(S.inside&&p.outer)
  if(state) obj.matrix.fromArray(state.transforms[link(p.name)]).transpose()
  else obj.matrix.identity()
  obj.matrixWorldNeedsUpdate=true
  obj.material.emissive.set(involved.has(p.name)?0xa72a13:S.picked===p?0x644022:0)
 }
 if(!marker){
  marker=new T.Mesh(new T.SphereGeometry(2.8,20,12),new T.MeshBasicMaterial({color:0xff6848,transparent:true,depthTest:false}))
  marker.renderOrder=12
  S.rig.add(marker)
 }
 marker.visible=!!hit
 if(hit) marker.position.fromArray(hit.point)
 S.wireGroup.visible=S.leadsOn
 if(S.leadsOn&&state) S.study.wires.forEach((w,index)=>{
  const data=state.wires[index], v=data.points
  const focus=w.name===selectedCable, blocked=involved.has(w.name)
  const mat=w.obj.material
  mat.emissive.set(blocked?0xe02d0c:focus?0xb86a16:0)
  mat.depthTest=!focus; w.obj.renderOrder=focus?10:0
  for(let i=0;i<w.n-1;i++){
   a.fromArray(v,i*3); b.fromArray(v,i*3+3)
   dir.subVectors(b,a)
   node.position.lerpVectors(a,b,.5)
   node.scale.set(focus?1.25:1,dir.length()+.2,focus?1.25:1)
   node.quaternion.setFromUnitVectors(y,dir.normalize())
   node.updateMatrix();w.obj.setMatrixAt(i,node.matrix)
  }
  w.obj.instanceMatrix.needsUpdate=true
 })
 sync()
 invalidate()
}

function sync(){
 const hit=state?.contacts[0], pose=state?.pose||zero()
 const status=$('#liveStatus')
 S.stage.setAttribute('aria-busy',String(running))
 const report=$('#contactReport')
 if(report){
  report.hidden=!hit
  report.innerHTML=hit?state.contacts.map(c=>'<div><b>'+esc(c.a)+' / '+esc(c.b)+'</b><br>'+c.point.map(x=>x.toFixed(1)).join(' · ')+' mm</div>').join(''):''
 }
 if(!status)return
 status.className=hit||fault?'stop':!state?'wait':''
 status.textContent=fault||(hit?'Stopped · '+hit.a+' / '+hit.b:!state?'Building contact meshes…':frozen?'Paused':running?'Solving motion':'No contact at pose')
 const peak=state?.wires.reduce((a,b)=>a.tension>b.tension?a:b)
 setText('#peakLoad',peak?.tension?peak.name+' · '+peak.tension.toFixed(2)+' N':'0.00 N')
 setText('#reachRead','Body '+fmt(pose[0])+'°   ·   Head R '+fmt(pose[1])+'°  P '+fmt(pose[2])+'°  Y '+fmt(pose[3])+'°')
 for(let i=0;i<7;i++){
  const el=$('#axis'+i)
  if(!el)continue
  const x=tab===0?pose[i]:state?.motors[i]??neutral[i]
  const unit=tab===0&&i>=4?' mm':'°'
  if(document.activeElement!==el||!running)el.value=tab===0?target[i]:motorGoal?.[i]??x
  el.style.setProperty('--level',((+el.value-Number(el.min))/(Number(el.max)-Number(el.min))*100)+'%')
  setText('#actual'+i,fmt(x)+unit)
  if(tab===1)setText('#effort'+i,((state?.torque[i]||0)*1000).toFixed(1)+' mN·m')
 }
 state?.wires.forEach((wire,i)=>{
  setText('#load'+i,wire.tension.toFixed(3)+' N')
  const meter=$('#meter'+i)
  if(meter)meter.style.width=Math.min(100,wire.tension*50)+'%'
  if(wire.name===selectedCable)setText('#wireDetail',wire.name+'   ·   '+wire.length.toFixed(1)+' mm routed   /   '+wire.rest.toFixed(1)+' mm rest')
 })
}
async function advance(){
 if(!isLive()||frozen||running)return
 running=true;fault='';sync()
 const id=generation
 try{
  for(let steps=0;steps<120;steps++){
   if(id!==generation||!isLive()||frozen)return
   const version=change, t=performance.now()
   const res=await fetch('reachy',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({pose:state?.pose||zero(),velocity:state?.velocity||zero(),target,motors:motorGoal,slack,stiffness})})
   const data=await res.json()
   if(id!==generation||!isLive()||frozen)return
   if(!res.ok){
    if(version!==change)continue
    fault=data.error||'Motion unavailable'; target=state?.pose.slice()||zero();motorGoal=undefined;return
   }
   state=data
   if(motorGoal&&version===change)target=data.target.slice()
   paintLive()
   if(data.done&&version===change){
    if(data.contacts.length){target=data.pose.slice();motorGoal=undefined;if(S.inside===false&&S.leadsOn){S.inside=true;actions.bars();paintLive()}}
    return
   }
   await new Promise(done=>setTimeout(done,Math.max(0,40-(performance.now()-t))))
   if(version!==change)steps=0
  }
  fault='Motion did not settle'
 }catch(err){if(id===generation)fault=err.message}
 finally{if(id===generation){running=false;sync()}}
}
function requestPose(q,motors){
 if(!isLive())return
 const resetCheck=S.checking
 S.checking=false;clearProbe();S.picked=null;frozen=false
 if(resetCheck)actions.bars()
 target=q.map((x,i)=>clamp(x,limits[i]));motorGoal=motors;change++
 setText('#hold','Pause')
 advance();sync()
}
export function stopLive(){
 generation++;running=false;S.stage.removeAttribute('aria-busy')
 if(marker)marker.visible=false
 for(const w of S.study?.wires||[]){
  w.obj.material.depthTest=true;w.obj.material.emissive.set(0);w.obj.renderOrder=0
 }
}
export function homeLive(){
 stopLive();state=null;fault='';target=zero();motorGoal=undefined
 frozen=false;S.picked=null;S.checking=false;clearProbe();actions.bars()
 setText('#hold','Pause');paintLive();advance()
}
export function enterLive(){
 if(!isLive())return
 tab=0;selectedCable='';S.start=null;S.inside=false;S.leadsOn=true;S.tool=innerWidth>810?'rotate':'';S.deskView=1
 S.checking=false;clearProbe();S.picked=null
 actions.fit();actions.bars();actions.panel();homeLive()
}
function switchStudy(toLive){
 stopLive();actions.resetTrial();live=toLive;S.start=null;S.elapsed=0;S.poseIndex=0;S.checking=false;S.picked=null;clearProbe()
 if(isLive())enterLive()
 else {S.inside=false;S.leadsOn=false;S.tool='';S.deskView=0;actions.refresh();actions.fit();actions.bars();actions.panel()}
}
export function liveKey(code){
 if(code==='KeyR')homeLive()
 else if(code==='Space')$('#hold')?.click()
 else if(code==='ArrowLeft'||code==='ArrowRight'){
  const q=target.slice();q[0]+=code==='ArrowLeft'?2:-2;requestPose(q)
 }
}
export function liveGrab(hit){
 const name=hit.object.name
 if(name.startsWith('Fixed'))return null
 const m=name.match(/^(?:Rod|Lower|Upper|Horn|Ball|Pin) (\d)$/)
 return {name,part:link(name),axis:m?Number(m[1])+1:0,pose:state?.pose.slice()||zero(),motors:state?.motors.slice()||neutral.slice()}
}
export function dragLive(d,dx,dy,shift){
 if(d.axis){
  const motors=d.motors.slice()
  motors[d.axis]+=clamp(-dy*32,14)
  requestPose(d.pose,motors)
 }else{
  const q=d.pose.slice()
  if(d.part==='Head'){
   q[shift?1:3]+=dx*36
   q[shift?6:2]-=dy*32
  }else q[0]+=dx*38
  requestPose(q)
 }
}
export function liveBar(){
 S.stage.classList.toggle('liveRig',!!isLive())
 if(!activeRig()||!S.model.hasReachy)return
 $('#source small')?.remove()
 $('#source').insertAdjacentHTML('beforeend','<div id="modes"><button id="liveMode">Live</button><button id="replayMode">Replay</button></div>')
 $('#liveMode').setAttribute('aria-pressed',String(live));$('#replayMode').setAttribute('aria-pressed',String(!live))
 click('liveMode',()=>{if(!live)switchStudy(true)})
 click('replayMode',()=>{if(live)switchStudy(false)})
 if(!live)return
 $('#rotateHint').hidden=true
 $('#bottom').innerHTML=`<div class="liveInfo"><b id="liveStatus" role="status"></b><button id="peakLoad" title="Highest estimated cable tension"></button></div>
 <small id="reachRead"></small><div class="liveButtons"><button id="restart">Home</button><button id="hold">${frozen?'Resume':'Pause'}</button><i></i>
 <button id="cutaway" aria-pressed="${S.inside}">Cutaway</button><button id="leadView" aria-pressed="${S.leadsOn}">Cables</button><button id="probe" aria-pressed="${S.checking}">Measure</button></div>`
 click('restart',homeLive)
 click('hold',()=>{frozen=!frozen;stopLive();if(!frozen)advance();actions.bars();paintLive()})
 click('peakLoad',()=>{tab=2;S.tool='rotate';actions.bars();actions.panel()})
 click('cutaway',()=>{S.inside=!S.inside;S.picked=null;clearProbe();actions.bars();paintLive()})
 click('leadView',()=>{S.leadsOn=!S.leadsOn;actions.bars();paintLive()})
 click('probe',()=>{
  S.checking=!S.checking;clearProbe()
  if(S.checking){frozen=true;stopLive();S.badge.textContent='Select two points on the robot'}
  actions.bars();paintLive()
 })
 sync()
}
function range(id,label,lo,hi,val,step='.1'){
 return `<label class="reachSlider"><span>${label}</span><output id="actual${id}"></output>
 <input type="range" aria-label="${label}" id="axis${id}" min="${lo}" max="${hi}" value="${val}" step="${step}"></label>`
}
export function livePanel(){
 const tabs=['Pose','Motors','Cables']
 S.side.innerHTML=`<div class="liveTitle"><strong>Reachy</strong><small>REV J</small><button id="closeLive" aria-label="Close motion panel">×</button></div>
 <div class="liveTabs">${tabs.map((s,i)=>`<button data-live="${i}" aria-pressed="${tab===i}">${s}</button>`).join('')}</div>
 <div id="contactReport" hidden></div><div id="liveDetail"></div>`
 const detail=$('#liveDetail')
 click('closeLive',()=>actions.openTool('rotate'))
 bind('[data-live]','live',s=>{tab=+s;selectedCable='';livePanel();paintLive()})
 if(tab<2){
  detail.innerHTML=names.map((name,i)=>{
   const lim=tab&&i?30:limits[i]
   return (i===1||(!tab&&i===4)?'<hr>':'')+
    range(i,tab&&i?'M'+(i-1):name,-lim,lim,tab?state?.motors[i]??neutral[i]:target[i])+
    (tab?`<small id="effort${i}"></small>`:'')
  }).join('')+(tab?'<p>Signed cable load at each drive. Drag a horn or rod vertically in Cutaway. Infeasible poses stop the move.</p>':
    '<p>Drag the head to turn and nod. Shift-drag to roll and lift. Drag the body to turn the base.</p>')
  names.forEach((_,i)=>$('#axis'+i).oninput=e=>{
   if(tab===0){const q=target.slice();q[i]=+e.target.value;requestPose(q)}
   else {const m=(motorGoal||state?.motors||neutral).slice();m[i]=+e.target.value;requestPose(target,m)}
  })
 }else{
  detail.innerHTML='<div class="wireList">'+S.study.wires.map((w,i)=>
    `<button data-wire="${i}" aria-pressed="${w.name===selectedCable}"><span>${esc(w.name)}</span><span class="track"><i id="meter${i}"></i></span><b id="load${i}"></b></button>`).join('')+
   '</div><small id="wireDetail">Select a lead to trace its path · bars to 2 N</small><hr>'+
   range(7,'Added slack',0,6,slack)+range(8,'Axial stiffness',0,2,stiffness,'.05')+
   '<p>Assumed spring properties for all nine leads. Only stretched leads pull. Forces are estimates.</p>'
  bind('[data-wire]','wire',v=>{const name=S.study.wires[+v].name;selectedCable=selectedCable===name?'':name;S.leadsOn=true;S.inside=true;livePanel();actions.bars();paintLive()})
  const tune=()=>{
   $('#axis7').style.setProperty('--level',slack/6*100+'%')
   $('#axis8').style.setProperty('--level',stiffness/2*100+'%')
   setText('#actual7',slack.toFixed(1)+' mm');setText('#actual8',stiffness.toFixed(2)+' N/mm')}
  $('#axis7').oninput=e=>{slack=+e.target.value;tune();requestPose(target,motorGoal)}
  $('#axis8').oninput=e=>{stiffness=+e.target.value;tune();requestPose(target,motorGoal)}
  tune()
 }
 detail.insertAdjacentHTML('beforeend','<details><summary>Workshop</summary><label><input id="props" type="checkbox"> Desk accessories</label><label><input id="lamp" type="checkbox"> Task lamp</label><p>Simulation only · no hardware connected</p></details>')
 $('#props').checked=S.showTools;$('#lamp').checked=S.lampOn
 $('#props').onchange=e=>{S.showTools=e.target.checked;lightDesk()}
 $('#lamp').onchange=e=>{S.lampOn=e.target.checked;lightDesk()}
 sync()
}
