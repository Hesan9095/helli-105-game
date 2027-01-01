import assert from 'node:assert/strict'
import {readdirSync} from 'node:fs'
import {start,step,wearsGlasses,fresh,lookOptions} from './core.js'
import {lines,radioLines} from './dialogue-text.js'
globalThis.DIALOGUE_FILES=readdirSync('public/audio/dialogue').map(file=>file.slice(0,-4))
const {Dialogue,riderOptions}=await import('./dialogue.js')
const cfg={master:100,voice:80,sub:true}
let caption='',playing=null
globalThis.Audio=class{
 constructor(src){this.src=src}
 play(){
  assert(!playing||playing===this,'two clips playing')
  playing=this
  this.onplaying()
  return Promise.resolve()
 }
 pause(){if(playing===this)playing=null}
}
const q=new Dialogue(cfg,text=>{caption=text},()=>{})
let s=start(fresh(),310)
function advance(ms,mode='play'){q.update(s,ms,mode)}
for(const i of Object.keys(lines.rasooli))assert(DIALOGUE_FILES.includes('rasooli-'+i))
assert.equal(Object.keys(lines.rasooli).length,45)
assert(!DIALOGUE_FILES.includes("rasooli-37")&&!lines.rasooli[37])
assert.equal(radioLines.length,6)
assert(wearsGlasses('rasool',30))
assert(wearsGlasses('moza',30))
for(const [style,{character,details}] of Object.entries(lookOptions)){
 const glasses=wearsGlasses(character,style)
 if(details.includes('noGlasses')||details.includes('bun'))assert(!glasses)
 if(details.includes('tint')||details.includes('glasses'))assert(glasses)
 const rider={rider:character,glasses}
 assert.equal(riderOptions('impact',rider).includes(5),glasses)
 assert.equal(riderOptions('impact',rider).includes(7),character==='rasool')
 assert.equal(riderOptions('riding',rider).includes(9),character==='rasool')
}
q.turn={start:0,side:1,answer:true}
advance(430)
assert.equal(s.look,1)
assert.match(playing.src,/rasooli-11.mp3/)
q.hold(true,s)
advance(6000)
assert.equal(playing,null)
assert.equal(q.time,430)
q.hold(false,s)
q.event('crash',s)
advance(1800)
assert.equal(s.look,0)
assert.equal(q.pending.length,0)
playing.onended()
assert(q.ordinary-q.time>=5000&&q.ordinary-q.time<=10000)
assert(q.bahador-q.time>=7000&&q.bahador-q.time<=12000)
q.reset()
s.items=[{kind:'mehrshad',id:73,d:40,tune:true}]
s.v=23
advance(16)
assert.equal(s.radioId,73)
assert(radioLines.includes(q.current.i))
const faint=playing.volume
s.d=40
advance(50)
assert(playing.volume>faint)
s.d=65
advance(50)
assert(playing.volume<.8)
q.rider('caught',s)
advance(100,'ending')
assert.equal(q.current.event,'radio')
const old=playing
playing.onended()
advance(400,'end')
assert.equal(q.current.event,'caught')
q.reset()
q.event('chest',s)
advance(30,'cards')
q.event('reward',s)
old.onended()
assert.match(caption,/کیا/)
playing.onended()
advance(400)
assert.equal(q.current.event,'reward')
q.reset()
s.encounters=[]
q.queue('mehrshad',[0],3,500,{event:'mehrshad'})
advance(10)
playing.onended()
advance(350)
assert.equal(q.current.event,'reply')
q.reset()
for(const wide of [true,false]){
 s=start(fresh(),123)
 s.x=1.75
 s.items=[{kind:'bench',x:0,d:.01,wide}]
 step(s,1)
 assert.equal(s.hp<100,wide)
}
console.log('PASS: dialogue playback, cooldowns, radio gain, look-back, conditional subtitles, chest, finale, stale events and lane width')
const common=['third','warning','fire','answer','start','danger','impact','gun','caught','wreck','reward','riding']
for(const {character:rider} of Object.values(lookOptions)){
 for(const glasses of [true,false]){
  const ids=[...new Set(common.flatMap(event=>riderOptions(event,{rider,glasses})))].sort((a,b)=>a-b)
  assert.deepEqual(ids,lines.rasool.map((_,i)=>i).filter(i=>
   (i!==5||glasses)&&(rider==='rasool'||![0,1,7,9,24].includes(i))))
 }
}
q.reset()
s=start(fresh(),132)
s.items=[]
s.encounters=[]
s.rider='goli'
q.rider('start',s)
assert.equal(q.pending.length,0)
q.rider('gun',s)
advance(10)
assert.match(caption,/^گلی:/)
assert(playing.src.includes('/rider-goli-'))
q.reset()
for(const v of [5,25,36])for(const [scene,options] of Object.entries({greeting:[20],nap:[17],laughter:[19,36],code:[43],fitness:[13,14],bluetooth:[42,31],volley:[38,16]})){
 q.reset()
 s.v=v
 s.d=0
 s.encounters=[{id:-2,d:64,scene}]
 q.ordinary=1e6
 for(;s.d<64&&!q.current;s.d+=v/60)advance(1000/60)
 assert.equal(q.current.event,'encounter')
 assert(options.includes(q.current.i))
 assert(playing.src.endsWith('rasooli-'+q.current.i+'.mp3'))
 assert(q.visited.has(-2))
 advance(2400)
 playing.onended()
 advance(500)
 assert.equal(q.current.event,'answer')
 assert(playing.src.endsWith('/rider-goli-23.mp3'))
}
q.reset()
s.encounters=[]
q.ordinary=1e6
assert(q.nextLook>=7600&&q.nextLook<=10500)
advance(q.nextLook)
assert(q.nextLook-q.time>=10000&&q.nextLook-q.time<=15000)
advance(510)
assert.equal(Math.abs(s.look),1)
advance(1500)
assert.equal(Math.abs(s.look),0)
q.reset()
s=start(fresh(),1)
s.items=[{id:1,kind:'man',x:0,d:.01}]
let hits=0
for(let i=0;i<10;i++)step(s,1,k=>{if(k==='hit'){q.event(k,s);hits++}})
assert.equal(hits,1)
assert.equal(s.items[0].hitFrame,1)
assert.equal(q.pending[0].event,'incident')
console.log('PASS: conditional rider lists, seven encounters at three speeds, glance timing, pedestrian hit')
q.reset()
s=start(fresh(),23)
s.items=[{kind:'gun',x:0,d:.01,id:500}]
s.encounters=[]
s.bullets=6
q.ordinary=1e6
let shots=0
for(let i=0;i<33;i++)step(s,1,k=>{q.event(k,s);if(k==='shot')shots++})
assert.equal(shots,1)
advance(10)
assert.equal(q.current.event,'riderShot')
assert.match(playing.src,/(rider-goli-(10|25)|tagh1)\.mp3$/)
const voice=playing
q.hold(true,s)
assert(!playing)
q.hold(false,s)
assert.equal(playing,voice)
advance(1850)
assert.equal(playing,voice)
voice.onended()
advance(300)
assert(!playing)
advance(30)
assert.equal(q.current.event,'shot')
assert([38,26,27,3,32,10,18].includes(q.current.i))
assert(playing.src.includes('rasooli-'))
playing.onended()
assert(q.bahador>q.time)
console.log('PASS: seven pickups, single gunshot, delayed Bahador reaction')

q.reset()
s=start(fresh(),111)
s.items=[]
s.encounters=[]
s.tunnels=[]
q.nextClass=0
q.nextLook=Infinity
q.ordinary=Infinity
for(let n=2;n<400&&q.used.size<3;n+=9){
 q.ordinary=Infinity
 s.d=n*8-6
 advance(2000)
 if(!playing)continue
 assert.equal(q.current.k,'classroom')
 assert(playing.src.includes('classroom-'))
 assert(!caption.includes('«'))
 playing.onended()
}
assert.equal(q.used.size,3)
q.reset()
s.d=1300
s.v=23
q.nextClass=Infinity
q.nextLook=Infinity
advance(19000)
assert.equal(q.current.k,'rasooli')
console.log('PASS: rotating classroom clips, plain captions and late chase dialogue')

for(let i=0;i<4;i++)assert(DIALOGUE_FILES.includes('kia-'+i))
q.reset()
s=start(fresh(),5)
s.items=[];s.encounters=[]
q.ordinary=Infinity
s.bullets=5;q.event('gun',s);advance(50)
assert(!playing)
s.bullets=6;q.event('gun',s);advance(50)
assert(!playing)
s.shots=3;q.event('shot',s);advance(60)

assert([10,25,26].includes(q.current.i))
playing.onended();advance(330)
assert.equal(q.current.i,11)
playing.onended()
q.event('mashhadi',s);advance(330)
assert.equal(q.current.i,15)
playing.onended()
q.event('chest',s);q.event('reward',s);advance(330)
assert.equal(q.current.k,'kia')
playing.onended();advance(330)
assert([18,19,20].includes(q.current.i))
console.log('PASS: six guns, uninterrupted third shot, penalty and immediate chest selection')

q.reset()
q.history=[]
q.ordinary=Infinity
const alternates=new Set()
for(let j=0;j<3;j++){
 s.shots=4+j
 q.event('shot',s)
 advance(340)
 alternates.add(playing.src.split('/').pop())
 if(q.current.i===26)assert(caption.includes('تق خارکصه خفه'))
 playing.onended()
 q.pending=[]
}
assert.deepEqual([...alternates].sort(),['rider-goli-10.mp3','rider-goli-25.mp3','tagh1.mp3'])
console.log('PASS: three distinct shooting recordings, including original tagh1')

q.reset()
s=start(fresh(),3)
q.ordinary=Infinity
q.queue('rasooli',[38],3,200,{event:'short'})
advance(10);advance(720);playing.onended()
assert(!q.pending.some(a=>a.event==='answer'))
q.event('kiaSoon',s);advance(340)
assert.equal(q.current.k,'kia')
s.nextChest+=1500;q.event('chest',s)
assert(!q.pending.some(a=>a.k==='kia'))
playing.onended()
console.log('PASS: no answer to brief remarks and no duplicate chest announcement')
