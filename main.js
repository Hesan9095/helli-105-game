import {Dialogue} from './dialogue.js'
import {prepare,img} from './design.js'
import {equipment,activate,garagePages,accessoryGroups,tier,bikeDistance,cast,slot,availableLooks,selectRider,upgrade,roomNames,names,gateName,gateAt,roadside,clamp,pathAt,perks,shop,price,fresh,start,step,choose,perkChange,buy,active,zone,zones} from './core.js'
import {Radio,SkipBack,SkipForward,Eye,Play,Warehouse,Trophy,Settings,Volume2,VolumeX,UserRound,Maximize,Minimize,History,Coins,Pause,X,ChevronLeft,ChevronRight,ChevronUp,ChevronDown,Heart,Shield,ShieldPlus,HeartPulse,HeartPlus,Activity,Zap,Footprints,MoveHorizontal,Wind,ScanEye,Gift,Flashlight,Timer,ShieldCheck,Dices,Sparkles,Target,Medal} from 'lucide'
const icons={Radio,SkipBack,SkipForward,Eye,Play,Warehouse,Trophy,Settings,Volume2,VolumeX,UserRound,Maximize,Minimize,History,Coins,Pause,X,ChevronLeft,ChevronRight,ChevronUp,ChevronDown,Heart,Shield,ShieldPlus,HeartPulse,HeartPlus,Activity,Zap,Footprints,MoveHorizontal,Wind,ScanEye,Gift,Flashlight,Timer,ShieldCheck,Dices,Sparkles,Target,Medal}
const $=q=>document.querySelector(q),id=q=>$('#'+q),icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+icons[k].map(([tag,data])=>'<'+tag+' '+Object.entries(data).map(([a,b])=>a+'="'+b+'"').join(' ')+'/>').join('')+'</svg>'
const fmt=n=>Math.floor(n).toLocaleString('en-US'),safe=n=>String(n).replace(/[<>"'&]/g,''),get=(k,f)=>{try{return JSON.parse(localStorage.getItem('105-'+k))??f}catch{return f}},save=(k,v)=>{try{localStorage.setItem('105-'+k,JSON.stringify(v))}catch{}}
// Pointer type alone also matches touch-enabled laptops.
const mobileControls=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||
  (navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)||navigator.userAgentData?.mobile===true
let cfg={quality:1,weather:3,pursuitFX:true,drag:1,motion:true,flicker:true,shake:true,master:70,ambient:28,sfx:70,voice:85,muted:false,touch:mobileControls,sub:true,keys:['KeyW','KeyS','KeyA','KeyD'],...get('settings',{})}
if(!mobileControls){cfg.touch=false;cfg.drag=0}
if(mobileControls&&!cfg.steeringV2){cfg.drag=1;cfg.steeringV2=true}
cfg.keys=cfg.keys.slice(0,4)
const defaults=['KeyW','KeyS','KeyA','KeyD']
for(const key of ['KeyF','KeyR','KeyT'])if(cfg.keys.includes(key))cfg.keys[cfg.keys.indexOf(key)]=defaults.find(k=>!cfg.keys.includes(k))
document.body.classList.toggle('mobile',mobileControls)
const beams=['خاموش','نور عادی','نور بالا']
let name='',signed=false,p=fresh(),mode='menu',world,s,token,log=[],mask=0,binding=-1,ready=false,loading=false,saving=false,tm,ac,volume
let art=id('world'),overlay=id('overlay'),panel=$('article'),hud=id('hud'),buttons=(arr)=>arr.map(([k,t,c=''])=>'<button id="'+k+'" class="'+c+'">'+t+'</button>').join('')
function act(o){for(let [k,fn] of Object.entries(o))if(id(k))id(k).onclick=fn}
function toast(v){clearTimeout(tm);id('toast').textContent=v;id('toast').hidden=false;tm=setTimeout(()=>id('toast').hidden=true,3300)}
const seasons=['غروب دلگیر','تاریک و ترسناک','برفی','کویری'],arts=['sunset','horror','snow','desert']
const streams=[
 [['dusk','آخرین پرتو'],['menu0','حیاط غروب'],['weather0-0','غروب حیاط'],['weather0-1','آجر گرم'],['weather0-2','ساعت آخر'],['weather0-3','سایهٔ سرو'],['weather0-4','آخر جاده']],
 [['night2','راهروی خاموش'],['night0','زنگ آخر'],['night1','سایه‌های حیاط'],['menu1','راه‌پله'],['weather1-0','نفس راهرو'],['weather1-1','کلاس خالی'],['weather1-2','چراغ آخر']],
 [['winter','یخ‌بندان'],['menu2','برف روی بام'],['weather2-0','حیاط سفید'],['weather2-1','رد پا روی برف'],['weather2-2','باد سرد'],['weather2-3','شیشهٔ یخ‌زده'],['weather2-4','برف شبانه']],
 ['رد پای کاروان','بادگیر','ریگ روان','سراب','تپه‌های مسی','راه نمک','آخرین واحه'].map((title,i)=>['desert'+i,title])
]
let track=0,music=new Audio(),playing=false,unlocked=false,radioOff=false,playlist=[],speaking=false
const personalTracks=[]
const djMusic=new Audio('audio/abtin.mp3')
let djLive=false
function resetDJ(){
 djLive=false;djMusic.pause();djMusic.currentTime=0;level()
}
djMusic.onended=djMusic.onerror=()=>{djLive=false;level()}
function updateDJ(){
 const artist=s.items.find(o=>o.kind==='abtin'&&!o.heard&&o.d-s.d<=clamp(s.v*1.65,8,48)&&o.d>=s.d)
 if(!artist)return
 artist.heard=true
 if(radioOff||!cfg.music||cfg.muted)return
 djLive=true;djMusic.currentTime=0;level()
 djMusic.play().catch(()=>{djLive=false;level()})
}
function listSongs(){
 const list=id('songs')
 list.replaceChildren(...playlist.map((item,n)=>new Option((item[2]?'↻ ':'')+item[1],n)))
}
id('songs').onchange=e=>song(+e.target.value)

function selectList(home=true,play=unlocked&&!radioOff){
 const keep=playlist[track]?.[2]
 playlist=[...streams[cfg.weather]]
 if(home){
  playlist.reverse()
  if(cfg.weather===0)playlist[0]=['western','غروب غرب وحشی',null,true]
  if(cfg.weather===1)playlist[0]=['cold','سکوت سرد',null,true]
 }
 playlist.push(...personalTracks)
 listSongs()
 if(keep){
  track=playlist.findIndex(item=>item[2]===keep)
  radioUI();return
 }
 song(0,play)
}
function setWeather(n){
 if(n!==1){lampSource?.stop();lampSource=null}
 cfg.weather=n
 document.body.dataset.weather=n
 id('hall').style.backgroundImage='url("art/'+arts[n]+'.webp")'
 id('weather').innerHTML='<i></i>'+seasons[n]
 selectList(mode==='menu'||mode==='shop');prefs()
}
function level(){
 const vol=(cfg.muted||document.hidden)?0:cfg.master*cfg.music/10000
 const duck=speaking?.28:1
 const nearby=djLive&&mode==='play'
 music.volume=vol*duck*(nearby?.43:1)
 djMusic.volume=nearby?vol*duck*.44:0
}
cfg.music??=48
function prefs(){
 save('settings',cfg);document.body.classList.toggle('off',!cfg.motion)
 id('full').innerHTML=icon(document.fullscreenElement?'Minimize':'Maximize')
 const master=(cfg.muted||document.hidden)?0:cfg.master/100
 if(volume)volume.gain.value=master
 dialogue.volume(s)
 level()
 id('music').value=cfg.music
}
function radioUI(){id('songs').value=track;id('toggle').innerHTML=icon(playing?'Pause':'Play');id('track').textContent=(music.loop?'↻ ':'')+playlist[track][1];id('radio').classList.toggle('playing',playing)}
function playSong(){music.play().then(()=>{playing=true;radioUI()}).catch(()=>{playing=false;radioUI()})}
function song(j,play=true){track=(j+playlist.length)%playlist.length;music.loop=!!(playlist[track][2]||playlist[track][3]);playing=false;music.src=playlist[track][2]||'audio/'+playlist[track][0]+'.mp3';if(play){radioOff=false;playSong()}radioUI()}
music.onended=()=>song(music.loop?track:track+1)
id('prev').innerHTML=icon('SkipBack');id('next').innerHTML=icon('SkipForward');id('showradio').innerHTML=icon('Radio')
act({prev:()=>song(track-1),next:()=>song(track+1),toggle:()=>{if(!music.paused){music.pause();playing=false;radioOff=true;resetDJ();radioUI()}else{radioOff=false;playSong()}},showradio:()=>id('radio').classList.toggle('expanded')})
id('localMusic').onclick=()=>id('musicFiles').click()
id('musicFiles').onchange=e=>{
 const files=Array.from(e.target.files).filter(file=>file.type.startsWith('audio/')||/\.(mp3|wav|ogg|m4a|flac|aac)$/i.test(file.name))
 if(!files.length)return
 personalTracks.push(...files.map(file=>[null,file.name,URL.createObjectURL(file)]))
 const first=playlist.length
 playlist.push(...personalTracks.slice(-files.length))
 listSongs();song(first)
 e.target.value=''
}
id('music').oninput=e=>{cfg.music=+e.target.value;prefs()}
selectList(true,false)
function audio(e){
 if(!unlocked){unlocked=true;if(!e?.target?.closest('#controls')&&!radioOff)playSong()}
 if(ac){ac.resume();return}
 if(!window.AudioContext)return
 ac=new AudioContext();volume=ac.createGain();volume.connect(ac.destination);loadSounds();prefs()
}
const field={},samples=['lamp','wind','hoof0','hoof1','hoof2','click','bump','fall','stride','breathing','revolver','tunnel-shot']
let lampSource=null,hoof=0,windAt=0,lampAt=0
function loadSounds(){
 for(const k of samples)fetch('audio/'+k+'.mp3').then(r=>r.arrayBuffer()).then(b=>ac.decodeAudioData(b)).then(buffer=>field[k]=buffer).catch(()=>{})
}
function playField(k,gain=1,speed=1,ambient=false){
 if(!ac||!field[k])return
 const a=ac.createBufferSource(),b=ac.createGain();a.buffer=field[k];a.playbackRate.value=speed
 b.gain.value=gain*(ambient?cfg.ambient:cfg.sfx)/100
 a.connect(b);b.connect(volume);a.start();return a
}
function ambience(t){
 if(!ac||document.hidden)return
 if(t>windAt){playField('wind',cfg.weather===2?.83:cfg.weather===3?.66:.32,1,true);windAt=t+17850}
 if(cfg.weather===1&&t>lampAt){lampSource=playField('lamp',.115,1,true);lampAt=t+4400+Math.random()*6300}
}
function sound(f,to,vol=.16,len=.15,type='sine'){
 if(!ac)return
 let a=ac.createOscillator(),b=ac.createGain(),t=ac.currentTime
 a.type=type;a.frequency.value=f;a.frequency.exponentialRampToValueAtTime(to,t+len);b.gain.value=vol*cfg.sfx/100;b.gain.exponentialRampToValueAtTime(.0001,t+len);a.connect(b);b.connect(volume);a.start();a.stop(t+len)
}
addEventListener('pointerdown',e=>{audio(e);if(e.target.closest('button'))playField('click',.2,1.27)})
document.fonts.load('400 410px N').then(()=>{
 let c=id('number').getContext('2d');c.font='400 430px N';c.textAlign='center';c.fillStyle='#efece2'
 let b=c.measureText('105');c.setTransform(720/b.width,0,-.055,435/b.actualBoundingBoxAscent,420,460);c.fillText('105',0,0);c.resetTransform();c.globalCompositeOperation='destination-out'
 for(let i=0;i<17500;i++){c.globalAlpha=Math.random()*.91;c.fillRect(Math.random()*820,Math.random()*490,Math.random()**6*5+.6,Math.random()*3)}
 for(let i=0;i<90;i++){c.globalAlpha=Math.random()*.75;c.beginPath();let x=Math.random()*820,y=Math.random()*500;c.moveTo(x,y);c.lineTo(x+Math.random()*80,y-Math.random()*30);c.stroke()}
})
let dust=id('dust'),ctx=dust.getContext('2d'),parts=Array.from({length:105},()=>[Math.random(),Math.random(),Math.random()]),spark=0
function animate(t){
 if(dust.width!==innerWidth||dust.height!==innerHeight){dust.width=innerWidth;dust.height=innerHeight}
 ctx.clearRect(0,0,innerWidth,innerHeight)
 if(cfg.motion)for(let [a,b,r] of parts){
 if(cfg.weather===3){
  ctx.fillStyle='rgba(255,209,123,'+r*.7+')'
  ctx.beginPath();ctx.ellipse((a*innerWidth+t*(.047+r*.135))%innerWidth,b*innerHeight+Math.sin(a*40+t*.0015)*18,r*4.3,r*1.5,-.19,0,7);ctx.fill()
  continue
 }
 ctx.fillStyle='rgba(200,225,230,'+r*.48+')';ctx.beginPath();ctx.arc((a*innerWidth+t*.004*r)%innerWidth,(b*innerHeight+t*(cfg.weather===2?.086:.008)*r)%innerHeight,r*(cfg.weather===2?3.1:1.6),0,7);ctx.fill()}
 let f=cfg.weather!==3&&cfg.flicker&&Math.sin(t*.0016)>.92&&Math.sin(t*.069)>.15
 id('hall').style.filter=f?'brightness(.69)':'none';$('.lamp').style.opacity=f?0:.45
 if(cfg.weather===1&&f&&t>spark){playField('click',.035,.8,true);spark=t+740}
}
function refresh(){
 id('user').innerHTML=icon('UserRound')+'<span>'+(name?safe(name)+(signed?'':' · مهمان'):'ورود / ثبت‌نام')+'</span>'
 id('cash').innerHTML=icon('Coins')+fmt(p.money)+' <small>پول</small>'
 id('stats').innerHTML=[['Trophy','بهترین رکورد',p.best],['History','آخرین امتیاز',p.last]].map(([i,k,v])=>'<div class="stat">'+icon(i)+'<div><small>'+k+'</small><b>'+fmt(v)+'</b></div></div>').join('')
}
for(let [k,i] of Object.entries({go:'Play',riders:'UserRound',garage:'Warehouse',settings:'Settings',pause:'Pause',changes:'History'}))id(k).insertAdjacentHTML('afterbegin',icon(i))
async function api(a,data={}){
 let r=await fetch('/api/'+a,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(12000)})
 if(r.status===401&&a!=='login'){name='';p=fresh();refresh()}
 if(!r.headers.get('content-type')?.includes('json'))throw Error('سرور در دسترس نیست')
 let v=await r.json();if(v.error)throw Error(v.error);return v
}
let onClose=null
function hide(){overlay.hidden=true;overlay.className='';panel.innerHTML='';onClose=null;binding=-1}
// One engraved compass face shared by the header seal, watermark and loading disc.
function compass(){
 const face=document.createElement('canvas')
 face.width=face.height=520
 const c=face.getContext('2d')
 c.translate(260,260)
 const turn=Math.PI*2
 const ring=(r,stroke,width=1,x=0,y=0)=>{
  c.beginPath();c.arc(x,y,r,0,turn);c.strokeStyle=stroke;c.lineWidth=width;c.stroke()
 }
 const brass=c.createLinearGradient(-180,-165,165,170)
 for(const [p,tone] of [[0,'#b37b38'],[.19,'#ffe498'],[.4,'#ca9444'],[.64,'#ffe4a2'],[.84,'#815325'],[1,'#ffe2a3']])brass.addColorStop(p,tone)
 for(const [r,w] of [[250,6],[241,2],[207,3],[199,1],[154,2],[103,1]])ring(r,brass,w)
 for(let n=0;n<144;n++){
  c.rotate(turn/144);c.fillStyle=brass
  c.fillRect(-1.4,211,2.8,n%6?10:24)
  if(n%12===0)ring(93,'#dcba70aa',1.6,0,105)
 }
 for(let n=0;n<16;n++){
  c.rotate(turn/16)
  const radius=n%2?106:n%4?148:202
  for(const j of [1,-1]){
   c.beginPath();c.moveTo(0,0);c.lineTo(j*25,48);c.lineTo(0,radius);c.closePath()
   c.fillStyle=j===1?brass:'#624120';c.fill();c.lineWidth=2;c.strokeStyle='#ffdd88';c.stroke()
  }
 }
 ring(33,'#042622',13);ring(31,brass,7)
 c.beginPath();c.arc(0,0,26,0,turn);c.fillStyle='#1c847e';c.fill()
 ring(14,'#b7ece2',3)
 document.documentElement.style.setProperty('--compass','url('+face.toDataURL()+')')
}
compass()
function modal(title,content,close=hide){
 binding=-1;onClose=close;overlay.hidden=false;overlay.className=''
 panel.scrollTop=0
 panel.innerHTML='<div class="bar"><h2>'+title+'</h2>'+(close?'<button class="close" id="close" aria-label="بستن">'+icon('X')+'</button>':'')+'</div><div class="flow">'+content+'</div>'
 if(close)id('close').onclick=close
}
function setMode(m){
 mode=m;document.body.dataset.mode=m
 if(djLive){
  if(m==='menu'||m==='ending')resetDJ()
  else if(m==='play')djMusic.play().catch(resetDJ)
  else djMusic.pause()
 }
 level()
 id('radio').classList.remove('expanded')
}
function menu(){
 dialogue.reset();selectList();prefs();hide();setMode('menu');mask=0;id('count').hidden=true;dragging=null;targetX=null
 hud.hidden=art.hidden=id('cinema').hidden=id('salon').hidden=id('finale').hidden=true
 id('home').hidden=false;refresh();ranks()
}
function enter(v){
 name=v.name||'';signed=!!name&&!v.guest;p=upgrade(v.p||fresh())
 refresh()
}
function signin(after,kind='login'){
 const guest=kind==='guest',reg=kind==='register'
 modal('ورود به حلی ۷','<div class="tabs">'+['ورود','ثبت‌نام','مهمان'].map((l,i)=>'<button data-login="'+['login','register','guest'][i]+'" class="'+(kind===['login','register','guest'][i]?'on':'')+'">'+l+'</button>').join('')+'</div><form><input id="nick" name="username" placeholder="نام کاربری" minlength="2" maxlength="18" required autocomplete="username">'+(guest?'<small>رکوردت با برچسب مهمان ثبت می‌شه. بعد از خروج، دسترسی به این مهمان رو از دست می‌دی.</small>':'<input id="pass" type="password" dir="auto" minlength="8" maxlength="128" name="password" placeholder="رمز عبور (حداقل ۸ کاراکتر)" required autocomplete="'+(reg?'new-password':'current-password')+'">')+'<button class="red" id="submit">'+(guest?'ادامه به‌عنوان مهمان':reg?'ساخت حساب':'ورود')+'</button></form>')
 panel.querySelectorAll('[data-login]').forEach(n=>n.onclick=()=>signin(after,n.dataset.login))
 id('nick').focus()
 $('form').onsubmit=async e=>{
 e.preventDefault();let b=id('submit');if(b.disabled)return;b.disabled=true
 try{
 let v=await api(kind,{name:id('nick').value.trim(),password:id('pass')?.value});enter(v);hide();after?.()
 }catch(err){toast(err.message)}finally{b.disabled=false}
 }
}
async function account(){
 if(!name)await sessionReady
 if(!name)return signin()
 modal(safe(name),'<p>'+(signed?'حساب بازیکن':'حساب مهمان · با خروج، این حساب قابل بازیابی نیست')+'</p>'+buttons([['leave','خروج از حساب']]))
 act({leave:async()=>{try{await api('logout');enter({});hide();signin()}catch(e){toast(e.message)}}})
}
function rankHTML(rows,max){return rows.slice(0,max).map((r,i)=>'<div class="rank"><strong>'+String(i+1).padStart(2,'0')+'</strong><span>'+safe(r.nick)+'</span>'+(r.guest?'<small>مهمان</small>':'')+'<b>'+fmt(r.best)+'</b></div>').join('')||'<small class="none">اولین رکورد رو ثبت کن</small>'}
async function ranks(){
 const rows=await api('members').catch(()=>null)
 id('board').innerHTML='<div class="boardtitle">'+icon('Trophy')+' برترین‌های فرار</div>'+(rows?'<div class="boardrows">'+rankHTML(rows,500)+'</div>':'<small>ارتباط با جدول قطع شد</small>')
}
async function leaders(){
 modal('جدول برترین‌ها','<div id="ranking">در حال دریافت…</div>')
 const ranking=id('ranking')
 const rows=await api('members').catch(()=>null)
 ranking.innerHTML=rows?rankHTML(rows,500):'دریافت جدول ممکن نشد.'
}
id('board').onclick=leaders

const keyNames=['گاز','ترمز','چپ','راست']
const keyHelp=()=>cfg.keys.map((k,i)=>keyNames[i]+' «'+k.replace(/^Key/, '')+'»').join('  ·  ')+'  ·  چراغ شتر «F»'
function settings(tab=0){
 const check=(k,l)=>'<div class="row"><label for="'+k+'">'+l+'</label><input id="'+k+'" type="checkbox" '+(cfg[k]?'checked':'')+'></div>'
 let html=[(mode==='menu'?'<div class="row">حال‌وهوای مدرسه<select id="weatherOpt">'+seasons.map((x,i)=>'<option value="'+i+'" '+(cfg.weather===i?'selected':'')+'>'+x+'</option>').join('')+'</select></div>':'')+'<div class="row">کیفیت تصویر<select id="quality">'+['سبک','متعادل','بالا'].map((l,i)=>'<option value="'+i+'" '+(cfg.quality===i?'selected':'')+'>'+l+'</option>').join('')+'</select></div>'+check('motion','حرکت پس‌زمینه')+check('flicker','چشمک مهتابی')+check('shake','لرزش دوربین')+check('pursuitFX','صدای قدم‌ها و نفس بهادر و لرزش تعقیب'),
 check('muted','قطع همهٔ صداها')+['master','ambient','sfx','voice'].map((k,i)=>'<div class="row"><label for="'+k+'">'+['صدای کلی','صدای محیط','جلوه‌های صوتی','دیالوگ‌ها'][i]+'</label><input id="'+k+'" type="range" min="0" max="100" value="'+cfg[k]+'"></div>').join('')+check('sub','زیرنویس دیالوگ‌ها')+check('muted','بی‌صدا'),
 (mobileControls?check('touch','کنترل لمسی')+'<div class="row">فرمان<select id="drag"><option value="0">دکمه‌های چپ و راست</option><option value="1" '+(cfg.drag?'selected':'')+'>کشیدن آزاد روی صفحه</option></select></div>':'')+cfg.keys.map((k,i)=>'<div class="row">'+keyNames[i]+'<button id="key'+i+'">'+k.replace('Key','')+'</button></div>').join('')+'<div class="row">چراغ شتر · عادی، بالا، خاموش<kbd>F</kbd></div><button id="reset">کلیدهای پیش‌فرض</button>'][tab]
 modal('تنظیمات','<div class="tabs">'+['گرافیک','صدا','کنترل'].map((l,i)=>'<button data-tab="'+i+'" class="'+(i===tab?'on':'')+'">'+l+'</button>').join('')+'</div><div>'+html+'</div>',mode==='paused'?pause:hide)
 panel.querySelectorAll('[data-tab]').forEach(n=>n.onclick=()=>settings(+n.dataset.tab))
 panel.querySelectorAll('input,select').forEach(n=>n.oninput=()=>{if(n.id==='weatherOpt')return mode==='menu'&&setWeather(+n.value);cfg[n.id]=n.type==='checkbox'?n.checked:+n.value;prefs();touch()})
 cfg.keys.forEach((k,i)=>{if(id('key'+i))id('key'+i).onclick=()=>{binding=i;id('key'+i).textContent='کلید بزن…'}})
 act({reset:()=>{cfg.keys=['KeyW','KeyS','KeyA','KeyD'];prefs();settings(2)}})
}
function folio(title,entries){
 modal(title,entries.map(([symbol,head,body])=>'<section class="folio"><i>'+icon(symbol)+'</i><div><h3>'+head+'</h3><p>'+body+'</p></div></section>').join(''))
}
function donate(){
 const fields=[['شماره کارت','6219861445557407'],['شماره شبا','IR460560611828006154658001']]
 modal('دونیت','<div class="donation"><h3>محمد حسان استخر</h3>'+fields.map(([title,value])=>
  '<label>'+title+'<button dir="ltr" data-copy="'+value+'">'+value+'</button></label>').join('')+'<small>برای کپی روی شماره بزن.</small></div>')
 for(const btn of panel.querySelectorAll('[data-copy]'))btn.onclick=async()=>{
  try{await navigator.clipboard.writeText(btn.dataset.copy);toast('کپی شد')}
  catch{const range=document.createRange();range.selectNodeContents(btn);getSelection().removeAllRanges();getSelection().addRange(range);toast('شماره رو کپی کن')}
 }
}
function guide(){
 folio('راهنمای فرار',[
  ['Footprints','فرار از بهادر','گاز رو نگه دار و از بین مانع‌ها رد شو. رد شدن از نزدیک رهگذرها امتیاز لایی می‌ده. اگه بهادر بهت برسه یا جونت تموم بشه، بازی تمومه.'],
  ['MoveHorizontal','کنترل شتر',mobileControls?'پدال‌ها سمت راستن. توی تنظیمات، فرمان دکمه‌ای یا کشیدن روی صفحه رو انتخاب کن. با رها کردن فرمان، تو همون مسیر ادامه می‌دی.':keyHelp()+'  ·  توقف «Esc»'],
  ['MoveHorizontal','دوراهی','برای راه آسون‌تر تابلوی سبز زیرگذر رو دنبال کن. روی پل دولاینه ۱۲ مانع و ۳ هفت‌تیر هست و آخرش ۸۰ امتیاز می‌گیری.'],
  ['Flashlight','تونل تاریک','با دیدن هشدار نارنجی، '+(mobileControls?'دکمهٔ چراغ':'کلید F')+' رو بزن. برای نور بالا دوباره بزن. بار سوم یا یک ثانیه بعد از خروج چراغ خاموش می‌شه.'],
  ['Wind','برف و کویر','سقف سرعت ۸٪ کمتر و امتیاز مسافت ۶٪ بیشتره. کلاه در برف و تاج در کویر افت سرعت رو کمتر می‌کنن.'],
  ['Sparkles','قابلیت‌های ذخیره‌شده',mobileControls?'برای فعال کردن فولاد یا رکوردشکن روی دکمهٔ خودش بالا سمت چپ بزن.':'اولین قابلیت ویژه رو با R و دومی رو با T فعال کن. کلید هر قابلیت کنارش نوشته شده.'],
  ['Target','هفت‌تیر',(mobileControls?'':'روی نقشه سفید تویی، بنفش بهادره، قرمز مانعه و زرد هفت‌تیره. ')+'با جمع کردن ۷ هفت‌تیر، سوار برمی‌گرده و به بهادر شلیک می‌کنه.'],
  ['Gift','صندوق کیا','هر ۱۵۰۰ امتیاز یه صندوق می‌گیری. هر ۱۰۰۰ امتیاز هم تا ۵ جان برمی‌گرده. تا ۵ توانایی هم‌زمان داری. بعدش یا یکی رو ارتقا می‌دی یا توانایی تازه جای قدیمی‌ترین رو می‌گیره. با مسافت و امتیاز اضافه هم پول می‌گیری.']
 ])
}
function changes(){
 folio('تغییرات نسخهٔ ۱.۱۸',[
  ['MoveHorizontal','پل یا زیرگذر؟','دو مسیر ۳۲۰ متری در دو ارتفاع متفاوت. روی پل از ۱۲ مانع رد شو، ۳ هفت‌تیر بردار و ۸۰ امتیاز بگیر.'],
  ['Gift','صندوق کیا','هر ۱۵۰۰ امتیاز یک صندوق. وقتی جانت کامله، کارت‌های مربوط به جان نمایش داده نمی‌شن.'],
  ['Footprints','صدای برخورد و تعقیب','صدای برخورد عوض شده. صدای قدم‌ها از فاصلهٔ ۶ متری افت می‌کنه و هشدار نزدیک شدن بهادر فقط زیر ۷ متر ظاهر می‌شه.'],
  ['Wind','شروع در کویر','با گلی از کویر شروع کن. گردوخاک کویر، رد سم در برف و خاموشی مهتابی‌ها رو توی مسیر ببین.'],
  ['Footprints','تعقیب بهادر','فاصله فقط زیر ۱۰ متر نمایش داده می‌شه. اگه توی تونل شلیک کنی، بهادر تا خروج عقب می‌مونه. صدا و لرزش تعقیب رو توی تنظیمات تغییر بده.'],
  ['Gift','ویس‌های کیا و گلی','کیا موقع باز کردن صندوق حرف می‌زنه و گلی به شلیک، اخطار و نزدیک شدن بهادر واکنش نشون می‌ده.'],
  ['Warehouse','پیش‌نمایش ارتقا','قبل از خرید، تغییر عددی تجهیزات و درصد هر ارتقا رو ببین.'],
  ['Trophy','رکورد تازه','بعد از ثبت رکورد شخصی، اسم بازیکن‌هایی رو می‌بینی که از بهترین امتیازشون رد شدی.'],
  ['Flashlight','موبایل','کیلومترشمار و هفت‌تیر بالا سمت چپ قرار گرفتن. هم‌زمان با حرکت می‌تونی چراغ پایین سمت چپ رو بزنی.']
 ])
}
act({weather:()=>setWeather((cfg.weather+1)%seasons.length),guide,changes,go:()=>launch(false),riders:()=>launch('rider'),garage:()=>launch(true),settings:()=>settings(),donate,full:async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{toast('تمام‌صفحه در این مرورگر در دسترس نیست')}},user:account,pause})
document.addEventListener('fullscreenchange',prefs)
let elapsed=0,last=0,acc=0,stepAt=0,until=0,popUntil=0,flash=0,stageTime=0,danger=false,lastUI='',preview=0
let pausedAt=0
const dialogue=new Dialogue(cfg,text=>{
 id('caption').textContent=text
 id('storyCaption').textContent=text
 until=text?Infinity:0
},active=>{
 speaking=active
 level()
},get('dialogueHistory',[]),history=>save('dialogueHistory',history))
function holdVoice(hold){dialogue.hold(hold,s)}
function intro(){
 setMode('intro');mask=0;pausedAt=0;hud.hidden=true;id('cinema').hidden=false
 id('introPause').innerHTML=icon('Pause')
 drawRun(0);stageTime=performance.now();dialogue.queue('rasooli',[38,16,34,46],5,800,{event:'intro'})
}
function toggleIntro(){
 if(mode==='intro'){
 pausedAt=performance.now();setMode('introPause');holdVoice(true);id('introPause').innerHTML=icon('Play')
 }else if(mode==='introPause'){
 stageTime+=performance.now()-pausedAt;setMode('intro');holdVoice(false);id('introPause').innerHTML=icon('Pause')
 }
}
id('introPause').onclick=toggleIntro
id('skip').onclick=()=>{if(mode==='intro'||mode==='introPause'){dialogue.reset();resume(true);drawRun(0)}}
function resume(first=false){
 hide();setMode('play');holdVoice(false);hud.hidden=false;id('cinema').hidden=true
 acc=0;last=performance.now()
 if(first){stepAt=0;dialogue.rider('start',s)}
 updateHUD();prefs()
}
let changing=false
function drawRun(time,first=false){
 if(changing)return
 try{if(first)world.outfit(p);world.draw(s,cfg,time,mode,preview)}
 catch(error){
 console.warn(error)
 if(art.dataset.sw){menu();toast('نمایش بازی ممکن نشد');return}
 const canvas=art.cloneNode();art.replaceWith(canvas);art=canvas;art.dataset.sw=1;changing=true
 world.software(art).then(()=>{changing=false;drawRun(time)}).catch(()=>{changing=false;menu();toast('خطا در راه‌اندازی نمایش بازی')})
 }
}
async function launch(shopMode,retry=false){
 if(loading||saving)return
 if(!name)await sessionReady
 if(loading||saving)return
 if(!name)return signin(()=>launch(shopMode))
 loading=true;modal('حلی ۷','<section class="prepare" role="status"><div></div>در حال آماده‌سازی مدرسه…</section>',null)
 try{

 if(!world){
 const [engine]=await Promise.all([import('./scene.js'),prepare()]);await engine.init(art);art=id("world");world=engine
 }
 if(shopMode){preview=0;hide();setMode('shop');id('home').hidden=true;id('salon').hidden=false;art.hidden=false;garage(shopMode==='rider'?3:0);return}
 let v=await api('start',{weather:cfg.weather});p=upgrade(v.p);selectList(false);token=v.token;s=start(p,v.seed,cfg.weather)
 log=[];mask=0;elapsed=stepAt=0;dialogue.reset();hud.classList.remove("danger")
 hide();id('home').hidden=true;art.hidden=false
 id('markers').replaceChildren();floats=[];labels.clear();flash=until=popUntil=0;lastUI='';locationLabel='';danger=false;id('caption').textContent=id('pop').textContent='';id('damage').style.opacity=0
 touch();updateHUD();id('finale').hidden=true
 drawRun(0,true)
 if(retry)resume(true);else intro()
 }catch(e){console.error(e);menu();toast(String(e.message).slice(0,116))}
 finally{loading=false}
}
const specs=['حداکثر شتاب (متر بر مجذور ثانیه)','فرمان (متر بر ثانیه)','قدرت ترمز','جذب ضربه (درصد)','سرعت پاسخ فرمان','قدرت نور']
function stat(i,n,raw=false){
 const gear=equipment(p,cfg.weather),r=p.equip[4]
 const values=[(10+gear.extraAccel+1.6*n)*(r===24?1.1:r===29?.94:1),(9+.6*n)*gear.steering,23+gear.extraBrake+3*n,100*(1-(1-.07*n)*gear.damage),(14+1.2*n)*gear.response,(cfg.weather===1?305:175)+38*n]
 return raw?values[i]:+values[i].toFixed(2)
}
function upgradeLabel(i){
 const level=p.levels[i]
 if(level===5)return 'سطح ۵ از ۵'
 const before=stat(i,level),after=stat(i,level+1)
 const delta=i===3?+(7*equipment(p,cfg.weather).damage).toFixed(2)+' واحد درصد کاهش آسیب':+((stat(i,level+1,true)/stat(i,level,true)-1)*100).toFixed(1)+'٪ بیشتر'
 return 'سطح '+level+' از ۵ · '+delta+'<br><bdi dir="ltr">'+before+' → '+after+'</bdi>'
}
function compareGear(copy){
 const changes=[]
 for(const wx of new Set([cfg.weather,2,3])){
  const now=equipment(p,wx),after=equipment(copy,wx)
  const labels={hp:'جان',loss:wx===2?'افت سرعت برف':'افت سرعت کویر',extraAccel:'شتاب افزوده',extraSpeed:'سرعت افزوده',extraBrake:'ترمز افزوده',steering:'فرمان',response:'پاسخ فرمان',damage:'آسیب دریافتی'}
  for(const [key,label] of Object.entries(labels)){
   if(now[key]===after[key]||(wx!==cfg.weather&&key!=='loss')||(key==='loss'&&wx<2))continue
   const show=v=>['loss','steering','response','damage'].includes(key)?+(100*v).toFixed(1)+'%':v
   changes.push(label+' <bdi dir="ltr">'+show(now[key])+' → '+show(after[key])+'</bdi>')
  }
 }
 if((copy.equip[2]===14)!==(p.equip[2]===14))changes.push('آسیب لبه <bdi dir="ltr">'+(p.equip[2]===14?'1 → 3':'3 → 1')+'</bdi>')
 return changes.length?'<small>'+changes.join(' · ')+'</small>':''
}
let orbit=null
overlay.addEventListener('pointerdown',e=>{
 if(mode!=='shop'||e.target!==overlay||!e.isPrimary||e.button!==0)return
 overlay.setPointerCapture(e.pointerId)
 orbit={id:e.pointerId,x:e.clientX,start:preview}
 overlay.classList.add('turning')
})
overlay.addEventListener('pointermove',e=>{
 if(orbit?.id!==e.pointerId||mode!=='shop')return
 preview=(orbit.start+(e.clientX-orbit.x)*2*Math.PI/Math.min(innerWidth*.72,460))%(2*Math.PI)
})
overlay.addEventListener('lostpointercapture',e=>{
 if(orbit?.id===e.pointerId){orbit=null;overlay.classList.remove('turning')}
})
function garage(tab=0,sel=null,scroll=0,page=0){
 const pages=garagePages[tab]
 const ids=pages?pages[page][1]:tab===3?cast.map((_,j)=>19+j):tab===4?availableLooks(p.equip[4]):[34,35]
 const weight=v=>v<6?price(p,v):shop[v][2]
 const list=[...ids].sort((a,b)=>weight(a)-weight(b))
 const i=sel??list.find(id=>p.equip.includes(id))??list[0]
 const c=price(p,i),worn=p.equip.includes(i)||c===Infinity,copy=structuredClone(p)
 const group=Math.floor(page/3)
 const nav=(names,selected,base,stride)=>'<div class="tabs categories">'+names.map((label,j)=>'<button data-page="'+(base+j*stride)+'" class="'+(selected===j?'on':'')+'">'+label+'</button>').join('')+'</div>'
 const subnav=tab===2?nav(accessoryGroups,group,0,3)+nav(pages.slice(group*3,group*3+3).map(v=>v[0]),page%3,group*3,1):tab===0?nav(pages.map(v=>v[0]),page,0,1):''
 if(slot(i)===4)selectRider(copy,i)
 else if(i>=6)copy.equip[slot(i)]=i
 else copy.levels[i]=Math.min(5,p.levels[i]+1)
 id('model').hidden=true
 world.display(copy,tab===5?'chaser':tab===3||tab===4?'rider':'mount')
 id('display').innerHTML='<small>↔ برای چرخش ۳۶۰° بکشید</small><h2>'+shop[i][0]+'</h2>'+(i<6?'<span>'+specs[i]+'</span><b dir="ltr">'+stat(i,p.levels[i])+' → '+stat(i,copy.levels[i])+'</b>':'<span>'+shop[i][1]+'</span>'+compareGear(copy))
 modal(tab<3?'گاراژ شترها':'انتخاب کاراکتر','<div class="line gold"><span>پول</span><b>'+fmt(p.money)+' '+icon('Coins')+'</b></div><div class="tabs">'+['شتر','تیونینگ','اکسسوری','سوار','ظاهر','بهادر'].map((l,j)=>(j<3)!==(tab<3)?'':'<button data-g="'+j+'" class="'+(j===tab?'on':'')+'">'+l+'</button>').join('')+'</div>'+subnav+'<div id="list">'+list.map(v=>'<button class="shoprow '+(v===i?'on':'')+'" data-view="'+v+'">'+icon('Eye')+'<span>'+shop[v][0]+'<small>'+(v<6?upgradeLabel(v):shop[v][1])+'</small></span><b>'+(p.equip.includes(v)?'فعال':price(p,v)===Infinity?'کامل':price(p,v)?fmt(price(p,v))+' '+icon('Coins'):'موجود')+'</b></button>').join('')+'</div><button id="order" class="red" '+(worn||c>p.money?'disabled':'')+'>'+(worn?(i<6?'به آخرین سطح رسیدی':'فعال'):c>p.money?'پول کافی نیست':c?'خرید · '+fmt(c):'انتخاب')+'</button>',menu)
 if(tab===3&&worn){
  id('order').insertAdjacentHTML('afterend','<button id="riderLooks">ظاهرهای '+shop[i][0]+'</button>')
  act({riderLooks:()=>garage(4)})
 }
 overlay.className='shop';id('list').scrollTop=scroll
 panel.querySelectorAll('[data-page]').forEach(btn=>btn.onclick=()=>garage(tab,null,0,+btn.dataset.page))
 panel.querySelectorAll('[data-g]').forEach(n=>n.onclick=()=>garage(+n.dataset.g))
 panel.querySelectorAll('[data-view]').forEach(n=>n.onclick=()=>garage(tab,+n.dataset.view,id('list').scrollTop,page))
 id('order').onclick=async()=>{
 if(saving||worn||c>p.money)return
 saving=true
 try{p=(await api('buy',{i})).p;if(mode==='shop'){garage(tab,i,id('list').scrollTop,page);sound(430,820);refresh()}}
 catch(e){toast(e.message)}finally{saving=false}
 }
}
let resumeAt=0,dragging=null,targetX=null
function unpause(){
 hide();setMode('count');resumeAt=performance.now()+1500;id('count').hidden=false;id('count').textContent='۳'
}
const shortPerk={
 0:'دفع یک مانع',1:'۷٪ آسیب کمتر',3:'افزایش سقف جان',4:'احیا با ۲۵ جان',5:'شتاب و سرعت بیشتر',
 7:'۱۵٪ فرمان سریع‌تر',8:'بدون آسیب',9:'بازیابی سریع سرعت',11:'۶۰ امتیاز هر لایی',12:'امتیاز مسافت ×۲',
 13:'مهتابی تونل',16:'فرصت بیشتر برای جاخالی',17:'سپر بعد از ضربه',20:'جذب هفت‌تیر',
 22:'نصف زمان اخطار',23:'۲ جان برای هر لایی',24:'سپر بعد از شلیک'
}
function effectList(detail=false){
 const rows=[]
 function row(title,info,badge,color,symbol,negative=false){
  rows.push('<div class="buff'+(negative?' debuff':'')+'" style="--tone:'+color+'">'+icon(symbol)+'<div><b>«'+title+'»</b><small>'+info+'</small></div><strong>'+badge+'</strong></div>')
 }
 function seconds(key,total){
  const value=typeof key==='number'?s.powers[key]:s[key]
  return '<span class="duration" data-clock="'+key+'" data-total="'+total+'" style="--left:'+value/total+'">'+Math.ceil(value)+'</span>'
 }
 if(s.warning)row('قندی','۱۷٪ افت حداکثر سرعت',seconds('warning',s.timerMax.qandi),'#ff927d','Wind',true)
 if(s.penalty)row('مشهدی','۱۶٪ افت سرعت فرمان',seconds('penalty',s.timerMax.mashhadi),'#ffb172','MoveHorizontal',true)
 if(s.protection)row('سپر شلیک','محافظت در برابر ضربه',seconds('protection',7),'#ffe18a','Shield')
 if(s.cool>0&&s.powers[17])row('ضربه‌گیر فعال','محافظت بعد از ضربه',seconds('cool',1.5),'#abdaff','ShieldCheck')
 for(const i of active(s)){
  const [label,color]=tier(i),[name,description,symbol]=perks[i]
  let badge=s.powers[i]>0?seconds(i,s.timerMax[i]):i===3?'+'+(s.max-s.baseHP):''
  const duration=badge?'':i===4?'تا اولین ضربهٔ مرگبار':'تا پایان دست یا جایگزینی'
  const info=detail?[label,description,duration].filter(Boolean).join(' · '):shortPerk[i]
  row(name,info,badge,color,symbol)
 }
 return rows.join('')
}
function pause(){
 if(!['play','paused'].includes(mode))return
 setMode('paused');holdVoice(true);mask=0;dragging=null;targetX=null
 modal('توقف بازی',buttons([['resume',icon('Play')+'ادامهٔ بازی','red'],['options',icon('Settings')+'تنظیمات'],['exit',icon('X')+'رها کردن این دست']])+'<small>' + (mobileControls?'قابلیت‌های ذخیره‌شده رو از بالا سمت چپ فعال کن':keyHelp()+' · قابلیت‌های ویژه «R» و «T»') +'</small>',unpause)
 overlay.className='pausedPanel'
 id('pauseEffects').innerHTML='<h3>اثرات فعال</h3>'+(effectList(true)||'<p>فعلاً اثری فعال نیست.</p>')
 id('radio').classList.add('expanded')
 act({resume:unpause,options:()=>settings(),exit:menu})
}
function perkLabel(i){
 const change=perkChange(s,i)
 if(change.type==='store')return mobileControls?'ذخیره · دکمهٔ بالا سمت چپ':'ذخیره · فعال‌سازی با '+['R','T'][change.index]
 if(change.type==='upgrade'&&s.powers[i]>0&&i!==0)return 'ارتقا · تمدید زمان'
 if(change.type==='replace')return 'جایگزین '+perks[change.old][0]
 return {instant:'اثر فوری',new:'قابلیت جدید',upgrade:'ارتقا'}[change.type]
}
function offer(){
 hud.hidden=true;setMode('cards');stageTime=performance.now();mask=0;targetX=dragging=null;playField('bump',.36,1.37);dialogue.event('chest',s)
 modal('صندوقچهٔ کیا'+(s.chestHeal?' · +'+s.chestHeal+' جان':''),'<div class="market"><img class="kia-photo" src="art/kia-photo.webp" alt="کیا"><div class="cards">'+s.cards.map((j,i)=>'<button class="choice" style="--tier:'+tier(j)[1]+'" id="card'+i+'">'+icon(perks[j][2])+'<em>'+tier(j)[0]+'</em><b>'+perks[j][0]+'</b><small>'+perks[j][1]+'</small><small>'+perkLabel(j)+'</small><kbd>'+(i+1)+'</kbd></button>').join('')+'</div></div>',null)
 overlay.className='marketplace dimensional';if(cfg.sub)panel.querySelector('.market').insertAdjacentHTML('beforeend','<div id="kiaLine"></div>')
 s.cards.forEach((v,i)=>id('card'+i).onclick=()=>{
  log.push([s.t,i+32])
  const before=s.score
  const selected=choose(s,i)
  if(s.score>before)popup(null,'+'+Math.round(s.score-before),'gain',perks[v][0])
  showPop(s.stored.includes(v)?perks[v][0]+' · '+(mobileControls?'بالا سمت چپ رو بزن':'کلید '+['R','T'][s.stored.indexOf(v)]+' رو بزن'):selected.map(j=>perks[j][0]+(perkChange(s,j).type==='instant'?' · '+perks[j][1]:'')).join(' + '))
  dialogue.event('reward',s)
  resume()
 })
}
function losing(){
 setMode('ending');stageTime=performance.now();mask=0;hud.hidden=true
 dialogue.rider(s.end,s)
 let caught=s.end==='caught'
 playField('bump',.83,caught?.68:.46)
 const f=id('finale');f.hidden=false;f.className=caught?'caught':'wreck';f.innerHTML='<div><small>'+zones[zone(s)]+' · '+fmt(s.d)+' متر</small><h2>'+(caught?'بهادر رسید!':'آخرین نفس')+'</h2></div>'
}

async function finish(){
 setMode('end');id('finale').hidden=true;mask=0;playField('click',.4,.56)
 const pre=p.money
 log.push([s.t,0])
 let title=s.end==='caught'?'بهادر گرفتت!':'جون شتر تموم شد'
 modal(title,'در حال ثبت امتیاز…',null)
 let fail=false,newBest=false,passed=[]
 try{({p,newBest,passed}=await api('finish',{token,log}))}catch(err){fail=true;toast(err.message)}
 refresh()
 modal(title,'<div class="line"><b class="gold" style="font-size:30px">'+fmt(s.score)+'</b>'+(newBest?'<strong class="bestNotice">رکورد شخصی تازه!</strong>':'امتیاز')+'</div>'+(passed.length?'<div class="passed">رکورد این بازیکن‌ها رو زدی<br>'+passed.map(n=>'<bdi>'+safe(n)+'</bdi>').join('، ')+'</div>':'')+'<div class="row">مسافت <b>'+fmt(s.d)+' متر</b></div><div class="row">لایی و برخورد<b>'+s.near+' لایی · '+s.hit+' برخورد</b></div><div class="row">پول<b>'+(fail?'ذخیره نشد':fmt(p.money-pre)+' +')+'</b></div>'+buttons([['retry','دوباره بازی کن','red'],['back','منوی اصلی']]),menu)
 act({retry:()=>launch(false,true),back:menu})
}
function showPop(txt){id('pop').textContent=txt;popUntil=elapsed+1150}
let floats=[]
const labels=new Map()
function marker(text,kind){
 const el=document.createElement('span')
 el.className=kind
 el.textContent=text
 id('markers').append(el)
 return el
}
function popup(item,text,kind,reason=''){
 const bike=item?.kind==='goli'
 const x=bike?item.bikeX:item?.x??s.x
 const z=bike?bikeDistance(item,s):0
 const point=item?world.screenPoint(s,x,z,item.kind==='man'?1.95:1.45):[innerWidth*.5,innerHeight*.55]
 if(!point)return
 const el=marker(text,kind)
 if(reason){
  const label=document.createElement('small')
  label.textContent=reason
  el.append(label)
 }
 const offset=point[0]<innerWidth/2?-42:42
 el.style.left=clamp(point[0]+offset,82,innerWidth-82)+'px'
 el.style.top=clamp(point[1],105,innerHeight-40)+'px'
 floats.push({el,time:elapsed})
}
function updateMarkers(){
 floats=floats.filter(({el,time})=>{
  const age=(elapsed-time)/1120
  if(age>=1){el.remove();return false}
  el.style.opacity=clamp((1-age)*2.8,0,1)
  el.style.transform='translate(-50%,-50%) translateY('+(-72*age)+'px) scale('+(1+.16*Math.sin(Math.min(1,age*3)*Math.PI))+')'
  return true
 })
 const visible=new Set()
 for(const bike of s.bikes){
  const z=bikeDistance(bike,s)
  if(bike.bikeX==null||z>70)continue
  const pt=world.screenPoint(s,bike.bikeX,z,3.28)
  if(!pt||pt[0]<0||pt[0]>innerWidth||pt[1]<0||pt[1]>innerHeight)continue
  visible.add(bike.id)
  if(!labels.has(bike.id))labels.set(bike.id,marker('گلی','bikeLabel'))
  const el=labels.get(bike.id)
  el.style.left=clamp(pt[0],30,innerWidth-30)+'px'
  el.style.top=Math.max(40,pt[1])+'px'
  el.style.opacity=clamp((70-z)/26,0,1)
 }
 for(const [key,el] of labels)if(!visible.has(key)){el.remove();labels.delete(key)}
}
function event(k,o,source){
 dialogue.event(k,s)
 if(k==='beamOff')updateBeam()
 if(k==='heal')popup({x:s.x},'+'+o+' ♥','gain','هزار امتیاز!')
 if(k==='forkBonus')popup({x:s.x},'+'+o,'gain','مسیر سخت رو تموم کردی!')
 if(k==='near'){popup(source,'+'+o,'gain','لایی کشیدی!');playField('click',.15,1.72)}
 if(k==='hit'){
  playField('fall',speaking?.61:.91,.94+Math.random()*.11)
  popup(o,'+10','gain','یکی رو ناکار کردی!')
 }
 if(k==='crash'||k==='wall'){
 playField('bump',.86,.8+Math.random()*.32);popup(source||{x:s.x},'−'+o+' ♥','loss',k==='wall'?'به لبهٔ مسیر خوردی!':source?.kind==='goli'?'به گلی خوردی!':'به مانع خوردی!')
 id('damage').style.background='radial-gradient(ellipse,transparent 36%,#ee1717ac)'
 flash=elapsed+530
 }
 if(k==='race')showPop('کورس با گلی!')
 if(k==='sprint')showPop('گلی گاز داد!')
 if(k==='shot'){
  playField(s.tunnel?'tunnel-shot':'revolver',.55)
  showPop('شلیک به بهادر!')
 }
 if(k==='gun'){sound(790,1560,.18,.21);popup(o,'+1 هفت‌تیر','ammo')}

 if(k==='block'||k==='revive')showPop(k==='block'?'سپر فعال شد':'نفس آخر!')
}

function paintDial(){
 const c=id('dial').getContext('2d')
 const tau=2*Math.PI
 c.translate(220,220)
 const brass=c.createLinearGradient(-185,-160,175,155)
 for(const [at,color] of [[0,'#825028'],[.23,'#ffe4a0'],[.55,'#9f6634'],[.84,'#ffdc8e'],[1,'#683a1e']])brass.addColorStop(at,color)
 function ring(radius,width,stroke,fill){
  c.beginPath();c.arc(0,0,radius,0,tau)
  if(fill){c.fillStyle=fill;c.fill()}
  c.lineWidth=width;c.strokeStyle=stroke;c.stroke()
 }
 ring(209,12,brass,'#151c1df5')
 ring(196,3,'#ad8050')
 ring(156,2,'#aa844d')
 ring(108,2,'#b58a4a99')
 for(let n=0;n<12;n++){
  c.save();c.rotate(n*tau/12)
  c.strokeStyle='#d5ac6147';c.lineWidth=2
  c.beginPath();c.ellipse(0,-46,32,61,0,0,tau);c.stroke()
  c.restore()
 }
 for(let n=0;n<=80;n++){
  const a=(-135+n*270/80)*Math.PI/180
  c.save();c.rotate(a)
  c.fillStyle=n>=64?'#f6814e':'#ffe0a3'
  c.fillRect(-2,-188,n%5?3:5,n%5?12:28)
  c.restore()
  if(n%10===0){
   c.fillStyle='#ffe4b6';c.textAlign='center';c.font='bold 25px sans-serif'
   c.fillText(n*2,Math.sin(a)*132,9-Math.cos(a)*132)
  }
 }
 for(let n=0;n<8;n++){
  c.save();c.rotate(n*tau/8)
  c.translate(0,-203);ring(4,1,'#ffdf95','#523c26');c.restore()
 }
}
paintDial()
let locationLabel=''
function useStored(index){
 if(mode!=='play'||!activate(s,index))return
 log.push([s.t,35+index])
 playField('click',.3,1.4)
 updateHUD()
}
function renderStored(){
 const area=id('specials')
 const signature=s.stored.join()
 if(area.dataset.ids===signature)return
 area.dataset.ids=signature
 area.innerHTML=s.stored.map((item,j)=>item===null?'':'<button data-use="'+j+'" aria-label="فعال کردن '+perks[item][0]+'">'+icon(perks[item][2])+perks[item][0]+(mobileControls?'':'<kbd>'+['R','T'][j]+'</kbd>')+'</button>').join('')
 for(const btn of area.children)btn.onclick=()=>useStored(+btn.dataset.use)
}
let strideAt=0,breathAt=0
function chaseSound(t){
 if(!cfg.pursuitFX||s.runnerGap>=10)return
 const strength=clamp(1-s.runnerGap/10,0,1)
 if(t>=strideAt){
  playField('stride',.54*strength*clamp(1-(s.runnerGap-5.5)*.2,.2,1),.9+Math.random()*.19)
  strideAt=t+clamp(345-s.v*6,158,309)
 }
 if(t>=breathAt){
  playField('breathing',.48*strength,.93+Math.random()*.14)
  breathAt=t+1480+440*(1-strength)
 }
}
function updateHUD(){
 renderStored()
 id('score').textContent=fmt(s.score)
 const kmh=s.v*3.6
 $('#speed b').textContent=fmt(kmh)
 $('#speed i').style.transform='rotate('+(-135+270*clamp(kmh/160,0,1))+'deg)'
 if(!mobileControls)miniMap()
 tunnelHint()
 const junction=s.forks.find(f=>s.d>=f.start-55&&s.d<f.end)
 const label=junction?(s.d<junction.start?'':junction.risk===junction.choice?'پل حلی':'زیرگذر حلی'):s.tunnel?'تونل حلی ۷':roomNames[gateName(gateAt(s,s.d)?.kind)]||zones[zone(s)]
 if(mode==='play'&&locationLabel!==label){
  locationLabel=label
  id('place').textContent=label
  id('place').animate([{opacity:0},{opacity:.78,offset:.14},{opacity:.68,offset:.66},{opacity:0}],2900)
 }
 const times=[s.warning,s.penalty,s.protection,s.cool].map(Math.ceil)
 let key=[...times,s.hp,s.max,Math.floor(s.runnerGap*10),s.runnerGap<10,s.bullets,...s.powers.map(Math.ceil)].join()
 if(key===lastUI){
  for(const clock of id('active').querySelectorAll('[data-clock]')){
   const k=clock.dataset.clock
   const value=s.powers[k]??s[k]
   clock.style.setProperty('--left',value/clock.dataset.total)
  }
  return
 }
 lastUI=key
 id('hp').innerHTML=icon('HeartPulse')+' '+s.hp+' / '+s.max;id('meter').max=s.max;id('meter').value=s.hp
 id('bullets').innerHTML='<img src="art/gun.webp" width="42">'+s.bullets+' / 7'
 id('pursuit').hidden=s.runnerGap>=10
 id('pursuit').innerHTML=icon('Footprints')+'<span>بهادر · '+(Math.max(1,Math.floor(s.runnerGap*10))/10).toFixed(1)+' متر</span><meter aria-label="فاصله از رسولی" min="0" max="10" value="'+clamp(s.runnerGap,0,10)+'"></meter>'
 if(s.runnerGap<7&&!danger){playField('click',.65,.54)}
 danger=s.runnerGap<7;hud.classList.toggle('danger',danger)
 id('alarmText').textContent='بهادر نزدیکه!'
 id('pursuit').style.color=danger?'#ff756b':'white'
 id('active').innerHTML=effectList()
}
function updateBeam(){
 const button=id('beam')
 button.dataset.level=s.beam
 button.setAttribute('aria-label','چراغ شتر، '+beams[s.beam])
 button.innerHTML=icon('Flashlight')+'<small>'+beams[s.beam]+'</small>'
}
function cycleBeam(){
 if(mode!=='play')return
 s.lightOut=0
 s.beam=(s.beam+1)%3
 updateBeam()
 showPop('چراغ شتر · '+beams[s.beam])
 playField('click',.28,1.15)
}
id('beam').onpointerdown=e=>{e.preventDefault();e.stopPropagation();cycleBeam()}
id('beam').onclick=e=>{if(!e.detail)cycleBeam()}
function tunnelHint(){
 const hint=id('tunnelHint')
 const next=s.tunnels.find(t=>t.start>s.d)
 const visible=next&&next.start-s.d<=clamp(s.v*3.2,22,96)
 hint.hidden=!visible
 if(!visible)return
 const action=mobileControls?'دکمهٔ چراغ رو بزن':'کلید چراغ (F) رو بزن'
 const text=s.beam===2?'تونل نزدیکه، نور بالا روشنه':(s.beam===1?'برای نور بالا، ':'تونل تاریکه! ')+action
 if(hint.textContent!==text)hint.textContent=text
}
function touch(){
 id('beam').hidden=!mobileControls
 if(s)updateBeam()
 const enabled=mobileControls&&cfg.touch
 id('pad').hidden=!enabled;hud.classList.toggle('touch',enabled);hud.classList.toggle('sliding',enabled&&!!cfg.drag)
 if(!enabled){id('pad').replaceChildren();return}
 id('pad').innerHTML=(cfg.drag?[1,0]:[2,3,1,0]).map(j=>'<button data-key="'+j+'" aria-label="'+keyNames[j]+'" class="'+(j===0?'gas pedal':j===1?'brake pedal':'')+'">'+(j<2?keyNames[j]:icon(j===2?'ChevronLeft':'ChevronRight'))+'</button>').join('')
 id('pad').querySelectorAll('button').forEach(n=>{
 const bit=1<<n.dataset.key,held=new Set()
 n.onpointerdown=e=>{e.preventDefault();n.setPointerCapture(e.pointerId);held.add(e.pointerId);mask|=bit}
 n.onlostpointercapture=n.onpointerup=n.onpointercancel=e=>{held.delete(e.pointerId);if(!held.size)mask&=~bit}
 })
}
const idx=c=>Math.max(cfg.keys.indexOf(c),['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].indexOf(c))
addEventListener('keydown',e=>{
 if(e.target.tagName==='SELECT'&&e.code!=='Escape')return
 if(e.target.tagName==='INPUT'&&e.target.type!=='range'&&e.code!=='Escape')return
 if(mode==='shop'&&['ArrowLeft','ArrowRight'].includes(e.code)){
  e.preventDefault();preview+=(e.code==='ArrowRight'?1:-1)*Math.PI/18;return
 }
 if(e.repeat){if(['play','intro','cards'].includes(mode)&&idx(e.code)!==-1)e.preventDefault();return}
 if(mode==='intro'||mode==='introPause'){
 e.preventDefault()
 if(e.code==='Escape'||e.code==='KeyP')toggleIntro()
 else if(['Space','Enter'].includes(e.code))id('skip').click()
 return
 }
 audio()
 if(mode==='play'&&['KeyR','KeyT'].includes(e.code)){
  e.preventDefault()
  if(!e.repeat)useStored(e.code==='KeyR'?0:1)
  return
 }
 if(mode==='play'&&e.code==='KeyF'){
  e.preventDefault()
  cycleBeam()
  return
 }
 if(binding>=0){e.preventDefault();if(['KeyF','KeyR','KeyT'].includes(e.code)){toast('کلیدهای F و R و T مخصوص چراغ و قابلیت‌های ویژه هستن');return}if(!['Enter','Escape','Tab','ArrowUp','ArrowRight','ArrowLeft','ArrowDown'].includes(e.code)){let j=cfg.keys.indexOf(e.code);if(j>=0)cfg.keys[j]=cfg.keys[binding];cfg.keys[binding]=e.code;prefs()}settings(2);return}
 if(e.code==='Escape'){e.preventDefault();if(!overlay.hidden)onClose?.();else pause();return}
 if(mode==='cards'&&/^Digit[123]$/.test(e.code)){id('card'+(e.code.at(-1)-1)).click();return}
 if(mode==='menu'&&overlay.hidden&&e.code==='Enter'&&e.target.tagName!=='BUTTON')launch(false)
 if(mode==='play'&&idx(e.code)!==-1){e.preventDefault();mask|=1<<idx(e.code)}
})
addEventListener('keyup',e=>{if(idx(e.code)>=0)mask&=~(1<<idx(e.code))})
addEventListener('blur',()=>{mask=0;if(mode==='play')pause();else if(mode==='intro')toggleIntro()})
document.addEventListener('visibilitychange',()=>{prefs();if(document.hidden){holdVoice(true);if(mode==='play')pause();else if(mode==='intro')toggleIntro()}else if(!['paused','introPause','count'].includes(mode))holdVoice(false)})
function frame(t){
 requestAnimationFrame(frame)
 const audioDelta=Math.max(0,t-last)
 let delta=Math.min(120,audioDelta);last=t
 if((mode==='menu'||mode==='play')&&field.wind&&field.lamp)ambience(t)
 if(mode==='menu'){animate(t);return}
 if(s&&mode!=='play')dialogue.update(s,audioDelta,mode)
 if(mode==='count'){id('count').textContent=Math.max(1,Math.ceil((resumeAt-t)/500)).toLocaleString('fa-IR');if(t>=resumeAt){id('count').hidden=true;resume()}return}
 if(mode==='shop'){drawRun(t);return}
 if(mode==='cards'){if(id('kiaLine'))id('kiaLine').textContent=id('caption').textContent;drawRun(t-stageTime);return}
 if(mode==='intro'){
 const at=Math.max(0,t-stageTime)
 drawRun(at)
 if(at>3340&&at>stepAt){playField('hoof'+(hoof++%3),.225,1.04);stepAt=at+193}
 if(at>=8150){stepAt=0;resume(true)}
 return
 }
 if(mode==='ending'){
 const phase=Math.min(1,(t-stageTime)/2550)
 s.death=phase
 drawRun(elapsed+phase*280)
 if(phase===1)finish()
 return
 }
 if(mode!=='play')return
 acc+=delta;elapsed+=delta
 while(acc>=1000/60&&!s.cards&&!s.end){
 if(dragging!==null&&targetX!=null){
  const delta=targetX-s.x
  mask=(mask&3)|(Math.abs(delta)<.092?0:delta>0?8:4)
  if(Math.abs(delta)<.092)targetX=null
 }
 const controls=mobileControls?mask|16:mask
 if(s.mask!==controls)log.push([s.t,controls])
 step(s,controls,event);acc-=1000/60
 }
 if(!s.end&&!s.cards){chaseSound(t);updateDJ();dialogue.update(s,audioDelta,mode)}
 if(s.d>stepAt){
 playField('hoof'+(hoof++%3),.24,.87+Math.random()*.21)
 if(cfg.weather===1&&cfg.flicker&&Math.floor(s.d/2.42)%16===5&&!([1,4,8].includes(zone(s))))playField('click',.26,.87,true)
 stepAt=s.d+2.42
 }
 if(elapsed>until)id('caption').textContent=''
 if(elapsed>popUntil)id('pop').textContent=''
 id('damage').style.opacity=Math.max(0,(flash-elapsed)/530)
 updateHUD()
 drawRun(elapsed)
 updateMarkers()
 if(s.cards)offer()
 if(s.end)losing()
}
setWeather(cfg.weather);refresh();setMode('menu');ranks();requestAnimationFrame(frame)
let sessionReady=api('me').then(v=>{if(v.name&&!name)enter(v)}).catch(()=>toast('ارتباط با سرور برقرار نشد'))



let x0=0,offsetX=0
addEventListener('pointerdown',e=>{
 if(mode!=='play'||!mobileControls||!cfg.touch||!cfg.drag||dragging!==null||e.target.closest('button,#radio,input'))return
 dragging=e.pointerId;x0=e.clientX;offsetX=s.x;targetX=null
})
addEventListener('pointermove',e=>{
 if(e.pointerId===dragging&&mode==='play')targetX=clamp(offsetX+10.7*(e.clientX-x0)/Math.min(innerWidth,640),-5.74,5.74)
})
for(let ev of ['pointerup','pointercancel'])addEventListener(ev,e=>{
 if(e.pointerId===dragging){dragging=targetX=null;mask&=3}
})
function miniMap(){
 const a=id('map').getContext('2d')
 a.clearRect(0,0,288,206)
 const x=(d,l=0)=>144+13.8*l+clamp(pathAt(s,d)*1.48,-52,52),y=d=>143-d*1.58
 function line(l,col,w){
 a.beginPath();a.strokeStyle=col;a.lineWidth=w
 for(let i=-40;i<=94;i+=2)a.lineTo(x(i,l),y(i))
 a.stroke()
 }
 line(0,'#3d464b',142);line(-5.13,'#d9cfaa',2);line(5.13,'#d9cfaa',2)
 a.setLineDash([5,7]);for(let l of [-1.6,1.6])line(l,'#b6bdc6',1.6);a.setLineDash([])
 for(const f of s.forks){
  for(const side of [-1,0,1]){
   a.beginPath()
   for(let dz=Math.max(-40,f.start-s.d);dz<=Math.min(94,f.end-s.d);dz+=2)a.lineTo(x(dz,side*2.5),y(dz))
   a.lineWidth=side?5:10;a.strokeStyle=!side?'#151c23':side===f.risk?'#ed9758':'#65dcaf';a.stroke()
  }
 }
 for(let o of s.items.concat(s.bikes)){
 if(o.branch&&s.forks.some(f=>s.d>=f.start&&s.d<f.end&&f.choice!==o.branch))continue
 if(o.kind==='goli'&&o.bikeX==null)continue
 let dz=o.kind==='goli'?bikeDistance(o,s):o.d-s.d
 if(dz<0||dz>91||o.hide)continue
 const gun=o.kind==='gun',man=o.kind==='man',side=roadside.includes(o.kind)||gateName(o.kind)!=null
 const px=x(dz,o.bikeX??o.x),py=y(dz),bike=o.kind==='goli'
 a.save();a.translate(px,py)
 a.fillStyle=gun?'#ffe16b':man?'#ffab5b':side?'#5ce6cc':bike?'#ff83bf':'#ff6860'
 a.strokeStyle='#151c23';a.lineWidth=1.5;a.lineJoin='round'
 a.beginPath()
 if(gun){a.moveTo(0,-7);a.lineTo(5.5,0);a.lineTo(0,7);a.lineTo(-5.5,0)}
 else if(bike){a.moveTo(0,-7);a.lineTo(6,5);a.lineTo(0,3);a.lineTo(-6,5)}
 else if(man){a.arc(0,-3,3,0,Math.PI*2);a.moveTo(-5,5);a.quadraticCurveTo(0,-5,5,5)}
 else if(o.wide&&!side){a.roundRect(-12,-3,24,6,3)}
 else a.arc(0,0,side?3.6:4.6,0,Math.PI*2)
 a.closePath();a.stroke();a.fill()
 if(gun||side){a.beginPath();a.arc(0,0,1.6,0,7);a.fillStyle='#283037';a.fill()}
 a.restore()
 }
 let h=x(0,s.x)
 a.fillStyle='white';a.beginPath();a.moveTo(h,130);a.lineTo(h+10,151);a.lineTo(h,147);a.lineTo(h-10,151);a.fill()
 a.fillStyle='#df8bff';a.beginPath();a.arc(x(-s.runnerGap,s.x),y(-s.runnerGap),7,0,7);a.fill()
 a.font='bold 19px V';a.textAlign='center';a.fillStyle='#f1d399';a.fillText('۱۰۵',37,28)
}
