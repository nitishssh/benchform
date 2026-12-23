import { isLive, liveGrab, dragLive } from './reachy.js'
import * as T from 'three'
import { S, actions, $, btn, click, esc, icon, invalidate, tell, toggle } from './state.js'
import { computePartDeltas, getJoints } from './joints.js'
import { activeRig, applyStudy, clearProbe, inspectHit } from './workshop.js'
export { resetTrial, applyTrial, tryExtras, trialBar, trialSettings, playTrial, tickTrial, restartTrial, dismissGuide, moveTrial }
// Try it keeps simulation poses independent from the editable part transforms.
const freeHome=()=>[0,0,0,1,0,0,0]
let jointPose=[],freePose=freeHome(),clip=null,driveIndex=0,requestId=0,drag=null
let muted=true,soundContext,impactPlayed=false,guide=true,loopSweep=false
let freeMode=false
const joints=()=>freeMode?[]:getJoints()
const limit=(v,min,max)=>Math.max(min,Math.min(max,v))
const unitFor=j=>j.type==='slide'?' mm':'°'
const jointName=(j,v)=>v.toFixed(1)+unitFor(j)
const sweep=()=>!freeMode&&S.model.motion?.qpos?.length?{frames:S.model.motion.qpos,fps:S.model.motion.fps,sweep:true}:null
const duration=()=>clip?(clip.frames.length-1)*1000/clip.fps:0
function tone(f=440,seconds=.065){
 if(muted||!soundContext)return
 const osc=soundContext.createOscillator(),gain=soundContext.createGain(),t=soundContext.currentTime
 osc.type='sine';osc.frequency.setValueAtTime(f,t);osc.frequency.exponentialRampToValueAtTime(f*.56,t+seconds)
 gain.gain.setValueAtTime(.065,t);gain.gain.exponentialRampToValueAtTime(.0001,t+seconds)
 osc.connect(gain).connect(soundContext.destination);osc.start();osc.stop(t+seconds)
}
function cancelInteraction(){
 requestId++;S.start=null;finishGrab(null,true);S.controls.enabled=true
 S.canvas.style.cursor='';$('#rotateHint').hidden=true
}
function resetTrial(free=false){
 freeMode=free
 cancelInteraction();clip=sweep();S.elapsed=0;driveIndex=0;guide=true;impactPlayed=false
 jointPose=joints().map(j=>j.initial);freePose=freeHome();S.picked=null
}
function jointMatrices(){
 const values=Object.fromEntries(joints().map((j,i)=>[j.id,jointPose[i]]))
 const parts=computePartDeltas(joints(),values)
 const world=new Map(joints().map(j=>[j.id,parts.get(j.parts[0])]))
 return {world,parts}
}
function applyTrial(){
 if(S.mode!==1||activeRig())return
 const {parts}=jointMatrices(),[x,y,z,w,a,b,c]=freePose
 const rotation=new T.Quaternion(a,b,c,w)
 const shift=S.center.clone().sub(S.center.clone().applyQuaternion(rotation)).addScaledVector(new T.Vector3(x,y,z),S.span)
 for(const obj of S.group.children){
  const m=parts.get(obj.name)
  if(m)m.decompose(obj.position,obj.quaternion,obj.scale)
  else{obj.position.copy(shift);obj.quaternion.copy(rotation)}
 }
 const j=joints()[driveIndex]
 if($('#readout'))$('#readout').textContent=j?j.name+' · '+jointName(j,jointPose[driveIndex]):'Δz '+(z*S.span).toFixed(1)+' mm'
 if($('#time'))$('#time').textContent=(S.elapsed/1000).toFixed(2)+' / '+(duration()/1000).toFixed(2)+' s'
 if($('#scrub'))$('#scrub').value=S.elapsed
 joints().forEach((j,i)=>{
  const el=$('#drive'+i)
  if(el){el.value=jointPose[i];$('#value'+i).textContent=jointName(j,jointPose[i])}
 })
 invalidate()
}
function sampleTrial(ms){
 if(!clip)return
 S.elapsed=limit(ms,0,duration())
 const frame=S.elapsed*clip.fps/1000,i=Math.min(Math.floor(frame),clip.frames.length-1),a=clip.frames[i],b=clip.frames[i+1]||a
 const u=frame-i,lerp=(v,k)=>v+(b[k]-v)*u
 if(joints().length)jointPose=a.map((v,k)=>limit(lerp(v,k),...joints()[k].limits))
 else{
  const quat=r=>new T.Quaternion(r[4],r[5],r[6],r[3])
  const q=quat(a).slerp(quat(b),u)
  freePose=[...a.slice(0,3).map(lerp),q.w,q.x,q.y,q.z]
  if(!impactPlayed&&clip.impact!=null&&frame>=clip.impact){tone(155,.14);impactPlayed=true}
 }
 applyTrial()
}
function dismissGuide(){guide=false;$('#rotateHint').hidden=true}
async function runTrial(command){
 dismissGuide();S.start=null;const id=++requestId
 const body={free:freeMode,revision:S.model.versions.length,pose:joints().length?jointPose:freePose,...command}
 try{
  const res=await fetch('try',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
  const result=await res.json()
  if(id!==requestId)return
  if(!res.ok||!result.frames?.length)throw Error(result.error||'Restart the scene to continue.')
  clip=result;S.elapsed=0;impactPlayed=false;S.start=performance.now();tone(370);actions.bars();sampleTrial(0)
 }catch(e){if(id===requestId){tell(e.message,4500);actions.bars()}}
}
function moveTrial(direction){
 dismissGuide()
 if(activeRig()){
  S.checking=false;clearProbe();S.start=null
  const i=direction>0?30:direction<0?60:0
  S.elapsed=i*1000/S.study.fps;applyStudy(i);tone();actions.bars();return
 }
 if(joints().length){
  const target=jointPose.slice(),j=joints()[driveIndex]
  target[driveIndex]=direction===0?j.initial:j.limits[direction>0?1:0]
  runTrial({target})
 }else{
  if(!direction){freePose=freeHome();freePose[2]=.52;applyTrial()}
  runTrial({velocity:[-direction*2.8,0,0,0,-direction*1.6,0]})
 }
}
function restartTrial(){
 resetTrial(freeMode);S.spin=false;S.poseIndex=0;S.checking=false;clearProbe();guide=false
 if(activeRig())applyStudy(0)
 actions.refresh();actions.bars();actions.panel();tone(280)
}
function playTrial(){
 requestId++;dismissGuide()
 if(S.start!==null){S.start=null;actions.bars();return}
 if(!clip){if(!joints().length){moveTrial(0);return}clip=sweep()}
 if(!clip)return
 if(S.elapsed>=duration()){S.elapsed=0;impactPlayed=false}
 S.start=performance.now()-S.elapsed/S.runSpeed;sampleTrial(S.elapsed);tone();actions.bars()
}
function tickTrial(t){
 const ms=Math.max(0,t-S.start)*S.runSpeed
 if(ms>=duration()){
  if(clip.sweep&&loopSweep){S.start=t;sampleTrial(0);return}
  S.start=null;sampleTrial(duration())
  if(clip.fell){restartTrial();tell('Off the desk · returned to start')}
  else actions.bars()
 }else sampleTrial(ms)
}
function trialSettings(){
 const jointRows=joints().map((j,i)=>'<label class="jointControl"><span class="row"><span class="grow">'+esc(j.name)+'</span><b id="value'+i+'"></b></span><input type="range" id="drive'+i+'" min="'+j.limits[0]+'" max="'+j.limits[1]+'" step=".01" aria-label="'+esc(j.name)+'"><small>'+j.limits.join(' … ')+unitFor(j)+' · '+j.torque+(j.type==='slide'?' N':' N·m')+' limit</small></label>').join('')
 S.side.innerHTML='<small>MuJoCo · simulated</small><h3>'+(jointRows?'Joint controls':'Rigid body')+'</h3>'+jointRows+(jointRows?
  '<p>Drag a moving part to pose it. Use the arrows for a driven move. Joint limits and drive forces are modeled. Part contacts are excluded.</p><button class="white" id="sweep">Run '+(+(S.model.motion.qpos.length-1)/S.model.motion.fps)+' s sweep</button>'+toggle('loop','Loop sweep',loopSweep):
  '<p>Drag to lift, then release to drop or throw. The assembly moves as one convex body under gravity. Only the desktop has contact.</p>')+
  '<hr><h3>Workshop</h3>'+toggle('spin','Orbit camera',S.spin)+toggle('props','Desk accessories',S.showTools)+toggle('lamp','Task lamp',S.lampOn)+'<p>Drag the background to orbit. Use ← / → to move and R to restart.</p>'
 joints().forEach((j,i)=>{
  const input=$('#drive'+i)
  input.oninput=()=>{dismissGuide();requestId++;S.start=null;S.elapsed=0;clip=sweep();driveIndex=i;jointPose[i]=+input.value;actions.bars();applyTrial()}
 })
 click('sweep',()=>{requestId++;S.start=null;clip=sweep();S.elapsed=0;playTrial()})
 if($('#loop'))$('#loop').onchange=e=>loopSweep=e.target.checked
 applyTrial()
}
function trialBar(){
 if(getJoints().length){
  const source=$('#source')
  source.querySelector('small')?.remove()
  source.insertAdjacentHTML('beforeend','<select id="trialKind" aria-label="Physics mode"><option value="drive">Joint motion</option><option value="free">Free body</option></select>')
  $('#trialKind').value=freeMode?'free':'drive'
  $('#trialKind').onchange=e=>{
   resetTrial(e.target.value==='free');S.spin=false;S.selected=''
   actions.refresh();actions.bars();actions.panel()
  }
 }
 const j=joints()[driveIndex],hinge=j?.type==='hinge'
 const name=hinge?'Turn':j?'Slide':'Push'
 const choose=joints().length>1?'<select id="axisPick" aria-label="Active joint">'+joints().map((v,i)=>'<option value="'+i+'">'+esc(v.name)+'</option>').join('')+'</select>':''
 const label=S.start!==null?'Pause':clip?(S.elapsed&&S.elapsed<duration()?'Resume':'Play motion'):'Drop'
 $('#bottom').innerHTML='<div class="row playback">'+btn('restart','','Restart','','Restart')+btn('play',S.start!==null?'pause':'play',label)+
 '<input type="range" id="scrub" aria-label="Simulation time" min="0" max="'+duration()+'" step="1" '+(clip?'':'disabled')+'><span id="time"></span><select id="rate" aria-label="Speed">'+[.25,.5,1,2].map(n=>'<option value="'+n+'" '+(n===S.runSpeed?'selected':'')+'>'+n+'×</option>').join('')+'</select></div>'+
 '<div class="row lower">'+choose+'<span id="readout"></span>'+btn('left','',name+' left','','← '+name)+btn('homePose','',j?'Return to initial position':'Drop','',''+(j?'Home':'Drop'))+btn('right','',name+' right','',name+' →')+'</div>'
 if($('#axisPick')){$('#axisPick').value=driveIndex;$('#axisPick').onchange=e=>{driveIndex=+e.target.value;actions.bars()}}
 click('left',()=>moveTrial(j&&!hinge?-1:1));click('right',()=>moveTrial(j&&!hinge?1:-1));click('homePose',()=>moveTrial(0))
 click('restart',restartTrial);click('play',playTrial)
 $('#scrub').oninput=e=>{
  requestId++;S.start=null;dismissGuide();sampleTrial(+e.target.value)
  $('#play').innerHTML=icon('play');$('#play').setAttribute('aria-label','Play motion')
 }
 $('#rate').onchange=e=>{S.runSpeed=+e.target.value;if(S.start!==null)S.start=performance.now()-S.elapsed/S.runSpeed}
 applyTrial()
}
function tryExtras(){
 const mute=btn('mute',muted?'quiet':'sound',muted?'Unmute effects':'Mute effects','icon')
 $('#bottom .playback').insertAdjacentHTML('beforeend',mute)
 click('mute',()=>{
  if(!soundContext&&window.AudioContext)soundContext=new AudioContext()
  if(!soundContext){tell('Audio unavailable');return}
  muted=!muted;soundContext.resume();tone(600);actions.bars()
 })
 const hint=$('#rotateHint')
 S.stage.classList.toggle('recording',activeRig())
 hint.hidden=!guide||S.tool!==''||S.start!==null
 hint.textContent=activeRig()?'←  Turn left':joints().length?(joints()[driveIndex].type==='slide'?'Slide to limit  →':'←  Turn left'):'Lift & drop  ↓'
 hint.title=activeRig()?'Drag the robot sideways to scrub recorded poses':joints().length?'Drag a moving part to set its pose':'Drag the model to lift and release it'
 hint.onclick=()=>moveTrial(activeRig()||joints().length?1:0)
}

// Capture only movable surfaces. Empty S.canvas and fixed geometry still orbit.
function trialRay(e){
 const r=S.canvas.getBoundingClientRect()
 S.ray.setFromCamera({x:2*(e.clientX-r.left)/r.width-1,y:1-2*(e.clientY-r.top)/r.height},S.camera)
 return S.ray.ray
}
function grabPart(e){
 if(S.mode!==1||S.checking||drag||!e.isPrimary||e.button!==0||S.busy)return
 trialRay(e)
 const objs=activeRig()?S.study.parts.map(p=>p.object):S.group.children
 const hit=S.ray.intersectObjects(objs.filter(o=>o.visible),false)[0]
 if(!hit)return
 const i=joints().findIndex(j=>j.parts.includes(hit.object.name))
 if(!activeRig()&&joints().length&&i<0)return
 const d={id:e.pointerId,x:e.clientX,y:e.clientY,frame:S.poseIndex,home:freePose.slice(),time:performance.now(),velocity:[0,0,0,0,0,0],moved:false}
 if(isLive()){d.live=liveGrab(hit);if(!d.live)return}
 if(!activeRig()&&joints().length){
  const j=joints()[i],parent=jointMatrices().world.get(j.parent)||new T.Matrix4()
  d.axis=new T.Vector3(...j.axis).transformDirection(parent)
  d.pivot=new T.Vector3(...j.pivotMm).applyMatrix4(parent)
  d.plane=new T.Plane().setFromNormalAndCoplanarPoint(d.axis,d.pivot)
  d.arm=hit.point.clone().sub(d.pivot).projectOnPlane(d.axis)
  d.index=i;d.initial=jointPose[i];d.slide=j.type==='slide'
 }
 drag=d;S.controls.enabled=false;S.spin=false;S.camTween=null;S.dampingTicks=0;S.down=null
 S.canvas.setPointerCapture(e.pointerId);S.canvas.style.cursor='grabbing';e.stopImmediatePropagation()
}
function moveGrab(e){
 const d=drag
 if(!d||e.pointerId!==d.id)return
 e.stopImmediatePropagation()
 const dx=e.clientX-d.x,dy=e.clientY-d.y
 if(!d.moved&&Math.hypot(dx,dy)<4)return
 if(!d.moved){
  d.moved=true;requestId++;S.start=null;dismissGuide();clearProbe()
  if(!activeRig()){driveIndex=d.index??0;clip=sweep();S.elapsed=0}
  actions.bars()
 }
 const scale=(S.camera.top-S.camera.bottom)/S.camera.zoom/S.canvas.clientHeight
 if(isLive()&&d.live){dragLive(d.live,dx*scale/S.span,dy*scale/S.span,e.shiftKey);return}
 if(activeRig()){
  const frame=limit(d.frame+dx*scale/S.span*65,0,S.study.frames-1)
  S.elapsed=frame*1000/S.study.fps;applyStudy(frame);return
 }
 const right=new T.Vector3().setFromMatrixColumn(S.camera.matrixWorld,0)
 const upV=new T.Vector3().setFromMatrixColumn(S.camera.matrixWorld,1)
 const delta=right.multiplyScalar(dx*scale).addScaledVector(upV,-dy*scale)
 if(d.index!=null){
  const j=joints()[d.index],r=trialRay(e)
  let offset=dx*scale/S.span*120
  if(d.slide){
   const projection=1-r.direction.dot(d.axis)**2
   offset=projection>.03?delta.dot(d.axis)/projection:-dy*scale
  }else if(Math.abs(r.direction.dot(d.axis))>.1&&d.arm.length()>S.span*.015){
   const hit=r.intersectPlane(d.plane,new T.Vector3())
   if(hit){
    const arm=hit.sub(d.pivot)
    offset=T.MathUtils.radToDeg(Math.atan2(d.axis.dot(d.arm.clone().cross(arm)),d.arm.dot(arm)))
   }
  }
  jointPose[d.index]=limit(d.initial+offset,...j.limits)
 }else{
  delta.divideScalar(S.span)
  const now=performance.now(),dt=Math.max(.016,(now-d.time)/1000)
  const next=[limit(d.home[0]+delta.x,-1.3,1.3),limit(d.home[1]+delta.y,-.56,.56),limit(d.home[2]+Math.max(delta.z,-dy*scale/S.span*.55),d.home[2],1.1)]
  for(let k=0;k<3;k++){d.velocity[k]=limit((next[k]-freePose[k])/dt,-3,3);freePose[k]=next[k]}
  d.time=now
 }
 applyTrial()
}
function finishGrab(e,cancel=false){
 const d=drag
 if(!d||(e&&e.pointerId!==d.id))return
 drag=null;S.controls.enabled=true;S.canvas.style.cursor=''
 if(S.canvas.hasPointerCapture(d.id))S.canvas.releasePointerCapture(d.id)
 e?.stopImmediatePropagation()
 if(cancel)return
 if(!d.moved){
  if(activeRig())inspectHit(e)
  else if(d.index!=null){driveIndex=d.index;actions.bars();if(S.tool!=='rotate')actions.openTool('rotate')}
  else moveTrial(0)
 }else if(!activeRig()&&d.index==null){
  if(performance.now()-d.time>120)d.velocity.fill(0)
  runTrial({velocity:d.velocity})
 }else tone(280)
}
// Keep pointer feedback cheap for large recorded assemblies.
let hoverAt=0
function hoverPart(e){
 if(S.mode!==1||drag||e.buttons||e.pointerType!=='mouse'||S.busy)return
 if(S.checking){S.canvas.style.cursor='crosshair';return}
 if(performance.now()-hoverAt<55)return
 hoverAt=performance.now()
 trialRay(e)
 const objs=activeRig()?S.study.parts.map(p=>p.object):S.group.children
 const hit=S.ray.intersectObjects(objs.filter(o=>o.visible),false)[0]
 const movable=hit&&(isLive()?!hit.object.name.startsWith('Fixed'):activeRig()||!joints().length||joints().some(j=>j.parts.includes(hit.object.name)))
 S.canvas.style.cursor=movable?'grab':''
}
export function initTrial(){
S.canvas.addEventListener('pointermove',hoverPart)
S.canvas.addEventListener('pointerdown',grabPart,true)
S.canvas.addEventListener('pointermove',moveGrab,true)
S.canvas.addEventListener('pointerup',finishGrab,true)
for(const type of ['pointercancel','lostpointercapture'])S.canvas.addEventListener(type,e=>finishGrab(e,true),true)
window.addEventListener('blur',()=>finishGrab(null,true))

}
