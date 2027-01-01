import worker from './server.js'
import {start,step,choose,zone,active,fresh,cast,upgrade,fill,gateName,buy,bound,lane,obstacles} from './core.js'
import assert from 'node:assert/strict'
import {localDB} from './local-db.js'
const {db,env}=localDB(':memory:')
let cookie='',last=''
async function call(a,b={},status=200){
 let res=await worker.fetch(new Request('https://example.com/api/'+a,{method:'POST',headers:{Origin:'https://example.com',Cookie:cookie,'Content-Type':'application/json'},body:JSON.stringify(b)}),env),val=await res.json()
 assert.equal(res.status,status,JSON.stringify(val));if(res.headers.has('set-cookie')){last=res.headers.get('set-cookie');cookie=last.split(';')[0]}
 return val
}
const credentials={name:'محمد۱۱',password:crypto.randomUUID()}
assert((await call('me')).anonymous)
await call('register',credentials)
assert(last.includes('HttpOnly')&&last.includes('Secure'));assert.equal((await call('me')).name,credentials.name)
await call('register',credentials,409)
const old=cookie
await call('logout');cookie=old;assert((await call('me')).anonymous)
await call('login',{...credentials,password:'wrong-pass'},401)
await call('login',credentials)
for(let i=0;i<2;i++){
 if(i)assert((await call('guest',{name:'guest01'})).guest)
 let {token,seed,p}=await call('start'),s=start(p,seed),log=[]
 let m=0
 while(!s.end&&s.t<30000){
 const rows=s.items.filter(o=>o.d>s.d&&Math.abs(o.x)<4).sort((a,b)=>a.d-b.d)
 const o=rows[0],r=rows.filter(a=>a.d===o.d)
 const goal=o.safe!=null?lane(o.safe):o.kind==='gun'?o.x:[lane(0),lane(1),lane(2)].filter(x=>r.every(v=>v.x!==x)).sort((a,b)=>Math.abs(a-s.x)-Math.abs(b-s.x))[0]
 let x=goal-s.x
 m=(s.d>4650?2:1)|(Math.abs(x)<.08?0:x>0?8:4)
 if(s.mask!==m)log.push([s.t,m]);step(s,m)
 if(s.cards){log.push([s.t,32]);console.log('chest',s.d.toFixed(),s.cards);choose(s,0);assert(active(s).length<=5)}
 }
 assert(s.end);assert(s.d>4400);assert(log.filter(a=>a[1]>=32).length>=3);log.push([s.t,0]);db.exec('UPDATE players SET started=0')
 console.log('ending',s.end,s.t,s.d,s.score)
 if(!i){
  for(const [nick,points,guest] of [['first',1,0],['second',1000,0],['tied',Math.floor(s.score),0],['visitor',2,1]]){
   db.prepare("INSERT INTO accounts(uid,handle,guest) VALUES(?,?,?)").run(nick,nick,guest)
   db.prepare("INSERT INTO players(uid,nick,best,profile) VALUES(?,?,?,?)").run(nick,nick,points,'{}')
  }
 }
 const receipt=crypto.randomUUID()
 let data=await call('finish',{token,log,receipt});assert.equal(data.p.last,Math.floor(s.score))
 const duplicate=await call('finish',{token,log,receipt})
 assert(duplicate.alreadySaved)
 assert.equal(duplicate.p.money,data.p.money)
 assert.equal(duplicate.p.best,data.p.best)
 assert.equal(data.newBest,true)
 assert.deepEqual(data.passed,i?[]:['second','first'])
 db.exec("DELETE FROM accounts WHERE uid IN ('first','second','tied','visitor'); DELETE FROM players WHERE uid IN ('first','second','tied','visitor')")
 await call('finish',{token,log},400)
 if(!i){
  const short=await call('start')
  const run=start(short.p,short.seed)
  while(!run.end)step(run,2)
  db.exec('UPDATE players SET started=0')
  const lower=await call('finish',{token:short.token,log:[[0,2],[run.t,0]]})
  assert.equal(lower.p.last,Math.floor(run.score))
  assert(!lower.newBest&&lower.p.last<lower.p.best)
  assert.equal((await call('members'))[0].best,data.p.best)
  // Start the next attempt with a smaller valid historical record.
  db.exec("UPDATE players SET best=1,profile=json_set(profile,'$.last',1,'$.best',1)")
  const higherRun=await call('start'),next=start(higherRun.p,higherRun.seed)
  while(!next.end)step(next,2)
  db.exec('UPDATE players SET started=0')
  const higher=await call('finish',{token:higherRun.token,log:[[0,2],[next.t,0]]})
  assert(higher.newBest&&higher.p.best===Math.floor(next.score))
  assert.equal((await call('members'))[0].best,higher.p.best)
 }
 if(data.p.money>=90)assert((await call('buy',{i:5})).p.levels[5]===1)
}
{
 const {token,seed,p}=await call('start',{weather:3})
 const mobileRun=start(p,seed,3)
 while(!mobileRun.end)step(mobileRun,16)
 db.exec('UPDATE players SET started=0')
 const saved=await call('finish',{token,log:[[0,16],[mobileRun.t,0]]})
 assert.equal(saved.p.last,Math.floor(mobileRun.score))
}
let top=await call('top');console.log(top);assert(top.length===2&&top.some(r=>r.guest===1))
assert.deepEqual((await call('members')).map(r=>r.nick),['محمد۱۱'])
let z=new Set(),guns=0,rows=0
for(let seed=0;seed<100;seed++){let p=start(fresh(),seed)
for(let i=0;i<300;i++){z.add(zone(p,i*149));p.d=i*149;p.v=22;p.hp=1000;p.gap=23;step(p,1);for(let o of p.items){
if(o.kind==='gun')guns++
if(['desk','locker','cart','rubble'].includes(o.kind)){rows++;assert(p.items.filter(k=>k.d===o.d).length<3)}
}}}
assert.equal(z.size,9);console.log('zones',z,'rows',rows,'guns',guns)
for(const dx of [.37,.43]){
 let s=start(fresh(),3);s.x=dx;s.bullets=6;s.items=[{kind:'gun',x:0,d:.05,id:1}]
 step(s,1)
 assert.equal(Boolean(s.shot),dx<.4)
 assert(!s.cards)
 if(s.shot){
  assert.equal(s.bullets,0)
  let shots=0
  for(let i=0;i<90;i++)step(s,1,k=>{if(k==='shot')shots++})
  assert.equal(shots,1)
  assert(s.gap>32)
 }
}
for(let i=0;i<100;i++){
 let s=start(fresh(),i);s.powers[1]=s.powers[3]=s.powers[7]=s.powers[9]=s.powers[10]=-1
 s.score=1499.99
 step(s,0);assert.equal(new Set(s.cards).size,3)
 choose(s,i%3);assert.equal(active(s).length,5)
}
const rewards=start(fresh(),12)
for(const i of [3,1,7,9,10,22,26]){
 rewards.cards=[i,0,1]
 choose(rewards,0)
 assert(active(rewards).length<=5)
}
assert.equal(rewards.max,100)
assert.equal(rewards.powers[26],0)
for(let threshold=1500;threshold<=7500;threshold+=1500){
 rewards.score=threshold-.01
 step(rewards,1)
 assert.equal(rewards.cards.length,3)
 choose(rewards,0)
 step(rewards,1)
 assert(!rewards.cards)
}
let wreck=start(fresh(),103)
wreck.items=[{kind:'locker',x:0,d:.02,id:0}];wreck.hp=1;step(wreck,1);assert.equal(wreck.end,'wreck')

const legacy=upgrade({owned:[6,7,10,13,16],equip:[7,10,13,16],money:825,best:1459})
assert.deepEqual(legacy.equip.slice(0,8),[7,10,13,16,26,30,34,36])
assert.equal(legacy.best,1459);assert.equal(legacy.money,825)
let loaded=fresh();loaded.money=9999
for(let [index,[key]] of cast.entries()){
 assert(buy(loaded,19+index))
 assert.equal(start(loaded,780).rider,key)
 if(key==='kia')assert(buy(loaded,33))
 else {assert.equal(loaded.equip[5],30);assert(!buy(loaded,33))}
}
let edge=start(fresh(),777)
edge.x=bound-.01
let bumps=0
for(let n=0;n<60;n++)step(edge,8,k=>{if(k==='wall')bumps++})
assert.equal(bumps,1);assert.equal(edge.hp,97)
for(let n=0;n<10;n++)step(edge,4)
const x=edge.x
for(let n=0;n<16;n++)step(edge,0)
assert(edge.x<x&&edge.x>x-.9)
for(let n=0;n<22;n++)step(edge,0)
assert.equal(edge.vx,0)
const orders=new Set()
for(let i=0;i<100;i++){
 const p=start(fresh(),i*5217039),rooms=new Map()
 let abtin=false
 for(let n=0;n<75;n++){
  p.d=n*48;fill(p)
  abtin ||= p.items.some(o=>o.kind==='abtin'&&o.d>p.forks[0]?.end)
  for(let o of p.items)if(gateName(o.kind)!=null)rooms.set(o.d,o.kind)
 }
 assert(abtin)
 const first=[...rooms.values()].slice(0,3)
 orders.add(first.join())
 assert.deepEqual(first.sort(),['mashhadi','qandi','red105'])
}
assert.equal(orders.size,6)
console.log('PASS: account, guest, replays, 11 riders, upgrades, controls, all six room orders')

// Replay the upgrade against legacy balances, a registered session and a guest.
const {season}=await import('./server.js')
const before=db.prepare("SELECT uid,profile FROM players ORDER BY uid").all()
const accounts=db.prepare("SELECT * FROM accounts ORDER BY uid").all()
const sessions=db.prepare("SELECT * FROM sessions ORDER BY uid").all()
db.exec("DELETE FROM seasons; INSERT INTO seasons VALUES ('1.5',1); UPDATE players SET token='old'")
await Promise.all([season({...env.DB}),season({...env.DB})])
for(let r of before){
 const row=db.prepare("SELECT * FROM players WHERE uid=?").get(r.uid)
 assert.equal(row.best,0);assert.equal(row.token,null)
 const expected={...JSON.parse(r.profile),last:0,best:0};delete expected.finishReceipt
 assert.deepEqual(JSON.parse(row.profile),expected)
}
assert.deepEqual(db.prepare("SELECT * FROM accounts ORDER BY uid").all(),accounts)
assert.deepEqual(db.prepare("SELECT * FROM sessions ORDER BY uid").all(),sessions)
assert.deepEqual(await call('top'),[])
db.exec("UPDATE players SET best=110,profile=json_set(profile,'$.best',110)")
await season({...env.DB})
assert.equal((await call('top'))[0].best,110)
console.log('PASS: once-only reset and preservation of guest, registered accounts, sessions, balances and garage')
const allKinds=new Set()
let early=0,late=0
for(let seed=0;seed<125;seed++){
 const run=start(fresh(),seed*77581),items=new Map()
 for(let i=0;i<80;i++){
 run.d=i*58;fill(run)
 for(let o of run.items)items.set(o.id,o)
 }
 let end=-100,previous=1,lastNPC=-500,lastWalker=-500
 for(let o of [...items.values()].sort((a,b)=>a.d-b.d)){
 if(o.fork){assert(o.safe===0||o.safe===2);assert.equal(Math.sign(o.x),o.branch);previous=1;end=o.d;continue}
 if(Math.abs(o.x)>4){assert(o.d-lastNPC>=176);lastNPC=o.d;continue}
 if(o.kind==='gun'){assert.equal(o.x,lane(previous));continue}
 if(o.kind==='man'){assert(o.d-lastWalker>=84);lastWalker=o.d}
 allKinds.add(o.kind)
 if(o.d<1000)early++
 if(o.d>=3000&&o.d<4000)late++
 assert.notEqual(o.x,lane(o.safe))
 if(o.wave===o.d){assert(o.d-end>=18.999);assert(Math.abs(o.safe-previous)<=1)}
 else {assert(o.d-end>=3.999);assert.equal(o.safe,previous)}
 end=o.d;previous=o.safe
 }
}
assert.equal(allKinds.size,Object.keys(obstacles).length+1);assert(late>early)
console.log('PASS: 125 routes, safe lane, voice spacing and stagger. Counts per 1 km across samples:',early,late)
const {tier,tiers}=await import('./core.js')
const rates=[0,0,0,0]
for(let i=0;i<2500;i++){
 const s=start(fresh(),i*1091)
 s.score=s.nextChest=7500
 s.warning=4
 step(s,1)
 assert(s.cards.every(i=>![2,3,4,14,19,23,26].includes(i)))
 assert.equal(new Set(s.cards).size,3)
 for(const card of s.cards)rates[tiers.indexOf(tier(card))]++
}
assert(rates.every((n,i)=>n>0&&(!i||n<rates[i-1])))
console.log('Card distribution',rates)
for(const dir of [-1,1]){
 const s=start(fresh(),3721)
 s.items=[];s.bikes=[{d:100,x:5.55*dir,length:320,id:'bike',kind:'goli'}]
 s.forks=[];s.tunnels=[];s.next=s.side=5000;s.v=24;s.d=58;s.x=3.15*dir
 const bike=s.bikes[0]
 let hits=0,looks=0,sprint=0
 for(let i=0;i<1800&&!s.end&&s.bikes.length;i++){
  step(s,1,k=>{if(k==='crash')hits++;if(k==='sprint')sprint=s.d})
  if(bike.look>.9)looks++
  if(hits)s.x=0
 }
 assert(hits===1&&s.hp<100&&looks>0)
 assert(sprint>=420&&sprint<421&&bike.raceDistance>=145&&!s.bikes.length)
}
const mobile=start(fresh(),101)
mobile.x=bound-.01
step(mobile,24)
assert.equal(mobile.x,bound)
assert.equal(mobile.vx,0)
const slowStart=start(fresh(),1)
for(let i=0;i<60;i++)step(slowStart,1)
assert(slowStart.v>5&&slowStart.v<8)
const capped=start(fresh(),2)
capped.d=2000
capped.model=9
capped.legs=38
capped.powers[5]=8
capped.items=[]
capped.next=capped.side=5000
capped.gap=43
for(let tick=0;tick<360;tick++)step(capped,1)
assert.equal(capped.v,32)
const tunnel=start(fresh(),975)
tunnel.d=340;fill(tunnel)
const passage=tunnel.tunnels[0]
const {tunnelShade}=await import('./core.js')
let shade=0
for(let i=-12;i<=54;i++){
 const value=tunnelShade(tunnel,passage.start+i)
 assert(value>=shade&&value-shade<.024)
 assert.equal(value,tunnelShade(tunnel,passage.end-i))
 shade=value
}
assert.equal(shade,1)
assert([240,280,320,640,680,720].includes(passage.end-passage.start))
const approach=start(fresh(),975)
approach.d=passage.start-100
fill(approach);approach.v=22
approach.items=[]
approach.next=approach.side=2000
while(approach.d<passage.start&&!approach.end)step(approach,1)
assert(approach.runnerGap<20&&approach.gap>0)
while(approach.d<passage.end&&!approach.end)step(approach,1)
assert(!approach.end)
tunnel.items=[];tunnel.next=tunnel.side=5000;tunnel.v=28;tunnel.d=passage.start-80
while(tunnel.d<passage.start+45&&!tunnel.end)step(tunnel,1)
assert(tunnel.tunnel&&tunnel.gap<20&&tunnel.gap>0)
console.log('PASS: race on both sides, damage, shoulder checks, sprint, cleanup, tunnel pursuit')

// Stored abilities and weather are part of a replay, including simultaneous inputs.
const {activate,garagePages,slot}=await import('./core.js')
const inventory=fresh()
inventory.money=100000
for(const pages of garagePages)for(const [,items] of pages)for(const id of items){
 if(id<6)continue
 assert(buy(inventory,id))
 assert.equal(inventory.equip[slot(id)],id)
}
for(const weather of [2,3]){
 const regular=start(fresh(),4,weather)
 assert.equal(regular.gear.loss,.08)
 assert.equal(regular.max,100)
}
const equipped=start(inventory,4,3)
assert.equal(equipped.gear.loss,0)
assert.equal(equipped.max,141)
const timed=start(fresh(),41)
timed.hp=91
timed.score=999.99
step(timed,1)
assert.equal(timed.hp,96)
assert(!timed.cards)
for(const i of [0,8,12]){
 timed.cards=[i,1,2];choose(timed,0)
}
assert.deepEqual(timed.stored,[8,12])
assert.equal(timed.powers[8],0)
assert(activate(timed,0)&&activate(timed,1))
assert(!activate(timed,0))
timed.items=[];timed.next=timed.side=4000
for(let n=0;n<300;n++)step(timed,1)
assert.equal(timed.powers[8],0)
assert(timed.powers[12]>4.9)
timed.items=[{kind:'desk',x:0,d:timed.d+.001}]
step(timed,1)
assert.equal(timed.hp,96)
assert.equal(timed.powers[0],0)
const expired=start(fresh(),41)
expired.cards=[0,7,2]
choose(expired,0)
expired.next=expired.side=4000
expired.items=[];expired.bikes=[]
for(let n=0;n<1800;n++)step(expired,1)
assert(!expired.end)
assert.equal(expired.powers[0],0)
console.log('PASS: accessory slots, weather, healing, stored abilities, shield consumption')

const defaultProfile=fresh()
assert.equal(start(defaultProfile,0,3).rider,'goli')
assert(buy(defaultProfile,19))
assert.equal(start(defaultProfile,0,3).rider,'rasool')
const {price}=await import('./core.js')
defaultProfile.money=100000
for(const factor of [1,2,4,7,12]){
 assert.equal(price(defaultProfile,0),150*factor)
 assert(buy(defaultProfile,0))
}
const testTube=start(fresh(),6,3)
Object.assign(testTube,{d:102,tunnels:[{start:100,end:270}],v:16,gap:4,runnerGap:4,shot:53,beam:2,items:[],forks:[],next:5000,side:5000})
step(testTube,1)
assert.equal(testTube.shots,1)
assert.equal(testTube.repulsedUntil,270)
while(testTube.d<270&&!testTube.end)step(testTube,1)
assert(testTube.runnerGap>18&&testTube.lightOut===testTube.t+60)
for(let i=0;i<59;i++)step(testTube,1)
assert.equal(testTube.beam,2)
step(testTube,1)
assert.equal(testTube.beam,0)
for(const seed of [1,2,39,40,63,128])for(const sign of [-1,1]){
 const run=start(fresh(),seed,3),first=run.forks[0]
 Object.assign(run,{d:first.start-1,x:sign*first.risk*3.15,v:18})
 let reward=0
 const items=run.items.filter(o=>o.fork&&o.branch===sign*first.risk&&o.kind!=='man').sort((a,b)=>a.d-b.d)
 assert.equal(items.filter(o=>o.kind!=='gun').length,sign===1?24:3)
 assert.equal(first.end-first.start,320)
 while(run.d<first.end&&!run.end){
  const next=items.find(o=>o.d>run.d)
  const goal=sign*first.risk*(!next?3.15:next.kind==='gun'?Math.abs(next.x):Math.abs(next.x)>3?1.58:4.72)
  step(run,1|(Math.abs(goal-run.x)<.09?0:run.x<goal?8:4),(k,n)=>{if(k==='forkBonus')reward+=n})
 }
 assert.equal(run.hp,100)
 assert.equal(run.bullets,sign===1?1:0)
 assert.equal(reward,sign===1?160:0)
}
for(const seed of [11,27,70]){
 const run=start(fresh(),seed,3)
 run.items=[];run.next=run.side=9000
 run.hp=92;run.score=999.99
 step(run,1);assert.equal(run.hp,97);assert(!run.cards)
 run.score=1499.99;step(run,1)
 assert.equal(run.hp,97);assert(run.cards);assert.equal(run.chestHeal,0)
 choose(run,0)
 run.hp=run.max-10;run.score=1999.99;step(run,1)
 assert.equal(run.hp,run.max-5);assert(!run.cards)
 run.score=2999.99;step(run,1)
 assert.equal(run.hp,run.max);assert.equal(run.chestHeal,5)
 assert(run.cards.every(i=>![2,3,4,14,19,23,26].includes(i)))
}
console.log('PASS: record names, profile migration, tier costs, tunnel suppression, lamp delay and fork rewards')

const difficulty=new Set(),tunnelLengths=new Set()
for(let seed=0;seed<100;seed++){
 const section=start(fresh(),seed*103)
 const f=section.forks[0]
 difficulty.add(f.risk===f.bridge?'bridge':'underpass')
 assert([1,2].includes(section.items.filter(o=>o.kind==='man'&&o.fork).length))
 section.d=450;fill(section)
 const tube=section.tunnels[0]
 tunnelLengths.add(tube.end-tube.start)
}
assert.equal(difficulty.size,2);assert.equal(tunnelLengths.size,6)
for(const antidote of [0,-1]){
 const run=start(fresh(),10,3)
 Object.assign(run,{d:1700,v:26.5,gap:6,runnerGap:6,next:5000,side:5000,items:[{kind:'qandi',x:5.55,d:1700.01}],forks:[],bikes:[]})
 run.powers[22]=antidote
 step(run,1)
 const delay=antidote?3:5
 assert.equal(run.warning,delay)
 const gap=run.gap
 for(let i=0;i<delay*60-1;i++)step(run,1)
 assert(run.warning>0&&run.gap>=gap&&run.v<23)
 step(run,1);assert.equal(run.warning,0)
 for(let i=0;i<120;i++)step(run,1)
 assert.equal(run.gallop,1)
 for(let i=0;i<60;i++)step(run,2)
 assert.equal(run.gallop,0)
}
console.log('PASS: rotating bridge difficulty, longer tunnels, matched slowdown, gallop and braking')

for(const score of [4500,6000,7500]){
 const seen=new Set()
 for(let seed=0;seed<350;seed++){
  const r=start(fresh(),seed*97)
  r.score=r.nextChest=score;step(r,1)
  for(const id of r.cards)seen.add(tiers.indexOf(tier(id)))
 }
 assert.equal(seen.has(2),score>=5000)
 assert.equal(seen.has(3),score>=7000)
}
for(const seed of [3,16]){
 const r=start(fresh(),seed,4),weather=new Set([r.weather])
 Object.assign(r,{items:[],forks:[],next:5000,side:5000})
 for(let i=1;i<=4;i++){
  r.d=i*650;step(r,1)
  weather.add(r.weather);assert.equal(r.gear,r.weatherGear[r.weather])
 }
 assert.equal(weather.size,4);assert.equal(r.weather,seed%4)
}
{
 const r=start(fresh(),1)
 Object.assign(r,{d:2000,v:29,items:[],forks:[],next:5000,side:5000,score:1460})
 let cue=0,hits=0
 for(let n=0;n<110&&!r.cards;n++)step(r,1,k=>{if(k==='kiaSoon'){cue=r.t;hits++}})
 assert.equal(hits,1);assert(r.cards&&Math.abs(r.t-cue-60)<2)
}
console.log('PASS: mixed weather cycle, rarity cutoffs, one-second Kia cue')
