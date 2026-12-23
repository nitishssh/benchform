import * as T from 'three'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],stage=$('#stage'),side=$('#side'),popup=$('#popup'),badge=$('#badge')
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const paths={
 cube:'M12 2 21 7v10l-9 5-9-5V7Z M3 7l9 5 9-5M12 12v10',
 hand:'M9 12V5a1.6 1.6 0 0 1 3.2 0v6-2a1.5 1.5 0 0 1 3 0v2a1.5 1.5 0 0 1 3 0v1a1.5 1.5 0 0 1 3 0v4q0 3-3 6M10 22l-6-8q-1-3 2-2l3 3M5 7a6 6 0 1 1 12-2',
 wrench:'M14 3a6 6 0 0 0-6 8L2 17a3 3 0 0 0 5 4l6-7a6 6 0 0 0 8-7l-4 4-4-1-1-4 4-4Z',
 plus:'M3 12h18 M12 3v18',down:'M6 9l6 6 6-6',
 comment:'M3 21l1-5a10 10 0 1 1 4 4Z',share:'M12 16V2M6 8l6-6 6 6 M3 14v5q0 2 2 2h14q2 0 2-2v-5',
 change:'M13 20a9 9 0 0 1-6-1l-5 1 1-5A9 9 0 1 1 20 9 M19.5 19.5l3 3 M20 16a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 pointer:'M4 3 21 10 13 13 10 21Z',measure:'M2 16 16 2l6 6L8 22Z M6 12l3 3 M10 8l2 2 M14 4l3 3',
 edit:'M3 3h5v5H3zM16 3h5v5h-5zM3 16h5v5H3zM16 16h5v5h-5zM8 5h8M5 8v8M19 8v8M8 19h8',
 explode:'M4 7 12 3l8 4-8 4Z M4 12l8 4 8-4 M4 16l8 5 8-5 M12 16v5',
 section:'M4 7 12 3l8 4v10l-8 4-8-4Z M16 1 8 23',
 display:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 2c8 2 8 18 0 20',
 eye:'M2 12Q12 -3 22 12 12 27 2 12Z M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 off:'M3 3 21 21 M3 9l-1 3q7 10 15 6 M8 6q8-4 14 6l-2 3',
 list:'M9 5h13M9 12h13M9 19h13M2 4h2v3M2 11h3l-3 3h3M2 18h3v3H2',
 rotate:'M5 14a7 7 0 1 1 12 2M5 11c-9 7-1 11 10 4S22 6 20 6M3 14l1 4 4-1',
 check:'M3 12l6 6L21 5',shield:'M12 2 20 5v6q0 7-8 11-8-4-8-11V5Z M8.5 12l2.5 2.5 4.5-5',fit:'M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6',
 play:'M6 3 21 12 6 21Z',pause:'M8 4v16M16 4v16',
 reload:'M21 12a9 9 0 1 1-2.64-6.36L21 8 M21 3v5h-5',
 printer:'M6 9V3h12v6 M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2 M6 14h12v7H6z',
 layers:'M12 2 2 7l10 5 10-5-10-5Z M2 12l10 5 10-5 M2 17l10 5 10-5',
 prev:'M15 18l-6-6 6-6',next:'M9 18l6-6-6-6'
}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
all('[data-i]').forEach(b=>b.insertAdjacentHTML('afterbegin',icon(b.dataset.i)))
const btn=(id,k,title,cls='icon',label='')=>'<button class="'+cls+'" id="'+id+'" aria-label="'+esc(title)+'">'+(k?icon(k):'')+esc(label)+'</button>'
const line=(a,b)=>'<div class="line"><span>'+esc(a)+'</span><b>'+esc(b)+'</b></div>'
const tabs=(key,opts,value)=>'<div class="segments">'+opts.map((v,i)=>'<button data-'+key+'="'+i+'" class="'+(i===value?'on':'')+'">'+v+'</button>').join('')+'</div>'
const toggle=(id,title,checked)=>'<label class="field">'+title+'<input type="checkbox" id="'+id+'" '+(checked?'checked':'')+'></label>'
let timeout,hover
function tell(msg,ms=2700){clearTimeout(timeout);$('#notice').textContent=msg;if(ms)timeout=setTimeout(()=>$('#notice').textContent='',ms)}
document.addEventListener('pointerover',e=>{
 clearTimeout(hover);const t=$('#tip');t.hidden=true;let b=e.target.closest('button[aria-label]');if(!b||b.textContent.trim()===b.ariaLabel)return
 hover=setTimeout(()=>{if(!b.matches(':hover'))return;t.textContent=b.getAttribute('aria-label');t.hidden=false;let r=b.getBoundingClientRect();t.style.left=Math.max(4,Math.min(innerWidth-t.offsetWidth-4,r.left+r.width/2-t.offsetWidth/2))+'px';t.style.top=(r.bottom>innerHeight-128?r.top-33:r.bottom+6)+'px'},520)
})
const renderer=new T.WebGLRenderer({antialias:true,alpha:true}),canvas=renderer.domElement
stage.prepend(canvas);renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.localClippingEnabled=true
const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.01,1e5),group=new T.Group(),marks=new T.Group()
camera.up.set(0,0,1)
const controls=new OrbitControls(camera,canvas),sun=new T.DirectionalLight(0xfff9f6,1.74)
controls.enableDamping=true;controls.dampingFactor=.085
sun.position.set(-2,-3,6);scene.add(group,marks,sun,new T.HemisphereLight(0xffffff,0xe4e4ee,1.84))
const cut=new T.Plane(),ray=new T.Raycaster(),hidden=new Set(),expanded=new Set(),thumbCache=new Map()
let model,mode=0,span=100,center=new T.Vector3(),bounds,start=null,angle=0,selected='',down,points=[],busy=false,grid,tool='',float='',measure=false,explosion=0,explodeCurrent=0,section=false,axis=0,flip=1,plane=0,transparent=false,edges=true,style=0,spacing=-1,unit=0,up=2,draft=null,pending=true,views=[],notes=[],spin=false,stamp=0,keep=false,modelStale=false,camTween=null,cameraReady=false,checks={state:'loading'},issue=null,dampingTicks=0
const invalidate=()=>pending=true
controls.addEventListener('start',()=>{camTween=null;dampingTicks=48;invalidate()})
controls.addEventListener('change',()=>{if(!camTween)dampingTicks=Math.max(dampingTicks,32);invalidate()})
controls.addEventListener('end',()=>{if(model)bars()});canvas.addEventListener('webglcontextrestored',invalidate)
canvas.addEventListener('wheel',()=>{camTween=null},{passive:true})
const easeOutCubic=t=>1-Math.pow(1-t,3)
const easeInOutQuart=t=>t<.5?8*t*t*t*t:1-Math.pow(-2*t+2,4)/2
function animateCamera(toPos,toTarget,toZoom=1,duration=420){
 if(!cameraReady||duration<=0){
  camTween=null;camera.position.copy(toPos);controls.target.copy(toTarget);camera.zoom=toZoom
  cameraReady=true;frame();controls.update();return
 }
 camTween={t0:performance.now(),dur:duration,p0:camera.position.clone(),p1:toPos.clone(),tA:controls.target.clone(),tB:toTarget.clone(),z0:camera.zoom,z1:toZoom}
 frame();invalidate()
}
const floor=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShadowMaterial({opacity:.28}))
floor.receiveShadow=true;scene.add(floor,sun.target);renderer.shadowMap.type=T.PCFShadowMap;sun.shadow.radius=2.3;sun.castShadow=true;sun.shadow.mapSize.set(2048,2048)
function gridStep(){return Math.pow(10,Math.floor(Math.log10(span/12)))*([1,2,5,10].find(k=>k>=span/17/Math.pow(10,Math.floor(Math.log10(span/12))))||10)}
function frame(){
 const w=stage.clientWidth,h=stage.clientHeight,aspect=w/h
 if(!w||!h)return
 const panelWidth=side.offsetWidth
 const shift=w>770?(panelWidth?Math.ceil((panelWidth+12)/2):0):0
 const available=(w-shift*2)/h
 let extent
 if(mode===1){
  extent=span*Math.max((activeRig()?[3.35,2.49,2.9,6.09]:[3.05,1.74,2.66,6.09])[deskView],[4.4,activeRig()?1.28:1.94,3.98,8.85][deskView]/available)
 }else if(mode===2&&buildView==='bed'){
  const [bx,by]=getPrinter().bed
  extent=Math.max(bx,by)*1.46/Math.min(1,available)
 }else{
  const extra=mode===2&&buildView==='assembly'?.32:explodeCurrent*.006
  extent=span*(1.60+extra)/Math.min(1,available)
 }
 const farDist=mode===2&&buildView==='bed'?Math.max(span,Math.max(...getPrinter().bed))*40:span*100
 Object.assign(camera,{left:-extent*aspect/2,right:extent*aspect/2,top:extent/2,bottom:-extent/2,near:.01,far:farDist})
 camera.setViewOffset(w,h,shift,mode===1&&deskView===0?-h*.018:7,w,h);camera.updateProjectionMatrix();invalidate()
}
function fit(i=0,immediate=false){
 camera.up.set(0,up===1?1:0,up===2?1:0)
 if(mode===2&&buildView==='bed'){
  camera.up.set(0,0,1)
  const [bx,by,bz]=getPrinter().bed
  const maxZ=bedLayout?.maxZ||20
  const focal=new T.Vector3(bx/2,by/2,Math.min(bz*.22,Math.max(18,maxZ*.75)))
  const dir=new T.Vector3(.62,-1,.62).normalize()
  animateCamera(focal.clone().addScaledVector(dir,Math.max(bx,by)*4.5),focal,1,immediate?0:440);return
 }
 const d=[[.72,-1,.68],[0,-.0001,1],[0,-1,.0001],[1,0,.0001]][i]
 const dir=new T.Vector3(...(mode===1?[[.33,-1,.7],[.50,-1,activeRig()?.32:.95],[0,-.00001,1],[.36,-1,.37]][deskView]:d)).normalize()
 if(up===1)dir.applyAxisAngle(new T.Vector3(1,0,0),-Math.PI/2)
 const focal=center.clone()
 if(mode===1)focal.z=bounds.min.z+span*(deskView===3?.91:activeRig()?(deskView===1?.81:.56):deskView===0?.17:(center.z-bounds.min.z)/span)
 animateCamera(focal.clone().addScaledVector(dir,span*9),focal,1,immediate?0:420)
}
// CSS owns the visible canvas size. Only the WebGL drawing buffer uses device pixels.
function syncSize(){
 const w=stage.clientWidth,h=stage.clientHeight
 if(!w||!h)return
 const ratio=Math.min(window.devicePixelRatio||1,2)
 if(renderer.getPixelRatio()!==ratio)renderer.setPixelRatio(ratio)
 renderer.setSize(w,h,false)
 frame()
}
const layoutObserver=new ResizeObserver(syncSize)
layoutObserver.observe(stage)
new ResizeObserver(frame).observe(side)
function watchScale(){
 matchMedia('(resolution: '+window.devicePixelRatio+'dppx)').addEventListener('change',()=>{syncSize();watchScale()},{once:true})
}
watchScale()
window.addEventListener('resize',syncSize)
const fullButton=$('#fullscreen')
fullButton.hidden=!document.fullscreenEnabled
fullButton.onclick=async()=>{
 try{
  if(document.fullscreenElement)await document.exitFullscreen()
  else await document.documentElement.requestFullscreen()
 }catch{tell('Full screen is unavailable in this window. Try F11.')}
}
document.addEventListener('fullscreenchange',()=>{
 const active=!!document.fullscreenElement
 fullButton.setAttribute('aria-label',active?'Exit full screen':'Enter full screen')
 fullButton.setAttribute('aria-pressed',String(active))
 fullButton.querySelector('path').setAttribute('d',active?'M3 9h6V3M15 3v6h6M21 15h-6v6M9 21v-6H3':paths.fit)
 syncSize()
})
function dispose(g){g.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});g.clear()}
function reset(){invalidate();if(issue){issue=null;refresh()}dispose(marks);points=[];badge.textContent=measure?'Pick two surface points':''}
function makeGrid(){
 if(grid){scene.remove(grid);grid.dispose()}
 const step=spacing>0?spacing:gridStep()
 const n=Math.min(240,Math.max(24,Math.ceil(span*2.5/step)*2))
 grid=new T.GridHelper(step*n,n,0x995744,0x292827)
 if(up===2)grid.rotation.x=Math.PI/2
 grid.position.copy(center);grid.position.setComponent(up,bounds.min.getComponent(up)-span*.002)
 grid.material.transparent=true;grid.material.opacity=.62;grid.material.depthWrite=false
 grid.material.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 gp;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n gp=position;')
  shader.fragmentShader='varying vec3 gp;\n'+shader.fragmentShader.replace('#include <opaque_fragment>','diffuseColor.a *= 1.0-smoothstep('+(.37*span).toFixed(5)+','+(1.31*span).toFixed(5)+',length(gp));\n#include <opaque_fragment>')
 }
 grid.material.customProgramCacheKey=()=>String(span);scene.add(grid);invalidate()
}
function refresh(){
 if(!model)return
 const inBed=mode===2&&buildView==='bed'
 const inAsm=mode===2&&buildView==='assembly'
 const inBuildParts=mode===2&&buildView==='parts'
 grid.visible=(spacing!==0&&mode===0)||inAsm||inBuildParts
 grid.position.setComponent(up,bounds.min.getComponent(up)-span*(.002+(mode===0?explodeCurrent*.0045:0)))
 cut.normal.set(0,0,0).setComponent(axis,-flip);cut.constant=plane*flip
 if(mode===1)workshop()
 bench.visible=mode===1;bench.scale.setScalar(span);bench.position.copy(center);bench.position.z=bounds.min.z
 printerGroup.visible=inBed;asmGuideGroup.visible=inAsm
 controls.maxPolarAngle=(mode===1||inBed)?Math.PI*.485:Math.PI
 skyLight.intensity=mode===1?1.22:inBed?1.55:1.84
 sun.intensity=mode===1?2.14:inBed?1.95:1.74
 if(mode===1)lightDesk();showWorkshop()
 if(inBed){
  ensurePrinterScene()
  const [bx,by,bz]=getPrinter().bed,bs=Math.max(bx,by)
  sun.position.set(bx*.12,-by*.55,bz*1.45);sun.target.position.set(bx/2,by/2,0)
  Object.assign(sun.shadow.camera,{left:-bs*.9,right:bs*.9,bottom:-bs*.9,top:bs*.9,near:bs*.1,far:bs*4})
  sun.shadow.normalBias=bs*.0022;sun.shadow.camera.updateProjectionMatrix()
 }else{
  sun.position.copy(center).addScaledVector(new T.Vector3(-1,-1.7,3),span);sun.target.position.copy(center)
  const radius=span*(mode===1?3.7:1)
  if(sun.shadow.camera.right!==radius){
   Object.assign(sun.shadow.camera,{left:-radius,right:radius,bottom:-radius,top:radius,near:span*.04,far:span*8})
   sun.shadow.camera.updateProjectionMatrix()
  }
  sun.shadow.normalBias=span*.0026
 }
 floor.visible=false;renderer.shadowMap.enabled=mode===1||inBed||style===2
 const asmState=inAsm?assemblyPartStates():null
 group.children.forEach((o,i)=>{
  const p=model.parts[i],m=o.material
  if(inBed){
   const isPrint=p.role==='print'
   o.visible=isPrint&&!hidden.has(o.name)
   const off=bedLayout?.offsets[o.name]
   if(off)o.position.set(off[0],off[1],off[2]);else o.position.set(0,0,0)
   o.rotation.set(0,0,0)
   const over=bedLayout?.overflowIds.has(o.name)
   m.color.set(over?'#e85a4f':p.color)
   m.emissive.set(over?0x45120c:o.name===selected?0x204164:0)
   m.metalness=.06;m.roughness=.52;m.transparent=false;m.opacity=1;m.depthWrite=true
   o.children[0].visible=printProgress>=.999
   o.traverse(c=>{c.material.clippingPlanes=printProgress<.999?[printCut]:[]})
   return
  }
  if(inAsm){
   const st=asmState.get(o.name)||{phase:'done',off:null}
   o.visible=!hidden.has(o.name)
   if(st.phase==='active'&&st.off){
    // Multi-phase seating: smooth approach (0..0.78) + gentle damped seat settle (0.78..1.0)
    let rem
    if(asmT<.78){
     rem=1-easeInOutQuart(asmT/.78)
    }else{
     const u=(asmT-.78)/.22
     rem=-Math.sin(u*Math.PI)*Math.exp(-u*2.8)*.04
    }
    o.position.copy(st.off).multiplyScalar(rem)
    const tilt=Math.max(0,rem)*.095
    o.rotation.set(tilt*(st.tiltX||0),tilt*(st.tiltY||0),0)
   }else{
    o.position.set(0,0,0)
    o.rotation.set(0,0,(asmIndex===asmSteps.length-1&&model.joint?.moving.includes(o.name))?angle*Math.PI/180:0)
   }
   m.color.set(p.color)
   const seatFlash=st.phase==='active'&&asmT>=.78?Math.sin(((asmT-.78)/.22)*Math.PI):0
   m.emissive.set(st.phase==='active'?(seatFlash>.15?0x246b5c:0x1f4970):o.name===selected?0x204164:0)
   m.metalness=.08;m.roughness=.55
   const ghost=st.phase==='future'
   m.transparent=ghost;m.opacity=ghost?.14:1;m.depthWrite=!ghost
   o.children[0].visible=!ghost
   o.traverse(c=>{c.material.clippingPlanes=[]})
   return
  }
  o.visible=!hidden.has(o.name);o.position.copy(o.userData.split).multiplyScalar(mode===0?explodeCurrent/75:0)
  o.rotation.set(0,0,model.joint?.moving.includes(o.name)?angle*Math.PI/180:0)
  m.emissive.set(o.name===selected?0x204164:0)
  m.color.set(style===1?['#cd7741','#78ada0','#919cae','#be8bb7','#cab674'][i%5]:p.color)
  m.metalness=mode===1?.08:style===2?.27:0;m.roughness=mode===1?.48:style===2?.37:.82
  m.transparent=transparent;m.opacity=transparent?.31:1;m.depthWrite=!transparent
  o.children[0].visible=edges&&mode!==1
  if(issue?.parts.length){
   const on=issue.parts.includes(o.name)
   m.transparent=true;m.opacity=on?.6:.1;m.depthWrite=false;o.children[0].visible=on
   if(on)m.emissive.set(0x5a1a10)
  }
  o.traverse(c=>{c.material.clippingPlanes=section&&mode===0?[cut]:[]})
 })
 if(inBed)updatePrinterSim()
 if(inAsm)updateAssemblyGuides(asmState)
 invalidate()
}
function draw(){
 dispose(group);thumbCache.clear();reset();start=null;elapsed=0;angle=0
 for(const p of model.parts){
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p.v,3));geo.setIndex(p.f)
  const flat=geo.toNonIndexed();flat.computeVertexNormals()
  const obj=new T.Mesh(flat,new T.MeshStandardMaterial({color:p.color,side:T.DoubleSide}))
  obj.castShadow=true;obj.receiveShadow=true;obj.material.clipShadows=true;obj.name=p.id
  obj.add(new T.LineSegments(new T.EdgesGeometry(geo,25),new T.LineBasicMaterial({color:0x110e0c,transparent:true,opacity:.55})))
  group.add(obj);geo.dispose()
 }
 bounds=new T.Box3().setFromObject(group);bounds.getCenter(center);span=Math.max(...bounds.getSize(new T.Vector3()).toArray());plane=center.getComponent(axis)
 makeGrid()
 sun.position.copy(center).addScaledVector(new T.Vector3(-1,-1.7,3),span);sun.target.position.copy(center)
 Object.assign(sun.shadow.camera,{left:-span,right:span,bottom:-span,top:span,near:span*.1,far:span*6})
 sun.shadow.normalBias=span*.0026;sun.shadow.bias=-.00042;sun.shadow.camera.updateProjectionMatrix()
 floor.scale.setScalar(span*6);floor.position.copy(center);floor.position.z=bounds.min.z-.025
 const boxes=group.children.map(o=>new T.Box3().setFromObject(o))
 const ranks=boxes.map((b,i)=>i).sort((a,b)=>boxes[a].min.z-boxes[b].min.z||boxes[b].max.z-boxes[a].max.z)
 group.children.forEach((o,i)=>{
  const delta=boxes[i].getCenter(new T.Vector3()).sub(center);delta.z=0
  if(delta.length()>span*.12)delta.normalize().multiplyScalar(.17*span)
  delta.z=span*(ranks.indexOf(i)/Math.max(1,ranks.length-1)-.5)*.62;o.userData.split=delta
 })
 document.title=model.title+' · Benchform';$('#history').textContent='v'+model.versions.length
 $('#test').hidden=!model.joint
 computeBedLayout();buildAssemblySteps()
 loadChecks()
 fit(0,!cameraReady);refresh();bars();panel()
}
function setStale(stale,announce=false){
 const changed=stale&&!modelStale
 modelStale=!!stale
 const b=$('#reload')
 if(b){
  b.classList.toggle('stale',modelStale)
  b.setAttribute('aria-label',modelStale?'model.py changed · Reload':'Reload model.py')
 }
 if(changed&&tool==='checks')panel()
 if(announce&&changed)tell('model.py updated on disk — click Reload to refresh',5000)
}
async function load(p){
 if(busy)return
 busy=true;side.inert=true;tell(p?'Updating design…':'Loading design…',0)
 try{
  const r=await fetch(p?'save':'scene',p?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({p,revision:model.versions.length})}:{})
  const data=await r.json();if(!r.ok)throw Error(data.error)
  if(!model&&data.parts.length)expanded.add(data.parts[0].id)
  model=data;draft=null;setStale(data.modelChanged);draw();tell(p?'Saved · v'+model.versions.length:'')
  if(!p&&['#try','#workshop'].includes(location.hash))queueMicrotask(()=>{switchMode(1)})
 }catch(e){tell(e.message,model?4200:0)}
 finally{busy=false;side.inert=false}
}
async function reloadModel(){
 if(busy||!model)return
 busy=true;side.inert=true;tell('Reloading model.py…',0)
 try{
  const r=await fetch('reload',{method:'POST'})
  const data=await r.json();if(!r.ok)throw Error(data.error)
  model=data;draft=null;setStale(false);draw()
  tell(data.schemaReset?'Reloaded model.py · parameters reset to new defaults':'Reloaded model.py · v'+model.versions.length)
 }catch(e){tell(e.message,5500)}
 finally{busy=false;side.inert=false}
}
async function pollStatus(){
 if(busy||!model||document.visibilityState!=='visible')return
 try{
  const r=await fetch('status')
  if(!r.ok)return
  const st=await r.json()
  setStale(st.modelChanged,true)
 }catch{}
}
setInterval(pollStatus,2500)
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')pollStatus()})


import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
const bench=new T.Group(), props=new T.Group()
let elapsed=0,deskView=3,deskReady=false,lampOn=true,showTools=true
scene.add(bench);bench.add(props);bench.visible=false
const taskLamp=new T.SpotLight(0xffe3ab,1,3,Math.PI*.33,.92,2)
taskLamp.position.set(-.97,.56,.92);taskLamp.target.position.set(-.38,-.02,0)
bench.add(taskLamp,taskLamp.target)
const skyLight=scene.children.find(o=>o.isHemisphereLight)
let bulb,shade
function lightDesk(){
 taskLamp.visible=showTools&&lampOn;props.visible=showTools
 if(bulb)bulb.material.color.set(lampOn?0xfff3ce:0x87857c)
 taskLamp.intensity=span*span*2.25;taskLamp.distance=span*3.3
 invalidate()
}
function workshop(){
 if(deskReady)return
 deskReady=true
 let seed=143
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 function texture(w,h,paint){
  const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h)
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=Math.min(renderer.capabilities.getMaxAnisotropy(),8);return t
 }
 const wood=texture(2048,1024,(ctx,w,h)=>{
  const image=ctx.createImageData(w,h),data=image.data
  const waves=Array.from({length:8192},()=>rand()*2-1)
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const strip=Math.floor(y/128),v=y+3*Math.sin(x*.006+strip)+1.6*Math.sin(x*.011+y*.024)+6*Math.cos(.004*x+.023*y)
   const n=waves[100+Math.floor(v*3)]+waves[100+Math.floor(v)]*.7
   const a=1+.048*n+.021*Math.sin(v*.38)+.035*Math.sin(v*.093)+.042*(rand()-.5)+.04*waves[strip]-((y%128===0)?.12:0)
   const i=(y*w+x)*4;data[i]=193*a;data[i+1]=136*a;data[i+2]=85*a;data[i+3]=255
  }
  ctx.putImageData(image,0,0)
 })
 const mat=texture(1800,1400,(ctx,w,h)=>{
  ctx.fillStyle='#164e50';ctx.fillRect(0,0,w,h)
  function line(a,b,c,d,alpha=.3,weight=1.8){
   ctx.strokeStyle='rgba(192,231,210,'+alpha+')';ctx.lineWidth=weight;ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke()
  }
  ctx.font='21px Consolas';ctx.fillStyle='#acd0bc';ctx.textAlign='center'
  for(let x=50;x<=1750;x+=50){
   line(x,50,x,1350,x%250===50?.53:.25)
   for(let k=0;k<5&&x<1750;k++)line(x+10*k,50,x+10*k,50+(k?9:19),.6)
   if((x-50)%100===0)ctx.fillText((x-50)/100,x,36)
  }
  for(let y=50;y<=1350;y+=50){
   line(50,y,1750,y,y%250===50?.53:.25)
   if((y-50)%100===0)ctx.fillText((y-50)/100,25,y+7)
  }
  for(const x of [100,1700])for(const y of [100,1300]){
   line(x-20,y,x+20,y,.95,3);line(x,y-20,x,y+20,.95,3)
   ctx.beginPath();ctx.arc(x,y,13,0,Math.PI*2);ctx.stroke()
  }
  for(const x of [50,1750])for(const y of [50,1350])line(x,y,x+(x===50?300:-300),y+(y===50?300:-300),.36)
  ctx.textAlign='left';ctx.font='bold 21px Segoe UI';ctx.fillText('B E N C H F O R M',55,1382)
  ctx.textAlign='right';ctx.font='18px Consolas';ctx.fillText('CUTTING MAT    /    MODEL SPACE',1745,1382)
 })
 const metal=0x9da7ae,ink=0x242b32,brass=0xd19a52,accent=0xe38b3e
 function mesh(geo,c,x,y,z,parent=props,m=0){
  const mat=c.isMaterial?c:new T.MeshStandardMaterial({color:c,roughness:m?.35:.63,metalness:m})
  const obj=new T.Mesh(geo,mat);obj.position.set(x,y,z);obj.castShadow=obj.receiveShadow=true;parent.add(obj);return obj
 }
 const box=(x,y,z,w,d,h,c,r=0,p=props,m=0)=>mesh(r?new RoundedBoxGeometry(w,d,h,3,r):new T.BoxGeometry(w,d,h),c,x,y,z,p,m)
 const cylinder=(x,y,z,r,h,c,p=props,n=32,r2=r,m=0)=>{const o=mesh(new T.CylinderGeometry(r,r2,h,n),c,x,y,z,p,m);o.rotation.x=Math.PI/2;return o}
 const shaft=(a,b,r,c,p=props,r2=r,n=24,m=0)=>{
  const v=new T.Vector3(...a),u=new T.Vector3(...b),d=u.clone().sub(v),mid=v.add(u).multiplyScalar(.5)
  const obj=mesh(new T.CylinderGeometry(r2,r,d.length(),n),c,mid.x,mid.y,mid.z,p,m)
  obj.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return obj
 }
 const groupAt=(x,y,z,rz=0)=>{const o=new T.Group();props.add(o);o.position.set(x,y,z);o.rotation.z=rz;return o}
 function top(x,y,z,w,h,map,parent=bench){
  const o=mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map,roughness:.77}),x,y,z,parent);o.castShadow=false;return o
 }
 const shadow=texture(256,256,ctx=>{const g=ctx.createRadialGradient(128,128,20,128,128,128);g.addColorStop(0,'#0009');g.addColorStop(1,'#0000');ctx.fillStyle=g;ctx.fillRect(0,0,256,256)})
 function contact(x,y,z,w,h,p=props){
  const o=mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:shadow,transparent:true,depthWrite:false,opacity:.68}),x,y,z,p)
  o.castShadow=o.receiveShadow=false;return o
 }
 const topZ=-.023
 const plank=new T.MeshStandardMaterial({map:wood,roughness:.59})
 box(0,.04,-.088,3.65,2.08,.13,plank,.027,bench)
 box(0,0,-.012,1.82,1.42,.022,0x143a39,.01,bench)
 top(0,0,-.0006,1.8,1.4,mat)
 for(const x of [-1.57,1.57]){
  for(const y of [-.79,.87])box(x,y,-.83,.115,.115,1.37,ink,.009,bench,.22)
  box(x,.04,-.206,.122,1.78,.118,ink,.009,bench)
  box(x,.04,-1.47,.125,1.78,.1,ink,.01,bench)
 }
 box(0,.855,-.32,3.1,.09,.22,ink,.008,bench)
 box(0,-.31,-.249,2.73,1.08,.19,0x57351f,.008,bench)
 for(const x of [-.69,.69]){
  box(x,-.865,-.248,1.36,.069,.169,plank,.009,bench)
  box(x,-.923,-.24,.38,.032,.025,ink,.006,bench,.3)
  for(const i of [-1,1])box(x+i*.16,-.906,-.24,.021,.05,.022,ink,.003,bench)
 }
 box(0,0,-1.546,60,60,.04,0x32383e,0,bench)
 contact(0,0,-1.524,6.1,3.6,bench)
 // Steel rule with etched graduations
 const rule=texture(1400,122,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#909ca2');g.addColorStop(.45,'#e3e5e4');g.addColorStop(1,'#acb2b6')
  c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#41484c';c.font='bold 19px Consolas';c.textAlign='center'
  for(let i=0;i<=130;i++){const x=30+i*10;c.fillRect(x,0,2,i%10===0?40:i%5===0?30:17);c.fillRect(x,h-14,2,14);if(!(i%10))c.fillText(i/10,x,69)}
 })
 const ruler=groupAt(-.11,-.85,topZ,.026)
 box(0,0,.008,1.42,.134,.016,metal,.005,ruler,.35);top(0,0,.0162,1.41,.126,rule,ruler)
 cylinder(.67,0,.017,.017,.002,ink,ruler)
 // Divided hardware tray
 const tray=groupAt(1.285,.48,topZ,-.06)
 contact(0,0,.001,1,.91,tray)
 box(0,0,.025,.61,.59,.046,ink,.021,tray)
 for(const i of [-1,1]){
  box(.294*i,0,.065,.024,.595,.114,0x434b52,.009,tray)
  box(0,.284*i,.065,.61,.024,.114,0x434b52,.009,tray)
 }
 box(0,0,.066,.018,.57,.09,0x555f69,.005,tray)
 box(0,0,.066,.57,.018,.09,0x555f69,.005,tray)
 for(const x of [-1,1])for(const y of [-1,1])for(let i=0;i<4;i++){
  const a=x*.143+(i%2-.5)*.115,b=y*.143+(Math.floor(i/2)-.5)*.113,c=x*y>0?brass:metal
  if(y>0){
   cylinder(a,b,.071,.046,.044,c,tray,6,.046,.53).rotation.y=rand()
   cylinder(a,b,.094,.021,.003,0x27262a,tray)
  }else{
   const m=mesh(new T.TorusGeometry(.031,.009,8,28),c,a,b,.059,tray,.45)
   m.scale.z=.7
   if(x<0)cylinder(a,b,.079,.017,.06,metal,tray,18,.017,.5)
  }
 }
 // Ribbed screwdriver
 const driver=groupAt(1.23,-.364,topZ+.079,1.11)
 const rod=(a,b,r,c,r2=r,m=0)=>shaft([a,0,0],[b,0,0],r,c,driver,r2,32,m)
 contact(-.16,0,-.078,.85,.21,driver)
 rod(-.53,-.50,.059,ink,.079);rod(-.5,-.155,.079,0x263039)
 rod(-.478,-.453,.081,accent);rod(-.17,-.1,.079,ink,.046)
 rod(-.106,-.054,.061,accent);rod(-.054,-.028,.044,ink);rod(-.028,.46,.017,metal,.017,.6);rod(.46,.51,.017,0x626e78,.004,.58)
 for(let i=0;i<12;i++){
  const a=i*Math.PI/6
  box(-.305,.076*Math.cos(a),.076*Math.sin(a),.235,.011,.014,0x49545a,.004,driver).rotation.x=a
 }
 const pencil=groupAt(-1.172,-.346,topZ+.027,1.3)
 shaft([-.405,0,0],[.385,0,0],.027,0xf3b63a,pencil,.027,6)
 shaft([-.464,0,0],[-.402,0,0],.026,0xc86853,pencil)
 shaft([-.414,0,0],[-.366,0,0],.028,metal,pencil,.028,16,.5)
 shaft([.385,0,0],[.465,0,0],.027,0xf4cf8d,pencil,.006)
 shaft([.456,0,0],[.483,0,0],.009,0x25282a,pencil,.001)
 // Jointed task lamp
 const lx=-1.48,ly=.64
 contact(lx,ly,topZ+.001,.66,.61)
 cylinder(lx,ly,.014,.214,.074,ink,props,56,.231,.29)
 cylinder(lx,ly,.053,.156,.015,0x434c53)
 cylinder(lx+.085,ly-.071,.067,.029,.021,brass)
 const a=[lx,ly,.075],b=[-1.665,.79,.649],c=[-1.108,.656,1.0]
 for(const i of [-1,1]){
  const off=v=>[v[0],v[1]+i*.034,v[2]]
  shaft(off(a),off(b),.018,ink);shaft(off(b),off(c),.018,ink)
 }
 for(const v of [a,b,c]){
  const [x,y,z]=v
  shaft([x,y-.061,z],[x,y+.061,z],.044,ink)
  shaft([x,y-.065,z],[x,y+.065,z],.021,brass)
 }
 const head=groupAt(...c);head.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(-.46,.28,.84).normalize())
 cylinder(0,0,-.074,.084,.152,ink,head,48,.084,.26)
 cylinder(0,0,-.119,.088,.021,brass,head)
 shade=cylinder(0,0,-.218,.09,.148,0x293139,head,64,.202,.3)
 cylinder(0,0,-.29,.206,.018,brass,head,64)
 bulb=cylinder(0,0,-.301,.196,.008,0xffffff,head,64)
 bulb.material=new T.MeshBasicMaterial({color:0xfff3ce})
 taskLamp.position.copy(new T.Vector3(0,0,-.32).applyQuaternion(head.quaternion).add(head.position))
 // Open-front workshop. The walls face into the room and disappear from behind.
 const wall=0x42505b,back=0x566570,slate=0x29323b,white=0xdadcd5,teal=0x247e81,orange=0xe7833e,red=0xb94835
 const room=new T.Group();bench.add(room)
 const rear=new T.Group(),left=new T.Group();room.add(rear,left)
 room.userData={rear,left}
 const panel=(x,y,z,w,d,h,c,r=0)=>box(x,y,z,w,d,h,c,r,rear)
 const sideBox=(x,y,z,w,d,h,c,r=0)=>box(x,y,z,w,d,h,c,r,left)
 const face=(x,y,z,w,h,map)=>{const o=top(x,y,z,w,h,map,rear);o.rotation.x=Math.PI/2;return o}
 const lettering=(txt,bg='#263238',color='#f9e6bb')=>texture(512,90,(c,w,h)=>{
  c.fillStyle=bg;c.fillRect(0,0,w,h);c.fillStyle=color;c.font='bold 47px Segoe UI';c.textAlign='center';c.fillText(txt,w/2,61,480)
 })
 panel(0,1.93,.78,8.54,.12,4.62,back)
 sideBox(-4.22,-.42,.78,.12,4.7,4.62,wall)
 for(let x=-4;x<4.15;x+=.54)panel(x,1.86,.75,.012,.012,4.55,0x45545e)
 for(let z of [-1.44,3.03]){
  panel(0,1.83,z,8.5,.1,.135,slate);sideBox(-4.13,-.46,z,.1,4.7,.135,slate)
 }
 const tile=texture(1024,1024,(c,w,h)=>{
  c.fillStyle='#454d52';c.fillRect(0,0,w,h)
  for(let i=0;i<25000;i++){c.fillStyle=rand()>.5?'#ffffff0a':'#00000010';c.fillRect(rand()*w,rand()*h,2,2)}
  c.strokeStyle='#343c41';c.lineWidth=3
  for(let i=0;i<=1024;i+=128){c.beginPath();c.moveTo(i,0);c.lineTo(i,1024);c.moveTo(0,i);c.lineTo(1024,i);c.stroke()}
 })
 top(0,-1.98,-1.525,8.5,8,tile,room)
 const pegTex=texture(2048,1024,(c,w,h)=>{
  c.fillStyle='#263239';c.fillRect(0,0,w,h)
  for(let i=20;i<w;i+=40)for(let k=20;k<h;k+=40){
   c.fillStyle='#58616a';c.beginPath();c.arc(i,k+2,6,0,7);c.fill()
   c.fillStyle='#10191f';c.beginPath();c.arc(i,k,6,0,7);c.fill()
  }
 })
 panel(0,1.8,1.38,4.56,.10,2.31,plank,.024)
 face(0,1.747,1.38,4.43,2.18,pegTex)
 panel(0,1.563,2.57,4.76,.55,.082,plank,.014)
 const barLight=new T.MeshBasicMaterial({color:0xffedc9})
 panel(0,1.333,2.512,4.55,.038,.036,barLight)
 const fill=new T.PointLight(0xffe1b5,1,3.5,2);fill.position.set(0,.98,2.3);rear.add(fill)
 room.userData.light=fill
 // Silhouettes, hanging hooks, open-ended spanners and hex sockets.
 const hang=(x,z)=>{shaft([x,1.74,z],[x,1.57,z],.014,metal,rear);shaft([x,1.57,z],[x,1.57,z+.035],.014,metal,rear)}
 function ring(x,z,r,t,c,y=1.636,arc=Math.PI*2){
  const o=mesh(new T.TorusGeometry(r,t,8,32,arc),c,x,y,z,rear,.34);o.rotation.x=Math.PI/2;return o
 }
 for(let i=0;i<5;i++){
  let x=-1.99+i*.241,z=2.21,L=.88-i*.071
  hang(x,z+.058);ring(x,z,.065,.021,0xc8d0d1)
  panel(x,1.64,z-L*.5,.075,.039,L-.09,0xbec7cc,.015)
  panel(x,1.614,z-L*.5,.036,.009,L-.24,0x86939b,.004)
  const r=ring(x,z-L,.081-i*.005,.032,0xc8d0d1,1.64,4.7);r.rotation.z=-.76
 }
 // Pliers
 for(let i=0;i<2;i++){
  const x=-.72+.36*i,z=1.97
  for(let q of [-1,1]){
   hang(x+q*.061,z+.032)
   shaft([x+q*.1,1.64,z-.48],[x,1.64,z],.046,i?orange:teal,rear,.032)
   shaft([x,1.64,z],[x-q*.044,1.64,z+.245],.051,metal,rear,.015)
  }
  shaft([x,1.58,z],[x,1.69,z],.058,0xc1c8cf,rear)
 }
 // Drivers, hammer, coiled hookup wire and bench leads
 panel(1.49,1.605,1.95,1.2,.23,.065,0x151d22,.012)
 for(let i=0;i<6;i++){
  const x=.994+.197*i
  cylinder(x,1.602,2.12,.061,.31,i%2?orange:ink,rear)
  cylinder(x,1.602,2.248,.064,.048,i%2?ink:orange,rear)
  cylinder(x,1.602,1.68,.016,.58,metal,rear)
 }
 hang(.45,2.06);panel(.45,1.64,1.79,.1,.08,.85,plank,.02)
 panel(.45,1.64,2.18,.44,.135,.15,0x939da4,.024)
 panel(.64,1.64,2.18,.072,.17,.18,ink,.01)
 for(const [x,c] of [[-1.88,teal],[-1.25,0xad4536],[1.67,0xe1a344]]){
  hang(x,1.114)
  for(let i=0;i<4;i++)ring(x,.883,.19+.015*i,.021,c,1.64-i*.024)
  shaft([x+.21,1.6,.91],[x+.15,1.57,.492],.016,c,rear)
  cylinder(x+.15,1.57,.46,.023,.086,ink,rear)
 }
 // Blue electronics bins
 for(let i=0;i<5;i++){
  let x=-.755+i*.407
  panel(x,1.59,.76,.382,.29,.25,i===3?orange:0x24708b,.019)
  panel(x,1.588,.887,.335,.24,.01,0x14252b)
  face(x,1.441,.77,.24,.05,lettering(['M2   /   6','M3   /   8','M3   /   12','INSERTS','WASHERS'][i],'#e0decf','#1f2a30'))
 }
 // Tool chest with recessed handles and oscilloscope
 function cabinet(x,w){
  panel(x,1.079,-.84,w,.94,1.28,0x1e292f,.025)
  panel(x,1.05,-.147,w+.06,1.04,.091,plank,.018)
  for(let i=0;i<5;i++){
   let z=-.335-i*.245
   panel(x,.592,z,w-.07,.044,.218,x<0?teal:red,.009)
   panel(x,.558,z+.062,w-.15,.045,.037,metal,.006)
   panel(x-w*.33,.563,z-.025,.18,.015,.056,white)
  }
 }
 cabinet(-3.069,1.34);cabinet(3.06,1.53)
 panel(3.07,1.14,.291,1.22,.52,.73,0xc2c9c6,.055)
 const scope=texture(512,336,(c,w,h)=>{
  c.fillStyle='#102633';c.fillRect(0,0,w,h)
  c.lineWidth=1;c.strokeStyle='#335362'
  for(let i=0;i<w;i+=32){c.beginPath();c.moveTo(i,0);c.lineTo(i,h);c.moveTo(0,i);c.lineTo(w,i);c.stroke()}
  for(let i=0;i<2;i++){
   c.lineWidth=4;c.strokeStyle=i?'#94f2ec':'#f7be4f';c.beginPath()
   for(let x=0;x<w;x++)c.lineTo(x,105+i*140+48*Math.sin(x*.048+i*2));c.stroke()
  }
  c.fillStyle='#a9eeda';c.font='18px Consolas';c.fillText('CH1     CH2       5 ms/div',16,28)
 })
 panel(2.91,.875,.307,.776,.04,.53,ink,.014);face(2.91,.852,.307,.73,.48,scope)
 for(let x of [3.405,3.55])for(let z of [.17,.34,.51])shaft([x,.88,z],[x,.806,z],.049,z===.51?teal:ink,rear)
 for(const x of [2.62,3.48])panel(x,1.1,-.061,.16,.34,.08,ink)
 // Storage, filament spools, labelled drawers, and technical poster
 for(let i=0;i<3;i++){
  const z=1.02+i*.606
  panel(-3.12,1.549,z,1.526,.56,.058,plank,.012)
  for(let k=0;k<3;k++){
   const x=-3.608+k*.492
   if(i===1){
    shaft([x,1.36,z+.237],[x,1.661,z+.237],.177,[orange,white,teal][k],rear)
    for(const y of [1.34,1.67]){shaft([x,y,z+.237],[x,y+.026,z+.237],.211,ink,rear);shaft([x,y-.012,z+.237],[x,y,z+.237],.064,metal,rear)}
   }else{
    panel(x,1.56,z+.224,.45,.45,.375,k===2?0x596a74:0x333e46,.024)
    panel(x,1.56,z+.404,.465,.46,.04,ink,.009)
    face(x,1.329,z+.237,.26,.06,lettering(['TOOLS','CABLES','PARTS'][k],'#dfdfd6','#33414a'))
   }
  }
 }
 const plan=texture(660,830,(c,w,h)=>{
  c.fillStyle='#1c4358';c.fillRect(0,0,w,h)
  c.strokeStyle='#d0e8e6';c.lineWidth=3;c.strokeRect(25,25,610,780)
  c.fillStyle='#e3eeea';c.font='bold 34px Segoe UI';c.fillText('BENCHFORM   /   01',64,100)
  c.font='22px Consolas';c.fillText('ROTARY STAGE     •     ASSEMBLY',64,144)
  for(let i=0;i<4;i++){
   let y=260+i*105
   for(let j of [0,18]){c.beginPath();c.ellipse(325,y+j,192,57,0,0,7);c.stroke()}
   c.beginPath();c.ellipse(325,y,85,27,0,0,7);c.stroke()
  }
  c.setLineDash([11,9]);for(let x of [180,325,470]){c.beginPath();c.moveTo(x,188);c.lineTo(x,702);c.stroke()}
  c.fillText('MECHANICAL STUDY      REV. J',68,760)
 })
 panel(3.08,1.809,1.827,1.32,.09,1.628,ink,.02);face(3.08,1.76,1.827,1.23,1.55,plan)
 // Frosted side window with dark mullions
 sideBox(-4.135,-.425,1.33,.054,3.58,2.54,slate)
 sideBox(-4.095,-.425,1.33,.025,3.42,2.389,new T.MeshBasicMaterial({color:0xbdd6de}))
 for(let y of [-1.32,-.425,.47])sideBox(-4.053,y,1.33,.078,.053,2.395,slate)
 sideBox(-4.05,-.425,1.43,.078,3.42,.058,slate)
 sideBox(-4.01,-.425,.095,.35,3.64,.08,plank)
 bench.userData.room=room


 // Ceramic pot and rosette
 const pot=groupAt(-1.515,-.395,topZ)
 contact(0,0,.001,.55,.47,pot)
 cylinder(0,0,.129,.162,.25,0xddd6c7,pot,44,.121)
 cylinder(0,0,.243,.169,.037,0xf1e9d7,pot,48)
 cylinder(0,0,.263,.146,.006,0x41332b,pot)
 for(let i=0;i<23;i++){
  const theta=i*2.4,tilt=1.22-i*.046,len=.246-i*.0035
  const leaf=mesh(new T.SphereGeometry(1,14,10),[0x55835a,0x719864,0x3f7156,0x99b372][i%4],0,0,0,pot)
  const v=new T.Vector3(Math.cos(theta)*Math.sin(tilt),Math.sin(theta)*Math.sin(tilt),Math.cos(tilt))
  leaf.position.copy(v).multiplyScalar(len*.52);leaf.position.z+=.253
  leaf.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),v);leaf.scale.set(.041,.046,len*.55)
 }
 lightDesk()
}

const rig=new T.Group(),wireGroup=new T.Group(),probe=new T.Group()
rig.add(wireGroup,probe);rig.rotation.z=-Math.PI/2;rig.visible=false;scene.add(rig)
let study=null,showRig=false,inside=false,leadsOn=false,runSpeed=1,repeat=true,poseIndex=0,picked=null,checking=false,probePts=[],setupPromise,probeDistance=''
const activeRig=()=>mode===1&&showRig&&!!study
async function loadStudy(){
 const r=await fetch('motion.bin');if(!r.ok)throw Error('Cannot load the assembly motion file.')
 const buf=await r.arrayBuffer(),n=new DataView(buf).getUint32(0,true),offset=n+4
 const info=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,n)))
 const floats=(pos,n)=>new Float32Array(buf,offset+pos,n)
 for(const p of info.parts){
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.BufferAttribute(floats(p.v,p.n),3))
  geo.setIndex(new T.BufferAttribute(new Uint32Array(buf,offset+p.f,p.count),1));geo.computeVertexNormals();geo.computeBoundingBox()
  const paint=/^Shell|Head faceplate|Head head_(mic|back)|Fixed skirt/.test(p.name)?'#e2e6e5':/eye_rings|camera_ring/.test(p.name)?'#24292d':p.name==='Head display_pack'?'#23566c':p.c
  const obj=new T.Mesh(geo,new T.MeshStandardMaterial({color:paint,roughness:.54,metalness:/race|M3|M2|Rod/.test(p.name)?.38:.04,side:T.DoubleSide}))
  obj.name=p.name;obj.matrixAutoUpdate=false;obj.castShadow=true;obj.receiveShadow=!/^Shell|Head faceplate|Fixed skirt/.test(p.name);p.object=obj
  p.keys=floats(p.track,info.frames*16);p.outer=/^Shell|^Fixed skirt|^Head (faceplate|head_back|head_mic)|Body cover/.test(p.name)
  rig.add(obj)
 }
 for(const [i,w] of info.wires.entries()){
  w.points=floats(w.pos,info.frames*w.n*3)
  w.obj=new T.InstancedMesh(new T.CylinderGeometry(w.r,w.r,1,7),new T.MeshStandardMaterial({color:[0x3ac1a6,0xe69138,0x438dec,0xcbd0e1,0xf35439,0x49a88a,0xeaba38,0x986fdd,0x2996c3][i]}),w.n-1)
  w.obj.frustumCulled=false;wireGroup.add(w.obj)
 }
 study=info
}
async function chooseRig(on){
 if(on&&!study){
  tell('Loading Revision J…',0)
  try{await (setupPromise??=loadStudy())}catch(err){tell(err.message);setupPromise=null;return}
  tell('')
 }
 if(mode!==1)return
 showRig=on;elapsed=0;angle=0;start=null;spin=false;tool='';poseIndex=0;selected='';checking=false;clearProbe()
 refresh();fit();bars();panel()
}
const dummy=new T.Object3D(),yaxis=new T.Vector3(0,1,0),a0=new T.Vector3(),a1=new T.Vector3(),b0=new T.Vector3(),b1=new T.Vector3(),dv=new T.Vector3()
const mA=new T.Matrix4(),mB=new T.Matrix4(),pA=new T.Vector3(),pB=new T.Vector3(),qA=new T.Quaternion(),qB=new T.Quaternion(),sA=new T.Vector3(),sB=new T.Vector3()
function applyStudy(frameFloat){
 if(!activeRig())return
 const clamped=Math.max(0,Math.min(study.frames-1,frameFloat))
 const f0=Math.floor(clamped),f1=Math.min(study.frames-1,f0+1),alpha=clamped-f0
 poseIndex=Math.round(clamped)
 for(const p of study.parts){
  const obj=p.object;obj.visible=!(inside&&p.outer)
  if(alpha<.001||f0===f1){
   obj.matrix.fromArray(p.keys,f0*16).transpose()
  }else{
   mA.fromArray(p.keys,f0*16).transpose().decompose(pA,qA,sA)
   mB.fromArray(p.keys,f1*16).transpose().decompose(pB,qB,sB)
   pA.lerp(pB,alpha);qA.slerp(qB,alpha)
   obj.matrix.compose(pA,qA,sA)
  }
  obj.matrixWorldNeedsUpdate=true
  obj.material.emissive.set(picked===p?0x80411b:0)
 }
 wireGroup.visible=leadsOn
 if(leadsOn)for(const w of study.wires){
  let k0=f0*w.n*3,k1=f1*w.n*3
  for(let i=0;i<w.n-1;i++,k0+=3,k1+=3){
   a0.fromArray(w.points,k0);a1.fromArray(w.points,k0+3)
   if(alpha>=.001&&f0!==f1){
    b0.fromArray(w.points,k1);b1.fromArray(w.points,k1+3)
    a0.lerp(b0,alpha);a1.lerp(b1,alpha)
   }
   dv.subVectors(a1,a0)
   dummy.position.lerpVectors(a0,a1,.5);dummy.scale.set(1,dv.length()+.22,1);dummy.quaternion.setFromUnitVectors(yaxis,dv.normalize());dummy.updateMatrix();w.obj.setMatrixAt(i,dummy.matrix)
  }
  w.obj.instanceMatrix.needsUpdate=true
 }
 if($('#scrub')){
  const totalSec=+((study.frames-1)/study.fps).toFixed(2)
  $('#scrub').value=poseIndex;$('#time').textContent=(clamped/study.fps).toFixed(2)+' / '+totalSec+' s'
  const r0=study.angles[f0],r1=study.angles[f1]
  const lerpA=idx=>r0[idx]+(r1[idx]-r0[idx])*alpha
  $('#readout').textContent='Body '+lerpA(0).toFixed(1)+'°  ·  Head R '+lerpA(1).toFixed(1)+'°  P '+lerpA(2).toFixed(1)+'°  Y '+lerpA(3).toFixed(1)+'°'
  if($('#motors'))$('#motors').innerHTML=[4,5,6,7,8,9].map((idx,i)=>line('Motor '+i,lerpA(idx).toFixed(2)+'°')).join('')
 }
 invalidate()
}
function showWorkshop(){
 const active=activeRig()
 rig.visible=active;group.visible=!active;stage.classList.toggle("study",active)
 if(active){
  rig.scale.setScalar(span/330);rig.position.copy(bench.position);rig.position.z+=67*span/330
  applyStudy(poseIndex)
 }
 $('#share').hidden=active;$('#history').hidden=active;$('#print').hidden=active;$('#reload').hidden=active
 $('#test').hidden=active||!model.joint
}
function clearProbe(){
 dispose(probe);probePts=[];probeDistance='';badge.textContent=''
}
function inspectHit(e){
 const r=canvas.getBoundingClientRect()
 ray.setFromCamera({x:2*(e.clientX-r.left)/r.width-1,y:1-2*(e.clientY-r.top)/r.height},camera)
 const hit=ray.intersectObjects(study.parts.filter(p=>p.object.visible).map(p=>p.object),false)[0]
 picked=study.parts.find(p=>p.object===hit?.object)
 if(!picked){badge.textContent='';applyStudy(poseIndex);return}
 if(checking){
  if(probePts.length===2)clearProbe()
  const pt=rig.worldToLocal(hit.point.clone());probePts.push(pt)
  const dot=new T.Mesh(new T.SphereGeometry(2.4,16,8),new T.MeshBasicMaterial({color:0xffb84c,depthTest:false}))
  dot.position.copy(pt);dot.renderOrder=7;probe.add(dot)
  if(probePts.length===2){
   const l=new T.Line(new T.BufferGeometry().setFromPoints(probePts),new T.LineBasicMaterial({color:0xffd55c,depthTest:false}));l.renderOrder=6;probe.add(l)
   probeDistance='Mesh distance ≈ '+probePts[0].distanceTo(probePts[1]).toFixed(2)+' mm'
  }
  badge.textContent=probeDistance||'Pick the second point'
 }else badge.textContent=picked.name+' · '+size(picked.object.geometry.boundingBox.getSize(new T.Vector3()).toArray())
 applyStudy(poseIndex)
}
function rigPanel(){
 const source=$('#source')
 source.hidden=mode!==1
 if(mode!==1)return
 source.innerHTML=(model.hasStudy?'<select id="subject" aria-label="Simulation model"><option value="rig">Reachy 120% · Rev J</option><option value="model">'+esc(model.title)+'</option></select>':'<span>'+esc(model.title)+'</span>')+'<small>'+(activeRig()?'CAD motion · 121 poses':model.joint?'MuJoCo · hinge':'Static model')+'</small>'
 if($('#subject')){$('#subject').value=activeRig()?'rig':'model';$('#subject').onchange=e=>chooseRig(e.target.value==='rig')}
 if(!activeRig())return
 $('#bottom').innerHTML='<div class="row playback">'+btn('restart','','Restart','','Restart')+btn('play',start===null?'play':'pause',start===null?'Play motion':'Pause','','')+'<input id="scrub" aria-label="Motion frame" type="range" min="0" max="'+(study.frames-1)+'" value="'+poseIndex+'"><span id="time"></span><select id="rate" aria-label="Speed">'+[.25,.5,1,2].map(n=>'<option value="'+n+'" '+(n===runSpeed?'selected':'')+'>'+n+'×</option>').join('')+'</select></div><div class="row lower"><span id="readout"></span><button id="cutaway" class="'+(inside?'on':'')+'">Cutaway</button><button id="probe" class="'+(checking?'on':'')+'">Measure</button></div>'
 click('restart',()=>{start=null;elapsed=0;checking=false;clearProbe();spin=false;applyStudy(0);fit();bars();panel()})
 click('play',play)
 click('cutaway',()=>{inside=!inside;leadsOn=inside;clearProbe();picked=null;bars();panel()})
 click('probe',()=>{checking=!checking;start=null;clearProbe();bars();if(checking)badge.textContent='Pick two points · paused'})
 $('#rate').onchange=e=>{runSpeed=+e.target.value;if(start!==null)start=performance.now()-elapsed/runSpeed}
 $('#scrub').oninput=e=>{
  start=null;elapsed=+e.target.value*1000/study.fps;clearProbe();applyStudy(+e.target.value)
  $('#play').innerHTML=icon('play');$('#play').setAttribute('aria-label','Play motion')
 }
 applyStudy(poseIndex)
}
function motionSettings(){
 side.innerHTML='<h3>Motion study</h3><p>Jump to a recorded pose</p><div class="segments"><button data-pose="0">Home</button><button data-pose="30">Left</button><button data-pose="60">Right</button><button data-pose="90">Tilt</button></div>'+toggle('loop','Loop playback',repeat)+toggle('wires','Cable paths',leadsOn)+toggle('spin','Orbit camera',spin)+toggle('props','Desk accessories',showTools)+toggle('lamp','Task lamp',lampOn)+'<hr><h3>Motor angles</h3><div id="motors"></div><p>Revision J · 20 frames/s. Recorded CAD poses and routed cables. No live hardware, contact or load analysis.</p>'
 bind('[data-pose]','pose',v=>{start=null;checking=false;clearProbe();elapsed=+v*1000/study.fps;applyStudy(+v);bars()})
 $('#loop').onchange=e=>repeat=e.target.checked
 $('#wires').onchange=e=>{leadsOn=e.target.checked;applyStudy(poseIndex)}
 $('#spin').onchange=e=>{spin=e.target.checked;stamp=0;invalidate()}
 $('#lamp').disabled=!showTools
 $('#props').onchange=e=>{showTools=e.target.checked;$('#lamp').disabled=!showTools;lightDesk()}
 $('#lamp').onchange=e=>{lampOn=e.target.checked;lightDesk()}
 applyStudy(poseIndex)
}
function roomFacing(){
 if(mode!==1||!bench.userData.room)return
 const room=bench.userData.room
 room.visible=deskView!==2
 room.userData.rear.visible=camera.position.y<bench.position.y+span*1.8
 room.userData.left.visible=camera.position.x>bench.position.x-span*4
 room.userData.light.intensity=span*span*1.15;room.userData.light.distance=span*3.5
}

// --- Build it: 3D Printer Bed Simulation, Animated Parts Assembly & Role Explorer ---
const printerGroup=new T.Group(),asmGuideGroup=new T.Group()
printerGroup.visible=false;asmGuideGroup.visible=false;scene.add(printerGroup,asmGuideGroup)
const printCut=new T.Plane(new T.Vector3(0,0,-1),1000)
const FALLBACK_PRINTERS=[
 {id:'bambu_a1',name:'Bambu Lab A1 / P1S / X1C',bed:[256,256,256]},
 {id:'bambu_a1_mini',name:'Bambu Lab A1 mini',bed:[180,180,180]},
 {id:'prusa_mk4',name:'Prusa MK4S',bed:[250,210,220]},
 {id:'voron_350',name:'Voron 2.4 350',bed:[350,350,350]}
]
const MATERIALS={
 pla:{name:'PLA',density:1.24,temp:'210°C / 60°C',speed:1},
 petg:{name:'PETG',density:1.27,temp:'245°C / 75°C',speed:.82},
 abs:{name:'ABS',density:1.04,temp:'260°C / 100°C',speed:.88},
 tpu:{name:'TPU',density:1.21,temp:'225°C / 45°C',speed:.55}
}
let buildView='bed',printerId='bambu_a1',printMat='pla',layerH=.2,infillPct=20,printProgress=1,printPlaying=false,printSpeed=1,printLastT=0
let bedLayout=null,builtPrinterKey='',zCarriageObj=null,gantryObj=null,headObj=null,nozzleRing=null,nozzleLight=null,hotTrail=null,travelLine=null,toolpathCache=null,toolpathKey=''
let asmSteps=[],asmIndex=0,asmT=1,asmPlaying=false,asmLastT=0,asmHold=0,asmDemoT=0

function getPrinters(){return model?.printers?.length?model.printers:FALLBACK_PRINTERS}
function getPrinter(){const list=getPrinters();return list.find(p=>p.id===printerId)||list[0]}
function sliceMeshAtZ(posArr,ox,oy,oz,zCut){
 const segs=[]
 for(let i=0;i<posArr.length;i+=9){
  const ax=posArr[i]+ox,ay=posArr[i+1]+oy,az=posArr[i+2]+oz
  const bx=posArr[i+3]+ox,by=posArr[i+4]+oy,bz=posArr[i+5]+oz
  const cx=posArr[i+6]+ox,cy=posArr[i+7]+oy,cz=posArr[i+8]+oz
  const lo=Math.min(az,bz,cz),hi=Math.max(az,bz,cz)
  if(zCut<=lo||zCut>=hi)continue
  const pts=[]
  const hit=(x1,y1,z1,x2,y2,z2)=>{
   if((z1<zCut&&z2>=zCut)||(z2<zCut&&z1>=zCut)){
    const t=(zCut-z1)/(z2-z1)
    pts.push(x1+(x2-x1)*t,y1+(y2-y1)*t)
   }
  }
  hit(ax,ay,az,bx,by,bz);hit(bx,by,bz,cx,cy,cz);hit(cx,cy,cz,ax,ay,az)
  if(pts.length>=4){
   const dx=pts[2]-pts[0],dy=pts[3]-pts[1]
   if(dx*dx+dy*dy>1e-4)segs.push([pts[0],pts[1],pts[2],pts[3]])
  }
 }
 return segs
}
function orderSegments(segs){
 if(segs.length<=1)return segs
 const used=new Uint8Array(segs.length),out=[]
 let idx=0
 for(let k=0;k<segs.length;k++){
  used[idx]=1
  const s=segs[idx];out.push(s)
  let best=-1,bestD=1e12,flipBest=false
  const ex=s[2],ey=s[3]
  for(let j=0;j<segs.length;j++){
   if(used[j])continue
   const c=segs[j]
   const d1=(c[0]-ex)*(c[0]-ex)+(c[1]-ey)*(c[1]-ey)
   const d2=(c[2]-ex)*(c[2]-ex)+(c[3]-ey)*(c[3]-ey)
   if(d1<bestD){bestD=d1;best=j;flipBest=false}
   if(d2<bestD){bestD=d2;best=j;flipBest=true}
  }
  if(best<0)break
  if(flipBest){const c=segs[best];segs[best]=[c[2],c[3],c[0],c[1]]}
  idx=best
 }
 return out
}
function buildInfill(segs,layerIdx,spacing){
 if(segs.length<3)return []
 // Rotate 45 deg / -45 deg alternating diagonal hatches inside real cross-section
 const ang=(layerIdx%2===0?Math.PI/4:-Math.PI/4),ca=Math.cos(ang),sa=Math.sin(ang)
 const rsegs=segs.map(s=>[
  s[0]*ca-s[1]*sa,s[0]*sa+s[1]*ca,
  s[2]*ca-s[3]*sa,s[2]*sa+s[3]*ca
 ])
 let minY=1e9,maxY=-1e9
 for(const s of rsegs){if(s[1]<minY)minY=s[1];if(s[3]<minY)minY=s[3];if(s[1]>maxY)maxY=s[1];if(s[3]>maxY)maxY=s[3]}
 const hatches=[];let row=0
 for(let y=minY+spacing*.6;y<maxY-spacing*.4;y+=spacing,row++){
  const xs=[]
  for(const s of rsegs){
   if((s[1]<y&&s[3]>=y)||(s[3]<y&&s[1]>=y)){
    xs.push(s[0]+(s[2]-s[0])*((y-s[1])/(s[3]-s[1])))
   }
  }
  if(xs.length<2)continue
  xs.sort((a,b)=>a-b)
  const pairs=[]
  for(let k=0;k+1<xs.length;k+=2){
   if(xs[k+1]-xs[k]>1.2)pairs.push([xs[k]+.35,xs[k+1]-.35])
  }
  if(row%2===1)pairs.reverse()
  for(const [x0,x1] of pairs){
   const a=row%2===1?x1:x0,b=row%2===1?x0:x1
   hatches.push([a*ca+y*sa,-a*sa+y*ca,b*ca+y*sa,-b*sa+y*ca])
  }
 }
 return hatches
}
function ensureToolpaths(){
 if(!bedLayout||!model)return null
 const key=printerId+':'+layerH+':'+infillPct+':'+model.versions.length+':'+model.modelMtime
 if(toolpathCache&&toolpathKey===key)return toolpathCache
 toolpathKey=key
 const maxZ=bedLayout.maxZ,est=estimatePrint()
 // Sample up to 64 representative horizontal slice heights (fast <12ms, super accurate!)
 const nSlices=Math.min(64,Math.max(1,est.totalLayers))
 const infillStep=Math.max(2.6,11.5-infillPct*.085)
 const layers=[]
 for(let L=0;L<nSlices;L++){
  const zCut=Math.min(maxZ-.04,(L+.5)*(maxZ/nSlices))
  const moves=[]
  let prevX=null,prevY=null
  for(let i=0;i<model.parts.length;i++){
   const p=model.parts[i];if(p.role!=='print')continue
   const off=bedLayout.offsets[p.id],obj=group.children[i]
   if(!off||!obj)continue
   const raw=sliceMeshAtZ(obj.geometry.attributes.position.array,off[0],off[1],off[2],zCut)
   if(!raw.length)continue
   const ordered=orderSegments(raw)
   const infill=buildInfill(raw,L,infillStep)
   const combined=[...ordered,...infill]
   for(const s of combined){
    if(prevX!==null){
     const gap=Math.hypot(s[0]-prevX,s[1]-prevY)
     if(gap>2.2)moves.push({x0:prevX,y0:prevY,x1:s[0],y1:s[1],len:gap*.55,travel:true})
    }
    const len=Math.hypot(s[2]-s[0],s[3]-s[1])
    if(len>.05){
     moves.push({x0:s[0],y0:s[1],x1:s[2],y1:s[3],len,travel:false})
     prevX=s[2];prevY=s[3]
    }
   }
  }
  let total=0
  for(const mv of moves)total+=mv.len
  layers.push({z:zCut,moves,total:Math.max(.001,total)})
 }
 toolpathCache=layers
 return layers
}
function computeBedLayout(){
 toolpathCache=null
 if(!model){bedLayout=null;return}
 const [bx,by,bz]=getPrinter().bed,margin=5,gap=6
 let x=margin,y=margin,row=0,maxX=margin,maxY=margin,maxZ=0,totalVol=0
 const placed=[],overflowIds=new Set()
 for(let i=0;i<model.parts.length;i++){
  const p=model.parts[i];if(p.role!=='print')continue
  const obj=group.children[i];if(!obj)continue
  obj.geometry.computeBoundingBox()
  const bb=obj.geometry.boundingBox,sz=bb.getSize(new T.Vector3())
  const w=sz.x,l=sz.y,h=sz.z
  if(x>margin&&x+w>bx-margin){x=margin;y+=row+gap;row=0}
  const over=x+w>bx-margin||y+l>by-margin||h>bz
  if(over)overflowIds.add(p.id)
  placed.push({id:p.id,name:p.name,x,y,w,l,h,min:bb.min.clone()})
  maxX=Math.max(maxX,x+w);maxY=Math.max(maxY,y+l);maxZ=Math.max(maxZ,h);totalVol+=p.volume
  x+=w+gap;row=Math.max(row,l)
 }
 const usedW=Math.max(0,maxX-margin),usedL=Math.max(0,maxY-margin)
 const shiftX=Math.max(margin,(bx-usedW)/2)-margin,shiftY=Math.max(margin,(by-usedL)/2)-margin
 const offsets={},boxes=[]
 for(const item of placed){
  const ox=item.x+shiftX-item.min.x,oy=item.y+shiftY-item.min.y,oz=-item.min.z
  offsets[item.id]=[ox,oy,oz]
  boxes.push({id:item.id,name:item.name,x0:item.x+shiftX,y0:item.y+shiftY,x1:item.x+shiftX+item.w,y1:item.y+shiftY+item.l,h:item.h})
 }
 bedLayout={fits:overflowIds.size===0,bed:[bx,by,bz],offsets,boxes,maxZ,totalVol,footprint:[usedW,usedL],overflowIds}
}
function estimatePrint(){
 const mat=MATERIALS[printMat]||MATERIALS.pla
 const maxZ=bedLayout?.maxZ||0,volCm3=(bedLayout?.totalVol||0)/1000
 const totalLayers=Math.max(1,Math.ceil(maxZ/layerH))
 const fillFrac=Math.min(1,.34+.66*(infillPct/100))
 const massG=volCm3*mat.density*fillFrac
 const filamentM=massG/(mat.density*Math.PI*.875*.875)
 const minutes=volCm3>0?Math.max(4,Math.round(volCm3*(.2/layerH)*(.55+.45*infillPct/100)*1.65/mat.speed+4)):0
 const hrs=Math.floor(minutes/60),mins=minutes%60
 const timeStr=hrs?(hrs+'h '+mins+'m'):(mins+' min')
 return {mat,totalLayers,massG,filamentM,minutes,timeStr,maxZ}
}
function ensurePrinterScene(){
 const prof=getPrinter()
 if(builtPrinterKey===prof.id&&printerGroup.children.length)return
 dispose(printerGroup);builtPrinterKey=prof.id
 const [bx,by,bz]=prof.bed
 // Textured gold/charcoal PEI sheet texture
 const c=document.createElement('canvas');c.width=1024;c.height=1024
 const ctx=c.getContext('2d')
 ctx.fillStyle='#24211c';ctx.fillRect(0,0,1024,1024)
 let s=77;const r=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296)
 for(let i=0;i<18000;i++){ctx.fillStyle=r()>.45?'rgba(218,176,105,.075)':'rgba(0,0,0,.14)';ctx.fillRect(r()*1024,r()*1024,2,2)}
 const sx=1024/bx,sy=1024/by
 for(let x=0;x<=bx;x+=10){
  const px=x*sx;ctx.strokeStyle=x%50===0?'rgba(235,198,125,.30)':'rgba(235,198,125,.10)';ctx.lineWidth=x%50===0?1.6:1
  ctx.beginPath();ctx.moveTo(px,0);ctx.lineTo(px,1024);ctx.stroke()
 }
 for(let y=0;y<=by;y+=10){
  const py=1024-y*sy;ctx.strokeStyle=y%50===0?'rgba(235,198,125,.30)':'rgba(235,198,125,.10)';ctx.lineWidth=y%50===0?1.6:1
  ctx.beginPath();ctx.moveTo(0,py);ctx.lineTo(1024,py);ctx.stroke()
 }
 ctx.save();ctx.setLineDash([8,6]);ctx.strokeStyle='rgba(245,170,82,.42)';ctx.lineWidth=2
 ctx.strokeRect(5*sx,5*sy,(bx-10)*sx,(by-10)*sy);ctx.restore()
 ctx.fillStyle='rgba(245,196,120,.82)';ctx.font='bold 24px Consolas';ctx.textAlign='left'
 ctx.fillText(prof.name.toUpperCase(),28,996)
 ctx.textAlign='right';ctx.fillText(bx+' × '+by+' × '+bz+' mm  ·  TEXTURED PEI',996,996)
 ctx.textAlign='left';ctx.font='18px Consolas';ctx.fillStyle='rgba(155,215,255,.72)';ctx.fillText('0,0',14,964)
 // Rear nozzle wipe pad graphic
 ctx.fillStyle='#3b3d42';ctx.fillRect(420,10,184,22)
 const peiTex=new T.CanvasTexture(c);peiTex.colorSpace=T.SRGBColorSpace;peiTex.anisotropy=Math.min(renderer.capabilities.getMaxAnisotropy(),8)
 const addBox=(w,d,h,x,y,z,color,metalness=.2,roughness=.55,parent=printerGroup)=>{
  const m=new T.Mesh(new T.BoxGeometry(w,d,h),color.isMaterial?color:new T.MeshStandardMaterial({color,metalness,roughness}))
  m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m
 }
 // Sub-bed heated aluminum carriage & PEI magnetic plate (top sits at Z=0)
 addBox(bx+14,by+14,7,bx/2,by/2,-5.5,0x272b30,.45,.45)
 addBox(bx,by,2,bx/2,by/2,-1,0x3a3226,.35,.5)
 const peiTop=new T.Mesh(new T.PlaneGeometry(bx,by),new T.MeshStandardMaterial({map:peiTex,roughness:.62,metalness:.22}))
 peiTop.position.set(bx/2,by/2,.05);peiTop.receiveShadow=true;printerGroup.add(peiTop)
 // Front alignment tab & corner bed clips
 addBox(46,12,2.2,bx/2,-6,-1,0x2b251c,.3,.55)
 for(const cx of [10,bx-10])for(const cy of [10,by-10])addBox(12,12,2.5,cx,cy,-8.2,0x555c63,.5,.4)
 // Subtle build-volume wireframe envelope
 const cage=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(bx,by,bz)),new T.LineBasicMaterial({color:0x7fb4e6,transparent:true,opacity:.22}))
 cage.position.set(bx/2,by/2,bz/2);printerGroup.add(cage)
 // Printer vertical Z-columns, leadscrews, and top bridge
 const colH=bz+34
 for(const sideX of [-16,bx+16]){
  addBox(14,18,colH,sideX,by*.52,colH/2-12,0x252a30,.55,.38)
  const screw=new T.Mesh(new T.CylinderGeometry(3.2,3.2,colH-16,12),new T.MeshStandardMaterial({color:0xa8b3bc,metalness:.75,roughness:.28}))
  screw.rotation.x=Math.PI/2;screw.position.set(sideX+(sideX<0?10:-10),by*.52,colH/2-12);printerGroup.add(screw)
 }
 addBox(bx+46,18,14,bx/2,by*.52,bz+22,0x252a30,.55,.38)
 // Base chassis rails
 addBox(bx+46,by+34,12,bx/2,by/2,-16,0x191d22,.35,.55)
 // Z-carriage with left & right CoreXY Y-guide rails (tracks nozzleZ)
 zCarriageObj=new T.Group();printerGroup.add(zCarriageObj)
 for(const sideX of [-12,bx+12]){
  addBox(8,by+24,8,sideX,by/2,34,0x2e353d,.55,.38,zCarriageObj)
  addBox(3,by+16,3,sideX+(sideX<0?4.5:-4.5),by/2,34,0xb8c3cc,.8,.24,zCarriageObj)
 }
 // Movable X-gantry rail riding on the Y-rails
 gantryObj=new T.Group();zCarriageObj.add(gantryObj)
 addBox(bx+26,10,12,bx/2,0,34,0x343b43,.6,.35,gantryObj)
 addBox(bx+20,4,4,bx/2,-6,34,0xc2ccd4,.8,.25,gantryObj)
 // Movable extruder toolhead (nozzle tip sits at local (0,0,0))
 headObj=new T.Group();gantryObj.add(headObj)
 addBox(24,22,28,0,0,28,0x2b323b,.25,.48,headObj)
 addBox(26,6,5,0,-10,34,0x4998e8,.1,.3,headObj)
 addBox(14,14,8,0,0,12,0x9ea8b0,.75,.3,headObj)
 const nozzle=new T.Mesh(new T.ConeGeometry(3.2,7,14),new T.MeshStandardMaterial({color:0xd9a148,metalness:.85,roughness:.25}))
 nozzle.rotation.x=-Math.PI/2;nozzle.position.set(0,0,3.5);headObj.add(nozzle)
 nozzleRing=new T.Mesh(new T.TorusGeometry(2.6,.75,8,20),new T.MeshBasicMaterial({color:0xff9d3b}))
 nozzleRing.position.set(0,0,.4);headObj.add(nozzleRing)
 nozzleLight=new T.PointLight(0xff9a3c,0,70,2);nozzleLight.position.set(0,0,3);headObj.add(nozzleLight)
 // Luminous active-layer molten filament trail + Z-hop travel arc indicator
 hotTrail=new T.LineSegments(new T.BufferGeometry(),new T.LineBasicMaterial({color:0xff9838,transparent:true,opacity:.95}))
 hotTrail.renderOrder=4;printerGroup.add(hotTrail)
 travelLine=new T.Line(new T.BufferGeometry(),new T.LineBasicMaterial({color:0x76c7ff,transparent:true,opacity:.65}))
 travelLine.renderOrder=5;printerGroup.add(travelLine)
}
function updatePrinterSim(){
 if(!bedLayout||!gantryObj||!headObj)return
 const [bx,by,bz]=bedLayout.bed,est=estimatePrint(),maxZ=Math.max(.1,bedLayout.maxZ)
 const parkZ=Math.min(bz-34,Math.max(46,maxZ+28)),parkY=by-18,parkX=22
 const layers=ensureToolpaths()
 if(printProgress>=.999||!bedLayout.boxes.length||!layers?.length){
  printCut.constant=maxZ+2
  zCarriageObj.position.set(0,0,parkZ);gantryObj.position.set(0,parkY,0);headObj.position.set(parkX,0,0)
  if(nozzleRing)nozzleRing.visible=false
  if(nozzleLight)nozzleLight.intensity=0
  if(hotTrail)hotTrail.visible=false
  if(travelLine)travelLine.visible=false
  const curLayer=est.totalLayers
  if($('#printScrub'))$('#printScrub').value=1000
  if($('#printLayer'))$('#printLayer').textContent='Layer '+curLayer+' / '+est.totalLayers+' · '+maxZ.toFixed(1)+' mm'
  if($('#printMeta'))$('#printMeta').textContent=getPrinter().name+' · '+est.mat.name+' · ~'+est.massG.toFixed(1)+' g · ~'+est.timeStr
  return
 }
 // Choreography: 0..0.04 approach from park, 0.04..0.96 true sliced layers, 0.96..1.00 park lift
 const pBody=Math.max(0,Math.min(1,(printProgress-.04)/.92))
 const layerFloat=pBody*layers.length
 const sliceIdx=Math.min(layers.length-1,Math.floor(layerFloat))
 const layerPhase=Math.min(1,layerFloat-sliceIdx)
 const layer=layers[sliceIdx]
 const curZ=Math.max(.08,pBody*maxZ)
 printCut.constant=curZ+.04

 // Find exact nozzle position and extruded segments on current layer
 let nx=bx/2,ny=by/2,nz=curZ,extruding=false
 const trailPts=[]
 let travelPts=null

 if(printProgress<.04){
  const u=easeOutCubic(printProgress/.04)
  const first=layers[0].moves[0]
  const tx=first?first.x0:bx/2,ty=first?first.y0:by/2
  nx=parkX+(tx-parkX)*u;ny=parkY+(ty-parkY)*u;nz=parkZ+(layers[0].z-parkZ)*u
  printCut.constant=.05
 }else if(printProgress>.96){
  const u=easeInOutQuart((printProgress-.96)/.04)
  const lastM=layers[layers.length-1].moves
  const last=lastM[lastM.length-1]
  const fx=last?last.x1:bx/2,fy=last?last.y1:by/2
  nx=fx+(parkX-fx)*u;ny=fy+(parkY-fy)*u;nz=maxZ+(parkZ-maxZ)*u
  printCut.constant=maxZ+2
 }else{
  const targetDist=layerPhase*layer.total
  let acc=0
  for(const mv of layer.moves){
   if(acc+mv.len<=targetDist){
    if(!mv.travel)trailPts.push(mv.x0,mv.y0,curZ+.16,mv.x1,mv.y1,curZ+.16)
    acc+=mv.len;nx=mv.x1;ny=mv.y1
   }else{
    const segT=Math.max(0,Math.min(1,(targetDist-acc)/Math.max(.0001,mv.len)))
    nx=mv.x0+(mv.x1-mv.x0)*segT;ny=mv.y0+(mv.y1-mv.y0)*segT
    if(mv.travel){
     // Realistic parabolic Z-hop arc between islands/parts
     const hop=Math.sin(segT*Math.PI)*2.0
     nz=curZ+hop;extruding=false
     travelPts=[mv.x0,mv.y0,curZ+.2,nx,ny,nz+.2,mv.x1,mv.y1,curZ+.2]
    }else{
     extruding=true
     trailPts.push(mv.x0,mv.y0,curZ+.16,nx,ny,curZ+.16)
    }
    break
   }
  }
 }

 zCarriageObj.position.set(0,0,nz)
 gantryObj.position.set(0,ny,0)
 headObj.position.set(nx,0,0)
 if(nozzleRing){
  nozzleRing.visible=extruding
  if(extruding)nozzleRing.scale.setScalar(.86+.2*Math.sin(performance.now()*.028))
 }
 if(nozzleLight)nozzleLight.intensity=extruding?320:45
 if(hotTrail){
  hotTrail.visible=trailPts.length>=6
  if(hotTrail.visible){
   hotTrail.geometry.dispose()
   hotTrail.geometry=new T.BufferGeometry()
   hotTrail.geometry.setAttribute('position',new T.Float32BufferAttribute(trailPts,3))
  }
 }
 if(travelLine){
  travelLine.visible=!!travelPts
  if(travelPts){
   travelLine.geometry.dispose()
   travelLine.geometry=new T.BufferGeometry()
   travelLine.geometry.setAttribute('position',new T.Float32BufferAttribute(travelPts,3))
  }
 }
 const curLayer=Math.min(est.totalLayers,Math.max(1,Math.ceil(pBody*est.totalLayers)))
 if($('#printScrub'))$('#printScrub').value=Math.round(printProgress*1000)
 if($('#printLayer'))$('#printLayer').textContent='Layer '+curLayer+' / '+est.totalLayers+' · '+curZ.toFixed(1)+' mm'
 if($('#printMeta'))$('#printMeta').textContent=getPrinter().name+' · '+est.mat.name+' · ~'+est.massG.toFixed(1)+' g · ~'+est.timeStr
}
function buildAssemblySteps(){
 asmSteps=[];asmIndex=0;asmT=1;asmPlaying=false
 if(!model)return
 if(Array.isArray(model.assembly)&&model.assembly.length){
  asmSteps=model.assembly.map((s,i)=>({title:s.title||('Step '+(i+1)),note:s.description||'',parts:s.parts||[]}))
  return
 }
 const moving=new Set(model.joint?.moving||[])
 const refs=model.parts.filter(p=>p.role==='reference'&&!moving.has(p.id))
 const prints=model.parts.filter(p=>p.role==='print')
 const buys=model.parts.filter(p=>p.role==='buy')
 const movers=model.parts.filter(p=>moving.has(p.id)&&p.role!=='print')
 if(refs.length)asmSteps.push({title:'Position '+refs.map(p=>p.name).join(' & '),note:'Place '+refs.map(p=>p.name).join(' and ')+' flat on the workbench and verify mounting dimensions.',parts:refs.map(p=>p.id)})
 prints.forEach((p,idx)=>{
  asmSteps.push({title:'Install '+p.name,note:idx===0?'Check printed fit on '+p.name+' first, then seat it cleanly onto its mating features.':'Align and seat '+p.name+' symmetrically opposite the previous part.',parts:[p.id]})
 })
 for(const p of buys){
  asmSteps.push({title:'Add '+p.name,note:'Install hardware component: '+p.name+' and check alignment.',parts:[p.id]})
 }
 if(movers.length){
  asmSteps.push({title:'Seat '+movers.map(p=>p.name).join(' & '),note:'Seat '+movers.map(p=>p.name).join(' and ')+' onto the pivot axis and confirm smooth rotation.',parts:movers.map(p=>p.id)})
 }
 asmSteps.push({title:'Complete assembly',note:(model.steps&&model.steps[model.steps.length-1])||'Verify full travel, cable slack, and clearances before use.',parts:[]})
}
function assemblyPartStates(){
 const map=new Map()
 const activeIds=new Set(asmSteps[asmIndex]?.parts||[])
 const doneIds=new Set()
 for(let i=0;i<asmIndex;i++)for(const id of asmSteps[i].parts)doneIds.add(id)
 const lift=Math.max(18,span*.42)
 group.children.forEach((o,i)=>{
  const id=o.name,p=model.parts[i]
  if(doneIds.has(id)||asmIndex>=asmSteps.length-1){map.set(id,{phase:'done',off:null});return}
  if(activeIds.has(id)){
   const isBase=p.role==='reference'&&!(model.joint?.moving||[]).includes(id)
   const off=isBase?new T.Vector3(0,-span*.16,span*.14):(o.userData.split?o.userData.split.clone().multiplyScalar(.75):new T.Vector3())
   if(!isBase)off.z=Math.max(lift,Math.abs(off.z)+lift*.65)
   map.set(id,{phase:'active',off,tiltX:isBase?0:(i%2?1:-1),tiltY:isBase?0:.5})
   return
  }
  map.set(id,{phase:'future',off:null})
 })
 return map
}
function updateAssemblyGuides(asmState){
 dispose(asmGuideGroup)
 if(!asmState)return
 const pulse=(performance.now()*.003)%1
 group.children.forEach(o=>{
  const st=asmState.get(o.name)
  if(!st||st.phase!=='active'||!st.off)return
  o.geometry.computeBoundingBox()
  const bb=o.geometry.boundingBox,c=bb.getCenter(new T.Vector3()),sz=bb.getSize(new T.Vector3())
  // Animated fading guide shaft + pulsing chevron during approach
  if(asmT<.86){
   const fade=Math.max(0,1-asmT/.86)
   const from=c.clone().add(st.off),to=c.clone(),dir=to.clone().sub(from).normalize()
   asmGuideGroup.add(new T.Line(new T.BufferGeometry().setFromPoints([from,to]),new T.LineBasicMaterial({color:0x7ec0ff,transparent:true,opacity:.65*fade})))
   const arrowPos=from.clone().lerp(to,.25+pulse*.65)
   const tip=new T.Mesh(new T.ConeGeometry(Math.max(1.5,span*.018),Math.max(4,span*.046),12),new T.MeshBasicMaterial({color:0x9bd2ff,transparent:true,opacity:.9*fade}))
   tip.position.copy(arrowPos);tip.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir)
   asmGuideGroup.add(tip)
  }
  // Expanding mint/cyan lock-in confirmation ring when part seats (0.76..1.0)
  if(asmT>=.74&&asmT<.995){
   const u=(asmT-.74)/.26
   const baseR=Math.max(6,Math.hypot(sz.x,sz.y)*.42)
   const ring=new T.Mesh(
    new T.RingGeometry(baseR*(.82+u*.38),baseR*(.90+u*.42),36),
    new T.MeshBasicMaterial({color:0x7ff0cb,side:T.DoubleSide,transparent:true,opacity:(1-u)*.78,depthWrite:false})
   )
   ring.position.set(c.x,c.y,bb.min.z+.25)
   asmGuideGroup.add(ring)
  }
 })
}
function setBuildView(view,openSide){
 if(!model)return
 buildView=view
 if(openSide)tool=openSide
 printPlaying=false;asmPlaying=false
 stage.style.background=mode===2&&buildView==='bed'?'radial-gradient(ellipse at 48% 54%,#202630,#0c0d10)':''
 if(view==='bed'){computeBedLayout();ensurePrinterScene();if(printProgress===0)printProgress=1}
 if(view==='assembly'){if(!asmSteps.length)buildAssemblySteps();asmT=0;asmLastT=0}
 hidden.clear();selected='';reset();fit();refresh();bars();panel()
}
function jumpAsm(idx){
 asmIndex=Math.max(0,Math.min(asmSteps.length-1,idx))
 asmT=asmIndex===asmSteps.length-1?1:0;asmHold=0;asmLastT=0;asmDemoT=0
 if(asmIndex===asmSteps.length-1&&model.joint)angle=0
 refresh();bars();panel()
}
function togglePrintPlay(){
 if(printProgress>=.995)printProgress=0
 printPlaying=!printPlaying;printLastT=0;bars();invalidate()
}
function toggleAsmPlay(){
 if(asmIndex>=asmSteps.length-1&&asmT>=1){asmIndex=0;asmT=0}
 asmPlaying=!asmPlaying;asmLastT=0;asmHold=0;bars();invalidate()
}


const click=(id,f)=>{const b=$('#'+id);if(b)b.onclick=f}
const bind=(sel,k,fn)=>all(sel).forEach(b=>b.onclick=()=>fn(b.dataset[k],b))
function bars(){
 const bar=$('#tools'),bottom=$('#bottom')
 $('nav .on')?.classList.remove('on');all('nav button')[mode].classList.add('on')
 const moved=!!(explosion||section||transparent||hidden.size||style||angle||!edges||spacing!==-1||up!==2||camera.zoom!==1)
 if(!mode)bar.innerHTML=(moved?btn('reset','','Reset','','Reset')+btn('options','down','Pose and view options','tiny'):'')+btn('views','cube','Views')+btn('explode','explode','Explode')+btn('section','section','Section')+btn('display','display','Display')+btn('parts','','Parts','','Parts')
 if(mode===1){
  bar.innerHTML=['Desk','Close-up','Top','Room'].map((v,i)=>'<button data-desk="'+i+'" aria-pressed="'+(deskView===i)+'" class="'+(deskView===i?'on':'')+'">'+v+'</button>').join('')+'<i></i>'+btn('rotate','rotate',activeRig()?'Motion':'Rotate','',activeRig()?'Motion':'Rotate')
  bar.prepend(bar.querySelector('[data-desk="3"]'))
  bind('[data-desk]','desk',i=>{deskView=+i;spin=false;fit();bars();panel()})
 }
 if(mode===2){
  const hasPrint=model.parts.some(p=>p.role==='print')
  bar.innerHTML=(hasPrint?btn('bview-bed','printer','3D Printer simulation',buildView==='bed'?'on':'','Print bed'):'')+btn('bview-assembly','layers','Step-by-step parts assembly',buildView==='assembly'?'on':'','Assembly')+btn('bview-parts','cube','Inspect build parts',buildView==='parts'?'on':'','Parts')+'<i></i>'+btn('steps','list','Build steps','',tool==='steps'?'Steps':'Steps')
 }
 bottom.hidden=mode===2&&buildView==='parts'&&!hidden.size
 if(mode===2&&buildView==='bed'){
  const est=estimatePrint()
  bottom.innerHTML='<div class="row playback">'+btn('printRestart','','Restart print','','Restart')+btn('printPlay',printPlaying?'pause':'play',printPlaying?'Pause print simulation':'Play print simulation','','')+'<input id="printScrub" aria-label="Print layer progress" type="range" min="0" max="1000" value="'+Math.round(printProgress*1000)+'"><span id="printLayer"></span><select id="printSpeed" aria-label="Simulation speed">'+[1,2,4].map(n=>'<option value="'+n+'" '+(n===printSpeed?'selected':'')+'>'+n+'×</option>').join('')+'</select></div><div class="row lower"><span id="printMeta"></span><button id="fitBed">Fit bed</button></div>'
 }else if(mode===2&&buildView==='assembly'){
  const cur=asmSteps[asmIndex]||{title:'Assembly'}
  bottom.innerHTML=btn('asmPrev','prev','Previous step')+btn('asmPlay',asmPlaying?'pause':'play',asmPlaying?'Pause assembly':'Play assembly','','')+btn('asmNext','next','Next step')+'<span id="asmMeta">Step '+(asmIndex+1)+' / '+Math.max(1,asmSteps.length)+' · '+esc(cur.title)+'</span>'+btn('asmRestart','','Restart assembly','','Restart')
 }else if(mode===2&&buildView==='parts'){
  bottom.innerHTML=hidden.size?btn('showAllBuild','','Show all parts','','Show all parts'):''
 }else{
  bottom.innerHTML=mode===0?btn('pointer','pointer','Select')+btn('options2','down','Pointer tools','tiny')+btn('measure','measure','Measure')+btn('edit','edit','Edit by hand')+btn('change','change','Change','','Change'):mode===1?btn('restart','','Restart','','Restart')+(model.joint?btn('play',start===null?'play':'pause',start===null?(elapsed?'Resume':'Run sweep'):'Pause','',start===null?(elapsed?'Resume':'Run sweep'):'Pause'):'')+btn('change','change','Change','','Change'):''
 }
 $('#safety').hidden=mode===1||(mode===2&&buildView!=='parts')
 for(const k of ['views','explode','section','display','parts','edit','steps','rotate']){
  const b=$('#'+k);if(!b)continue
  b.classList.toggle('on',tool===k||(k==='explode'&&!!explosion)||(k==='section'&&section)||(k==='display'&&transparent))
  b.onclick=()=>openTool(k)
 }
 click('bview-bed',()=>setBuildView('bed','steps'))
 click('bview-assembly',()=>setBuildView('assembly','steps'))
 click('bview-parts',()=>setBuildView('parts','parts'))
 click('printPlay',togglePrintPlay)
 click('printRestart',()=>{printPlaying=false;printProgress=0;refresh();bars();togglePrintPlay()})
 click('fitBed',()=>fit())
 if($('#printScrub'))$('#printScrub').oninput=e=>{printPlaying=false;printProgress=+e.target.value/1000;refresh();$('#printPlay').innerHTML=icon('play')}
 if($('#printSpeed'))$('#printSpeed').onchange=e=>{printSpeed=+e.target.value}
 click('asmPrev',()=>{asmPlaying=false;jumpAsm(asmIndex-1)})
 click('asmNext',()=>{asmPlaying=false;jumpAsm(asmIndex+1)})
 click('asmPlay',toggleAsmPlay)
 click('asmRestart',()=>{asmPlaying=false;jumpAsm(0)})
 click('showAllBuild',()=>{hidden.clear();refresh();bars();panel()})
 if(mode===2&&buildView==='bed')updatePrinterSim()
 $('#pointer')?.classList.toggle('on',!measure&&tool!=='edit')
 $('#measure')?.classList.toggle('on',measure)
 click('pointer',()=>{measure=false;tool='';reset();bars();panel()})
 click('measure',()=>{measure=!measure;tool='';reset();bars();panel()})
 click('options2',()=>pop('pointer','low'));click('options',()=>pop('options'))
 click('change',()=>pop('request','low'));click('reset',restore)
 click('restart',()=>{angle=0;start=null;elapsed=0;spin=false;fit();refresh();bars();panel();$('#rotateHint').hidden=true})
 click('play',play);rigPanel();paintChecks()
}
function openTool(k){
 if(!model||busy)return
 closePop()
 if(k==='explode'){explosion=tool==='explode'?0:(explosion||75);frame()}
 if(k==='section'){if(!section)plane=center.getComponent(axis);section=tool!=='section'}
 tool=tool===k?'':k
 if(k==='explode')tool=explosion?k:''
 if(k==='section')tool=section?k:''
 if(k==='edit')measure=false
 reset();refresh();bars();panel()
}
function restore(){
 explosion=0;section=false;transparent=false;measure=false;style=0;edges=true;spacing=-1;up=2;angle=0;flip=1;axis=0
 selected='';tool='';hidden.clear();makeGrid();reset();fit();refresh();bars();panel()
}
function switchMode(i){
 if(!model||busy)return
 closePop();mode=i;poseIndex=0;checking=false;clearProbe();start=null;elapsed=0;spin=false;stamp=0;printPlaying=false;asmPlaying=false;controls.maxPolarAngle=mode===1?Math.PI*.465:Math.PI;restore()
 if(i===2){
  explodeCurrent=0
  buildView=model.parts.some(p=>p.role==='print')?'bed':'assembly'
  printProgress=1;computeBedLayout();buildAssemblySteps();asmIndex=0;asmT=1;asmDemoT=0
  if(buildView==='bed')ensurePrinterScene()
 }
 tool=i===2?'steps':'';stage.style.background=i===1?'radial-gradient(ellipse at 42% 58%,#29282580,#0b0b0bbe),repeating-linear-gradient(18deg,#1b1a19 0px,#201f1d 2px,#1c1c1b 5px)':i===2&&buildView==='bed'?'radial-gradient(ellipse at 48% 54%,#202630,#0c0d10)':''
 $('#rotateHint').hidden=true
 if(i===1&&model.hasStudy&&!study)chooseRig(true)
 if(i===1&&!model.joint&&!model.hasStudy)tell('This assembly has no simulated joint. Drag to orbit.')
 fit();refresh();bars();panel()
}
function play(){
 if(activeRig()){
  checking=false;clearProbe()
  if(elapsed>=6000)elapsed=0
  start=start===null?performance.now()-elapsed/runSpeed:null;bars();invalidate();return
 }
 if(!model.joint){tell('No simulated joint');return}
 $('#rotateHint').hidden=true
 if(start===null)start=performance.now()-elapsed
 else start=null
 bars();invalidate()
}
function select(id){
 selected=id;refresh()
 all('.part').forEach(r=>r.classList.toggle('sel',r.dataset.id===id))
 if(!measure&&id&&tool==='parts'){expanded.add(id);panel()}
}
const fmt=x=>+(x/(unit?25.4:1)).toFixed(unit?3:2)
const units=()=>unit?'in':'mm'
const size=v=>v.map(fmt).join(' × ')+' '+units()
function unitMenu(){return '<label class="field">Units<select id="unit"><option>Metric</option><option>Imperial</option></select></label>'}
function wireUnits(){if($('#unit')){$('#unit').selectedIndex=unit;$('#unit').onchange=e=>{unit=e.target.selectedIndex;panel()}}}
function parts(){
 if(mode===2){buildPartsPanel();return}
 const j=model.joint
 side.innerHTML=model.parts.map((p,i)=>'<div class="row part '+(selected===p.id?'sel ':'')+(expanded.has(p.id)?'open ':'')+(hidden.has(p.id)?'dim':'')+'" data-id="'+p.id+'"><button class="tiny" data-expand="'+i+'" aria-label="Details of '+esc(p.name)+'">'+icon('down')+'</button><button class="pick" data-pick="'+i+'"><i class="swatch" style="background:'+esc(p.color)+';margin:0"></i><span>'+esc(p.name)+'</span></button><small>'+esc(p.role==='print'?'Print':p.role==='buy'?'Buy':'Reference')+'</small><button class="eye icon" data-eye="'+i+'" aria-label="'+(hidden.has(p.id)?'Show ':'Hide ')+esc(p.name)+'">'+icon(hidden.has(p.id)?'off':'eye')+'</button></div>'+(expanded.has(p.id)?'<div class="partdata">'+line('Size',size(p.size))+line('Volume',(p.volume/1000).toFixed(2)+' cm³')+'<button class="menu" data-only="'+i+'">Isolate part</button></div>':'')).join('')+'<div class="stack">'+line('Total solid volume',(model.parts.reduce((a,p)=>a+p.volume,0)/1000).toFixed(1)+' cm³')+line('Overall size',size(bounds.getSize(new T.Vector3()).toArray()))+unitMenu()+'</div>'+(hidden.size?'<button id="all" class="menu">Show all</button>':'')+(j?'<hr><details open><summary><b>Joints</b> <small>1</small></summary><label class="field">'+esc(j.name)+'<input type="number" min="'+-j.limit+'" max="'+j.limit+'" id="yaw" value="'+angle+'">°</label></details>':'')+(mode===0?'<hr><button class="menu" id="dims">'+icon('edit')+' Edit dimensions</button>':'')
 bind('[data-expand]','expand',i=>{let id=model.parts[i].id;expanded.has(id)?expanded.delete(id):expanded.add(id);panel()})
 bind('[data-pick]','pick',i=>select(model.parts[i].id))
 bind('[data-eye]','eye',i=>{let id=model.parts[i].id;hidden.has(id)?hidden.delete(id):hidden.add(id);reset();refresh();bars();panel()})
 bind('[data-only]','only',i=>{hidden.clear();model.parts.forEach((p,n)=>{if(n!==+i)hidden.add(p.id)});reset();refresh();bars();panel()})
 click('all',()=>{hidden.clear();refresh();bars();panel()});click('dims',()=>openTool('edit'))
 if(j)$('#yaw').onchange=e=>{angle=Math.min(j.limit,Math.max(-j.limit,+e.target.value));e.target.value=angle;refresh();bars()}
 wireUnits()
}
function dimensions(){
 side.innerHTML='<h3>Edit by hand</h3><p>Dimensions · mm</p><form>'+Object.entries(model.params).map(([k,[label,d,min,max,step]])=>'<label class="field">'+esc(label)+'<input type="number" name="'+esc(k)+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+esc(draft?.[k]??model.p[k])+'" required></label>').join('')+'<hr><div class="row right"><button id="undo" type="button">Discard</button><button class="white">Apply dimensions</button></div></form>'
 const update=()=>{draft=Object.fromEntries(new FormData($('form')));all('form input').forEach(n=>n.parentNode.classList.toggle('edited',+n.value!==model.p[n.name]))}
 if(draft)update()
 $('form').oninput=update
 $('form').onsubmit=e=>{e.preventDefault();update();load(Object.fromEntries(Object.entries(draft).map(([k,v])=>[k,+v])))}
 click('undo',()=>{draft=null;panel()})
}
function thumb(ids,alpha=false){
 const key=ids.join(',')+'|'+Number(alpha)+'|'+style+'|'+Number(edges)
 const cached=thumbCache.get(key)
 if(cached)return cached
 const shown=group.children.map(o=>o.visible),old=transparent,vis=[grid.visible,marks.visible,floor.visible,printerGroup.visible,asmGuideGroup.visible]
 const prevPos=group.children.map(o=>o.position.clone()),prevRot=group.children.map(o=>o.rotation.clone())
 transparent=alpha;grid.visible=marks.visible=floor.visible=printerGroup.visible=asmGuideGroup.visible=false
 group.children.forEach((o,i)=>{
  o.visible=ids.includes(o.name);o.position.set(0,0,0);o.rotation.set(0,0,0)
  o.material.transparent=alpha;o.material.opacity=alpha?.31:1;o.material.depthWrite=!alpha
  o.material.color.set(model.parts[i].color);o.material.emissive.set(0)
  o.children[0].visible=edges;o.traverse(c=>{c.material.clippingPlanes=[]})
 })
 const cam=camera.clone();cam.clearViewOffset();cam.left=-span*.82;cam.right=span*.82;cam.top=span*.82;cam.bottom=-span*.82;cam.zoom=1;cam.updateProjectionMatrix()
 const box=new T.Box3().setFromObject(group),at=box.getCenter(new T.Vector3())
 cam.position.copy(at).addScaledVector(new T.Vector3(.72,-1,.68),span*4);cam.lookAt(at)
 const tw=160,th=128
 const out=document.createElement('canvas');out.width=tw;out.height=th
 const target=new T.WebGLRenderTarget(tw,th);target.texture.colorSpace=T.SRGBColorSpace
 renderer.setRenderTarget(target);renderer.render(scene,cam)
 const bytes=new Uint8Array(tw*th*4);renderer.readRenderTargetPixels(target,0,0,tw,th,bytes);renderer.setRenderTarget(null);target.dispose()
 const ctx=out.getContext('2d'),img=ctx.createImageData(tw,th)
 for(let j=0;j<th;j++)img.data.set(bytes.subarray(j*tw*4,(j+1)*tw*4),(th-1-j)*tw*4)
 ctx.putImageData(img,0,0);transparent=old;[grid.visible,marks.visible,floor.visible,printerGroup.visible,asmGuideGroup.visible]=vis
 group.children.forEach((o,i)=>{o.visible=shown[i];o.position.copy(prevPos[i]);o.rotation.copy(prevRot[i])});refresh()
 const url=out.toDataURL()
 thumbCache.set(key,url)
 return url
}
function panel(){
 side.innerHTML='';side.className=['views','explode','section','display','rotate'].includes(tool)?'narrow':''
 if(tool==='parts')parts()
 if(tool==='edit')dimensions()
 if(tool==='checks')checksPanel()
 if(tool==='views'){
 side.innerHTML='<div class="row"><div class="grow"><h3>Views</h3><button class="menu" id="home">Home <kbd class="push">4</kbd></button><button class="menu" id="fit">Fit <kbd class="push">F</kbd></button>'+toggle('pin','Keep cube',keep)+'</div><div class="cube">'+cube()+'</div></div><hr><p>Saved views</p>'+views.map((v,i)=>'<button class="menu" data-restore="'+i+'">View '+(i+1)+'</button>').join('')+'<button id="saveview" class="menu">'+icon('plus')+' Save this view</button>'
 click('home',()=>fit());click('fit',fitCurrent);click('saveview',saveView)
 $('#pin').onchange=e=>{keep=e.target.checked;pinCube()}
 bind('[data-restore]','restore',i=>recall(i));wireCube()
 }
 if(tool==='explode'){
 side.innerHTML='<h3>Explode &nbsp; <kbd>Shift</kbd> <kbd>E</kbd></h3><div class="row"><label class="field">Amount <input style="width:57px" id="amount" type="number" min="0" max="100" value="'+explosion+'">%</label><input aria-label="Explode amount" type="range" id="range" min="0" max="100" value="'+explosion+'"></div>'
 for(const k of ['amount','range'])$('#'+k).oninput=e=>{explosion=Math.max(0,Math.min(100,+e.target.value));explodeCurrent=explosion;$('#'+(k==='amount'?'range':'amount')).value=explosion;frame();refresh();reset()}
 }
 if(tool==='section'){
 const lo=bounds.min.getComponent(axis),hi=bounds.max.getComponent(axis)
 side.innerHTML='<div class="row"><div class="grow"><h3>Section &nbsp; <kbd>X</kbd></h3><label class="field">Position <input id="position" type="number" step="any" value="'+fmt(plane)+'">'+units()+'</label><div class="line">Axis'+tabs('axis',['X','Y','Z'],axis)+'</div><div class="row"><button class="soft" id="mid">Center cut</button><button class="soft" id="flip">Flip</button></div></div><input type="range" class="vert" aria-label="Move cut" id="slice" min="'+lo+'" max="'+hi+'" step="any" value="'+plane+'"></div>'
 bind('[data-axis]','axis',n=>{axis=+n;plane=center.getComponent(axis);reset();panel();refresh()})
 $('#slice').oninput=e=>{plane=+e.target.value;$('#position').value=fmt(plane);reset();refresh()}
 $('#position').onchange=e=>{plane=Math.max(lo,Math.min(hi,+e.target.value*(unit?25.4:1)));reset();panel();refresh()}
 click('mid',()=>{plane=center.getComponent(axis);reset();panel();refresh()});click('flip',()=>{flip*=-1;reset();refresh()})
 }
 if(tool==='display'){
 const ids=model.parts.map(p=>p.id)
 side.innerHTML='<h3>Display &nbsp; <kbd>Shift</kbd> <kbd>T</kbd></h3><div class="thumbs">'+['Solid','Transparent'].map((v,i)=>'<button data-alpha="'+i+'" class="'+(+transparent===i?'on':'')+'"><img alt="" src="'+thumb(ids,!!i)+'">'+v+'</button>').join('')+'</div>'+tabs('style',['Standard','Part colors','Realistic'],style)+toggle('edges','Show edges',edges)+'<hr><label class="field">Floor grid<select id="floor">'+[-1,0,1,5,10,20,50].map(x=>'<option value="'+x+'" '+(spacing===x?'selected':'')+'>'+(x<0?'Auto ('+gridStep()+' mm)':x===0?'Off':x+' mm')+'</option>').join('')+'</select></label><div class="line">Up axis'+tabs('up',['Y','Z'],up-1)+'</div>'+unitMenu()
 bind('[data-alpha]','alpha',v=>{transparent=!!+v;refresh();bars();panel()})
 bind('[data-style]','style',v=>{style=+v;refresh();bars();panel()})
 bind('[data-up]','up',v=>{up=+v+1;makeGrid();fit();refresh();bars();panel()})
 $('#edges').onchange=e=>{edges=e.target.checked;refresh();bars()}
 $('#floor').onchange=e=>{spacing=+e.target.value;makeGrid();refresh();bars()};wireUnits()
 }
 if(tool==='rotate'&&activeRig()){motionSettings();return}
 if(tool==='rotate'){
 const j=model.joint
 side.innerHTML='<h3>Workbench</h3>'+toggle('spin','Orbit camera',spin)+toggle('props','Desk accessories',showTools)+toggle('lamp','Task lamp',lampOn)+'<p>Desk and ruler scale with the model. Use Measure in Editor for dimensions.</p>'+(j?'<hr><div class="line">'+esc(j.name)+'<b id="angle">'+angle.toFixed(1)+'°</b></div><input type="range" id="yaw" aria-label="Joint angle" min="'+(-j.limit)+'" max="'+j.limit+'" step=".1" value="'+angle+'"><button class="white" id="sweep">Run 4.5 s sweep</button><p>MuJoCo · '+j.torque+' N·m limit<br>Ideal hinge without contact or cable forces.</p>':'')
 if(j)$('#yaw').oninput=e=>{start=null;elapsed=0;angle=+e.target.value;pose();bars()}
 $('#lamp').disabled=!showTools
 $('#props').onchange=e=>{showTools=e.target.checked;$('#lamp').disabled=!showTools;lightDesk()}
 $('#lamp').onchange=e=>{lampOn=e.target.checked;lightDesk()}
 $('#spin').onchange=e=>{spin=e.target.checked;stamp=0;invalidate()};click('sweep',()=>{start=null;elapsed=0;play()})
 }
 if(tool==='steps')steps()
 pinCube()
}
// GeoSpec checks: fetched for every loaded revision, shown as a header status and a side panel
function loadChecks(){
 const target=model
 checks={state:'loading'};paintChecks()
 fetch('geospec').then(async r=>{
  const data=await r.json();if(!r.ok)throw Error(data.error)
  if(data.revision!==target.versions.length||data.modelMtime!==target.modelMtime)throw Error('The design changed in another tab. Reload this page to check it.')
  return {state:'done',report:data,groups:checkGroups(data)}
 }).catch(e=>({state:'error',message:e.message})).then(next=>{
  if(model!==target)return // a newer revision has its own request
  checks=next;paintChecks();if(tool==='checks')panel()
 })
}
const partName=id=>model.parts.find(p=>p.id===id)?.name||id
const plural=(n,word)=>n+' '+word+(n===1?'':'s')
const exact=x=>+(x/(unit?25.4:1)).toFixed(unit?4:3)+' '+units()
const volume=x=>(x<10?+x.toFixed(2):Math.round(x))+' mm³'
function checkGroups(r){
 const off=!r.interferenceChecked,by=s=>r.clearances.filter(c=>c.status===s),gaps=by('ok'),touching=by('contact').length
 const errorNames={interference:'overlap',clearance:'gap',keepOut:'keep-out zone',wall:'wall thickness'}
 const zones=new Map(r.keepOutChecks.map(z=>[z.zone,z.boundsMm]))
 const groups=[
  {title:'Overlaps',note:()=>off?'Off in rig.json':'None',issues:r.interferences.map(i=>({parts:[i.partA,i.partB],title:partName(i.partA)+' and '+partName(i.partB)+' overlap',detail:()=>volume(i.overlapVolumeMm3)+' shared'}))},
  {title:'Gaps',note:()=>off?'Off in rig.json':[gaps.length?'Smallest '+exact(Math.min(...gaps.map(c=>c.distanceMm))):'',touching?plural(touching,'pair')+' touching':''].filter(Boolean).join(' · ')||'No close parts',issues:by('tight').map(c=>({parts:[c.partA,c.partB],title:partName(c.partA)+' is too close to '+partName(c.partB),detail:()=>exact(c.distanceMm)+' gap, needs '+exact(r.minClearanceMm)}))},
  {title:'Walls',note:()=>!(r.minWallMm>0)?'Off in rig.json':r.printability.length?'None found under '+exact(r.minWallMm):'No printed parts',issues:r.printability.filter(p=>p.thinnestWallMm!==null).map(p=>({parts:[p.id],point:p.thinnestWallAt,title:p.name+' has a thin wall',detail:()=>exact(p.thinnestWallMm)+' at the marker, needs '+exact(r.minWallMm)}))},
  {title:'Keep-out zones',note:()=>r.keepOutChecks.length?plural(r.keepOutChecks.length,'zone')+' clear':'None defined',issues:r.keepOutChecks.flatMap(z=>z.violations.map(v=>({parts:[v.part],zone:z.boundsMm,title:partName(v.part)+' enters '+z.zone,detail:()=>volume(v.overlapVolumeMm3)+' inside the zone'})))},
  {title:'Overall size',note:()=>size(r.boundsMm),issues:r.summary.boundsOk?[]:[{parts:[],title:'Assembly is too large',detail:()=>size(r.boundsMm)+', limit '+size(r.maxBoundsMm)}]}
 ]
 if(r.errors.length)groups.unshift({title:'Could not check',note:()=>'',issues:r.errors.map(e=>({parts:e.subjects.filter(s=>model.parts.some(p=>p.id===s)),title:'The '+(errorNames[e.check]||e.check)+' check did not finish',detail:()=>e.subjects.map(s=>zones.has(s)?s:partName(s)).join(', ')+': '+e.message}))})
 return groups
}
const issueList=()=>checks.groups?.flatMap(g=>g.issues)||[]
function paintChecks(){
 const b=$('#checks'),n=issueList().length,passed=checks.report?.passed
 const [text,word]=checks.state==='loading'?['','Checking…']:checks.state==='error'?['!',' Checks did not run']:passed?['','Checks passed']:[String(n),n===1?' issue':' issues']
 b.disabled=!model;b.className=(checks.state==='loading'?'':passed?'ok':'bad')+(tool==='checks'?' on':'')
 b.setAttribute('aria-expanded',String(tool==='checks'));b.setAttribute('aria-label','Design checks: '+(text+word).trim())
 b.querySelector('span').innerHTML=esc(text)+'<span class="word">'+esc(word)+'</span>'
}
function openChecks(){
 if(!model||busy)return
 if(mode){switchMode(0);tool=''}
 openTool('checks')
}
function showIssue(i){
 const next=issueList()[i],same=issue===next,top=side.scrollTop
 reset()
 if(!same){
  // Markers are in assembled coordinates, so return the model to that pose first
  explosion=explodeCurrent=0;section=measure=false;angle=0;issue=next
  next.parts.forEach(id=>hidden.delete(id))
  if(next.point){
   const dot=new T.Mesh(new T.SphereGeometry(span*.013),new T.MeshBasicMaterial({color:0xff5a36,depthTest:false,transparent:true}))
   dot.position.fromArray(next.point);dot.renderOrder=5;marks.add(dot)
  }
  if(next.zone){
   const box=new T.Box3(new T.Vector3(...next.zone[0]),new T.Vector3(...next.zone[1])),s=box.getSize(new T.Vector3()),geo=new T.BoxGeometry(s.x,s.y,s.z)
   const fill=new T.Mesh(geo,new T.MeshBasicMaterial({color:0xff5a36,transparent:true,opacity:.3,depthTest:false}))
   const rim=new T.LineSegments(new T.EdgesGeometry(geo),new T.LineBasicMaterial({color:0xffb4a2,depthTest:false,transparent:true}))
   for(const o of [fill,rim]){box.getCenter(o.position);o.renderOrder=5;marks.add(o)}
  }
 }
 refresh();bars();panel();side.scrollTop=top;$('[data-issue="'+i+'"]')?.focus({preventScroll:true})
}
function checksPanel(){
 const r=checks.report,n=issueList().length
 const pill=checks.state==='loading'?'<small>Checking…</small>':checks.state==='error'?'<span class="pill-warn">Did not run</span>':r.passed?'<span class="pill-ok">Passed</span>':'<span class="pill-warn">'+plural(n,'issue')+'</span>'
 let html='<div class="row checkhead"><h3>Design checks</h3>'+pill+'</div>'
 if(modelStale)html+='<p>model.py changed on disk. These results are for the loaded version.</p>'
 if(checks.state==='loading')html+='<p>Measuring overlaps, gaps and walls. Large models can take several seconds.</p>'
 if(checks.state==='error')html+='<p>'+esc(checks.message)+'</p><button id="recheck" class="soft">Try again</button>'
 if(r){
  let i=0
  const failing=checks.groups.filter(g=>g.issues.length),clear=checks.groups.filter(g=>!g.issues.length)
  for(const g of [...failing,...clear]){
   html+='<div class="check"><div class="row"><b>'+esc(g.title)+'</b><small>'+esc(g.issues.length?plural(g.issues.length,'issue'):g.note())+'</small></div>'
   for(const x of g.issues){i=issueList().indexOf(x);html+='<button class="issue" data-issue="'+i+'" aria-pressed="'+(issue===x)+'"><b>'+esc(x.title)+'</b><small>'+esc(x.detail())+'</small></button>'}
   html+='</div>'
  }
  const props=r.printability.filter(p=>p.needsSupports)
  html+='<div class="check"><div class="row"><b>Supports</b><small>'+esc(props.length?'Suggested for '+props.map(p=>p.name).join(', '):'None suggested')+'</small></div></div>'
  if(r.ignoredPairs.length)html+='<p>Not checked, ignored in rig.json: '+esc(r.ignoredPairs.map(p=>p.map(partName).join(' and ')).join(', '))+'.</p>'
  html+='<p>'+(n?'Select an issue to find it on the model. ':'')+'Walls are sampled, so a very small thin spot can be missed.</p>'
 }
 side.innerHTML=html
 bind('[data-issue]','issue',i=>showIssue(+i));click('recheck',()=>{loadChecks();panel()})
}
function cube(){return '<svg viewBox="0 0 106 106"><path d="M10 10 17 81 90 102 M17 81 101 15" fill="none" stroke="#94999e"/><path data-face="1" d="M17 26 55 11 99 23 61 41Z" fill="#eee"/><path data-face="2" d="M17 26 61 41 61 89 17 71Z" fill="#ddd"/><path data-face="3" d="M61 41 99 23 98 66 61 89Z" fill="#bbb"/><g font-size="10" fill="#444"><text x="48" y="28">Top</text><text x="25" y="58">Front</text><text x="68" y="59">Right</text></g><circle cx="10" cy="10" r="7" fill="#497db9"/><circle cx="98" cy="12" r="7" fill="#4c914c"/><circle cx="87" cy="98" r="7" fill="#c85d44"/><g fill="white" font-size="10"><text x="7" y="14">Z</text><text x="95" y="15">Y</text><text x="84" y="101">X</text></g></svg>'}
function wireCube(){bind('[data-face]','face',i=>fit(+i))}
function pinCube(){
 $('#pinned')?.remove()
 if(keep&&tool!=='views'&&!mode){stage.insertAdjacentHTML('beforeend','<div id="pinned" class="cube" style="position:absolute;left:10px;top:8px">'+cube()+'</div>');wireCube()}
}
function fitCurrent(){if(mode===1||(mode===2&&buildView==='bed')){fit();return}const toPos=camera.position.clone().sub(controls.target).add(center);animateCamera(toPos,center,1,360)}
function saveView(){views.push({p:camera.position.clone(),t:controls.target.clone(),z:camera.zoom});tell('View '+views.length+' saved for this session');panel()}
function recall(i){let v=views[i];animateCamera(v.p,v.t,v.z,420);closePop()}

canvas.onpointerdown=e=>down=[e.clientX,e.clientY]
canvas.onpointerup=e=>{
 invalidate();if(!model||!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>4)return
 if(activeRig()){inspectHit(e);return}
 const r=canvas.getBoundingClientRect();ray.setFromCamera({x:2*(e.clientX-r.left)/r.width-1,y:1-2*(e.clientY-r.top)/r.height},camera)
 const h=ray.intersectObjects(group.children,false).find(h=>h.object.visible&&(!section||cut.distanceToPoint(h.point)>=0))
 if(!h){select('');return}
 select(h.object.name)
 if(!measure)return
 if(points.length===2)reset()
 points.push(h.point);const dot=new T.Mesh(new T.SphereGeometry(span*.009),new T.MeshBasicMaterial({color:0xd54417,depthTest:false}));dot.position.copy(h.point);dot.renderOrder=5;marks.add(dot)
 badge.textContent='Pick the second point'
 if(points.length===2){
  let line=new T.Line(new T.BufferGeometry().setFromPoints(points),new T.LineBasicMaterial({color:0xd54417,depthTest:false}));line.renderOrder=4;marks.add(line)
  badge.textContent='Mesh distance ≈ '+fmt(points[0].distanceTo(points[1]))+' '+units()+(explosion?' · exploded':'')
 }
}

function buildPartsPanel(){
 const ps=model.parts,est=estimatePrint(),fillFrac=Math.min(1,.34+.66*(infillPct/100))
 const renderGroup=(title,list,badgeTxt)=>{
  if(!list.length)return ''
  return '<div class="role-head"><span>'+esc(title)+'</span><span>'+esc(badgeTxt)+'</span></div>'+list.map(p=>{
   const i=ps.indexOf(p),wG=(p.volume/1000)*est.mat.density*fillFrac
   return '<div class="row part '+(selected===p.id?'sel ':'')+(expanded.has(p.id)?'open ':'')+(hidden.has(p.id)?'dim':'')+'" data-id="'+p.id+'"><button class="tiny" data-expand="'+i+'" aria-label="Details of '+esc(p.name)+'">'+icon('down')+'</button><button class="pick" data-pick="'+i+'"><i class="swatch" style="background:'+esc(p.color)+';margin:0"></i><span>'+esc(p.name)+'</span></button><small>'+(p.role==='print'?wG.toFixed(1)+' g':p.role==='buy'?'Buy':'Ref')+'</small><button class="eye icon" data-eye="'+i+'" aria-label="'+(hidden.has(p.id)?'Show ':'Hide ')+esc(p.name)+'">'+icon(hidden.has(p.id)?'off':'eye')+'</button></div>'+(expanded.has(p.id)?'<div class="partdata">'+line('Size',size(p.size))+line('Volume',(p.volume/1000).toFixed(2)+' cm³')+(p.role==='print'?line('Est. filament',wG.toFixed(1)+' g ('+est.mat.name+')'):'')+'<div class="row"><button class="soft" data-only="'+i+'">Isolate</button>'+(p.role==='print'?'<button class="soft" data-onbed="'+i+'">View on bed</button>':'')+'</div></div>':'')
  }).join('')
 }
 const prints=ps.filter(p=>p.role==='print'),buys=ps.filter(p=>p.role==='buy'),refs=ps.filter(p=>p.role==='reference')
 side.innerHTML='<h3>Build parts</h3>'+
  renderGroup('3D Printable',prints,prints.length+' · ~'+est.massG.toFixed(1)+' g')+
  renderGroup('Hardware / Buy',buys,buys.length+' items')+
  renderGroup('Reference / Existing',refs,refs.length+' parts')+
  '<div class="stack">'+line('Overall size',size(bounds.getSize(new T.Vector3()).toArray()))+unitMenu()+'</div>'+
  (hidden.size?'<button id="all" class="menu">Show all parts</button>':'')+
  (prints.length?'<hr><button id="goBed" class="white menu">'+icon('printer')+' Open 3D printer simulation</button>':'')+
  '<button id="goAsm" class="menu">'+icon('layers')+' Open parts assembly</button>'
 bind('[data-expand]','expand',i=>{let id=ps[i].id;expanded.has(id)?expanded.delete(id):expanded.add(id);panel()})
 bind('[data-pick]','pick',i=>{select(ps[i].id)})
 bind('[data-eye]','eye',i=>{let id=ps[i].id;hidden.has(id)?hidden.delete(id):hidden.add(id);refresh();bars();panel()})
 bind('[data-only]','only',i=>{hidden.clear();ps.forEach((p,n)=>{if(n!==+i)hidden.add(p.id)});selected=ps[+i].id;refresh();bars();panel()})
 bind('[data-onbed]','onbed',i=>{selected=ps[+i].id;setBuildView('bed','steps')})
 click('all',()=>{hidden.clear();refresh();bars();panel()})
 click('goBed',()=>setBuildView('bed','steps'))
 click('goAsm',()=>setBuildView('assembly','steps'))
 wireUnits()
}
function steps(){
 const ps=model.parts,prints=ps.filter(p=>p.role==='print'),others=ps.filter(p=>p.role!=='print'),buys=ps.filter(p=>p.role==='buy')
 const image=list=>'<img alt="" src="'+thumb(list.map(p=>p.id))+'">'
 const est=estimatePrint(),prof=getPrinter(),fits=bedLayout?bedLayout.fits:true
 const printerCard=prints.length?(
  '<div class="buildrow clickable '+(buildView==='bed'?'active':'')+'" id="cardPrint"><div class="row">'+image(prints)+'<div class="grow"><b>Make the '+esc(prints[0].name.toLowerCase())+(prints.length>1?' and '+(prints.length-1)+' more':'')+'</b><div class="row"><span class="'+(fits?'pill-ok':'pill-warn')+'">'+(fits?'Fits '+prof.bed[0]+'×'+prof.bed[1]+' mm':'Exceeds bed')+'</span></div><div class="row actions"><button class="white" id="download">Download '+icon('down')+'</button><button id="simPrint">'+(buildView==='bed'?'Simulate':'View bed')+'</button><button id="how">Guide</button></div></div></div>'+
  (buildView==='bed'?(
   '<div class="stack"><label class="field">Printer<select id="printerSel">'+getPrinters().map(p=>'<option value="'+p.id+'" '+(p.id===printerId?'selected':'')+'>'+esc(p.name)+'</option>').join('')+'</select></label>'+
   '<label class="field">Material<select id="matSel">'+Object.entries(MATERIALS).map(([k,m])=>'<option value="'+k+'" '+(k===printMat?'selected':'')+'>'+m.name+' ('+m.temp+')</option>').join('')+'</select></label>'+
   '<div class="row"><label class="field grow">Layer<select id="layerSel">'+[.12,.16,.2,.28].map(v=>'<option value="'+v+'" '+(v===layerH?'selected':'')+'>'+v.toFixed(2)+' mm</option>').join('')+'</select></label><label class="field grow">Infill<select id="infillSel">'+[15,20,40,100].map(v=>'<option value="'+v+'" '+(v===infillPct?'selected':'')+'>'+v+'%</option>').join('')+'</select></label></div>'+
   '<div class="statgrid"><div class="stat"><small>Est. filament</small><b>'+est.massG.toFixed(1)+' g · '+est.filamentM.toFixed(1)+' m</b></div><div class="stat"><small>Est. print time</small><b>~'+est.timeStr+'</b></div><div class="stat"><small>Layers</small><b>'+est.totalLayers+' ('+est.maxZ.toFixed(1)+' mm)</b></div><div class="stat"><small>Plate footprint</small><b>'+(bedLayout?bedLayout.footprint[0].toFixed(0)+'×'+bedLayout.footprint[1].toFixed(0):'0×0')+' mm</b></div></div></div>'
  ):'<div class="row stack"><span class="num">1</span><div><b>Print '+prints.length+' parts</b><p>'+prints.map(p=>esc(p.name)).join(', ')+'</p></div></div>')+
  '</div>'):''
 const asmCard='<div class="buildrow clickable '+(buildView==='assembly'?'active':'')+'" id="cardAsm"><div class="row">'+image(ps)+'<div class="grow"><b>Put it together</b><small>'+(asmSteps.length)+' interactive assembly steps</small><div class="row"><button class="'+(buildView==='assembly'?'white':'soft')+'" id="openAsm">'+(buildView==='assembly'?(asmPlaying?'Pause':'Play assembly'):'Animate assembly')+'</button></div></div></div>'+
  (buildView==='assembly'?'<div class="stack">'+asmSteps.map((s,idx)=>'<button class="asm-step '+(idx===asmIndex?'on':idx<asmIndex?'done':'')+'" data-asm="'+idx+'"><span class="num">'+(idx+1)+'</span><div class="grow"><b>'+esc(s.title)+'</b><small>'+esc(s.note)+'</small></div></button>').join('')+'</div>':'<ol>'+model.steps.map(v=>'<li>'+esc(v)+'</li>').join('')+'</ol>')+'</div>'
 side.innerHTML=printerCard+asmCard+
  '<div class="buildrow row"><div class="tile">'+icon('list')+'</div><div class="grow"><b>What to buy</b><div class="row"><button id="copy" class="soft">Copy BOM '+icon('down')+'</button></div></div><small>'+buys.length+' items</small></div>'+
  (others.length?'<div class="row buildrow clickable" id="cardParts">'+image(others)+'<div class="grow"><b>Parts list ('+ps.length+')</b><small>'+prints.length+' print · '+buys.length+' buy · '+others.filter(p=>p.role==='reference').length+' ref</small></div></div>':'')+
  '<button id="package" class="menu">'+icon('share')+'Download build ZIP ('+prof.bed[0]+' mm bed)</button>'
 click('download',e=>{e?.stopPropagation();pop('share')})
 click('simPrint',e=>{e?.stopPropagation();if(buildView!=='bed')setBuildView('bed','steps');else{printProgress=0;printPlaying=true;printLastT=0;refresh();bars()}})
 click('openAsm',e=>{e?.stopPropagation();if(buildView!=='assembly')setBuildView('assembly','steps');else toggleAsmPlay()})
 click('cardPrint',e=>{if(!e.target.closest('button,select,input')&&buildView!=='bed')setBuildView('bed','steps')})
 click('cardAsm',e=>{if(!e.target.closest('button,select,input')&&buildView!=='assembly')setBuildView('assembly','steps')})
 click('cardParts',()=>setBuildView('parts','parts'))
 if($('#printerSel'))$('#printerSel').onchange=e=>{printerId=e.target.value;computeBedLayout();ensurePrinterScene();fit();refresh();bars();panel()}
 if($('#matSel'))$('#matSel').onchange=e=>{printMat=e.target.value;updatePrinterSim();panel()}
 if($('#layerSel'))$('#layerSel').onchange=e=>{layerH=+e.target.value;updatePrinterSim();panel()}
 if($('#infillSel'))$('#infillSel').onchange=e=>{infillPct=+e.target.value;updatePrinterSim();panel()}
 bind('[data-asm]','asm',idx=>{asmPlaying=false;jumpAsm(+idx)})
 click('package',()=>download('download.zip'))
 click('copy',()=>copyText(ps.map(p=>p.role+' · '+p.name+' ('+size(p.size)+')').join('\n')))
 click('how',e=>{e?.stopPropagation();popup.innerHTML='<h3>How to print</h3><p>Download the 3MF packed for <b>'+esc(prof.name)+'</b> ('+prof.bed.join(' × ')+' mm) and open it in Bambu Studio or OrcaSlicer. Confirm material ('+est.mat.name+'), '+layerH.toFixed(2)+' mm layer height, '+infillPct+'% infill, supports and clearances before printing.</p>'})
}
async function download(file){
 closePop();tell('Preparing export…',0)
 try{
  const query=['download.zip','plate.3mf','parts.zip'].includes(file)?'?printer='+encodeURIComponent(printerId):''
  const r=await fetch(file+query);if(!r.ok)throw Error((await r.json()).error)
  const a=document.createElement('a');a.href=URL.createObjectURL(await r.blob());a.download=file==='download.zip'?'benchform-v'+model.versions.length+'.zip':file;a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),10000);tell('Download started')
 }catch(e){tell(e.message)}
}
async function copyText(s){try{await navigator.clipboard.writeText(s);tell('Copied to clipboard');closePop()}catch{popup.innerHTML='<textarea readonly>'+esc(s)+'</textarea>';$('#popup textarea').select()}}
function closePop(){popup.innerHTML='';popup.className='';float=''}
function pop(k,pos=''){
 if(!model||busy)return
 if(float===k){closePop();return}
 closePop();float=k;popup.className=pos
 if(k==='share'){
 popup.innerHTML='<h3>Export</h3>'+[['download.zip','Build ZIP','All files'],['assembly.step','STEP','CAD assembly'],...(model.parts.some(p=>p.role==='print')?[['plate.3mf','3MF','Print plate'],['parts.zip','STL','One file per part']]:[])].map(([url,name,sub])=>'<button class="menu" data-file="'+url+'">'+name+'<small class="push">'+sub+'</small></button>').join('')+'<p>Local downloads · v'+model.versions.length+'</p>'
 bind('[data-file]','file',download)
 }
 if(k==='history'){
 popup.innerHTML='<h3>Version history</h3>'+model.versions.map((p,i)=>'<details><summary>v'+(i+1)+(i===model.versions.length-1?' · Current':'')+'</summary>'+Object.entries(p).map(([k,v])=>line(model.params[k][0],v+' mm')).join('')+(i===model.versions.length-1?'':'<button class="white" data-version="'+i+'">Restore this version</button>')+'</details>').reverse().join('')
 bind('[data-version]','version',i=>{closePop();load(model.versions[i])})
 }
 if(k==='request'||k==='comment'){
 const target=model.parts.find(p=>p.id===selected)?.name||model.title
 popup.innerHTML='<h3>'+(k==='request'?'Ask Codex':'Comment')+'</h3><small>'+esc(target)+'</small><textarea aria-label="Message" placeholder="Describe a change…"></textarea><div class="row right"><button id="cancel">Cancel</button><button class="white" id="send">'+(k==='request'?'Copy request':'Save note')+'</button></div><p>'+(k==='request'?'Paste the copied request into your Codex chat.':'Notes stay in this tab until reload.')+'</p>'
 const box=$('#popup textarea');box.focus()
 click('cancel',closePop);click('send',()=>{if(!box.value.trim())return;let text=target+' · v'+model.versions.length+' — '+box.value.trim();if(k==='request')copyText('Use $benchform to update '+text);else{notes.push(text);closePop();tell('Note saved for this session')}})
 }
 if(k==='notes')popup.innerHTML='<h3>Session notes</h3>'+(notes.length?notes.map(s=>'<p>'+esc(s)+'</p>').join(''):'<p>No comments yet.</p>')
 if(k==='new'){
 popup.innerHTML='<h3>Views</h3><button id="save" class="menu">'+icon('plus')+'Save this view</button>'+views.map((v,i)=>'<button class="menu" data-restore="'+i+'">View '+(i+1)+'</button>').join('')
 click('save',()=>{closePop();saveView()});bind('[data-restore]','restore',i=>recall(i))
 }
 if(k==='pointer'||k==='options'){
 popup.innerHTML='<button class="menu" id="home2">Home <kbd class="push">4</kbd></button><button class="menu" id="fit2">Fit <kbd class="push">F</kbd></button><button class="menu" id="zoomIn">Zoom in</button><button class="menu" id="zoomOut">Zoom out</button><button class="menu" id="showAll">Show all parts</button>'
 click('home2',()=>{fit();closePop()});click('fit2',()=>{fitCurrent();closePop()})
 for(const [id,n] of [['zoomIn',1.2],['zoomOut',1/1.2]])click(id,()=>{camera.zoom*=n;frame();bars()})
 click('showAll',()=>{hidden.clear();closePop();refresh();bars();panel()})
 }
}
document.addEventListener('pointerdown',e=>{if(!popup.contains(e.target)&&!e.target.closest('header,#bottom,#tools,footer'))closePop();$('#tip').hidden=true})
all('nav button').forEach((b,i)=>b.onclick=()=>switchMode(i))
click('print',()=>switchMode(2));click('test',()=>{switchMode(1);if(!model.hasStudy||study)play()})
click('share',()=>pop('share'));click('checks',openChecks);click('history',()=>pop('history'));click('reload',reloadModel);click('comment',()=>pop('comment'));click('commentsMore',()=>pop('notes'));click('ask',()=>pop('request','low'));click('new',()=>pop('new','left'));click('rotateHint',play)
window.addEventListener('keydown',e=>{
 if(!model)return
 if(e.key==='Escape'){closePop();measure=false;tool='';reset();bars();panel();return}
 if(!model||e.altKey||e.metaKey||e.ctrlKey||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return
 if(e.code==='Space'&&!e.target.closest('button')){
  if(mode===1){e.preventDefault();play();return}
  if(mode===2&&buildView==='bed'){e.preventDefault();togglePrintPlay();return}
  if(mode===2&&buildView==='assembly'){e.preventDefault();toggleAsmPlay();return}
 }
 const k=e.key.toLowerCase()
 if(k==='f')fitCurrent()
 if(k==='4')fit()
 if(k==='+'||k==='-'){camera.zoom*=k==='+'?1.2:1/1.2;frame()}
 if(!mode){const action={m:'measure',e:'explode',x:'section',s:'section',t:'display',p:'parts',c:'checks'}[k];if(action)$('#'+action).click()}
})
function pose(){if($('#angle')){$('#angle').textContent=angle.toFixed(1)+'°';$('#yaw').value=angle}refresh()}

renderer.setAnimationLoop(t=>{
 const animAsm=mode===2&&buildView==='assembly'&&(asmPlaying||asmT<1||(asmIndex===asmSteps.length-1&&!!model?.joint))
 const animPrint=mode===2&&buildView==='bed'&&printPlaying
 const animExplode=mode===0&&Math.abs(explosion-explodeCurrent)>.12
 const animCam=!!camTween
 const animDamp=!camTween&&dampingTicks>0
 if(!pending&&start===null&&!spin&&!animAsm&&!animPrint&&!animExplode&&!animCam&&!animDamp)return
 const wasPending=pending;pending=false
 if(animCam){
  const u=Math.min(1,(t-camTween.t0)/camTween.dur),e=easeInOutQuart(u)
  camera.position.lerpVectors(camTween.p0,camTween.p1,e)
  controls.target.lerpVectors(camTween.tA,camTween.tB,e)
  camera.zoom=camTween.z0+(camTween.z1-camTween.z0)*e
  camera.updateProjectionMatrix();controls.update()
  if(u>=1)camTween=null
 }else if(animDamp){
  dampingTicks--;controls.update()
 }
 if(animExplode){
  explodeCurrent+=(explosion-explodeCurrent)*.18
  if(Math.abs(explosion-explodeCurrent)<=.2)explodeCurrent=explosion
  frame();refresh()
 }
 if(animPrint){
  const dt=printLastT?Math.min(60,t-printLastT):16;printLastT=t
  printProgress=Math.min(1,printProgress+(dt/14000)*printSpeed)
  if(printProgress>=1){printPlaying=false;bars()}
  refresh()
 }else if(animAsm){
  const dt=asmLastT?Math.min(60,t-asmLastT):16;asmLastT=t
  if(asmT<1){
   asmT=Math.min(1,asmT+dt/1150)
   refresh()
  }else if(asmIndex===asmSteps.length-1&&model?.joint){
   if(asmPlaying){asmPlaying=false;bars()}
   asmDemoT+=dt*.001
   angle=Math.sin(asmDemoT*1.65)*Math.min(28,model.joint.limit*.62)
   refresh()
  }else if(asmPlaying){
   asmHold+=dt
   if(asmHold>=720){
    asmHold=0
    if(asmIndex<asmSteps.length-1){asmIndex++;asmT=asmIndex===asmSteps.length-1?1:0;asmDemoT=0;if(asmIndex===asmSteps.length-1)asmPlaying=false;bars();panel();refresh()}
    else{asmPlaying=false;bars()}
   }
  }
 }
 if(start!==null&&activeRig()){
  const totalMs=(study.frames-1)*1000/study.fps
  elapsed=Math.max(0,t-start)*runSpeed
  if(elapsed>=totalMs){
   if(repeat){elapsed%=totalMs;start=t-elapsed/runSpeed}
   else{elapsed=totalMs;start=null;bars()}
  }
  applyStudy(elapsed*study.fps/1000)
 }else if(start!==null){
  elapsed=Math.max(0,t-start)
  const f=elapsed/20,last=model.track.length-1
  if(f>=last){angle=model.track[last];start=null;elapsed=0;bars()}
  else{const i0=Math.floor(f),i1=Math.min(last,i0+1);angle=model.track[i0]+(model.track[i1]-model.track[i0])*(f-i0)}
  pose()
 }
 if(spin){const dt=stamp?Math.min(50,t-stamp):0;stamp=t;camera.position.sub(controls.target).applyAxisAngle(camera.up,dt*.00055).add(controls.target);controls.update()}
 roomFacing();renderer.render(scene,camera)
})
load()
