import {fabric,T,pi,sin,cos,mesh,egg,box,add,rod,line,loft,group,fuse,glow,shadow,paint,skinGeom,cache,sign,tag,brass,dark,basic,plane} from './kit.js'
import {heads,hash} from './design.js'
import {garagePages,shop,cast,clamp,lookOptions} from './core.js'
const refs=['rasool','kia','kid','abbas','moza','rahim','khadem','goli','mehrshad','abtin','qandi','mashhadi','rasooli','shaved']
const outfits=[0x178bac,0xbbb9b9,0x515138,0x111922,0x492c35,0x1f3454,0x181b21,0x0c756c,0xe6d2a6,0xe23436,0xcd762f,0x42556a,0x326661,0x326661]
const ink=0x151416,leather=0x49291c
const facePaint=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
const bump=(x,y,w,h)=>Math.exp(-(x*x/w/w+y*y/h/h))
function face(key,low=false){
 let k=refs.indexOf(key)
 if(k<0)k=1
 if(cache['vis'+k+low])return cache['vis'+k+low]
 // Full ellipsoidal skull with a shaped chin, zygoma, sockets, nose, brows and lips.
 const geo=skinGeom(low?17:68,low?30:120,(u,v,i,j)=>{
 if(low){i*=4;j*=4}
 const a=(u-.5)*pi*1.5,x=sin(a),q=v*2-1,front=Math.max(0,cos(a))
 const w=.111*(1-.28*Math.abs(q)**3-.34*Math.max(0,(Math.abs(q)-.83)/.17)**2)
 const y=-q*.151,bridge=bump(x,q-.17,.144,.25),tip=bump(x,q-.33,.209,.091)
 let z=.119*cos(a)*(1-.29*q*q)+front*(.029*bridge+.025*tip+.011*bump(x,q-.58,.34,.11)+.018*bump(x,q-.84,.44,.17)-.009*bump(Math.abs(x)-.39,q,.25,.14)+.009*bump(Math.abs(x)-.43,q+.13,.32,.095))
 let index=((k*69+j)*81+clamp(i-20,0,80))*3
 let wgt=clamp((front-.17)*2.9,0,1)*clamp((q+.77)*7,0,1)*clamp((1-q)*12,0,1)
 const skin=[187,130,95],rgb=skin.map((base,l)=>Math.pow(((heads[index+l]??base)*wgt+base*(1-wgt))/255,2.1))
 return [x*w,y,z,...rgb]
 })
 if(!low)geo.userData.lod=face(key,true)
 return cache['vis'+k+low]=geo
}
function head(p,key,style){
 const look=lookOptions[style]
 const has=feature=>look?.details.includes(feature)
 const g=group(p,0,.764,.032),skin=0xb8805d,old=['qandi','mashhadi'].includes(key),hair=old?0x7c7870:0x17141a
 mesh(g,face(key),facePaint,0,0,0,1,1,1)
 egg(g,skin,0,-.004,-.042,.105,.141,.104)
 for(let i of [-1,1])egg(g,skin,.111*i,-.03,-.007,.021,.042,.028)
 egg(g,hair,0,.029,-.075,.117,.14,.099)
 if(key==='moza'){
  for(const side of (!look||has('tint'))?[-1,1]:[]){
   const lens=egg(g,0x12161a,side*.046,.003,.119,.040,.024,.014)
   lens.rotation.y=side*.19
   rod(g,ink,[side*.079,.015,.118],[side*.114,.002,-.046],.005)
  }
  if(!look||has('tint'))rod(g,ink,[-.021,.009,.129],[.021,.009,.129],.005)
  for(let i=-6;i<=6;i++)egg(g,0x352622,.013*i,-.102+.0012*i*i,.083,.018,.036,.023)
 }
 const short=has('short')||!look&&(key==='abtin'||key==='kid'||old)
 if(has('bun')||(key==='moza'&&!look))egg(g,hair,0,.09,-.156,.053,.059,.055)
 egg(g,hair,0,.104,-.022,.124,short?.056:.078,.14)
 for(let i=0;i<(short?6:13);i++){
 const x=i/(short?5:12)*.204-.102
 const curl=key==="moza"
 egg(g,hair,x,.113+.035*cos(x*15)-.01*i% .012,.038,.037,short?.023:curl?.024:.034,.068).rotation.z=short?0:-.55
 }
 if(has('long')||(key==='rahim'&&!look))for(let j=0;j<22;j++)egg(g,ink,.115*sin(j*.29),-.045,-.069+.082*cos(j*.29),.024,.182,.035).rotation.z=.14*sin(j*.29)
 if(has('braids'))for(const side of [-1,1])for(let j=0;j<12;j++){
  egg(g,hair,side*(.095+.004*sin(j*1.8)),.034-j*.018,-.091,.022,.023,.024)
 }
 if(has('part'))for(let j=0;j<7;j++)egg(g,hair,-.076+j*.024,.114+j*.003,.061-j*.004,.03,.033,.053).rotation.z=-.57
 if(has('quiff'))egg(g,hair,-.023,.177,.041,.092,.040,.071).rotation.z=.14
 if(has('cap')){
  egg(g,0x303b37,0,.147,-.013,.126,.054,.131)
  egg(g,0x303b37,0,.12,.105,.10,.012,.082)
 }
 if(has('topGlasses'))for(const side of [-1,1]){
  egg(g,ink,side*.048,.157,.068,.046,.019,.022)
  rod(g,ink,[side*.084,.155,.063],[side*.107,.131,-.046],.005)
 }
 if(has('tint')&&key!=='moza')for(const side of [-1,1]){
  egg(g,0x172222,side*.048,.003,.127,.043,.026,.013)
 }
 if(!has('noGlasses')&&(has('glasses')||['rasool','qandi','rasooli','shaved'].includes(key))){
 for(let i of [-1,1]){
 line(g,ink,.004,[i*.015,.02,.132],[i*.083,.022,.095],[i*.081,-.025,.096],[i*.023,-.025,.131],[i*.015,.02,.132])
 rod(g,ink,[i*.083,.02,.094],[i*.115,.004,-.027],.004)
 }
 rod(g,ink,[-.016,.004,.133],[.016,.004,.133],.005)
 }
 if(key==='abtin'&&!has('noHeadphones')){
 line(g,ink,.014,[-.133,.001,0],[-.115,.14,0],[0,.192,0],[.115,.14,0],[.133,0,0])
 for(let i of [-1,1]){egg(g,ink,i*.137,-.017,0,.031,.063,.049);egg(g,brass,i*.163,-.017,0,.01,.039,.034)}
 }
 fuse(g);return g
}
const shirt=(key,style)=>style===31?0x96252f:style===32?0x1e4270:outfits[refs.indexOf(key)]||0x736552
function displayProp(fore,k){
 const g=group(fore,0,-.31,.04)
 if(k==='abbas'){
  rod(g,0xf6eee0,[0,-.13,0],[0,.12,0],.067,.057)
  rod(g,0x2764b4,[0,-.06,0],[0,.04,0],.069)
  rod(g,0x3156a2,[0,.12,0],[0,.16,0],.038)
  tag(g,'آبعلی',0,0,.073,.13,.06,'#23539a','#ffffff',50)
 }else if(k==='mehrshad'){
  egg(g,0xf5df68,0,-.118,0,.145,.145,.145)
  for(let i=-1;i<2;i++)egg(g,0x2671af,0,-.118+i*.08,0,.147-.023*Math.abs(i),.023,.147-.023*Math.abs(i))
 }else if(k==='kia'||k==='kid'){
  box(g,0x713e22,0,-.05,0,.32,.2,.2)
  for(const j of [-1,1])box(g,brass,j*.105,-.05,0,.03,.216,.215)
  box(g,brass,0,-.047,.11,.059,.06,.02)
 }else if(k==='rahim'){
  box(g,0x212428,0,0,0,.235,.098,.102)
  for(let j of [-1,1])egg(g,j<0?0x55b7ce:0xc53e46,j*.073,.05,0,.023,.017,.023)
 }else if(k==='goli'){
  egg(g,0x183b34,0,-.14,0,.177,.185,.18)
  egg(g,0x202731,0,-.15,.065,.183,.095,.154)
  box(g,brass,0,-.04,0,.034,.19,.315)
 }else if(['qandi','mashhadi','khadem','rasool'].includes(k)){
  const small=k==='khadem'||k==='rasool'
  const width=small?.134:.27,height=small?.236:.34
  box(g,0x492f26,0,0,0,width,height,.035)
  tag(g,({qandi:'انضباط',mashhadi:'حضور',khadem:'VPN',rasool:'105'})[k],0,0,.02,width*.92,height*.92,small?'#153948':'#e8d8a6',small?'#79f2ce':'#5d2a21',55)
 }
 return g
}
export function human(p,k,style=30,pose='stand'){
 const key=style===33?'kid':k==='rasooli'&&style===35?'shaved':k
 const sit=pose==='seat',ride=pose==='ride',scale=key==='kid'?.77:key==='goli'?.89:1
 const g=group(p),torso=group(g,0,ride?0:sit?.53:.938),coat=k==='rasooli'?0x202c46:shirt(key,style),trousers=key==='mehrshad'?0xccaa68:k==='rasooli'?0x456082:key==='kia'?0x88abc7:0x313844,skin=0xba7c55
 const limbs=[],jersey=fabric(new T.Color(coat).multiplyScalar(1.55).getHex(),1),jeans=fabric(new T.Color(trousers).multiplyScalar(2.2).getHex(),2)
 const heavy=k==='qandi'||k==='mashhadi',bully=k==='rasooli',broad=bully?1.24:heavy?1.25:k==='rahim'?1.05:k==='mehrshad'?.89:1
 g.scale.setScalar(scale*(bully?1.24:ride?1.11:1))
 torso.scale.set(broad,heavy?.98:1,heavy?1.33:bully?1.18:1)
 if(heavy)egg(torso,jersey,0,.19,.046,.235,.219,.158)
 if(bully)egg(torso,jersey,0,.372,0,.256,.185,.161)
 loft(torso,jersey,[[-.07,.173,.117],[-.04,.205,.139],[.015,.211,.14],[.042,.204,.135],[.069,.216,.145],[.12,.197,.128],[.15,.205,.129],[.34,.236,.149],[.425,.257,.14],[.487,.242,.132],[.52,.189,.116],[.563,.097,.09],[.56,0,0]])
 egg(torso,jeans,0,-.018,.003,.208,.092,.128)
 rod(torso,coat,[0,.538,0],[0,.575,0],.114,.103)
 if(key==='qandi'||key==='mashhadi'||key==='mehrshad'){
  for(let j of [-1,1])line(torso,0xbab097,.011,[.072*j,.578,.058],[.123*j,.52,.103],[.013*j,.466,.144])
  for(let i=1;i<=5;i++)egg(torso,0xc8c2b3,0,.09*i,.148,.008,.008,.006)
 }else if(key==='rasool'||key==='khadem'||key==='moza'){
  for(let j of [-1,1])line(torso,0xbba787,.005,[.052*j,.539,.086],[.057*j,.492,.14],[.041*j,.348,.16])
  line(torso,coat,.007,[-.161,.088,.108],[-.097,.208,.137],[.097,.208,.137],[.161,.088,.108])
 }
 rod(torso,skin,[0,.53,0],[0,.68,.023],.081,.073)
 const h=head(torso,key,style)
 h.scale.set(1.12/broad,1.085,1.1/torso.scale.z)
 if(heavy)h.scale.x*=1.14
 const breath=[],jaw=bully?egg(h,0x321315,0,-.088,.118,.036,.011,.01):null
 if(bully){
 for(let n=0;n<6;n++)breath.push(glow(h,0x99f51b,0,0,0,.29,.19,.35))
 if(key!=='shaved'){
 for(let j=-5;j<=5;j++)egg(h,0x382926,j*.013,-.133+.0018*j*j,.082-.00085*j*j,.017,.024,.023)
 }
 }
 if(key==='moza'){rod(torso,coat,[0,.506,0],[0,.616,0],.112,.105);rod(torso,0x9c9293,[0,.404,.155],[0,.593,.109],.004)}
 if(['khadem','rasool'].includes(key))egg(torso,coat,0,.47,-.115,.176,.104,.079)
 if(style===32){egg(torso,0xbfa97a,0,.545,0,.15,.067,.155);box(torso,0xccac70,-.079,.407,.145,.081,.26,.034)}
 if(k==='rasooli')for(let j=0;j<5;j++){
 egg(torso,0xa0a8b7,0,.1+j*.088,.152,.014,.014,.008)
 }
 if(ride){
 const pack=group(torso,0,.295,-.141)
 for(let i of [-1,1])line(pack,leather,.023,[i*.124,-.19,.023],[i*.15,.223,.049],[i*.152,.224,.216],[i*.161,.1,.253],[i*.18,-.1,.221])
 const pc=style===31?0xb22228:style===32?0x243649:0x533726
 egg(pack,pc,0,0,-.04,.192,.252,.123)
 box(pack,fabric(style===30?0xffffff:pc,3),0,-.037,-.126,.3,.24,.078)
 box(pack,leather,0,.071,-.17,.308,.057,.014)
 for(let i of [-1,1]){box(pack,0x8e5731,i*.095,-.02,-.172,.031,.25,.019);box(pack,brass,i*.095,-.021,-.185,.04,.033,.009)}
 tag(pack,style===31?'۷':'۱۰۵',0,.149,-.146,.142,.061,'#38251b','#ebce8e',83).rotation.y=pi
 fuse(pack)
 }
 for(let j of [-1,1]){
 const leg=group(ride?g:torso,j*.118,0,0),shin=group(leg,0,-.435,0)
 rod(leg,jeans,[0,.035,0],[0,-.45,0],.116,.086)
 egg(leg,trousers,0,-.417,0,.092,.096,.09)
 rod(shin,jeans,[0,0,0],[0,-.43,0],.087,.063)
 egg(shin,0x16161a,0,-.427,.05,.082,.072,.145)
 egg(shin,0xada295,0,-.482,.05,.084,.02,.145)
 if(ride||sit){leg.rotation.order='ZXY';leg.rotation.x=ride?-.78:-1.51;leg.rotation.z=j*(ride?1.03:.14);shin.rotation.x=ride?.96:1.51;shin.rotation.z=ride?-j*.94:0}
 const arm=group(torso,j*.234,.443,0),fore=group(arm,0,-.297,0)
 egg(arm,coat,0,0,0,.092,.099,.112)
 rod(arm,jersey,[0,0,0],[0,-.302,0],.093,.069)
 egg(arm,coat,0,-.284,0,.074,.083,.074)
 rod(fore,bully?skin:jersey,[0,0,0],[0,-.251,0],.071,.052)
 rod(fore,coat,[0,bully?-.039:-.208,0],[0,bully?-.078:-.249,0],.072,.063)
 if(bully){
  rod(fore,0x33476b,[0,-.025,0],[0,-.086,0],.084,.08)
  rod(fore,0x526486,[0,-.072,0],[0,-.081,0],.081)
  line(leg,0x94a6ac,.004,[j*.108,0,0],[j*.094,-.23,0],[j*.083,-.42,0])
 }
 if(j===-1&&key!=='kid'){rod(fore,ink,[0,-.241,0],[0,-.263,0],.058);egg(fore,brass,-.057,-.249,.007,.008,.019,.019)}
 egg(fore,skin,0,-.282,0,.052,.078,.053)
 egg(fore,skin,-j*.037,-.274,.031,.024,.041,.026)
 arm.rotation.z=j*(bully?.25:.095);fore.rotation.x=-.24
 if(ride||sit||key==='abtin'||k==='rasooli'){arm.rotation.x=-.65;fore.rotation.x=-.96;fore.rotation.z=-j*.22}
 if(k==='rasooli'&&!ride){
 const badge=fore.userData.badge=group(fore,j*.05,-.369,.008)
 badge.rotation.x=1.55;badge.scale.set(1.05,1.17,1)
 box(badge,0x292043,0,0,0,.285,.225,.038)
 const emblem=j===1?(cache.premiereTile??=basic(0xffffff,{map:paint((c,w,h)=>{
  c.fillStyle='#10103b';c.fillRect(0,0,w,h)
  c.strokeStyle='#817bff';c.lineWidth=9;c.strokeRect(6,6,w-12,h-12)
  c.font='bold 158px Arial, sans-serif';c.fillStyle='#b8b9ff';c.textAlign='center';c.direction='ltr'
  c.fillText('Pr',w/2,185)
 },256,256)})):sign('php','#405692','#ffffff',86)
 if(j===1)badge.scale.setScalar(1.36)
 for(const side of [-1,1])mesh(badge,plane,emblem,0,0,.022*side,.284,j===1?.284:.218,1).rotation.y=side<0?pi:0
 }
 if(key==='moza'&&j===1&&!ride){
 arm.rotation.x=-.83;fore.rotation.x=-1.69;fore.rotation.z=-.66
 rod(fore,0xffeed1,[0,-.276,.036],[.12,-.28,.03],.008);egg(fore,0xff5721,.12,-.28,.03,.009,.009,.009)
 }
 if((key==='khadem'||key==='mehrshad')&&j===-1&&!ride){fore.rotation.x=-1.98;box(fore,0x1e2931,0,-.32,.055,.112,.201,.024);box(fore,0x72d4d1,0,-.32,.07,.092,.175,.008)}
 if(key==='goli'&&!ride&&j===1){line(fore,0x2e5534,.012,[0,-.29,.04],[.01,-.48,.024],[.04,-.288,.035])}
 for(let n of [arm,fore,leg,shin])fuse(n)
 const prop=pose==='display'&&j===1?displayProp(fore,key):null
 limbs.push({leg,shin,arm,fore,j,prop})
 }
 fuse(torso)
 return {g,torso,h,limbs,animate(t,run=0,react=0){
 h.rotation.y=.19*sin(t*1.9)+react*.28;h.rotation.x=.053*sin(t*3)+(key==='rahim'?.26:0)
 if(key==='abtin'){torso.rotation.z=.074*sin(t*6);h.rotation.x=.18*sin(t*12)}
 torso.position.y=(ride?0:sit?.53:.938)+.008*sin(t*3)+run*.079*Math.abs(sin(t*11))
 for(let {leg,shin,arm,fore,j,prop} of limbs){
 if(bully){
 const talk=react>.02
 jaw.scale.y=talk?.012+.018*Math.abs(sin(t*17)):.002
 for(const [i,f] of breath.entries()){
 const a=(t*1.4+i/6)%1
 f.position.set(.06*sin(a*5)+.05*a,-.07+.22*a*a,.16+a*.64)
 f.material.opacity=(talk?.68:.29)*(1-a)
 f.scale.set(.13+.34*a,.09+.34*a,1)
 }
 if(!run){leg.rotation.x=.12*j;shin.rotation.x=.05;arm.rotation.x=-.66-react*(j===1?.75:.39)*(.87+.12*sin(t*7));fore.rotation.x=-.88}
 }
 if(run){leg.rotation.x=j*sin(t*11)*.83;shin.rotation.x=.11+Math.max(0,j*cos(t*11))*.98;arm.rotation.x=-.24-j*sin(t*11)*.83;fore.rotation.x=-1.35}
 if(fore.userData.badge)fore.userData.badge.rotation.x=-arm.rotation.x-fore.rotation.x
 else if(sit&&j===1){arm.rotation.x=-.65-react*1.48;fore.rotation.x=-.94+react*.32}
 else if(key==='abtin'&&!ride)arm.rotation.x=-.86+.25*sin(t*6+j)
 if(prop&&key!=='abtin'){
  const phase=t*(2.3+.14*refs.indexOf(key)),wave=Math.max(0,sin(phase*.48))**2
  const lift=key==='mehrshad'?.8:key==='goli'?.44:.23
  arm.rotation.x=-.54-lift*wave
  arm.rotation.z=.28+.12*cos(phase)
  fore.rotation.x=-1.05-.39*wave
  prop.rotation.x=-arm.rotation.x-fore.rotation.x
  if(key==='mehrshad')prop.position.y=-.31-.24*wave
  h.rotation.y=.28*sin(phase*.63)
  h.rotation.x=.08*cos(phase)
  torso.rotation.z=.033*sin(phase)
 }
 }
 }}
}


// Running dromedary with a curved tapered neck, fitted saddle blanket and articulated fetlocks.
export function camel(scene,p){
 const root=group(scene),body=group(root),legs=[],[m,r,foot,hat,rider,style,,boots]=p.equip
 const [armor,cloth,anklet,band,paintId]=p.equip.slice(8).map(id=>shop[id][3])
 const breed=garagePages[0][0][1].indexOf(m)
 const hide=paintId||shop[m][3],edge=shop[r][3],toe=shop[foot][3],tan=new T.Color(hide).multiplyScalar(1.34).getHex()
 const fur=fabric(paintId?new T.Color(paintId).multiplyScalar(1.55).getHex():[0xffe1cc,0xfff9ee,0x757684,0xffffff,0xe8aa76,0x987964,0xdba367][breed],0)
 if(breed===4)body.scale.set(.96,1.04,1.04)
 if(breed===5)body.scale.set(1.08,1.045,1.02)
 if(breed===6){
  for(const j of [-1,1])egg(body,fur,0,1.96,j*.61,.35,.42,.36)
  for(let n=-3;n<=3;n++)egg(body,hide,n*.055,1.86,.97,.079,.31,.073)
 }
 const spine=loft(body,fur,[[.95,.04,.05],[1.06,.19,.48],[1.24,.374,.867],[1.48,.44,1.027],[1.69,.43,1.01],[1.87,.35,.844],[2.09,.285,.49],[2.22,.14,.22],[2.25,0,0]],32)
 const neck=group(body,0,1.32,-.59)
 loft(neck,fur,[[-.13,.155,.21,-.069],[.04,.304,.33,-.173],[.21,.273,.361,-.31],[.39,.237,.318,-.47],[.575,.19,.241,-.6],[.782,.157,.179,-.65],[.997,.144,.148,-.638],[1.15,.13,.148,-.613],[1.23,.044,.065,-.6]],22)
 const face=group(neck,0,1.17,-.63)
 const lights=[]
 egg(face,fur,0,0,-.055,.187,.217,.255)
 egg(face,tan,0,-.049,-.257,.164,.158,.237).rotation.x=-.24
 egg(face,tan,0,-.12,-.429,.17,.104,.132)
 egg(face,0x412119,0,-.174,-.391,.157,.03,.13)
 egg(face,hide,0,-.198,-.354,.128,.052,.153)
 for(let i of [-1,1]){
 egg(face,0x281915,.091*i,-.094,-.532,.038,.018,.019)
 egg(face,hide,.126*i,.171,.055,.057,.126,.041).rotation.z=-i*.45
 egg(face,leather,.14*i,.192,.08,.032,.088,.021).rotation.z=-i*.45
 egg(face,leather,.168*i,.021,-.142,.039,.05,.058)
 const bulb=egg(face,basic(0xffdf99),.185*i,.02,-.162,.022,.03,.032)
 lights.push({bulb,halo:glow(face,0xffad46,.213*i,.018,-.147,.33,.32,.88)})
 line(face,leather,.018,[.174*i,.139,0],[.201*i,-.087,-.074],[.162*i,-.19,-.3],[.131*i,-.009,-.377],[0,.062,-.373])
 line(body,leather,.012,[.174*i,2.414,-1.346],[.253*i,2.157,-.953],[.208*i,2.369,-.485])
 egg(face,brass,.197*i,-.068,-.079,.031,.031,.031)
 for(let j of [-1,1]){
 const hip=group(root,i*.243,1.385,j*.654),knee=group(hip,0,-.648,0)
 loft(hip,fur,[[-.713,.082,.094],[-.629,.102,.12],[-.32,.113,.16,.042*j],[-.092,.165,.226],[.213,.176,.264],[.39,.116,.17],[.45,0,0]])
 egg(knee,hide,0,0,0,.105,.117,.118)
 rod(knee,tan,[0,0,0],[0,-.562,.038],.079,.062)
 egg(knee,hide,0,-.559,.03,.076,.097,.088)
 const fetlock=group(knee,0,-.559,.03)
 egg(fetlock,toe,0,-.082,-.076,.107,.091,.169)
 for(const side of [-1,1])egg(fetlock,hide,side*.048,-.087,-.188,.057,.067,.085)
 egg(hip,fur,0,-.15,j*.047,.154,.316,.19)
 rod(hip,hide,[0,-.26,j*.083],[0,-.604,j*.062],.065,.038)
 if(anklet){
  rod(knee,anklet,[0,-.49,0],[0,-.54,0],.104)
  for(let a=0;a<6;a++)egg(knee,anklet,.10*sin(a*pi/3),-.54,.10*cos(a*pi/3),.026,.04,.026)
 }
 if(boots>36)for(let l=0;l<4;l++)rod(knee,l%2?brass:boots===37?leather:boots===38?edge:0xded6c7,[0,-.22-l*.069,.017],[0,-.288-l*.069,.021],.084)
 fuse(hip);fuse(knee)
 fuse(fetlock);legs.push({hip,knee,fetlock,i,j})
 }}
 const [,,premiumHat]=garagePages[2][6][1],premiumCrown=garagePages[2][7][1][2]
 if(band){
  egg(face,band,0,.119,-.058,.205,.054,.254)
  for(const j of [-1,1])box(face,band,.19,.04,j*.035+.15,.043,.29,.085).rotation.x=-.51+j*.26
 }
 if(hat===premiumCrown)for(let a=0;a<5;a++)egg(face,0x28e6d7,.167*sin(a*1.257),.22,.167*cos(a*1.257)-.057,.036,.048,.036)
 if(hat===17||hat===premiumCrown){rod(face,brass,[0,.175,-.057],[0,.242,-.057],.161);for(let j=0;j<10;j++)rod(face,brass,[sin(j*.628)*.14,.23,cos(j*.628)*.14-.06],[sin(j*.628)*.18,.34,cos(j*.628)*.18-.06],.051,.002)}
 if(hat===premiumHat){
  egg(face,0x962d35,0,.22,-.045,.237,.214,.238)
  egg(face,0xf4e3c9,0,.16,-.045,.25,.065,.253)
  egg(face,0xffe6c5,0,.424,-.045,.065,.065,.065)
 }
 if(hat===18){egg(face,ink,0,.195,-.065,.3,.036,.33);rod(face,ink,[0,.19,-.061],[0,.384,-.061],.165,.141);rod(face,edge,[0,.23,-.061],[0,.289,-.061],.165)}
 const rug=cache['rug'+r]??=new T.MeshLambertMaterial({side:T.DoubleSide,map:paint((b,w,h)=>{
 b.fillStyle='#'+edge.toString(16);b.fillRect(0,0,w,h)
 for(let i=0;i<12;i++){b.strokeStyle=['#cca15b','#2b2a36','#fff0bb'][i%3];b.lineWidth=3;b.strokeRect(i*5,i*5,w-i*10,h-i*10)}
 for(let i=0;i<9;i++)for(let j=0;j<9;j++){
 b.save();b.translate(77+i*45,77+j*45);b.rotate(.785);b.fillStyle=(i+j)%2?'#dec483':'#172938';b.fillRect(-13,-13,26,26);b.fillStyle='#774024';b.fillRect(-7,-7,14,14);b.restore()
 }
 for(let j=0;j<500;j+=2){b.fillStyle='#22122233';b.fillRect(0,j,w,1)}
 })})
 const fold=(u,v)=>{let a=(u-.5)*3.56;return [.481*sin(a),1.614+.645*cos(a)+.026*cos(v*42),1.53*v-.74+.032*cos(a*12)]}
 mesh(body,skinGeom(24,32,fold),rug,0,0,0,1,1,1)
 egg(body,fabric(0xddbaa1,3),0,2.145,0,.355,.147,.43)
 for(let i of [0,1])for(let j=0;j<=10;j++){
 const [x,y,z]=fold(i,j/10)
 rod(body,j%2?edge:brass,[x,y,z],[x,y-.146,z],.017,.043)
 egg(body,brass,x,y,z,.028,.03,.029)
 }
 for(const side of [-1,1]){
  if(cloth)for(let n=0;n<9;n++){
   const z=-.66+n*.166
   box(body,cloth,side*.464,1.415,z,.055,.34,.165)
   box(body,brass,side*.498,1.31,z,.02,.072,.072).rotation.x=pi/4
  }
  if(armor)for(let n=-3;n<=3;n++){
   box(body,armor,side*.492,1.69,n*.198,.068,.29,.185)
   egg(body,brass,side*.535,1.76,n*.198,.021,.025,.025)
  }
 }
 const tail=group(body,0,1.756,.91)
 line(tail,hide,.042,[0,0,0],[0,-.251,.135],[0,-.62,.14]);egg(tail,leather,0,-.65,.14,.057,.141,.058)
 const person=human(body,cast[rider-19][0],style,'ride')
 person.g.position.set(0,2.259,0);person.g.rotation.y=pi
 const firingArm=person.limbs[1]
 const pistol=group(firingArm.fore,0,-.295,0)
 box(pistol,0x593622,0,0,.015,.079,.096,.18)
 box(pistol,brass,0,-.117,.076,.087,.327,.087)
 rod(pistol,0x3e4244,[0,-.105,.076],[0,.012,.076],.068)
 const flash=glow(pistol,0xffbf51,0,-.34,.076,1.8,1.8,1)
 pistol.visible=false
 for(let g of [tail,face,neck,body])fuse(g)
 shadow(root,2.3,4.55)
 return {root,lights,person,pistol,flash,firingArm,move(u,time,vx=0,die=0,move=1,look=0,aiming=false,run=0){
 const gallop=run*run*(3-2*run)*move*(1-die)
 const lift=gallop*(.082+.105*sin(u-.35)+.022*cos(2*u))
 body.position.y=Math.abs(sin(u))*.054*move*(1-gallop)+lift-die*.34
 body.rotation.x=.082*gallop*cos(u)
 body.rotation.z=-vx*.009+die*.5+.023*gallop*sin(u+.5)
 neck.rotation.x=.045*sin(u+.3)*move-gallop*(.14+.116*cos(u-.33))
 face.rotation.x=.057*sin(u+.7)*move+.108*gallop*sin(u+.5)
 tail.rotation.z=sin(u*.48)*.27
 tail.rotation.x=gallop*(-.58+.14*cos(u))
 person.animate(time)
 person.torso.rotation.x=.065+sin(u)*.04*move+gallop*(.19-.086*sin(u-.65))*(1-Math.abs(look))
 person.g.position.y=2.259+gallop*(.041+.052*sin(u-.96))
 person.h.rotation.x-=gallop*(.1+.045*cos(u))
 person.torso.rotation.y=(aiming?.85:1.14)*look
 person.h.rotation.y=person.h.rotation.y*(1-Math.abs(look))+(aiming?1.42:1.49)*look
 person.h.rotation.x-=.09*Math.abs(look)
 pistol.visible=false
 for(const {arm,j,fore} of person.limbs){
  arm.rotation.set(-.65+.31*j*look,0,j*.095)
  fore.rotation.set(-.96,0,-j*.22)
 }
 for(const {hip,knee,fetlock,i,j} of legs){
 const phase=u+i*1.57+j*.49
 const lead=u+(j>0?pi:0)+i*.37
 const swing=.68*sin(lead)+j*.075
 const flex=(j>0?1:-1)*(.82*Math.max(0,cos(lead-.32))-.06)
 hip.position.y=1.385+lift-j*.654*body.rotation.x+.028*sin(phase)*move
 hip.position.z=j*.654+.06*cos(phase)*move
 hip.rotation.z=i*.035*sin(phase)*move-vx*.003
 hip.rotation.x=(1-gallop)*sin(phase)*.48*move+gallop*swing
 knee.rotation.x=(1-gallop)*(Math.max(0,cos(phase))*.69-.08)*move+gallop*flex
 // Keep each planted hoof above the ground as the shoulders and hips pitch.
 const angle=hip.rotation.x+knee.rotation.x
 const fold=Math.max(0,cos(lead-.32))*gallop
 fetlock.rotation.x=-angle*.79+fold*.53
 const free=1+.16*Math.max(0,-cos(phase))*Math.abs(sin(phase))*move*(1-gallop)
 const clearance=hip.position.y-.648*cos(hip.rotation.x)-.03*sin(angle)-.095+.076*sin(angle+fetlock.rotation.x)
 knee.scale.y=Math.min(free,clearance/Math.max(.08,.559*cos(angle)+.082*cos(angle+fetlock.rotation.x)))
 }
 }}
}
