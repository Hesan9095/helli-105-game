import {classroomAt,roomNames,bikeDistance,names,radios,roadside,clamp} from './core.js'
import {lines,radioLines} from './dialogue-text.js'
const recordings=new Set(typeof DIALOGUE_FILES==='undefined'?[]:DIALOGUE_FILES)

const reactions={
 start:[0,1], danger:[2,3,21,22], impact:[5,6,7], gun:[8], fire:[10,25,26], third:[11], warning:[15], answer:[23],
 caught:[12,13], wreck:[14,16,17], reward:[18,19,20], riding:[2,3,4,9,21,22,24]
}
const encounters={greeting:[20],nap:[17],laughter:[19,36],code:[43],fitness:[14,13],bluetooth:[42,31],volley:[38,16]}
const chase=[2,3,4,5,6,10,15,16,26,27,29,31,32,35,38,42,46]
const school=[1,8,12,21,22,23,25,28,30,45]
const interval=(min,max)=>min+(max-min)*Math.random()

export function riderOptions(event,s){
 return reactions[event].filter(i=>{
  if(i===5)return s.glasses
  if([0,1,7,9,24].includes(i))return s.rider==='rasool'
  return true
 })
}

// Playback time advances only in active modes. No queued timeout can leak into a retry.
export class Dialogue {
 constructor(config,caption,duck,history=[],remember=()=>{}){
  this.config=config
  this.caption=caption
  this.duck=duck
  this.history=Array.isArray(history)?history:[]
  this.remember=remember
  this.reset()
 }
 reset(){
  this.clip?.pause()
  this.clip=null
  this.current=null
  this.held=false
  this.pending=[]
  this.used=new Set()
  this.visited=new Set()
  this.kiaAt=null;this.time=this.free=this.ordinary=this.bahador=0
  this.nextLook=interval(7600,10500)
  this.turn=null
  this.near=false
  this.lookAnswered=this.history.slice(-8).includes('rasooli-11')&&Math.random()<.68
  this.nextAnswer=0;this.nextRide=16000
  this.nextClass=interval(90,190)
  this.lastClass=-1
  this.classSkips=0
  this.lastBahador=0
  this.caption('')
  this.duck(false)
 }
 pick(k,options){
  const recent=this.history.slice(-20)
  let best=Infinity,pool=[]
  for(const i of options){
   const key=k+'-'+i
   const rank=(this.used.has(key)?30:0)+recent.lastIndexOf(key)+1
   if(rank<best){best=rank;pool=[]}
   if(rank===best)pool.push(i)
  }
  return pool[Math.floor(Math.random()*pool.length)]
 }
 queue(k,options,priority,ttl,extra={}){
  if(!options.length||this.pending.some(line=>line.event===extra.event))return
  this.pending.push({k,options,priority,expires:this.time+ttl,...extra})
 }
 rider(event,s){
  const final=event==='caught'||event==='wreck'
  if(final)this.pending=[]
  const priority=final?10:({start:7,reward:7,impact:5,danger:6,gun:8,warning:7,riding:1})[event]
  const ttl=final?Infinity:({reward:15000,impact:1200,danger:5400,gun:9000,warning:8000})[event]??800
  this.queue('rasool',riderOptions(event,s),priority,ttl,{event,speaker:s.rider})
 }
 event(k,s){
  if(k==='race'&&!this.current){
   const source=s.bikes.find(o=>o.started&&!o.sprint)
   if(source)this.queue('goli',[1,4],3,1400,{event:'goli',source})
  }
  if(k==='shot'){
   this.queue('rasool',riderOptions('fire',s),7.5,10500,{event:'riderShot',speaker:s.rider,third:s.shots===3})
  }
  if(['race','hit','forkBonus','weather','block','sprint'].includes(k)&&!this.current&&this.time>=this.bahador){
   const cues={race:[14,13,38],hit:[34,40,5],forkBonus:[13,18,2],weather:[4,15,35,46],block:[3,32,42],sprint:[8,10,29]}
   this.queue('rasooli',cues[k],3,1350,{event:'incident'})
  }
  if(k==='mashhadi'||k==='qandi')this.rider('warning',s)
  if(['wall','crash'].includes(k)&&s.hp>0)this.rider('impact',s)
  if(k==='kiaSoon'||(k==='chest'&&this.kiaAt!==s.nextChest-1500)){
   this.kiaAt=k==='kiaSoon'?s.nextChest:s.nextChest-1500
   this.pending=this.pending.filter(line=>line.priority>=7)
   this.queue('kia',[0,1,2,3],7,Infinity,{event:k})
  }
  if(k==='reward'){
   this.rider(k,s)
  }
 }
 glance(s){
  if(this.time>=this.nextLook){
   this.turn={start:this.time,side:s.x>0?1:-1,answer:Math.random()<.7}
   this.nextLook=this.time+interval(10000,15000)
  }
  if(!this.turn)return
  const age=this.time-this.turn.start
  const phase=clamp(Math.min(age/410,(1960-age)/590),0,1)
  s.look=this.turn.side*phase*phase*(3-2*phase)
  if(age>=1960){this.turn=null;return}
  if(!this.nearEncounter(s,7)&&this.turn.answer&&age>260&&age<1000&&!this.lookAnswered&&this.time>=this.bahador){
   this.queue('rasooli',[11],3,1030-age,{event:'glance'})
  }
 }
 nearEncounter(s,seconds){
  return s.encounters?.some(o=>!this.visited.has(o.id)&&o.d>=s.d&&o.d-s.d<=clamp(s.v*seconds,18,99))
 }
 encounter(s){
  if(this.current||this.time<Math.max(this.free,this.bahador))return
  for(const o of s.encounters||[]){
   const d=o.d-s.d
   if(this.visited.has(o.id)||d<1||d>clamp(s.v*1.65,14,46))continue
   this.queue('rasooli',encounters[o.scene],3.5,150,{event:'encounter',source:o})
  }
 }
 approaching(s,seconds){
  return s.items.some(o=>!this.visited.has(o.id)&&o.d>=s.d&&o.d-s.d<Math.max(12,s.v*seconds)&&
   (roadside.includes(o.kind)||['qandi','mashhadi'].includes(o.kind)))
 }
 passing(s){
  for(const o of s.items.concat(s.bikes||[])){
   if(o.kind==='goli'&&(!o.started||o.sprint))continue
   const k=o.kind,d=k==='goli'?bikeDistance(o,s):o.d-s.d
   if(this.visited.has(o.id)||(!roadside.includes(k)&&!['mashhadi','qandi'].includes(k)))continue
   const radio=radios.includes(k)
   const range=radio?clamp(s.v*2.2,15,70):clamp(s.v*.95,8,34)
   if(d>range||d< -9)continue
   const last=this.history.slice().reverse().find(key=>key.startsWith(k+'-')||key.startsWith('radio-'+k))
   if(radio&&o.tune===undefined)o.tune=last?last.startsWith(k+'-'):Math.random()<.55
   const tune=o.tune&&this.time>=this.bahador
   if(this.time<this.ordinary||this.current||this.time<this.free)continue
   if(tune)this.queue('rasooli',radioLines,2,300,{event:'radio',station:o,range})
   else if(d<=clamp(s.v*.95,8,34))this.queue(k,lines[k].map((_,i)=>i),2,300,{event:k,source:o})
  }
 }
 classroom(s){
  if(s.d<this.nextClass||this.current||this.pending.length||this.time<this.free||s.shot)return
  const n=Math.ceil(s.d/8)
  const index=n+(2-n%9+9)%9
  if(index===this.lastClass||index*8-s.d>clamp(s.v*1.1,10,28))return
  const room=classroomAt(s,index)
  if(room===null||room>=15)return
  this.lastClass=index
  if(this.classSkips<2&&Math.random()>.57){this.classSkips++;return}
  this.queue('classroom',[0,1,2],2.6,280,{event:'lesson',room})
 }
 ambient(s){
  if(this.time<this.ordinary||this.current||this.pending.length||this.time<this.free)return
  if(s.d>350&&this.time>=this.bahador&&this.time-this.lastBahador>18000){
   if(this.approaching(s,1.2)||this.nearEncounter(s,2))return
   const options=s.gap<12?[9,18,26,27,38,16,6,10,13,32,40]:[...school,...chase,34,13,17,36,40,43]
   this.queue('rasooli',options,1,350,{event:'chase'})
   return
  }
  if(this.approaching(s,3.2)||this.nearEncounter(s,6))return
  if(this.time>=this.bahador&&Math.random()<.7){
   const crowd=s.items.some(o=>Math.abs(o.x)>4.5&&Math.abs(o.d-s.d)<42)
   let options=chase
   if(s.gap<12)options=[9,18,26,27,38,16]
   else if(s.v<7)options=[8,22,40,34]
   else if(crowd)options=[34,14,12,36,22]
   else if(Math.random()<.5)options=school
   this.queue('rasooli',options,1,250,{event:'chase'})
  }else if(this.time>this.nextRide){this.rider('riding',s);this.nextRide=this.time+interval(24000,39000)}
 }
 update(s,dt,mode){
  if(this.held||!['play','intro','cards','ending','end'].includes(mode))return
  this.time+=dt
  if(this.current){
   if(this.time>=this.current.until)this.finish(this.current)
   else this.volume(s)
  }
  this.pending=this.pending.filter(line=>line.expires>=this.time&&(line.event!=='danger'||s.gap<12))
  if(mode==='play'&&!s.end&&!s.cards){
   if(!this.near&&s.runnerGap<6)this.rider('danger',s)
   this.near=s.runnerGap<(this.near?10:6)
   if(!s.shot)this.glance(s)
   else {
    s.look=0;this.turn=null
    this.pending=this.pending.filter(line=>line.event!=='glance')
    this.nextLook=Math.max(this.nextLook,this.time+10000)
   }
   this.encounter(s)
   this.passing(s)
   this.classroom(s)
   this.ambient(s)
  }
  if(!this.current&&this.time>=this.free&&this.pending.length){
   this.pending.sort((a,b)=>b.priority-a.priority)
   if(this.pending[0].after>this.time)return
   const next=this.pending.shift()
   this.pending=this.pending.filter(line=>line.priority>=6)
   this.play(next,s)
  }
  s.talking=this.current?.k==='rasooli'&&!this.current.station
  s.radioId=this.current?.station?.id
 }
 play(line,s){
  this.current=line;line.started=this.time
  line.rider=s.rider
  const {k,station,source,speaker}=line
  const i=line.i=this.pick(k,line.options)
  if(line.event==='glance')this.lookAnswered=true
  if(station||source)this.visited.add((station||source).id)
  const key=k+'-'+i
  this.used.add(key)
  if(station)this.history.push('radio-'+station.kind)
  this.history.push(key)
  this.history=this.history.slice(-48)
  this.remember(this.history)
  if(k==='rasooli')this.lastBahador=this.time
  if(k==='classroom'){this.nextClass=s.d+interval(420,730);this.classSkips=0}
  const label=k==='classroom'?roomNames[line.room]:station?'رادیو · بهادر':k==='friend'?'دوست مهرشاد':k==='rasooli'?'بهادر':names[speaker||k]
  const words=lines[k][i]
  this.caption(this.config.sub?label+': '+words:'')
  line.until=this.time+clamp(850+words.length*67,1750,5200)
  // The same character can speak in two roles. Never play their roadside line as a rider reaction.
  const file=line.event==='riderShot'&&i===26?'tagh1':speaker&&speaker!=='rasool'?'rider-'+speaker+'-'+i:key
  if(!recordings.has(file))return
  const clip=this.clip=new Audio('audio/dialogue/'+file+'.mp3')
  line.until=this.time+15000
  clip.onended=()=>this.finish(line)
  clip.onerror=()=>{
   if(this.current!==line)return
   clip.pause()
   this.clip=null
   this.duck(false)
   line.until=this.time+1500
  }
  clip.onplaying=()=>{if(this.current===line)this.duck(true)}
  this.volume(s)
  this.resumeClip()
 }
 volume(s){
  if(!this.clip)return
  const {station,range}=this.current
  let gain=1
  if(station){
   const distance=station.d-s.d
   gain=clamp(1-.78*Math.abs(distance)/(distance>0?range:Math.max(30,range*1.9)),0,1)
  }
  const c=this.config
  this.clip.volume=c.muted||this.held?0:gain*c.master*c.voice/10000
 }
 finish(line){
  if(this.current!==line)return
  this.clip?.pause()
  this.clip=this.current=null
  this.caption('')
  this.duck(false)
  this.free=this.time+320
  const ending=this.pending.some(q=>q.priority===10)
  if(line.third&&!ending)this.queue('rasool',[11],7,9500,{event:'third',speaker:line.rider})
  if(line.k==='rasooli'&&!line.station&&!ending&&this.time-line.started>=2250&&this.time>=this.nextAnswer){
   this.queue('rasool',[23],4,1900,{event:'answer',speaker:line.rider})
   this.nextAnswer=this.time+26000
  }
  if(line.event==='riderShot'&&!this.pending.some(q=>q.priority>=6)){
   this.queue('rasooli',[32,38,18,10,3,26,27],5.5,1900,{event:'shot',after:this.free})
  }
  // Brief player reactions share the playback lock but do not starve passing NPCs.
  if(!['impact','danger','gun','reward'].includes(line.event)){
   this.ordinary=this.time+interval(5000,10000)
  }
  if(line.k==='rasooli')this.bahador=this.time+interval(7000,12000)
  if(line.k==='mehrshad'&&line.i===0&&!this.pending.some(q=>q.priority>=6)){
   this.queue('friend',[0],8,1200,{event:'reply'})
  }
 }
 resumeClip(){
  const clip=this.clip
  clip.play().catch(()=>{if(this.clip===clip&&!this.held)clip.onerror()})
 }
 hold(value,s){
  if(this.held===value)return
  this.held=value
  if(!this.clip)return
  if(value)this.clip.pause()
  else {this.volume(s);this.resumeClip()}
 }
}
