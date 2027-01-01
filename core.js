export const clamp=(a,b,c)=>Math.min(c,Math.max(a,b))
export const perks=[
['سپر شتری','دفع یک مانع در ۳۰ ثانیهٔ آینده','Shield'],
['زره کوهان','۷٪ آسیب کمتر','ShieldPlus'],
['زنگ تفریح','۲۵ جان فوری','HeartPulse'],
['جان اضافه','افزایش سقف و جان فعلی به اندازهٔ ۱۰','HeartPlus'],
['نفس آخر','یک احیا با ۲۵ جان','Activity'],
['توربو','۷ ثانیه، تا ۴ متر بر ثانیه سرعت و ۹ واحد شتاب بیشتر','Zap'],
null,
['فرمان نرم','۱۵٪ سرعت جانبی بیشتر','MoveHorizontal'],
['فولاد','۵ ثانیه آسیب‌ناپذیری با فعال‌سازی دستی','Shield'],
['بازگشت','۷ واحد افزایش شتاب برای بازیابی سرعت','Wind'],
['دست‌فرمان','برگشت سریع‌تر فرمان در پیچ‌ها','MoveHorizontal'],
['لایی طلایی','۶۰ امتیاز برای هر لایی','Medal'],
['رکوردشکن','۱۰ ثانیه امتیاز مسافت دوبرابر با فعال‌سازی دستی','Trophy'],
['چشم عقاب','روشن شدن کم‌نور مهتابی‌های تونل','ScanEye'],
['هدیهٔ کیا','یک سپر و ۱۵ جان','Gift'],
['نوربالا','روشنایی بیشتر مسیر','Flashlight'],
['حرکت آهسته','۸ ثانیهٔ بازی با ۵۸٪ سرعت عادی','Timer'],
['ضربه‌گیر','۱٫۵ ثانیه سپر بعد از ضربه','ShieldCheck'],
['پاداش بازار','۱۲۰ امتیاز فوری','Dices'],
['معاملهٔ کیا','۲۰ جان و ۶۰ امتیاز فوری','Sparkles'],
['آهن‌ربای کیا','۱۲ ثانیه، برد جذب از ۰٫۴ به ۱٫۲۶ متر','Target'],
null,
['پادزهر ناظم','اخطار قندی از ۵ و مشهدی از ۶ به ۳ ثانیه می‌رسه','ShieldPlus'],
['لایی شفابخش','۲ جان برای هر لایی','HeartPulse'],
['تیر برگشتی','۷ ثانیه سپر بعد از شلیک','Shield'],
['فرار میلی‌متری','هر لایی بهادر را ۴ متر عقب می‌اندازد','Footprints'],
['چای قندپهلو','رفع اخطارها و بازیابی ۵ جان','Heart']]
export const cast=[
 ['rasool','رسول','دودول · نشان هفت‌تیرها',0],
 ['kia','کیا','۱۰٪ پول بیشتر از مسافت',540],
 ['abbas','عباس','۸ جان اضافه',490],
 ['abtin','آبتین','تا ۸۵ متری دی‌جی، سقف سرعت ۲ متر بر ثانیه بیشتر',330],
 ['moza','ممرضا','۶ امتیاز اضافه برای هر لایی',390],
 ['rahim','رحیم','۱۰٪ شتاب بیشتر',540],
 ['khadem','خادم','۱۲٪ زمان بیشتر برای توربو، آهن‌ربا و حرکت آهسته',430],
 ['goli','گلی','۸٪ سرعت بیشتر در حرکت جانبی',0],
 ['mehrshad','مهرشاد','لقب «سیاه» · ۳٪ کاهش سرعت عادی بهادر',560],
 ['mashhadi','مشهدی','۱۰٪ آسیب کمتر، ۴٪ فرمان سنگین‌تر',480],
 ['qandi','قندی','۳ جان با هر هفت‌تیر، ۶٪ شتاب کمتر',420]
]
export const names=Object.fromEntries([...cast.map(([a,b])=>[a,b]),['adam','رهگذر'],['rasooli','رسولی']])
export const shop=[
['شتاب',150,5],['فرمان',140,5],['ترمز',100,5],['زره',200,5],['چسبندگی',130,5],['نور چشم',90,5],
['خاکی','شتر پایه',0,0x985732],['بادپا','۵ جان اضافه',750,0xd39859],['شبگرد','۱۰ جان اضافه',1400,0x473d3c],['سلطان','۲۰ جان اضافه',3200,0xe6cfac],
['زرشکی','زین سنتی',0,0x971f26],['فیروزه','۴٪ فرمان سریع‌تر',215,0x138794],['طلایی','۸٪ پاسخ سریع‌تر فرمان',380,0xe89c31],
['سم طبیعی','سم شتر',0,0x39271f],['سم فولادی','آسیب لبه از ۳ به ۱ جان',210,0x90979c],['سم برنجی','۶ واحد ترمز بیشتر',200,0xc5914d],
['ساده','تجهیزات',0],['تاج','افت سرعت کویر از ۸٪ به ۳٪',550],['کلاه','افت سرعت برف از ۸٪ به ۳٪',300],
 ...cast.map(([k,n,d,c])=>[n,d,c]),
 ['لباس اصلی','ظاهر اختصاصی سوار',0],['تیم حلی','پیراهن ورزشی زرشکی',240],['زمستونی','کاپشن آبی و شال',360],['بچگی کیا','ویژهٔ کیا',295],
 ['ریش‌دار','رسولی',0],['بدون ریش','رسولی',450],
 ['پای ساده','پای شتر',0],['ساق‌بند','۳ واحد شتاب بیشتر',275],['پابند بادپا','۲ متر بر ثانیه سرعت بیشتر',420]]
// Appearance IDs are appended so saved item IDs keep their meaning.
const looks=[
 ['rasool','موهای کنارزده','part'],['rasool','موی کوتاه و عینک تیره','short tint'],
 ['kia','موی کنارزده','part'],['kia','موی کوتاه با عینک','short glasses'],
 ['abbas','موی کوتاه','short'],['abbas','موی کنارزده با کلاه','part cap'],
 ['abtin','موهای بلندتر با هدفون','part long'],['abtin','موی کوتاه بدون هدفون','short noHeadphones'],
 ['moza','موی باز','long part'],['moza','موی بسته بدون عینک','bun'],['moza','موی باز با عینک آفتابی','long tint'],
 ['rahim','موهای بسته','bun'],['rahim','موهای بافته','braids'],
 ['khadem','موهای رو به بالا','quiff'],['khadem','موهای کنارزده','part'],
 ['goli','موی کوتاه','short'],['goli','موی کنارزده با عینک','part glasses'],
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
// Append items after legacy looks. Slot numbers remain stable across profile upgrades.
const extraSlots={}
function catalog(place,rows){
 return rows.map(row=>{
  const id=shop.push(row)-1
  extraSlots[id]=place
  return id
 })
}
const breeds=catalog(0,[['بلوچی','۱۲ جان اضافه',1720,0xb97546],['ترکمن','۱۵ جان اضافه',2150,0x6c4431],['دوکوهان','۲۵ جان اضافه',4100,0xad8253]])
const armor=catalog(8,[['بدون زره','بدون افزایش جان',0],['زره مسی','۸ جان اضافه',540,0xac643a],['زره شاهی','۱۶ جان اضافه',1180,0xd9aa4b]])
const cloth=catalog(9,[['بدون پارچه','زین ساده',0],['گلیم پشمی','۳٪ پاسخ سریع‌تر فرمان',175,0xbc4235],['مخمل','۵٪ پاسخ سریع‌تر فرمان',250,0x2c8485]])
const rings=catalog(10,[['بدون خلخال','پای ساده',0],['خلخال نقره','۳٪ آسیب کمتر از مانع و موتور',210,0xc5d7e7],['خلخال زرین','۵٪ آسیب کمتر از مانع و موتور',390,0xf6bd47]])
const wrap=catalog(11,[['بدون سربند','سر ساده',0],['سربند کتان','افت سرعت برف و کویر ۱ واحد درصد کمتر',175,0x1b9a9d],['سربند ابریشم','افت سرعت برف و کویر ۲ واحد درصد کمتر',245,0xc94b35]])
const paints=catalog(12,[['رنگ نژاد','رنگ اولیه',0],...['شنی','برفی','شبق','حنایی','مسی','خاکستری','کرم'].map((name,i)=>[name,'رنگ دائمی برای همهٔ نژادها',180,[0xe0ac65,0xfff6e1,0x35313b,0x9d442a,0xc97c40,0x979795,0xf2d29c][i]])])
const hooves=catalog(2,[['سم سبک','۱ متر بر ثانیه سرعت بیشتر',240,0xf2dc98],['سم چابک','۲ واحد شتاب بیشتر',180,0xb95d45]])
const headwear=catalog(3,[['تاج خورشید','افت سرعت کویر از ۸٪ به ۱٪',760],['کلاه پشمی','افت سرعت برف از ۸٪ به ۱٪',760]])
const pads=catalog(7,[['پابند کتانی','۲ واحد ترمز بیشتر',165]])
export const garagePages=[
 [['نژاد',[6,7,8,9,...breeds]],['رنگ',paints]],
 [['تیونینگ',[0,1,2,3,4,5]]],
 [['زین',[10,11,12]],['زره',armor],['پارچه',cloth],['سم',[13,14,15,...hooves]],['خلخال',rings],['پابند',[36,37,38,...pads]],['کلاه',[16,18,headwear[1]]],['تاج',[16,17,headwear[0]]],['سربند',wrap]]
]
export const accessoryGroups=['زین','سم','سرپوش']
export const slot=i=>extraSlots[i]??(lookOptions[i]?5:i<10?0:i<13?1:i<16?2:i<19?3:i<30?4:i<34?5:i<36?6:7)
export function upgrade(p){
 for(const [idx,v] of [6,10,13,16,19,30,34,36,armor[0],cloth[0],rings[0],wrap[0],paints[0]].entries()){
 p.equip[idx]??=v
 if(!p.owned.includes(v))p.owned.push(v)
 }
 if(!p.owned.includes(26))p.owned.push(26)
 if(!p.goliDefault){
  if(p.equip[4]===19)selectRider(p,26)
  p.goliDefault=true
 }
 return p
}
export function fresh(){return upgrade({best:0,last:0,money:0,levels:[0,0,0,0,0,0],owned:[6,10,13,16],equip:[6,10,13,16]})}
export function price(p,i){return i<6?p.levels[i]<5?shop[i][1]*[1,2,4,7,12][p.levels[i]]:Infinity:p.owned.includes(i)?0:shop[i][2]}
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
export function earn(p,s){p.last=Math.floor(s.score);p.best=Math.max(p.best,p.last);p.money+=Math.floor(s.d/5*(s.rider==='kia'?1.1:1))+Math.floor((p.last-Math.floor(s.d))/4)}
export function equipment(p,weather){
 const [breed,saddle,feet,hat,rider,,,legs,plate,rug,anklet,band]=p.equip
 const breedHP=[0,5,10,20,12,15,25][garagePages[0][0][1].indexOf(breed)]
 const hp=100+breedHP+8*armor.indexOf(plate)+(rider===21?8:0)
 const exposed=weather===2||weather===3
 const protectedHead=weather===2?18:17
 const loss=exposed?Math.max(0,(hat===protectedHead?.03:hat===headwear[weather===2?1:0]?.01:.08)-.01*wrap.indexOf(band)):0
 return {hp,loss,extraSpeed:(legs===38?2:0)+(feet===hooves[0]?1:0),
  extraAccel:(legs===37?3:0)+(feet===hooves[1]?2:0),extraBrake:(feet===15?6:0)+(legs===pads[0]?2:0),
  steering:(saddle===11?1.04:1)*(rider===26?1.08:rider===28?.96:1),
  response:(saddle===12?1.08:1)*[1,1.03,1.05][cloth.indexOf(rug)],
  damage:[1,.97,.95][rings.indexOf(anklet)]*(rider===28?.90:1)}
}
export function start(p,seed,weather=0){
 upgrade(p)
 const mixed=weather===4
 if(mixed)weather=seed%4
 const rider=cast[p.equip[4]-19][0],gear=equipment(p,weather),hp=gear.hp
 let s={weather,gear,mixed,nextWeather:650,weatherGear:mixed?[0,1,2,3].map(n=>equipment(p,n)):null,stored:[null,null],rider,baseHP:hp,saddle:p.equip[1],hat:p.equip[3],nextChest:1500,nextHeal:1000,
 gallop:0,stride:0,beam:0,lightOut:0,shots:0,repulsedUntil:0,forks:[],runnerGap:32,approach:0,timerMax:{},shot:0,shotSide:1,protection:0,warning:0,penalty:0,acquired:[],glasses:wearsGlasses(rider,p.equip[5]),feet:p.equip[2],legs:p.equip[7],edge:0,roomAt:0,sideIdx:0,bikes:[],tunnels:[],encounters:[],sceneIndex:0,seed,route:seed>>>0,lv:p.levels.slice(),model:p.equip[0],x:0,v:3.2,vx:0,d:0,hp,max:hp,gap:32,score:0,n:0,items:[],next:32,pick:47,side:64,bullets:0,hit:0,near:0,t:0,powers:Array(perks.length).fill(0),cool:0,mask:0,safe:1,lastSide:0}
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
 if(n<0||n%9!==2||s.forks.some(f=>d>=f.start&&d<f.end)||inTunnel(s,d)||gateAt(s,d))return null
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
export const obstacleScale={bin:1.28,speaker:1.27,drums:1.16,crates:1.18,tires:1.22,locker:1.12,cart:1.14,server:1.15}
export const obstacles={desk:1.43,locker:1.29,rubble:1.34,cart:1.36,books:1.16,roadblock:1.46,drums:1.29,planter:1.25,server:1.22,bench:1.49,trolley:1.39,barrier:1.4,crates:1.37,tires:1.32,
 bin:1.12,trash:.88,files:.93,papers:.78,phone:.69,laptop:.94,modem:.8,speaker:1.02,
 cola:.77,malt:.77,doogh:.77}
// Only the prop grows. Rider clearance stays constant.
for(const [kind,scale] of Object.entries(obstacleScale)){
 obstacles[kind]=.43+(obstacles[kind]-.43)*scale
}
const minor=new Set(['trash','files','papers','phone','laptop','modem','cola','malt','doogh'])
export const bikeDistance=(o,s)=>o.raceDistance??o.d-s.d
// Cameos use a separate sequence to leave obstacle placement and score replays unchanged.
const vignettes=['greeting','nap','laughter','code','fitness','bluetooth','volley']
function placeEncounter(s,left,right,index){
 const roll=(Math.imul(index+17,2654435761)^s.route)>>>0
 const d=8*Math.round((left+(right-left)*(.42+.16*((roll>>>8)&255)/255))/8)
 const outside=[1,4,8].includes(zone(s,d))
 if(index!==0&&((roll^(roll>>>16))&255)>(outside?185:49))return
 const key=(s.route+s.sceneIndex++*(s.route%2?2:3))%vignettes.length
 s.encounters.push({kind:'encounter',id:-index-1,d,x:roll&256?-7.35:7.35,scene:vignettes[key]})
}
const bystanders=roadside.filter(k=>k!=='goli')
// Adapt before the mouth and recover after leaving, without a discontinuity at either portal.
export function tunnelShade(s,d=s.d){
 const tube=s.tunnels.find(o=>d>=o.start-12&&d<=o.end+12)
 if(!tube)return 0
 const u=clamp((Math.min(d-tube.start,tube.end-d)+12)/66,0,1)
 return u*u*(3-2*u)
}
export function shelter(s){
 const f=s.forks.find(o=>o.choice&&o.choice!==o.bridge&&s.d>=o.start&&s.d<o.end)
 return f?clamp((Math.min(s.d-f.start,f.end-s.d)-47)/20,0,1):0
}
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
  o.boost=Math.min(54-s.v,(o.boost||0)+dt*42)
  o.raceDistance=last+dt*o.boost
  o.bikeX=side*3.15
 }
 // Ease onto the shoulder whenever the route needs this lane or a barrier occupies it.
 const laneId=side<0?0:2
 const clearance=s.items.reduce((min,item)=>{
  if(item.safe!==laneId&&!(item.wave&&Math.sign(item.x)===side))return min
  return Math.min(min,Math.abs(item.d-s.d-o.raceDistance))
 },Infinity)
 const split=s.forks.find(f=>s.d>=f.start-38&&s.d<f.end+20)
 const yieldAmount=split?clamp(Math.min(s.d-split.start+38,split.end+20-s.d)/12,0,1):clamp((14-clearance)/9,0,1)
 o.bikeX=side*Math.max(Math.abs(o.bikeX),3+(split?4.1:2.06)*yieldAmount)
 const near=Math.abs(o.raceDistance)<2.15&&Math.abs(o.bikeX-s.x)<1.06
 if(near&&!o.contact&&!s.cool){
  if(b[8]||s.protection){
   emit('block',o)
  }else{
   const damage=Math.ceil((12+.32*s.v)*s.gear.damage*(1-.07*s.lv[3])*(b[1]?.93:1))
   const lost=Math.min(s.hp,damage)
   s.hp-=lost;s.v*=.85;s.cool=b[17]?1.5:.85
   emit('crash',lost,o)
   if(!s.hp){if(b[4]){b[4]=0;s.hp=25;emit('revive')}else s.end='wreck'}
  }
 }
 o.contact=near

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
  const long=((s.route>>>5)+Math.floor(i/4))%3===0
  const end=start+(long?640:240)+40*((s.route+i)%3)
  s.tunnels.push({start,end})
  s.side=end+52
 }else {
  if(i%4===0&&k!=='red105'){
   const risk=((s.route>>>((i/4)%31))&1)?1:-1
   const start=left+76,end=start+320
   // Difficulty rotates independently from the physical side of the bridge.
   const bridge=(((s.route>>>6)+Math.floor(i/4))%2)?-risk:risk
   s.forks.push({start,end,risk,bridge})
   for(const bike of s.bikes){
    if(!bike.sprint&&bike.d+bike.length>start-54)bike.length=Math.max(140,start-bike.d-54)
   }
   placeEncounter(s,left,start,i)
   s.side=end+52
  }else placeEncounter(s,left,s.side,i)
 }
 }
 while(s.next<s.d+240){
 const d=s.next,stage=Math.min(1,d/1400),prior=s.safe
 const fork=s.forks.find(f=>d>=f.start-24&&d<f.end+25)
 if(fork){
  const {start,risk,end}=fork
  // Both carriageways have two 3.15 m lanes. Switch the clear lane only after
  // giving even the slowest steering setup time to move at maximum speed.
  const safe=1-risk
  const kinds=['bin','desk','tires','barrier','bench','roadblock','cart','crates','locker','speaker','server','drums']
  const first=(s.route>>>4)&1,shift=(s.route+start)%kinds.length
  // Pairs and triples stay in one lane. Keep at least 17.5 metres between
  // different blocked lanes so the player can steer across even at 32 m/s.
  for(let n=0;n<12;n++){
   const outside=(first+n+Math.floor(n/4))%2
   const x=risk*(outside?4.72:1.58),d=start+28+23*n
   const kind=kinds[(n+shift)%kinds.length]
   const props={fork:true,angle:0,safe,branch:risk,wide:!!wideModels[kind]}
   add(kind,d,x,props)
   add(kinds[(n+shift+5)%kinds.length],d+5.3,x,{...props,wide:false})
   if(n===6)add('gun',d+1.3,risk*(outside?1.58:4.72),{fork:true,safe,branch:risk})
  }
  for(const [j,k] of ['papers','trash','files'].entries()){
   add(k,start+76+83*j,-risk*(j===1?4.72:1.58),{fork:true,angle:0,safe,branch:-risk})
  }
  const pedestrianSide=((s.route+start)>>>3)&1?risk:-risk
  const pedestrian=(side,dist)=>add('man',start+dist,side*1.58,{fork:true,safe,branch:side})
  pedestrian(pedestrianSide,115)
  if(((s.route+start)>>>5)%3===0)pedestrian(-pedestrianSide,223)
  s.safe=1;s.next=end+25
  continue
 }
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
 const walk=d>=s.lastSide+200&&rand(s)<.14&&!s.items.some(o=>Math.abs(o.x)>4.5&&Math.abs(o.d-d)<48)
 if(walk){add('man',d,lane(others[0]),{safe:s.safe,wave:d});s.lastSide=d}
 else block(others[0],0)
 const shift=rand(s)<.46+stage*.49?4+rand(s)*4:0
 if(shift)block(others[1],shift)
 // Leave at least 19 m after a pair, enough to shift a lane even at full boost.
 const gap=Math.max(19+shift,27-stage*9+4*rand(s))
 if(s.pick<d+gap*.5){
 const at=d+shift+2.4
 add('gun',at,lane(s.safe))
 s.pick=at+260+rand(s)*125
 }
 s.next+=gap
 }
 if(s.encounters.length&&s.encounters[0].d<s.d-20)s.encounters=s.encounters.filter(o=>o.d>s.d-20)
 if(s.forks[0]?.end<s.d-24)s.forks.shift()
 if(s.tunnels[0]?.end<s.d-24)s.tunnels.shift()
 s.bikes=s.bikes.filter(o=>o.sprint?o.raceDistance<145:o.d+o.length+150>s.d)
 s.items=s.items.filter(o=>o.d>s.d-42)
}
export const active=s=>s.powers.map((v,i)=>v?i:-1).filter(i=>i!=null&&i>=0)
// Reserve the previous indices for saved runs. Draw a tier, then a unique card in that tier.
export const tiers=[
 ['معمولی','#89e2bd',55,[2,7,9,18,26]],
 ['کمیاب','#6dc9ff',28,[0,5,11,13,20,22]],
 ['حماسی','#d1a0ff',10,[1,3,12,16,17,23]],
 ['افسانه‌ای','#ffc758',2,[4,8,24]]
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
 if(!tier(i)||(s.score<7000&&tier(i)===tiers[3])||(s.score<5000&&tier(i)===tiers[2]))return false
 if(s.hp>=s.max&&[2,3,4,14,19,23,26].includes(i))return false
 if(i===3&&s.max>=s.baseHP+80)return false
 if(s.powers[i]&&!(i in extended)&&!(i===3&&s.max<s.baseHP+80))return false
 if(s.stored.includes(i))return false
 return true
 })
}
function roll(s,a){return a.splice(Math.floor(rand(s)*a.length),1)[0]}
const oneShot=[2,18,19,26]
const extended={5:7,16:8,20:12}
const specialDuration={8:5,12:10}
export function activate(s,index){
 const id=s.stored[index]
 if(s.end||s.cards||!specialDuration[id])return false
 s.stored[index]=null
 s.powers[id]=s.timerMax[id]=specialDuration[id]
 return true
}
const regular=s=>active(s).filter(i=>!specialDuration[i])
export function perkChange(s,i){
 const slot=i===14?0:i
 if(specialDuration[i])return {type:'store',index:s.stored.indexOf(null)}
 if(oneShot.includes(i))return {type:'instant'}
 if(s.powers[slot])return {type:'upgrade'}
 const old=s.acquired.find(id=>s.powers[id])??regular(s)[0]
 return regular(s).length>=5?{type:'replace',old}:{type:'new'}
}
export function choose(s,k){
 if(!s.cards||!Number.isInteger(k)||k<0||k>2)throw Error('choice')
 let i=s.cards[k];s.cards=null
 const change=perkChange(s,i)
 if(change.type==='store'){
  s.stored[change.index]=i
  return [i]
 }
 if(change.type==='replace'){
  s.powers[change.old]=0
  if(change.old===3){s.max=s.baseHP;s.hp=Math.min(s.hp,s.max)}
 }
 if(change.type==='new'||change.type==='replace'){
  s.acquired=s.acquired.filter(id=>s.powers[id])
  s.acquired.push(i===14?0:i)
 }
 if(i===26){s.warning=s.penalty=0;s.hp=Math.min(s.max,s.hp+5)}
 if(change.type==='upgrade'&&extended[i]){
  s.powers[i]=Math.min(extended[i]*3,s.powers[i]+extended[i])
  s.timerMax[i]=s.powers[i]
  return [i]
 }
 if(i===0||i===14)s.powers[0]=s.timerMax[0]=30
 if(i===3)s.max=Math.min(s.baseHP+80,s.max+10)
 if([2,3,14,19].includes(i))s.hp=Math.min(s.max,s.hp+({2:25,3:10,14:15,19:20})[i])
 if(i===18||i===19)s.score+=i===18?120:60
 if(!oneShot.includes(i)&&i!==0&&i!==14)s.powers[i]=extended[i]||-1
 if(s.rider==='khadem'&&Object.hasOwn(extended,i))s.powers[i]*=1.12
 if(extended[i])s.timerMax[i]=s.powers[i]
 return [i]
}
export const speedCap=32
export function paceAt(distance){
 const progress=clamp(distance/1600,0,1)
 return 1-(1-progress)**2
}
export function step(s,m,emit=()=>{}){
 if(s.end||s.cards)return
 if(s.mixed&&s.d>=s.nextWeather){
  s.nextWeather+=650
  s.weather=(s.weather+((s.route&16)?3:1))%4
  s.gear=s.weatherGear[s.weather]
  emit('weather',s.weather)
 }
 let b=s.powers,L=s.lv,gear=s.gear,dt=(b[16]?.58:1)/60
 s.t++
 for(const key of ['warning','penalty','protection'])s[key]=Math.max(0,s[key]-dt-1e-12)
 if(s.shot>0){
  s.shot--
  if(s.shot===52){
   s.gap=Math.min(43,s.gap+16)
   s.shots++
   const tunnel=s.tunnels.find(o=>s.d>=o.start&&s.d<o.end)
   if(tunnel)s.repulsedUntil=tunnel.end
   if(b[24])s.protection=7
   emit('shot')
  }
 }
 for(const i of [0,5,8,12,16,20])b[i]=Math.max(0,b[i]-(i===0||specialDuration[i]?1/60:dt)-1e-12)
 s.cool=Math.max(0,s.cool-dt)
 const pace=paceAt(s.d)
 const dj=s.rider==='abtin'&&s.items.some(o=>o.kind==='abtin'&&Math.abs(o.d-s.d)<85)
 const extra=gear.extraSpeed+(dj?2:0)+(b[5]?4:0)
 let top=Math.min(speedCap,12+17*pace+extra)*(1-gear.loss)
 if(s.warning)top*=.83
 const target=m&2?1.35:m&1?top:3.2+1.2*pace
 const ramp=.34+.18*pace+.48*clamp((s.v-4)/18,0,1)
 s.v+=clamp(target-s.v,-dt*(m&2?23+L[2]*3+gear.extraBrake:6),dt*ramp*(s.rider==='rahim'?1.10:1)*(s.rider==='qandi'?.94:1)*(10+gear.extraAccel+L[0]*1.6+(b[5]?9:0)+(b[9]?7:0)))
 s.v=Math.min(speedCap,s.v)
 const running=s.v*3.6>95
 s.gallop=clamp(s.gallop+dt*(running?2.45:-3.15),0,1)
 s.stride+=s.v*dt*(.976-.42*s.gallop)
 let steer=((m&8?1:0)-(m&4?1:0))*(9+L[1]*.6)*(b[7]?1.15:1)*gear.steering
 if(s.penalty)steer*=.84
 s.vx+=(steer-s.vx)*dt*(steer?(14+L[4]*1.2+(b[10]?9:0))*gear.response:11)
 let old=s.d,move=s.v*dt;s.d+=move
 // Bit 16 records free steering in the same input stream used by score replay.
 const freeSteer=Boolean(m&16)
 if(!steer&&Math.abs(s.vx)<.035)s.vx=0
 const bendDrift=freeSteer ? .76*(bend(s.d,s.route)-bend(old,s.route))*0.36 : 0
 const nx=s.x+s.vx*dt-bendDrift
 const split=s.forks.find(f=>s.d>=f.start&&s.d<f.end)
 const limit=bound+(split?1.52*clamp((split.end-s.d)/16,0,1):0)
 s.x=clamp(nx,-limit,limit)
 // The narrowing shoulder at the merge isn't a player collision.
 if(Math.abs(nx)>limit&&Math.sign(nx)*(s.vx*dt-bendDrift)>0){
 const sign=Math.sign(nx)
 if(s.edge!==sign){
 s.vx=freeSteer?0:-sign*5;s.edge=sign;s.x=sign*(freeSteer?limit:limit-.055)
 if(!b[8]&&!s.protection&&!s.cool){
 const loss=Math.min(s.hp,s.feet===14?1:3);s.hp=Math.max(0,s.hp-loss);emit('wall',loss)
 if(!s.hp){if(b[4]){b[4]=0;s.hp=25;emit('revive')}else{s.end='wreck';return}}
 }
 }
 }else if(Math.abs(s.x)<limit-.38||(!freeSteer&&steer*s.edge<=0))s.edge=0
 s.score+=move*(b[12]?2:1)*(s.weather===2||s.weather===3?1.06:1)
 s.mask=m
 for(const f of s.forks){
  if(s.d>=f.start&&s.d<f.end){
   f.choice??=Math.abs(s.x)<.25?-f.risk:Math.sign(s.x)
   const edge=.61*clamp(Math.min(s.d-f.start,f.end-s.d)/6,0,1)
   if(s.x*f.choice<edge){s.vx=0;s.x=f.choice*edge}
  }else if(old<f.end&&s.d>=f.end&&f.choice===f.risk){
   s.score+=160;emit('forkBonus',160)
  }
 }
 const inside=inTunnel(s)
 if(s.tunnel&&!inside)s.lightOut=s.t+60
 if(s.lightOut&&s.t>=s.lightOut){s.lightOut=0;s.beam=0;emit('beamOff')}
 s.tunnel=inside
 const nextTunnel=s.tunnels.find(t=>t.end>s.d)
 const distance=nextTunnel?nextTunnel.start-s.d:Infinity
 s.approach=clamp(1-distance/178,0,1)
 let pursuit=(2.85+22.7*pace)*(s.rider==='mehrshad'?.97:1)
 if(s.approach>0){
  const closing=Math.min(8,Math.max(2,s.v*.39),Math.max(0,s.gap-4.8)*.58)*s.approach
  const pressure=s.tunnel&&s.gap>2.4?.095:0
  pursuit=s.v+closing+pressure
 }
 if(s.warning)pursuit=Math.min(pursuit*.83,s.v)
 pursuit=Math.min(s.d<s.repulsedUntil?s.v:39,pursuit)
 if(s.shot>52)pursuit=0
 s.gap=Math.min(s.gap>32?43:32,s.gap+(s.v-pursuit)*dt*(s.v>pursuit?.18:.86))
 s.runnerGap+=clamp(s.gap-s.runnerGap,-dt*16,dt*19)
 if(s.gap<=0){s.end='caught';return}
 for(const bike of s.bikes){race(s,bike,dt,emit);if(s.end)return}
 for(let o of s.items){
 if(o.done||o.d<old||o.d>s.d)continue
 o.done=true
 if(o.branch&&split?.choice!==o.branch)continue
 let dx=Math.abs(o.x-s.x),k=o.kind
 if(k==='gun'){
 if(dx<=(b[20]?1.26:.40)){s.bullets++;if(s.rider==='qandi')s.hp=Math.min(s.max,s.hp+3);o.hide=true;emit(k,o)}
 }else if(roadside.includes(k)||gateName(k)!=null){
 if(k==='qandi'||k==='mashhadi'){
  const duration=b[22]?3:k==='qandi'?5:6
  s.timerMax[k]=duration
  if(k==='qandi')s.warning=duration
  else s.penalty=duration
 }
 emit(k,o)
 }
 else if(k==='man'){
 if(dx>=.78&&dx<1.56){let points=(b[11]?60:30)+(s.rider==='moza'?6:0);s.score+=points;s.near++
 if(b[23])s.hp=Math.min(s.max,s.hp+2)
 if(b[25])s.gap=Math.min(43,s.gap+4)
 emit('near',points,o)}
 else if(dx<.78){s.score+=10;s.hit++;s.v*=.89;o.struck=s.x>o.x?1:-1;o.hitFrame=s.t;emit('hit',o)}
 }else if(dx<(o.wide?laneWidth/2+.43:obstacles[k])&&!s.cool){
 if(b[8]||s.protection||b[0]){if(!b[8]&&!s.protection)b[0]=0;emit('block',o);continue}
 const small=minor.has(k)
 let damage=Math.ceil((small?.32:1)*s.gear.damage*(9+s.v*1.63)*(1-.4*dx/(o.wide?2.03:1.53))*(k==='locker'?1.17:1)*(1-.07*L[3])*(b[1]?.93:1))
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
 s.chestHeal=0
 if(s.score>=s.nextHeal){
  s.nextHeal+=1000
  s.chestHeal=Math.min(5,s.max-s.hp)
  s.hp+=s.chestHeal
  if(s.chestHeal&&s.score<s.nextChest)emit('heal',s.chestHeal)
 }
 const perSecond=s.v*(b[12]?2:1)*(s.weather>=2?1.06:1)*(dt*60)
 if(s.kiaAt!==s.nextChest&&s.score+perSecond>=s.nextChest){
  s.kiaAt=s.nextChest;emit('kiaSoon')
 }
 if(s.score>=s.nextChest){
  s.nextChest+=1500
  const choices=pool(s)
  s.cards=Array.from({length:3},()=>drawPerk(s,choices))
 }
 fill(s)
}
