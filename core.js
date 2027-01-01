export const clamp=(a,b,c)=>Math.min(c,Math.max(a,b))
export const perks=[
['سپر شتری','یک ضربه بدون آسیب و افت سرعت','Shield'],
['زره کوهان','۱۵٪ آسیب کمتر','ShieldPlus'],
['زنگ تفریح','۲۵ جان فوری','HeartPulse'],
['جان اضافه','افزایش سقف و جان فعلی به اندازهٔ ۲۰','HeartPlus'],
['نفس آخر','یک احیا با ۲۵ جان','Activity'],
['توربو','۸ ثانیه سرعت بیشتر','Zap'],
['رد گم‌کنی','۱۵ متر فاصلهٔ بیشتر از رسولی','Footprints'],
['فرمان نرم','۲۰٪ فرمان‌پذیری بیشتر','MoveHorizontal'],
['فولاد','۶ ثانیه آسیب‌ناپذیری','Shield'],
['بازگشت','بازیابی سریع سرعت بعد از برخورد','Wind'],
['دست‌فرمان','برگشت سریع‌تر فرمان در پیچ‌ها','MoveHorizontal'],
['لایی طلایی','۶۰ امتیاز برای هر لایی','Medal'],
['رکوردشکن','۱۲ ثانیه امتیاز مسافت دوبرابر','Trophy'],
['چشم عقاب','نشانهٔ نورانی بالای هفت‌تیرها','ScanEye'],
['هدیهٔ کیا','یک سپر و ۱۵ جان','Gift'],
['نوربالا','روشنایی بیشتر مسیر','Flashlight'],
['حرکت آهسته','۸ ثانیه حرکت آهسته','Timer'],
['ضربه‌گیر','۱٫۵ ثانیه سپر بعد از ضربه','ShieldCheck'],
['پاداش بازار','۱۲۰ امتیاز فوری','Dices'],
['معاملهٔ کیا','۲۰ جان و ۶۰ امتیاز فوری','Sparkles'],
['آهن‌ربای کیا','۱۲ ثانیه جذب هفت‌تیر','Target'],
['جایزهٔ کورس','۲۰۰ امتیاز برای سبقت سالم بالای ۶۵ km/h','Medal'],
['پادزهر ناظم','اثر اخطارهای قندی و مشهدی نصف می‌شود','ShieldPlus'],
['لایی شفابخش','۲ جان برای هر لایی','HeartPulse'],
['تیر برگشتی','۵ ثانیه سپر بعد از شلیک','Shield'],
['فرار میلی‌متری','هر لایی بهادر را ۴ متر عقب می‌اندازد','Footprints'],
['چای قندپهلو','رفع اخطارها و بازیابی ۱۵ جان','Heart']]
export const cast=[
 ['rasool','رسول','دودول · عینک ته‌استکانی · نشانه روی هفت‌تیرها',0],
 ['kia','کیا','۲۵٪ پول بیشتر از مسافت',95],
 ['abbas','عباس','دوغ آبعلی · ۱۵ جان اضافه',85],
 ['abtin','آبتین','توربو در محدودهٔ دی‌جی',110],
 ['moza','ممرضا','لایی با استایل · ۱۵ امتیاز اضافه',100],
 ['rahim','رحیم','دانلود سریع · ۲۵٪ شتاب بیشتر',90],
 ['khadem','خادم','هات‌اسپات · توانایی‌های زمانی ۳۰٪ بیشتر',115],
 ['goli','گلی','ورزشکار · ۱۸٪ فرمان سریع‌تر',75],
 ['mehrshad','مهرشاد','لقب «سیاه» · رسولی دیرتر نزدیک می‌شه',105],
 ['mashhadi','مشهدی','اقتدار · ۲۰٪ آسیب کمتر، ۴٪ فرمان سنگین‌تر',140],
 ['qandi','قندی','۵ جان با هر هفت‌تیر، ۶٪ شتاب کمتر',130]
]
export const names=Object.fromEntries([...cast.map(([a,b])=>[a,b]),['adam','رهگذر'],['rasooli','رسولی']])
export const shop=[
['شتاب',150,5],['فرمان',140,5],['ترمز',100,5],['زره',200,5],['چسبندگی',130,5],['نور چشم',90,5],
['خاکی','شتر پایه',0,0x985732],['بادپا','شتاب و سرعت بیشتر',750,0xd39859],['شبگرد','فرمان بهتر و ۲۰٪ آسیب کمتر',1400,0x473d3c],['سلطان','سرعت، زره و فرمان بهتر',3200,0xe6cfac],
['زرشکی','زین سنتی',0,0x971f26],['فیروزه','۴٪ فرمان سریع‌تر',160,0x138794],['طلایی','۵ جان اضافه',380,0xe89c31],
['سم طبیعی','سم شتر',0,0x39271f],['سم فولادی','کاهش ضربهٔ لبهٔ مسیر',120,0x90979c],['سم برنجی','ترمز قوی‌تر',200,0xc5914d],
['ساده','تجهیزات',0],['تاج','۴٪ امتیاز بیشتر از مسافت',550],['کلاه','۵٪ کاهش آسیب موانع',300],
 ...cast.map(([k,n,d,c])=>[n,d,c]),
 ['لباس اصلی','ظاهر اختصاصی سوار',0],['تیم حلی','پیراهن ورزشی زرشکی',55],['زمستونی','کاپشن آبی و شال',75],['بچگی کیا','ویژهٔ کیا',45],
 ['ریش‌دار','رسولی',0],['بدون ریش','رسولی',10],
 ['پای ساده','پای شتر',0],['ساق‌بند','پایداری و شتاب بیشتر',145],['پای بادپا','۲ متر بر ثانیه سرعت بیشتر',245]]
// Appearance IDs are appended so saved item IDs keep their meaning.
const looks=[
 ['rasool','موهای کنارزده','part'],['rasool','موی کوتاه و عینک تیره','short tint'],
 ['kia','موی کنارزده','part'],['kia','موی کوتاه با عینک','short glasses'],
 ['abbas','موی کوتاه','short'],['abbas','موی کنارزده با کلاه','part cap'],
 ['abtin','موهای بلندتر با هدفون','part long'],['abtin','موی کوتاه بدون هدفون','short noHeadphones'],
 ['moza','موی باز','long part'],['moza','موی بسته بدون عینک','bun'],['moza','موی باز با عینک آفتابی','long tint'],
 ['rahim','موهای بسته','bun'],['rahim','موهای بافته','braids'],
 ['khadem','موهای رو به بالا','quiff'],['khadem','موهای کنارزده','part'],
 ['goli','موی کوتاه','short'],['goli','موی کنارزده','part'],
 ['mehrshad','عینک روی سر','part topGlasses'],['mehrshad','موی کوتاه','short'],
 ['mashhadi','موی جوگندمی کنارزده','part'],['mashhadi','موی کوتاه با عینک','short glasses'],
 ['qandi','موی کنارزده با عینک','part'],['qandi','موی کوتاه بدون عینک','short noGlasses']
]
export const lookOptions=Object.fromEntries(looks.map(([character,label,details],index)=>{
 const id=shop.length+index
 return [id,{character,label,details:details.split(' ')}]
}))
for(const look of Object.values(lookOptions))shop.push([look.label,'ظاهر اختصاصی · همراه شخصیت',0])
export function availableLooks(rider){
 const character=cast[rider-19]?.[0]
 return [30,...Object.keys(lookOptions).map(Number).filter(id=>lookOptions[id].character===character),31,32,...(rider===20?[33]:[])]
}
export function selectRider(p,rider){
 p.appearances??={}
 p.appearances[p.equip[4]]=p.equip[5]
 p.equip[4]=rider
 p.equip[5]=p.appearances[rider]??(p.equip[5]<33?p.equip[5]:30)
 if(!availableLooks(rider).includes(p.equip[5]))p.equip[5]=30
}
export const slot=i=>lookOptions[i]?5:i<10?0:i<13?1:i<16?2:i<19?3:i<30?4:i<34?5:i<36?6:7
export function upgrade(p){
 for(const [idx,v] of [6,10,13,16,19,30,34,36].entries()){
 p.equip[idx]??=v
 if(!p.owned.includes(v))p.owned.push(v)
 }
 return p
}
export function fresh(){return upgrade({best:0,last:0,money:0,levels:[0,0,0,0,0,0],owned:[6,10,13,16],equip:[6,10,13,16]})}
export function price(p,i){return i<6?p.levels[i]<5?shop[i][1]*(1+p.levels[i]):Infinity:p.owned.includes(i)?0:shop[i][2]}
export function buy(p,i){
 if(!Number.isInteger(i)||!shop[i])return false
 upgrade(p)
 if(slot(i)===5&&!availableLooks(p.equip[4]).includes(i))return false
 if(lookOptions[i]&&!p.owned.includes(p.equip[4]))return false
 let cost=price(p,i)
 if(p.money<cost)return false
 p.money-=cost
 if(i<6)p.levels[i]++
 else {if(!p.owned.includes(i))p.owned.push(i);if(slot(i)===4)selectRider(p,i);else p.equip[slot(i)]=i}
 return true
}
export function earn(p,s){p.last=Math.floor(s.score);p.best=Math.max(p.best,p.last);p.money+=Math.floor(s.d/(s.rider==='kia'?4:5))+Math.floor((p.last-Math.floor(s.d))/4)}
export function start(p,seed){
 upgrade(p);let rider=cast[p.equip[4]-19][0],hp=(rider==='abbas'?115:100)+(p.equip[1]===12?5:0)
 let s={rider,baseHP:hp,saddle:p.equip[1],hat:p.equip[3],nextChest:1000,
 beam:0,runnerGap:32,approach:0,timerMax:{},shot:0,shotSide:1,protection:0,warning:0,penalty:0,acquired:[],glasses:wearsGlasses(rider,p.equip[5]),feet:p.equip[2],legs:p.equip[7],edge:0,roomAt:0,sideIdx:0,bikes:[],tunnels:[],encounters:[],sceneIndex:0,seed,route:seed>>>0,lv:p.levels.slice(),model:p.equip[0],x:0,v:5,vx:0,d:0,hp,max:hp,gap:32,score:0,n:0,items:[],next:32,pick:47,side:64,bullets:0,hit:0,near:0,t:0,powers:Array(perks.length).fill(0),cool:0,mask:0,safe:1,lastSide:0}
 fill(s);return s
}
function rand(s){s.seed=(Math.imul(s.seed,1664525)+1013904223)>>>0;return s.seed/4294967296}
export function bend(d,seed=0){
 const t=d+(seed%337)
 return Math.sin(t/45)*8+Math.sin(t/80)*11+Math.sin(t/20)*1.6+Math.sin(t/116)*9
}
export const zones=['راهروی شرقی','حیاط شمالی','آزمایشگاه','رختکن','محوطهٔ ورزش','زیرزمین','بایگانی','کارگاه','حیاط پشتی']
export function zone(s,d=s.d){
 const i=Math.max(0,Math.floor((d+12)/149))
 if(!i)return 0
 if(i===1)return 1
 let v=Math.imul(i^(s.route>>>3),0x45d9f3b)
 v=Math.imul(v^(v>>>16),0x45d9f3b)
 return (i%2===0?2:3)+2*(((v^(v>>>16))>>>0)%(i%2===0?4:3))
}
export function pathAt(s,dist){
 const d=s.d,q=s.route
 return bend(d+dist,q)-bend(d,q)-(bend(d+1,q)-bend(d-1,q))*.5*dist
}
export const roomNames=['کلاس ۱۰۱','کلاس ۱۰۲','کلاس ۱۰۳','کلاس ۱۰۴','کلاس ۱۰۵','کلاس ۱۱۱','کلاس ۱۱۲','کلاس ۱۱۳','کلاس ۱۱۴','کلاس ۱۱۵','کلاس ۱۲۱','کلاس ۱۲۲','کلاس ۱۲۳','کلاس ۱۲۴','کلاس ۱۲۵','دفتر مالی','دفتر ناظم','اتاق دبیران','اتاق مشاوره','دستشویی','دفتر قندی','دفتر مشهدی']
export const gateName=k=>({qandi:20,mashhadi:21,red105:4})[k]
export const gateAt=(s,d)=>s.items.find(o=>gateName(o.kind)!=null&&Math.abs(o.d-d)<15.99)
export const roadside=['abbas','abtin','rahim','moza','khadem','mehrshad','goli']
export function classroomAt(s,n){
 const d=n*8
 if(n<0||n%9!==2||inTunnel(s,d)||gateAt(s,d))return null
 if(s.encounters.some(o=>Math.abs(o.d-d)<=12))return null
 if(s.items.some(o=>gateName(o.kind)!=null&&Math.abs(o.d-d)<24))return null
 const idx=Math.abs(Math.floor(n/9)+s.route)%19
 return idx+(idx>=4?1:0)
}
export const laneWidth=3.2
export const lane=i=>(i-1)*laneWidth
export const wideModels={bench:2.043,roadblock:2,barrier:2.04,desk:1.943}
export const radios=['abtin','mehrshad','rahim']
export function wearsGlasses(rider,style){
 const details=lookOptions[style]?.details
 if(details?.includes('noGlasses'))return false
 return ['rasool','qandi'].includes(rider)||rider==='moza'&&!details||
  !!details?.some(feature=>['glasses','tint','topGlasses'].includes(feature))
}
export const bound=4.18
export const high=(d,q)=>1.68*Math.sin((d+q%761)/32)+.64*Math.cos((d+q%425)/17)
export const obstacles={desk:1.43,locker:1.29,rubble:1.34,cart:1.36,books:1.16,roadblock:1.46,drums:1.29,planter:1.25,server:1.22,bench:1.49,trolley:1.39,barrier:1.4,crates:1.37,tires:1.32,
 bin:1.12,trash:.88,files:.93,papers:.78,phone:.69,laptop:.94,modem:.8,speaker:1.02,
 cola:.77,malt:.77,doogh:.77}
const minor=new Set(['trash','files','papers','phone','laptop','modem','cola','malt','doogh'])
export const bikeDistance=(o,s)=>o.raceDistance??o.d-s.d
// Cameos use a separate sequence to leave obstacle placement and score replays unchanged.
const vignettes=['greeting','nap','laughter','code','fitness']
function placeEncounter(s,left,right,index){
 const roll=(Math.imul(index+17,2654435761)^s.route)>>>0
 const d=8*Math.round((left+(right-left)*(.42+.16*((roll>>>8)&255)/255))/8)
 const outside=[1,4,8].includes(zone(s,d))
 if(index!==0&&((roll^(roll>>>16))&255)>(outside?185:49))return
 const key=(s.route+s.sceneIndex++*(s.route%2?2:3))%vignettes.length
 s.encounters.push({kind:'encounter',id:-index-1,d,x:roll&256?-7.35:7.35,scene:vignettes[key]})
}
const bystanders=roadside.filter(k=>k!=='goli')
export const inTunnel=(s,d=s.d)=>s.tunnels.some(t=>d>=t.start&&d<t.end)
function race(s,o,dt,emit){
 const travel=s.d-o.d,side=Math.sign(o.x),b=s.powers
 if(travel< -40)return
 const last=bikeDistance(o,s)
 if(travel<0){
  const a=clamp((travel+40)/28,0,1)
  const smooth=a*a*(3-2*a)
  o.raceDistance=-travel+2.6-4.2*smooth
  o.bikeX=side*(11.6-8.42*smooth)
  o.turn=smooth
 }else if(travel<o.length){
  if(!o.started){o.started=true;emit('race',o)}
  const phase=travel/o.length
  o.raceDistance=1.5-3.1*Math.cos(phase*Math.PI*4)
  o.bikeX=side*(3.15+.36*Math.sin(travel*.118))
  o.look=Math.max(0,Math.sin(phase*Math.PI*4-Math.PI*.35))**2
 }else{
  if(!o.sprint){o.sprint=true;o.look=0;emit('sprint',o)}
  o.boost=Math.min(56,(o.boost||0)+dt*50)
  o.raceDistance=last+dt*o.boost
  o.bikeX=side*3.15
 }
 // Ease onto the shoulder whenever the route needs this lane or a barrier occupies it.
 const laneId=side<0?0:2
 const clearance=s.items.reduce((min,item)=>{
  if(item.safe!==laneId&&!(item.wave&&Math.sign(item.x)===side))return min
  return Math.min(min,Math.abs(item.d-s.d-o.raceDistance))
 },Infinity)
 const yieldAmount=clamp((14-clearance)/9,0,1)
 o.bikeX=side*Math.max(Math.abs(o.bikeX),3+2.06*yieldAmount)
 const near=Math.abs(o.raceDistance)<2.15&&Math.abs(o.bikeX-s.x)<1.06
 if(near&&!o.contact&&!s.cool){
  if(b[0]||b[8]||s.protection){
   if(!b[8]&&!s.protection)b[0]--
   emit('block',o)
  }else{
   const damage=Math.ceil((12+.32*s.v)*(s.hat===18?.95:1)*(1-.07*s.lv[3])*(b[1]?.85:1)*(s.model>=8?.8:1)*(s.rider==='mashhadi'?.8:1))
   const lost=Math.min(s.hp,damage)
   s.hp-=lost;s.v*=.85;s.cool=b[17]?1.5:.85
   emit('crash',lost,o)
   if(!s.hp){if(b[4]){b[4]=0;s.hp=25;emit('revive')}else s.end='wreck'}
  }
 }
 o.contact=near
 if(o.started&&!o.sprint&&last>0&&o.raceDistance<=0&&b[21]&&s.v>65/3.6&&!near){
  b[21]=0;s.score+=200;emit('near',200,o)
 }
}
export function fill(s){
 const add=(kind,d,x,extra)=>s.items.push({kind,d,x,id:s.n++,...extra})
 // Schedule all speakers on one timeline, with an unvoiced 105 in each rotation.
 while(s.side<s.d+255){
 const i=s.sideIdx++,gate=i%3===2
 if(gate&&i%9===2){let a=['red105','mashhadi','qandi'];s.order=[roll(s,a),roll(s,a),a[0]]}
 const k=gate?s.order[Math.floor(i/3)%3]:bystanders[(i-Math.floor(i/3))%bystanders.length]
 add(k,s.side,rand(s)<.5?-5.55:5.55)
 if(k==='red105'){
  const room=s.items.at(-1)
  s.bikes.push({kind:'goli',x:room.x,d:room.d,id:'bike'+room.id,length:250+((s.route^Math.imul(i,7919))>>>0)%101})
 }
 const left=s.side
 s.side+=i===0?176:8*(22+Math.floor(rand(s)*4))
 if(i%4===1&&k!=='red105'){
  const start=left+52
  const end=start+240+40*((s.route+i)%3)
  s.tunnels.push({start,end})
  s.side=end+52
 }else placeEncounter(s,left,s.side,i)
 }
 while(s.next<s.d+240){
 const d=s.next,stage=Math.min(1,d/1400),prior=s.safe
 if(rand(s)<.52+stage*.29)s.safe=prior===1?(rand(s)<.5?0:2):1
 const others=[0,1,2].filter(i=>i!==s.safe)
 if(rand(s)<.5)others.reverse()
 const kinds=Object.keys(obstacles).filter(k=>k!==s.lastKind)
 function block(i,offset){
 const kind=s.lastKind=roll(s,kinds)
 // Keep route RNG stable for score replays. Widen straight furniture progressively.
 const angle=(rand(s)-.5)*.81
 const wide=!!wideModels[kind]&&d>65&&Math.abs(angle)<.19+stage*.15
 add(kind,d+offset,lane(i),{safe:s.safe,wave:d,wide,angle:wide?0:angle})
 }
 const walk=d>=s.lastSide+84&&rand(s)<.36&&!s.items.some(o=>Math.abs(o.x)>4.5&&Math.abs(o.d-d)<48)
 if(walk){add('man',d,lane(others[0]),{safe:s.safe,wave:d});s.lastSide=d}
 else block(others[0],0)
 const shift=rand(s)<.46+stage*.49?4+rand(s)*4:0
 if(shift)block(others[1],shift)
 // Leave at least 19 m after a pair, enough to shift a lane even at full boost.
 const gap=Math.max(19+shift,27-stage*9+4*rand(s))
 if(s.pick<d+gap*.5){
 const at=d+shift+2.4
 add('gun',at,lane(s.safe))
 s.pick=at+116+rand(s)*47
 }
 s.next+=gap
 }
 if(s.encounters.length&&s.encounters[0].d<s.d-20)s.encounters=s.encounters.filter(o=>o.d>s.d-20)
 if(s.tunnels[0]?.end<s.d-24)s.tunnels.shift()
 s.bikes=s.bikes.filter(o=>o.sprint?o.raceDistance<145:o.d+o.length+150>s.d)
 s.items=s.items.filter(o=>o.d>s.d-42)
}
export const active=s=>s.powers.map((v,i)=>v?i:-1).filter(i=>i!=null&&i>=0)
// Reserve the previous indices for saved runs. Draw a tier, then a unique card in that tier.
export const tiers=[
 ['معمولی','#89e2bd',55,[2,6,7,9,18,26]],
 ['کمیاب','#6dc9ff',28,[0,5,11,13,20,21,22]],
 ['حماسی','#d1a0ff',13,[1,3,12,16,17,23]],
 ['افسانه‌ای','#ffc758',4,[4,8,24]]
]
export const tier=i=>tiers.find(t=>t[3].includes(i))
function drawPerk(s,choices){
 const groups=tiers.filter(t=>choices.some(i=>tier(i)===t))
 let r=rand(s)*groups.reduce((n,t)=>n+t[2],0)
 const chosen=groups.find(t=>(r-=t[2])<0)||groups.at(-1)
 const card=roll(s,choices.filter(i=>tier(i)===chosen))
 choices.splice(choices.indexOf(card),1)
 return card
}
function pool(s){
 return perks.map((_,i)=>i).filter(i=>{
 if(!tier(i))return false
 if(i===26&&!s.warning&&!s.penalty&&s.hp===s.max)return false
 if(i===3&&s.max>=s.baseHP+80)return false
 if(s.powers[i]&&!(i in extended)&&!(i===0&&s.powers[0]<3)&&!(i===3&&s.max<s.baseHP+80))return false
 if(i===13&&s.rider==='rasool')return false
 if(i===2&&s.hp===s.max)return false
 return true
 })
}
function roll(s,a){return a.splice(Math.floor(rand(s)*a.length),1)[0]}
const oneShot=[2,6,18,19,26]
const extended={5:8,8:6,12:12,16:8,20:12}
export function perkChange(s,i){
 const slot=i===14?0:i
 if(oneShot.includes(i))return {type:'instant'}
 if(s.powers[slot])return {type:'upgrade'}
 const old=s.acquired.find(id=>s.powers[id])??active(s)[0]
 return active(s).length>=5?{type:'replace',old}:{type:'new'}
}
export function choose(s,k){
 if(!s.cards||!Number.isInteger(k)||k<0||k>2)throw Error('choice')
 let i=s.cards[k];s.cards=null
 const change=perkChange(s,i)
 if(change.type==='replace'){
  s.powers[change.old]=0
  if(change.old===3){s.max=s.baseHP;s.hp=Math.min(s.hp,s.max)}
 }
 if(change.type==='new'||change.type==='replace'){
  s.acquired=s.acquired.filter(id=>s.powers[id])
  s.acquired.push(i===14?0:i)
 }
 if(i===26){s.warning=s.penalty=0;s.hp=Math.min(s.max,s.hp+15)}
 if(change.type==='upgrade'&&extended[i]){
  s.powers[i]=Math.min(extended[i]*3,s.powers[i]+extended[i])
  s.timerMax[i]=s.powers[i]
  return [i]
 }
 if(i===0||i===14)s.powers[0]=Math.min(3,s.powers[0]+1)
 if(i===3)s.max=Math.min(s.baseHP+80,s.max+20)
 if([2,3,14,19].includes(i))s.hp=Math.min(s.max,s.hp+({2:25,3:20,14:15,19:20})[i])
 if(i===6)s.gap=Math.min(43,s.gap+15)
 if(i===18||i===19)s.score+=i===18?120:60
 if(!oneShot.includes(i)&&i!==0&&i!==14)s.powers[i]=extended[i]||-1
 if(s.rider==='khadem'&&Object.hasOwn(extended,i))s.powers[i]*=1.3
 if(extended[i])s.timerMax[i]=s.powers[i]
 return [i]
}
export function step(s,m,emit=()=>{}){
 if(s.end||s.cards)return
 let b=s.powers,L=s.lv,M=s.model,fast=M===7||M===9,strong=M>=8,dt=(b[16]?.58:1)/60
 s.t++
 for(const key of ['warning','penalty','protection'])s[key]=Math.max(0,s[key]-dt)
 if(s.shot>0){
  s.shot--
  if(s.shot===52){
   s.gap=Math.min(43,s.gap+16)
   if(b[24])s.protection=5
   emit('shot')
  }
 }
 for(let i of [5,8,12,16,20])b[i]=Math.max(0,b[i]-dt)
 s.cool=Math.max(0,s.cool-dt)
 let top=22+(s.legs===38?2:0)+(s.rider==="abtin"&&s.items.some(o=>o.kind==="abtin"&&Math.abs(o.d-s.d)<85)?5:0)+(fast?2:0)+Math.min(7,s.d/210)+(b[5]?4:0)
 if(s.warning)top*=.83
 let target=m&2?1.35:m&1?top:4.4
 const ramp=.52+.48*clamp((s.v-4)/18,0,1)
 s.v+=clamp(target-s.v,-dt*(m&2?23+L[2]*3+(s.feet===15?6:0):6),dt*ramp*(s.rider==='rahim'?1.25:1)*(s.rider==='qandi'?.94:1)*(10+(s.legs===37?3:0)+L[0]*1.6+(fast?3:0)+(b[5]?9:0)+(b[9]?7:0)))
 let steer=((m&8?1:0)-(m&4?1:0))*(9+L[1]*.6+(strong?1:0))*(b[7]?1.2:1)*(s.rider==='goli'?1.18:1)
 if(s.penalty)steer*=.84
 if(s.rider==='mashhadi')steer*=.96
 if(s.saddle===11)steer*=1.04
 s.vx+=(steer-s.vx)*dt*(14+L[4]*1.2+(b[10]?9:0)+(s.legs===37?4:0))
 let old=s.d,move=s.v*dt;s.d+=move
 // Bit 16 records free steering in the same input stream used by score replay.
 const freeSteer=Boolean(m&16)
 if(!freeSteer&&!steer&&!s.edge)s.vx=0
 const bendDrift=freeSteer ? .76*(bend(s.d,s.route)-bend(old,s.route))*0.36 : 0
 const nx=s.x+s.vx*dt-bendDrift
 s.x=clamp(nx,-bound,bound)
 if(Math.abs(nx)>bound){
 const sign=Math.sign(nx)
 if(s.edge!==sign){
 s.vx=freeSteer?0:-sign*5;s.edge=sign;s.x=sign*(freeSteer?bound:bound-.055)
 if(!b[8]&&!s.protection&&!s.cool){
 if(b[0]){b[0]--;emit('block')}else{
 const loss=Math.min(s.hp,s.feet===14?1:3);s.hp=Math.max(0,s.hp-loss);emit('wall',loss)
 if(!s.hp){if(b[4]){b[4]=0;s.hp=25;emit('revive')}else{s.end='wreck';return}}
 }}
 }
 }else if(Math.abs(s.x)<bound-.38||(!freeSteer&&steer*s.edge<=0))s.edge=0
 s.score+=move*(b[12]?2:1)*(s.hat===17?1.04:1)
 s.mask=m
 s.tunnel=inTunnel(s)
 const nextTunnel=s.tunnels.find(t=>t.end>s.d)
 const distance=nextTunnel?nextTunnel.start-s.d:Infinity
 s.approach=clamp(1-distance/100,0,1)
 let pursuit=(10.6+Math.min(17,s.d/106))*(s.rider==='mehrshad'?.93:1)
 if(s.approach>0){
  const closing=s.gap>17?Math.max(8,s.v*.48)*s.approach:0
  const pressure=s.tunnel?.46:0
  pursuit=Math.max(Math.min(pursuit,15),s.v+closing+pressure)
 }
 if(s.shot>52)pursuit=0
 s.gap=Math.min(s.gap>32?43:32,s.gap+(s.v-pursuit)*dt*(s.v>pursuit?.18:.86))
 s.runnerGap+=clamp(s.gap-s.runnerGap,-dt*16,dt*19)
 if(s.gap<=0){s.end='caught';return}
 for(const bike of s.bikes){race(s,bike,dt,emit);if(s.end)return}
 for(let o of s.items){
 if(o.done||o.d<old||o.d>s.d)continue
 o.done=true
 let dx=Math.abs(o.x-s.x),k=o.kind
 if(k==='gun'){
 if(dx<=(b[20]?1.26:.40)){s.bullets++;if(s.rider==='qandi')s.hp=Math.min(s.max,s.hp+5);o.hide=true;emit(k,o)}
 }else if(roadside.includes(k)||gateName(k)!=null){
 if(k==='qandi'||k==='mashhadi'){
  const duration=(b[22]?2:4)
  s.timerMax[k]=duration
  if(k==='qandi')s.warning=duration
  else s.penalty=duration
 }
 emit(k,o)
 }
 else if(k==='man'){
 if(dx>=.78&&dx<1.56){let points=(b[11]?60:30)+(s.rider==='moza'?15:0);s.score+=points;s.near++
 if(b[23])s.hp=Math.min(s.max,s.hp+2)
 if(b[25])s.gap=Math.min(43,s.gap+4)
 emit('near',points,o)}
 else if(dx<.78){s.score+=10;s.hit++;s.v*=.89;o.struck=s.x>o.x?1:-1;o.hitFrame=s.t;emit('hit',o)}
 }else if(dx<(o.wide?laneWidth/2+.43:obstacles[k])&&!s.cool){
 if(b[8]||s.protection||b[0]){if(!b[8]&&!s.protection)b[0]--;emit('block',o);continue}
 const small=minor.has(k)
 let damage=Math.ceil((small?.32:1)*(s.hat===18?.95:1)*(9+s.v*1.63)*(1-.4*dx/(o.wide?2.03:1.53))*(k==='locker'?1.17:1)*(1-.07*L[3])*(b[1]?.85:1)*(strong?.8:1)*(s.rider==='mashhadi'?.8:1))
 damage=Math.min(s.hp,damage)
 s.hp-=damage;s.v*=small?.83:.42;s.gap=Math.max(.2,s.gap-(small?1.5:5.5));s.cool=b[17]?1.5:.45;emit('crash',damage,o)
 if(!s.hp){if(b[4]){b[4]=0;s.hp=25;emit('revive')}else{s.end='wreck';return}}
 }
 }
 if(s.bullets===7){
  s.bullets=0
  s.shot=84
  s.shotSide=s.x>0?1:-1
  emit('aim')
 }
 if(s.score>=s.nextChest){
  s.nextChest+=1000
  const choices=pool(s)
  s.cards=Array.from({length:3},()=>drawPerk(s,choices))
 }
 fill(s)
}
