import {WebGLRenderer} from 'three'
import {sign,rod,fabric,T,pi,sin,cos,add,group,mesh,box,egg,glow,shadow,plane,paint,cache,basic,texture,brass,tag,fuse} from './kit.js'
import {sandMap,object,encounter,chunk,desertTile,textures,standby,tuning} from './campus.js'
import {human,camel} from './models.js'
import {tunnelShade,bikeDistance,pathAt,gateAt,gateName,wideModels,laneWidth,obstacles,high,cast,upgrade,clamp,roadside} from './core.js'
import {prepare,hash,night,img} from './design.js'
export function screenPoint(s,x,z,h){
 const p=new T.Vector3(x+path(s,z),rise(s,z)+h,-z).project(camera)
 if(p.z>1||p.z< -1)return null
 return [(1+p.x)*innerWidth/2,(1-p.y)*innerHeight/2]
}
let fillLight,tracer,viaduct,markers,prints
let verifyFrame=true,scene,camera,renderer,road,segments,pet,runner,light,ambient,sun,back,portal,width,height,backdrops,weather=-1,stall,showcase,studio,lid,gear,flakes
const objects=new Map(),pool={},count=26
const path=(s,z)=>pathAt(s,z)*.76,rise=(s,z)=>high(s.d+z,s.route)-high(s.d,s.route)
// The two roads use the same local steering coordinates. Shear each eight-metre
// span to the exact end points of its neighbours, including on hills and bends.
function span(upper){
 const g=new T.Group(),detail=group(g),shade=group(g)
 const accent=upper?0xff9c39:0x55c4bd
 const pavement=cache.spanAsphalt??=new T.MeshLambertMaterial({map:texture(img.asphalt),color:0xacaeaf})
 box(g,0x696f71,0,-.39,0,6.32,.74,8.02)
 mesh(g,plane,pavement,0,0,0,6.32,8.02,1).rotation.x=-pi/2
 for(const j of [-1,1]){
  box(g,0xffecb9,0,.012,2*j,.1,.012,1.99)
  box(g,accent,2.9*j,.016,0,.086,.02,8.02)
  box(g,0x888677,3.04*j,.21,0,.23,.42,8.01)
  for(let k=-3;k<=3;k+=2){
   box(g,0x2a353b,j*3.04,.7,k,.119,.62,.14)
   box(g,accent,j*3.04,.97,k,.17,.13,.22)
  }
  for(const h of [.6,.93])box(g,0xb5b9b8,j*3.04,h,0,.094,.084,8.02)
  if(upper){
   box(g,0x8e5737,2.83*j,-.51,0,.61,.61,8.02)
   box(g,0xeba948,3.12*j,-.4,0,.11,.14,8.02)
  }else{
   box(shade,0x425359,3.19*j,3.08,0,.22,6.16,8.03)
   box(shade,0x284147,3.03*j,1.32,0,.14,.7,8.02)
   box(shade,0x83b8af,3.02*j,1.75,0,.17,.085,8.02)
   box(shade,0x9b9d96,3*j,3.05,-3.6,.39,6.1,.69)
   box(shade,0xd09939,2.97*j,1.08,-3.21,.44,1.92,.08)
   for(let n=0;n<4;n++)box(shade,0x1b2729,2.97*j,.36+n*.45,-3.14,.43,.22,.08).rotation.z=j*.38
   box(shade,0x859598,j*2.5,5.64,-3.61,.38,1.55,.67).rotation.z=j*.88
   box(shade,cache.spanNeon??=basic(0xc3ffed),j*1.89,5.94,-.5,.24,.09,3.5)
  }
 }
 if(upper){
  box(detail,0x7f7971,0,-4.85,0,1.95,8.45,1.32)
  box(detail,0xa9a396,0,-1.27,0,5.1,.85,1.56)
  for(const j of [-1,1])box(detail,0x837969,1.23*j,-2.14,0,.66,2.96,1.17).rotation.z=-j*.71
 }else{
  box(shade,0x3e4a50,0,6.41,0,6.68,.78,8.03)
  box(shade,0x869195,0,5.94,-3.6,6.38,.47,.7)
  box(shade,accent,0,6.63,.12,6.72,.12,8)
 }
 fuse(detail);fuse(shade);fuse(g)
 g.matrixAutoUpdate=false
 return {g,shade,detail}
}
let flock,herd
function wilderness(){
 flock=Array.from({length:9},(_,i)=>{
  const g=group(road),wings=[]
  egg(g,0x342f29,0,0,0,.33,.073,.092)
  for(const side of [-1,1]){
   const w=group(g);wings.push(w)
   egg(w,0x51402d,0,0,.3*side,.18,.045,.41)
   egg(w,0x272325,-.09,.065,.74*side,.124,.029,.37).rotation.y=-side*.27
  }
  return {g,wings}
 })
 herd=Array.from({length:5},()=>{
  const g=group(road),legs=[]
  egg(g,0xbb7236,0,1,0,.62,.29,.26)
  egg(g,0xf1d8aa,0,.89,0,.51,.2,.26)
  rod(g,0xc3864e,[.36,1,0],[.69,1.42,0],.17,.105)
  egg(g,0xe0a86d,.79,1.42,0,.22,.14,.12)
  for(const j of [-1,1]){
   rod(g,0x352b27,[.72,1.5,.065*j],[.54,1.96,.135*j],.036,.006)
   egg(g,0x251a13,.85,1.46,.105*j,.029,.026,.019)
   for(const side of [-1,1]){
    const l=group(g,.38*side,.92,j*.136)
    rod(l,0xad6635,[0,0,0],[-.08*side,-.43,0],.08,.044)
    rod(l,0x442918,[-.08*side,-.43,0],[.05,-.91,0],.045,.025)
    legs.push({l,j,side})
   }
  }
  fuse(g);shadow(g,1.65,.7)
  return {g,legs}
 })
}
function forkRig(){
 const upper=span(true),lower=span(false)
 return Array.from({length:count},()=>{
  const world=group(road)
  const roads=[lower,upper].map(proto=>{
   const g=proto.g.clone()
   world.add(g)
   return {g,detail:g.children[0],shade:g.children[1]}
  })
  const land=group(world)
  const ground=box(land,0x9d885f,0,-.8,0,105,.65,8.02)
  land.matrixAutoUpdate=false
  return {world,roads,land,ground}
 })
}
const palette=[
 [0xf5b583,0xfff6e9,0xffd2a9,2.05,0xffd39d,1.88],
 [0x344963,0xc0e5ff,0xaab5d8,2.15,0xb6ddff,1.69],
 [0xc0d8e9,0xe0f4ff,0xc0d2ea,2.04,0xffead7,1.29],
 [0xf6c585,0xfff4dc,0xf4bc8a,1.89,0xffd198,2.22]]
function sky(mode){
 if(mode===1)return texture(night)
 if(mode===3)return paint((c,w,h)=>{
  const colors=c.createLinearGradient(0,0,0,h*.48)
  for(const [stop,tone] of [[0,'#20789e'],[.42,'#8dc7c9'],[.73,'#ffe3ae'],[1,'#f6c585']])colors.addColorStop(stop,tone)
  c.fillStyle=colors;c.fillRect(0,0,w,h)
  const x=w*.68,y=h*.19,sun=c.createRadialGradient(x,y,17,x,y,174)
  sun.addColorStop(0,'#fffef1');sun.addColorStop(.04,'#fff1b5');sun.addColorStop(.27,'#ffe6a576');sun.addColorStop(1,'#ffd88900')
  c.fillStyle=sun;c.fillRect(0,0,w,h)
  for(let i=0;i<3;i++){
   c.fillStyle=['#eebf87','#e1a366','#f6c585'][i];c.beginPath();c.moveTo(0,h)
   for(let u=0;u<=w;u+=4)c.lineTo(u,h*(.335+.034*i)+11*sin(u*.023+i*5)+19*sin(u*.011-i*2))
   c.lineTo(w,h);c.fill()
  }
 },1280,720)
 const snow=mode===2
 return paint((c,w,h)=>{
 let ramp=c.createLinearGradient(0,0,0,h*.47)
 for(let [p,col] of [[0,snow?'#5a7a99':'#352942'],[.47,snow?'#a9c4da':'#b36456'],[.79,snow?'#cee5ee':'#ffb56b'],[1,snow?'#c0d8e9':'#f5b583']])ramp.addColorStop(p,col)
 c.fillStyle=ramp;c.fillRect(0,0,w,h)
 const x=w*.42,y=h*.291
 let glow=c.createRadialGradient(x,y,7,x,y,240);glow.addColorStop(0,'#fff9df');glow.addColorStop(.18,'#ffde9c83');glow.addColorStop(1,'#ffce7c00')
 c.fillStyle=glow;c.fillRect(0,0,w,h)
 for(let i=0;i<190;i++){
 const x=hash(i*71)*w,y=hash(i*29)*h*.35
 c.fillStyle=i%3?'#ffebca18':'#4529430c';c.beginPath();c.ellipse(x,y,hash(i)*205+4,hash(i*18)*12+1,-.066,0,pi*2);c.fill()
 }
 },1280,720)
}
export async function init(canvas){
 try{
 const gpu=globalThis.location?.search.includes('renderer=webgpu')||!globalThis.location&&navigator.gpu
 if(gpu&&navigator.gpu){
 renderer=new T.WebGPURenderer({canvas,antialias:true})
 await renderer.init()
 }else{
 const context=canvas.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'})
 if(!context?.getParameter)throw Error('No WebGL2')
 renderer=new WebGLRenderer({canvas,context,antialias:true})
 renderer.debug.onShaderError=()=>{renderer.failed=true}
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();renderer.failed=true})
 }
 renderer.outputColorSpace=T.SRGBColorSpace
 }catch{
 const {CPU}=await import('./lite.js')
 if(!canvas.getContext('2d')){
 const fresh=canvas.cloneNode()
 canvas.replaceWith(fresh);canvas=fresh
 }
 renderer=new CPU(canvas)
 }
 await prepare()
 scene=new T.Scene();camera=new T.PerspectiveCamera(60,1,.1,235)
 road=group(scene);tracer=box(road,basic(0xffe88c),0,0,0,.027,.027,1);tracer.visible=false;fillLight=add(scene,new T.AmbientLight(0xfff8f0,1.02));scene.fog=new T.Fog(0xdec2ae,23,122)
 ambient=add(scene,new T.HemisphereLight());sun=add(scene,new T.DirectionalLight(),-7,12,-5)
 light=add(scene,new T.SpotLight(0xffd08a,285,42,.49,.7,1.55));scene.add(light.target)
 back=add(scene,new T.PointLight(0x8ad2f9,51,18,1.75))
 portal=add(scene,new T.PointLight(0xfa1a0a,0,17,1.76))
 textures();backdrops=[0,1,2,3].map(sky)
 segments=Array.from({length:count},(_,i)=>{let part=chunk(i);road.add(part.g);part.g.matrixAutoUpdate=false;return part})
 viaduct=forkRig();wilderness()
 markers=['زیرگذر آسان','پل آسان','زیرگذر  +۱۶۰','پل  +۱۶۰'].map((label,i)=>{
  const g=group(road)
  const bg=i>=2?'#8f371b':'#07504c'
  box(g,0xaf8643,0,4.24,0,5.62,1.94,.14)
  const texts=[['غروبِ بی‌دردسر','تا غروب لایی بکش!'],['بی‌صدا در برو','جرئت داری؟ بیا!'],['یواش، لیزه!','یخ رو بشکن!'],['سایه‌سار شتر','شن به پا کن!']]
  g.userData.faces=texts.map(pair=>sign(pair[Number(i>=2)],bg,'#fff6cb',64))
  g.userData.board=tag(g,label,0,4.59,.09,5.48,1.1,bg,'#fff6cb',60)
  tag(g,(i%2?'پل':'زیرگذر')+(i>=2?'  ·  ۲۴ مانع  ·  ۱۶۰+':'  ·  ۳ مانع  ·  جانت رو بپا'),0,3.66,.09,5.48,.7,'#142624','#f7d397',42)
  box(g,0x929a99,0,5.25,0,6.36,.16,.23)
  for(const side of [-1,1])box(g,0x575e62,side*3.13,2.44,0,.125,4.97,.13)
  return g
 })
 prints=Array.from({length:16},()=>egg(road,0x879bae,0,0,0,.115,.025,.18))
 const flakeGeo=new T.BufferGeometry()
 flakeGeo.setAttribute('position',new T.BufferAttribute(new Float32Array(700*3),3))
 flakes=add(road,new T.Points(flakeGeo,new T.PointsMaterial({color:0xf2fcff,size:.043,transparent:true,opacity:.83,depthWrite:false})))
 flakes.frustumCulled=false
 // Persistent intermediary meshes keep the same GPU bindings between runs.
 for(const k of ['gun',...Object.keys(obstacles),'man','abbas','rahim','red105','qandi','mashhadi','abtin','moza','goli','khadem','mehrshad']){
 pool[k]=[object(k)]
 if(k==='man'||k==='moza')for(let j=1;j<(k==='man'?4:2);j++)pool[k+'-'+j]=[object(k,j)]
 }
 studio=group(scene)
 const base=group(studio)
 box(base,new T.MeshLambertMaterial({color:0x706760,map:texture(img.tile)}),0,-.12,0,9,.211,7)
 for(let i=-4;i<5;i++)box(base,0x504747,i*1,0,0,.024,.021,7)
 for(let i of [-1,1]){box(base,0x956733,1.617*i,0,0,.063,.023,6.97);glow(base,0xffbc5e,3.13*i,1,.731,3.74,4.6,.23)}
 fuse(base)
 stall=group(scene)
 const chest=group(stall,.451,.04,0);lid=group(chest,0,.695,-.477)
 box(chest,fabric(0xffc499,3),0,.348,0,1.373,.684,.963)
 box(lid,fabric(0xffcca5,3),0,.116,.475,1.373,.243,.963)
 for(let i of [-1,1]){
 box(chest,brass,i*.51,.347,0,.093,.701,.988)
 box(lid,brass,i*.51,.123,.475,.093,.264,.99)
 }
 for(let j=0;j<64;j++)egg(chest,brass,hash(j)*1.169-.58,.724+hash(j*39)*.073,hash(j*73)*.773-.4,.077,.031,.077)
 glow(chest,0xffc66a,0,.94,.19,2.44,2.54,.814)
 fuse(chest);fuse(lid);shadow(chest,2.75,1.78)
}
function clearObjects(){for(let a of objects.values()){road.remove(a.g);pool[a.type].push(a)}objects.clear()}
function release(g){
 if(!g)return
 g.removeFromParent()
 g.traverse(n=>{if(n.isMesh&&n.geometry!==plane&&!Object.values(cache).includes(n.geometry)&&!n.geometry.isBoxGeometry&&n.geometry.type==='BufferGeometry')n.geometry.dispose()
 if(n.isSprite)n.material.dispose()})
}
export function outfit(p){
 verifyFrame=true;upgrade(p);clearObjects();const key=p.equip.join()
 if(key===gear)return
 gear=key
 if(pet)release(pet.root);if(runner)release(runner.g)
 pet=camel(road,p);runner=human(road,'rasooli',p.equip[6])
 shadow(runner.g,1.2,1.83)
}
export function display(p,focus){
 outfit(p)
 if(showcase)release(showcase.g)
 showcase=focus==='chaser'?human(studio,'rasooli',p.equip[6]):focus==='rider'?human(studio,cast[p.equip[4]-19][0],p.equip[5],'display'):null
}
export async function software(canvas){
 const {CPU}=await import('./lite.js')
 renderer=new CPU(canvas);width=height=0
}
export function shutdown(){renderer?.dispose()}
function view(cfg,mode){
 const aspect=innerWidth/innerHeight,port=aspect<1
 const ratio=Math.min(devicePixelRatio,[.72,1.12,1.6][cfg.quality]),w=Math.round(innerWidth*ratio),h=Math.round(innerHeight*ratio)
 if(w!==width||h!==height){verifyFrame=true;renderer.setSize(w,h,false,cfg.quality);width=w;height=h}
 const shop=mode==='shop',cards=mode==='cards',wx=cfg.weather??0
 {
 if(weather!==wx)verifyFrame=true
 weather=wx
 const [mist,sky,land,brightness,key,light]=palette[wx]
 scene.backgroundIntensity=1
 scene.background=shop||cards?texture(img.yard):backdrops[wx]
 ambient.color.set(shop||cards?0xfff5e5:sky);ambient.groundColor.set(land);ambient.intensity=shop||cards?1.98:brightness
 sun.color.set(shop||cards?0xffe2bf:key);sun.intensity=shop||cards?1.85:light
 sun.position.z=shop||cards?7:-5
 fillLight.intensity=1.02
 scene.fog.color.set(mist)
 scene.fog.near=wx===1?24:wx===3?22:34;scene.fog.far=wx===1?108:wx===3?98:cfg.quality===0?102:130
 }
 camera.aspect=aspect;camera.fov=shop?40:cards?44:port?75:61
 camera.clearViewOffset();camera.updateProjectionMatrix()
 stall.visible=cards;studio.visible=shop;road.visible=!shop&&!cards
 return port
}
function present(){
 renderer.render(scene,camera)
 if(!renderer.isWebGLRenderer||!verifyFrame||scene.userData.darkness>.6)return
 verifyFrame=false
 const gl=renderer.getContext()
 const rgb=new Uint8Array(4)
 // A valid on-screen view contains bright road or backdrop across the center row.
 for(let f of [.5,.34,.67,.19,.82]){
 gl.readPixels(Math.floor(gl.drawingBufferWidth*f),Math.floor(gl.drawingBufferHeight*.52),1,1,gl.RGBA,gl.UNSIGNED_BYTE,rgb)
 if(Math.max(rgb[0],rgb[1],rgb[2])>12)return
 }
 throw Error('Empty graphics frame')
}
export function draw(s,cfg,time,mode='play',yaw=0){
 if(renderer.failed)throw Error('Graphics context reset')
 const port=view(cfg,mode),t=time*.001
 if(mode==='shop'||mode==='cards'){
 const shop=mode==='shop',hero=shop&&showcase,at=hero?1.09:shop?1.54:1.02
 scene.userData.darkness=0
 portal.intensity=0;light.intensity=0;back.distance=18;back.position.set(1,3.61,1);back.intensity=13
 if(shop){
 studio.add(pet.root);pet.root.visible=!hero
 if(hero){hero.g.rotation.y=.15+yaw;hero.animate(t)}
 else {pet.root.position.set(0,0,0);pet.root.rotation.set(0,pi+.72+yaw,0);pet.move(t*2,t,0,0,.17)}
 }else{lid.rotation.x=-1.27*clamp(t*2.4,0,1)}
 camera.position.set(0,at+.54,shop?hero?(port?6.74:4.1):(port?11.12:6.677):port?7.92:4.6)
 camera.lookAt(0,at,0)
 camera.setViewOffset(width,height,width*(shop?port?.18:.229:port?0:.246),height*(shop?port?.261:.044:port?-.249:-.137),width,height)
 present();return
 }
 if(pet.root.parent!==road)road.add(pet.root)
 pet.root.visible=true
 if(mode==='intro'){
 // Animate the approach along the route without advancing the recorded race.
 const dt=Math.max(0,t-3.25),a=Math.min(1,dt/1.6)
 const walk=dt<1.6?1.6*(a**3-.5*a**4):dt-.8
 s={...s,d:Math.min(0,8*(walk-4.05))}
 }
 const X=s.x,d=s.d,die=s.death||0
 const darkness=tunnelShade(s,d)
 // Distinct gusts for each seed. Keep the nearest 55 metres clear enough to steer.
 const smooth=v=>{let a=clamp(v,0,1);return a*a*(3-2*a)}
 const phase=(d+(s.route%253))%357
 const gust=s.storm=cfg.motion===false?0:smooth(Math.min(phase,118-phase)/32)*(1-darkness)
 if(weather===3&&gust){
  scene.fog.color.lerp(new T.Color(0xeec68f),gust*.58)
  scene.fog.far-=33*gust
  sun.intensity*=1-.28*gust
 }
 scene.userData.darkness=darkness
 if(darkness){
  scene.backgroundIntensity=(1-.98*darkness)**2
  ambient.intensity*=1-.977*darkness
  sun.intensity*=1-.99*darkness
  fillLight.intensity*=1-.985*darkness
  scene.fog.color.lerp(new T.Color(0x03060b),darkness)
  if(s.powers[13]){
   const fluorescent=darkness*(.93+.07*cos(d*pi/8))
   fillLight.intensity+=.46*fluorescent
   ambient.intensity+=.26*fluorescent
   scene.fog.color.lerp(new T.Color(0x253c47),fluorescent*.55)
  }
  scene.fog.near+=(9-scene.fog.near)*darkness
  scene.fog.far+=(52-scene.fog.far)*darkness
 }
 const fork=s.forks.find(f=>d>=f.start-190&&d<=f.end+20)
 const sideNow=fork?.choice||0
 const covered=sideNow&&sideNow!==fork.bridge?smooth((Math.min(d-fork.start,fork.end-d)-47)/20):0
 if(covered){
  ambient.intensity*=1-.47*covered
  fillLight.intensity*=1-.5*covered
  scene.backgroundIntensity*=1-.55*covered
  sun.intensity*=1-.82*covered
  scene.fog.color.lerp(new T.Color(0x435a66),.5*covered)
 }
 const blend=z=>fork?smooth(Math.min(d+z-fork.start,fork.end-d-z)/64):0
 const elevation=(z,side)=>fork&&side===fork.bridge?7.32*blend(z):0
 const offset=(z,side)=>side*3.85*blend(z)
 const baseX=offset(0,sideNow),baseY=elevation(0,sideNow)
 const path=(z,side=sideNow)=>pathAt(s,z)*.76+offset(z,side)-baseX
 const heightAt=(z,side=sideNow)=>rise(s,z)+elevation(z,side)-baseY
 let nearest=100,red=100
 const intro=mode==='intro'
 const wildlife=weather===3&&cfg.motion!==false&&!intro&&!covered&&darkness<.02
 const pass=(d+(s.route%91))%310
 flock.forEach(({g,wings},i)=>{
  g.visible=wildlife&&pass<151
  if(!g.visible)return
  const z=58-pass*.31+Math.abs(i-4)*2
  g.position.set(path(z)+(pass-75)*.44-Math.abs(i-4)*1.6,heightAt(z)+8+.46*sin(t*2+i),-z+i-4)
  wings.forEach((w,k)=>w.rotation.x=(k?1:-1)*.64*sin(t*7+i))
 })
 herd.forEach(({g,legs},i)=>{
  const z=25+i*3.24-(pass-205)*.44,phase=t*11+i*2
  g.visible=wildlife&&pass>146&&pass<295&&!fork&&z>0&&z<76
  if(!g.visible)return
  g.position.set(path(z)+10+2.1*sin(i)+(pass-166)*.11,heightAt(z)+.17*Math.abs(sin(phase)),-z)
  g.rotation.y=.62
  legs.forEach(({l,j,side})=>l.rotation.z=side*sin(phase+j*.48)*.69)
 })
 const asphalt=cache.spanAsphalt
 if(weather===3)cache.sandySpan??=sandMap(img.asphalt)
 asphalt.map=weather===3?cache.sandySpan:texture(img.asphalt)
 asphalt.color.set(weather===3?0xf4c690:0xacaeaf)
 markers.forEach((g,i)=>{
  const z=(fork?.start||0)-d
  const side=(i%2?1:-1)*fork?.bridge
  g.visible=!!fork&&z>2&&z<scene.fog.far&&(side===fork.risk)===(i>=2)
  if(g.visible)g.userData.board.material=g.userData.faces[weather]
  if(g.visible)g.position.set(path(z)+side*3.15,heightAt(z),-z)
 })
 if(weather===2&&!intro&&(!s.track||d-s.track.at(-1).d>1.1)){
  s.track??=[]
  s.track.push({x:X,d})
  if(s.track.length>8)s.track.shift()
 }
 prints.forEach((g,i)=>{
  const mark=s.track?.[i>>1]
  g.visible=weather===2&&!!mark&&!s.tunnel
  if(!g.visible)return
  const z=mark.d-d-1.1-(i%2)*.54
  g.position.set(path(z)+mark.x+(i%2?.28:-.28),heightAt(z)+.046,-z)
 })
 for(let j=0;j<count;j++){
 const n=Math.floor(d/8)-3+j,z=n*8-d,part=segments[(n+count)%count],g=part.g
 const bridge=viaduct[(n+count)%count]
 const visible=z<scene.fog.far+5&&(intro||z> -15)
 const split=visible&&fork&&n*8>=fork.start&&n*8<fork.end
 bridge.world.visible=!!split
 g.visible=visible&&!split
 if(split){
  const dist=Math.min(n*8-fork.start,fork.end-n*8)
  for(const [i,span] of bridge.roads.entries()){
   const side=i?fork.bridge:-fork.bridge
   const x1=path(z-4,side)+side*3.15,x2=path(z+4,side)+side*3.15
   const y1=heightAt(z-4,side),y2=heightAt(z+4,side)
   span.g.matrix.set(1,0,(x1-x2)/8,(x1+x2)/2,0,1,(y1-y2)/8,(y1+y2)/2,0,0,1,-z,0,0,0,1)
   span.g.matrixWorldNeedsUpdate=true
   span.shade.visible=!i&&dist>52
   span.detail.visible=i===1&&dist>12&&n%2===0
  }
  const floor=bridge.ground
  floor.material=cache['ground'+weather]??=new T.MeshLambertMaterial({color:[0x667447,0x435043,0xc1d6d8,0xd19e64][weather]})
  const land=bridge.land
  const x1=path(z-4,0),x2=path(z+4,0),y1=heightAt(z-4,0),y2=heightAt(z+4,0)
  land.matrix.set(1,0,(x1-x2)/8,(x1+x2)/2,0,1,(y1-y2)/8,(y1+y2)/2,0,0,1,-z,0,0,0,1)
  land.matrixWorldNeedsUpdate=true
  if(weather===3&&!bridge.dunes){
   const verge=group(land,0,-.46,0)
   verge.scale.x=1.57
   bridge.dunes=desertTile(verge,(n+count)%count)
  }
  if(bridge.dunes){
   bridge.dunes.dunes.visible=weather===3
   bridge.dunes.oasis.visible=weather===3&&z<70
  }
 }
 if(!g.visible)continue
 // The strip end points are shared, even at steep bends. No rotated tile gaps.
 const x1=path(z-4),x2=path(z+4),y1=heightAt(z-4),y2=heightAt(z+4)
 g.matrix.set(1,0,(x1-x2)/8,(x1+x2)/2,0,1,(y1-y2)/8,(y1+y2)/2,0,0,1,-z,0,0,0,1);g.matrixWorldNeedsUpdate=true
 const on=part.frame(s,n,t,cfg,renderer.cpu&&z>63)
 if(on&&Math.abs(z-6)<Math.abs(nearest-6))nearest=z
 if(gateAt(s,n*8)?.kind==='red105'&&Math.abs(z-7)<Math.abs(red-7))red=z
 }
 const chase=intro?smooth((t-3.25)/1.6):0,pan=intro?smooth((t-4.25)/3.85):1
 const u=(intro?d*.976:s.stride)+die*.819
 pet.root.position.set(X,0,0);pet.root.rotation.set(.5*(heightAt(1)-heightAt(-1)),-s.vx*.025,0)
 const shooting=!intro&&!s.end&&s.shot>0
 const aim=shooting?smooth(Math.min((84-s.shot)/24,s.shot/29)):0
 const turn=shooting?s.shotSide*aim:s.look||0
 pet.move(u,t,s.vx,s.end==='wreck'?die:0,intro?.05+.95*chase:1,intro?0:turn,shooting,intro?0:s.gallop)
 tracer.visible=false
 if(intro)pet.person.h.rotation.y=-1.15*(1-pan)
 const gap=s.end==='caught'?s.gap:s.runnerGap
 const emergence=smooth((10-gap)/5)
 runner.g.visible=intro||emergence>0
 if(runner.g.visible||shooting){
 const behind=Math.max(.86,gap)
 const z=intro?-7.8+chase*2.25-7*pan:-behind
 const runnerOffset=intro?(X>0?-1.72:1.72):1.14-X*.38
 runner.g.position.set(X+runnerOffset+path(z),heightAt(z),-z)
 runner.g.rotation.y=pi-.1+(s.end==='caught'?(X>0?1:-1)*die*2.35:0);runner.animate(s.tunnel?t*1.33:t,intro?chase:1,intro?1-chase:Number(!!s.talking))
 runner.g.rotation.x=0
 if(shooting){
  const {pistol,flash,firingArm,person}=pet
  const {arm,fore}=firingArm
  const recoil=clamp(1-Math.abs(s.shot-48)/8,0,1)
  runner.g.rotation.x=-.55*recoil
  person.torso.rotation.y=turn*1.24
  person.h.rotation.y=turn*1.21
  pistol.visible=aim>.1
  const target=runner.g.visible
   ?runner.g.localToWorld(new T.Vector3(0,1.19,0))
   :new T.Vector3(X-s.shotSide*1.3,1.19,Math.max(10,gap))
  const local=person.torso.worldToLocal(target.clone()).sub(arm.position).normalize()
  local.z+=recoil*.22
  const aimRotation=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,-1,0),local.normalize())
  arm.quaternion.slerp(aimRotation,aim)
  fore.rotation.set(-.96*(1-aim),0,-.22*(1-aim))
  flash.visible=s.shot<=52&&s.shot>=45
  if(flash.visible){
   const tip=flash.getWorldPosition(new T.Vector3())
   tracer.position.lerpVectors(tip,target,.5)
   tracer.scale.z=tip.distanceTo(target)
   tracer.lookAt(target)
   tracer.visible=true
  }
 }
 if(intro)runner.g.rotation.y=pi+.23-.16*chase
 }
 const live=new Set()
 for(const o of s.encounters||[]){
  const z=o.d-d
  if(z>scene.fog.far+3||z< -8)continue
  live.add(o.id)
  let a=objects.get(o.id)
  if(!a){
   const key='encounter-'+o.scene
   a=(pool[key]??=[]).pop()||encounter(o.scene)
   a.type=key;objects.set(o.id,a);road.add(a.g)
  }
  a.g.position.set(o.x+path(z),heightAt(z),-z)
  a.g.rotation.y=-Math.sign(o.x)*(o.scene==='nap'||o.scene==='code'?1.19:.58)
  a.animate(t)
 }
 for(const o of s.items.concat(s.bikes)){
 if(o.kind==='red105'||o.kind==='goli'&&(o.bikeX==null||sideNow))continue
 const k=o.kind,z=k==='goli'?bikeDistance(o,s):o.d-d,side=roadside.includes(k)||gateName(k)!=null
 if(o.hide||z>scene.fog.far+3||z< -14)continue
 live.add(o.id)
 let a=objects.get(o.id)
 if(!a){let variant=k==='man'?o.id%4:k==='moza'?o.id%2:0,key=variant?k+'-'+variant:k
 a=pool[key].pop()||object(k,variant);a.type=key;objects.set(o.id,a);road.add(a.g)}
 const {g,person,item,marker,birds,fx,smoke}=a
 g.position.set(o.x+path(z,o.branch),heightAt(z,o.branch),-z);g.rotation.y=side?-Math.sign(o.x)*.57:(o.angle||0)-Math.atan((path(z+1)-path(z-1))*.5)
 if(wideModels[k])g.scale.x=o.wide?laneWidth/wideModels[k]:1
 if(g.userData.tuner){
  const radio=g.userData.radio
  const side=Math.sign(o.x)
  if(k==='mehrshad'){
   radio.rotation.y=side<0?pi:0
   radio.position.z=side*1.62
  }else{
   radio.position.x=side*1.45
   radio.position.z=.59
  }
  const lit=s.radioId===o.id
  g.userData.tuner.material=lit?tuning:standby
  g.userData.light.visible=lit
 }
 if(k==='gun'){item.position.y=1.036+.112*sin(3*t+o.id);item.rotation.y=.55*sin(3*t+o.id);marker.visible=s.rider==='rasool'}
 if(g.userData.volley){
 const {ball,mates}=g.userData.volley
 g.rotation.y=o.x<0?pi:0
 ball.position.set(1.3*sin(t*2),1.63+Math.abs(sin(t*2))*1.15,1.38*cos(t*2))
 for(const [j,mate] of mates.entries()){
 const jump=Math.max(0,sin(t*4+j*pi))
 mate.animate(t,0,.4)
 mate.g.rotation.y=j===0?0:pi
 mate.g.position.y=.25*jump
 for(const {arm,fore} of mate.limbs){arm.rotation.x=-.8-jump*1.38;fore.rotation.x=-.2-jump*.55}
 }
 }
 if(k==='goli'&&!intro){
  const side=Math.sign(o.x)
  g.position.x=path(z)+o.bikeX
  g.rotation.y=pi+side*2.16*(1-o.turn)-Math.atan((path(z+1)-path(z-1))*.5)
  g.rotation.z=side*.15*sin(pi*o.turn)+.028*sin(t*5)
  g.scale.setScalar(1.46*(o.sprint?clamp((scene.fog.far-z)/28,0,1):1))
 }
 if(person){
 const react=clamp((16-Math.abs(z))/9,0,1)
 person.animate(t,0,react);person.h.rotation.y-=Math.sign(o.x)*react*.36
 if(k==='mehrshad'){person.g.rotation.y=-g.rotation.y;person.g.position.y=.12*Math.max(0,sin(t*4))}
 if(k==='mehrshad')for(const {arm,fore} of person.limbs){arm.rotation.x=-1.05-.64*sin(t*4);fore.rotation.x=-.5}
 if(k==='goli'){
  const look=Math.sign(o.x)*(o.look||0)
  person.torso.rotation.y=look*1.14
  person.h.rotation.y=look*1.5
  person.torso.rotation.x=o.sprint?.44:.19
  for(const {arm,fore,j} of person.limbs){
   arm.rotation.x=-1.1+(j*look)*.51;fore.rotation.x=-.35
  }
 }
 if(k==='man'){
  const dir=o.struck||0,age=dir?(s.t-o.hitFrame)/60:0
  marker.visible=!dir
  marker.position.y=2.05+.025*sin(4*t)
  const fall=smooth(age/.26),drift=1-Math.exp(-9*age)
  person.g.rotation.z=dir*1.54*fall
  person.g.position.set(-dir*.51*drift,.15*fall+.25*sin(pi*fall),-.72*drift)
  // Preserve a brief view of the fall even at high speed.
  if(dir)g.position.z-=Math.min(4.5,-z*.74)
  const {drops,splash}=g.userData
  splash.visible=!!dir&&age<.63
  if(splash.visible)for(const [i,drop] of drops.entries()){
   const a=i*2.4,r=(1.3+hash(i)*2.8)*age
   const y=.68+(1+hash(i*5)*1.7)*age-9*age*age
   drop.position.set(-dir*.34+r*cos(a),Math.max(.04,y),r*sin(a)-.37)
   drop.rotation.z=a
   drop.scale.set(.032,y<.04?.013:.061,.03).multiplyScalar(clamp((.63-age)*7,0,1))
  }
 }
 }
 if(smoke){smoke.position.y=1.702+(t*.34% .48);smoke.material.opacity=.31*(1-(t*.34% .48)/.48)}
 fx.forEach((f,i)=>f.material.opacity=.46+.32*sin(t*9+i*pi))
 birds.forEach(({bird,wings},j)=>{let fly=Math.max(0,7-z);bird.position.set(sin(j*45)*.55+fly*(j%2?.13:-.13),.18+fly*(.23+j*.061),.7+cos(j)*.42-fly*.3)
 wings.forEach((v,l)=>v.rotation.z=fly?sin(t*22+j)*(l?1:-1):0)})
 }
 for(const [key,a] of objects)if(!live.has(key)){road.remove(a.g);objects.delete(key);pool[a.type].push(a)}
 const sand=weather===3
 flakes.visible=covered<1&&(weather===2||sand&&cfg.motion!==false)&&darkness<1
 flakes.material.color.set(sand?0xffd186:0xf2fcff)
 flakes.material.opacity=(sand?.62:.83)*(1-darkness)*(1-covered)
 flakes.material.size=sand?.065+.062*gust:.043+.026*gust
 if(flakes.visible){
 const a=flakes.geometry.attributes.position
 for(let i=0;i<a.count;i++){let z=(hash(i)*59-d%59+59)%59-7
 if(sand){
  const wind=t*4.7+sin(t*1.7)*1.2+gust*11
  a.setXYZ(i,path(z)+(hash(i*19)*24+wind*(1+hash(i*11)))%24-12,heightAt(z)+.3+hash(i*9)**2*5+.23*sin(t*3+i),-z)
 }else a.setXYZ(i,path(z)+(hash(i*19)-.5)*12+.37*sin(i+t),heightAt(z)+(hash(i*9)*9-t*1.68%9+9)%9,-z)}
 a.needsUpdate=true
 }
 back.position.set(path(nearest),5.38+heightAt(nearest),-nearest);back.intensity=nearest===100?0:68
 portal.position.set(path(red),3.93+heightAt(red),-red);portal.intensity=red===100?0:155
 if(darkness){
  if(nearest===100)back.position.set(X,4.25,2)
  else back.position.lerp(new T.Vector3(X,4.25,2),darkness)
  back.intensity=back.intensity*(1-darkness)+5*darkness
  back.distance=18-12*darkness
  portal.intensity*=1-darkness
 }else back.distance=18
 const beam=s.beam??0,highBeam=beam===2,reach=highBeam?21:11
 light.position.set(X,2.52,-1.41)
 light.target.position.set(X+path(reach),heightAt(reach),-reach)
 light.distance=highBeam?72:42
 light.angle=highBeam?.36:.49
 light.intensity=((weather===1?305:175)+38*s.lv[5]+(s.powers[15]?270:0))*(highBeam?2.8:beam)*(1+1.35*darkness)
 for(const {bulb,halo} of pet.lights){
  halo.visible=beam!==0
  halo.scale.setScalar(highBeam?.51:.33)
  bulb.material.color.setHex(beam===0?0x352e26:highBeam?0xfff7db:0xffdf99)
 }
 if(intro&&pan<1){
 // The camera backs away from the shouting teacher, arcs past the saddle and settles into pursuit.
 const A=runner.g.position,r=smooth((t-1.5)/3.3)
 const cx=A.x-.48+2.45*r,cy=A.y+2.08-.64*r,cz=A.z-(port?2.68:2.17)-6.81*r
 const spin=sin(pi*pan)
 camera.position.set(cx*(1-pan)+(port?.95:1.33)*pan+spin*2,cy*(1-pan)+(4.75+heightAt(-5))*pan+spin*1.35,cz*(1-pan)+(port?8.7:7.04)*pan)
 camera.lookAt(A.x*(1-pan)+(-(port?.71:1.04)+path(12)*.29)*pan,(A.y+1.93-.47*r)*(1-pan)+(1.22+heightAt(10))*pan+spin*.57,A.z*(1-pan)-7.83*pan)
 present();return
 }
 const shelter=sideNow?blend(0):0
 const center=sideNow*3.15*shelter
 const pulse=cfg.pursuitFX===false?0:.035*emergence*sin(30*t)
 const bob=cfg.shake?pulse+(.023+.05*s.gallop)*sin(u-.3)+Math.min(.054,s.cool*.149)*sin(t*88):0
 camera.position.set(X*.57+center*.43+(port?.95:1.33)*(1-die)*(1-.85*shelter)+die*(X>0?-2.74:2.74),4.75+bob-die*1.59+heightAt(-5)+.8*emergence*(1-die), (port?8.7:7.04)-die*2.455+3.62*emergence*(1-die))
 camera.lookAt(X*.75+center*.25-(port?.71:1.04)*(1-die)*(1-.85*shelter)+path(12)*.29,1.22+heightAt(10)+die*.38,-7.83+die*7.8)
 present()
}
