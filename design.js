import {zones,zone} from './core.js'
export const img={},walls=[],floors=[]
export const hash=i=>{let a=Math.imul(i+164333,0x45d9f3b);a=Math.imul(a^(a>>>13),0x45d9f3b);return ((a^(a>>>16))>>>0)/4294967296}
export const outside=z=>[1,4,8].includes(z)
export const section=(s,n)=>{let z=zone(s,n*8),ext=outside(z),num=Math.floor(hash(n+s.route)*133+100)
 return {z,ext,panel:z*2+(n&1),num,lit:!ext&&hash(n+34+s.route)<.72,emergency:n%7===0}}
export function surface(w,h,fn){
 let a=document.createElement('canvas');a.width=w;a.height=h;fn(a.getContext('2d'),w,h);return a
}
export function wallDetail(b,k,w,h){
 const a=img.school,r=a.width/2,t=a.height/2
 b.drawImage(a,k%2*r+3,Math.floor(k/2)*t+3,r-6,t-6,0,0,w,h)
}
function pane(z,n){
 return surface(896,640,(b,W,H)=>{
 const rect=(col,...v)=>{b.fillStyle=col;b.fillRect(...v)},out=outside(z)
 wallDetail(b,out?2:n?0:1,W,H)
 rect(['#06446344','#3140544a','#3968565a','#6a352857','#23345833','#36233863','#6a552e51','#23294e5f','#2641414a'][z],0,0,W,H)
 decor(b,z,n)
 rect('#07191c',0,609,W,31);rect('#3a4345',0,606,W,5)
 b.font='bold 40px V';b.fillStyle='#641e15a6';b.save();b.translate(75,578);b.rotate(-.08);b.fillText(['برنگرد','۱۰۵','خروج','راه بسته‌ست','سکوت'][z%5],143,0,150);b.restore()
 let grd=b.createLinearGradient(0,0,0,H);grd.addColorStop(0,'#000612cc');grd.addColorStop(.5,'#00121d33');grd.addColorStop(1,'#020812aa');rect(grd,0,0,W,H)
 })
}
function tile(k){
 return surface(768,768,(b,w,h)=>{
 b.drawImage(k===1?img.asphalt:img.tile,0,0,w,h)
 if(k===1){b.fillStyle='#d5cec2ad';b.fillRect(0,256,768,7);b.fillRect(58,0,6,768);b.fillRect(704,0,6,768)}
 let shade=b.createLinearGradient(0,0,w,0);shade.addColorStop(0,'#2a243c5e');shade.addColorStop(.5,'#f7cb9a16');shade.addColorStop(1,'#20142852');b.fillStyle=shade;b.fillRect(0,0,w,h)
 })
}
export const posters=['abbas','abtin','kadem','goli','kia','mmd','rahim','mehrshad']
export let heads
let loaded
export function prepare(){
 return loaded??=Promise.all([fetch('art/heads.bin').then(r=>r.arrayBuffer()).then(b=>{if(b.byteLength!==14*81*69*3)throw Error('فایل چهره‌ها کامل دریافت نشد');heads=new Uint8Array(b)}),...['textiles','school','tile','plaster','asphalt','yard',...posters.map(k=>'posters/'+k+'-el')].map(async k=>{
 let a=img[k]=new Image();a.src='art/'+k+'.webp';await a.decode()
 })]).then(()=>{
 night=courtyard()
 for(let i=0;i<zones.length;i++)walls.push(pane(i,0),pane(i,1));for(let i=0;i<2;i++)floors.push(tile(i))}).catch(err=>{loaded=null;walls.length=floors.length=0;throw err})
}
export let night
function courtyard(){
 return surface(1400,800,(b,w,h)=>{
 let sky=b.createLinearGradient(0,0,0,430)
 sky.addColorStop(0,'#020a1a');sky.addColorStop(.68,'#304d69');sky.addColorStop(1,'#886452')
 b.fillStyle=sky;b.fillRect(0,0,w,h)
 for(let i=0;i<430;i++){
 b.fillStyle=i%4?'#dceeff56':'#ffeeefaa'
 b.fillRect(hash(i)*w,hash(i*3)*340,1.4,1.3)
 }
 let g=b.createRadialGradient(794,152,5,794,152,199)
 g.addColorStop(0,'#d7efff');g.addColorStop(.14,'#adc8eb80');g.addColorStop(1,'#5b87ba00')
 b.fillStyle=g;b.fillRect(560,0,480,358)
 b.fillStyle='#cee6fa';b.beginPath();b.arc(794,152,22,0,Math.PI*2);b.fill()
 for(let j=0;j<3;j++){
 b.fillStyle=['#1b2c40','#162535','#0e1821'][j]
 b.beginPath();b.moveTo(0,h)
 for(let i=0;i<=200;i++)b.lineTo(7*i,278+j*31+Math.sin(i*.065+j)*27+hash(i+34)*13+Math.sin(i*.42)*8)
 b.lineTo(w,h);b.fill()
 }
 for(let i=0;i<32;i++){
 const x=i*48,y=330+hash(i)*62
 b.fillStyle='#09131f';b.fillRect(x,y,52,111)
 for(let j=0;j<9;j++){b.fillStyle=hash(i*j+j)>.81?'#db995368':'#192938';b.fillRect(x+6+13*(j%3),y+9+15*Math.floor(j/3),8,10)}
 }
 })
}
function decor(b,z,n){
 const rect=(col,...a)=>{b.fillStyle=col;b.fillRect(...a)}
 function stroke(color,w,...a){
 b.strokeStyle=color;b.lineWidth=w;b.beginPath()
 for(let i=0;i<a.length;i+=2)b.lineTo(a[i],a[i+1])
 b.stroke()
 }
 if(z===4&&n){
 rect('#081017a8',0,0,896,640)
 rect('#1f2c37',224,126,448,270);rect('#9bafb4',234,136,428,250)
 rect('#5c6872',245,146,406,228);rect('#b5bebd',361,223,174,124);rect('#42494a',370,232,156,106)
 for(let i=0;i<9;i++){
 stroke('#b9beb8',3,366+i*20,344,407+i*10,442)
 stroke('#879493',3,407+i*10,442,395+Math.min(i*21,120),344)
 }
 stroke('#c75127',14,343,342,556,342)
 }else if(z===3&&n===0){
 for(let i=0;i<6;i++){
 let x=i*141+26
 rect('#06161d',x,148,141,463);rect(i===3?'#713c37':'#29404c',x+6,154,131,447)
 for(let k=0;k<6;k++)rect('#101d27',x+24,182+k*10,96,6)
 rect('#111c23',x+97,334,28,77);rect('#8d735e',x+100,337,11,45)
 b.fillStyle='#c9c19a';b.font='bold 34px V';b.fillText(102+i,x+19,286)
 }
 }else if(z===2&&!n){
 rect('#0b2228dd',112,110,662,311);b.textAlign='center';b.fillStyle='#b8d7ce88';b.font='46px V'
 b.fillText('H₂O + CO₂',453,214);b.fillText('NaCl     |     C₆H₁₂O₆',453,332)
 }else if(z===5||z===7){
 for(let i=0;i<3;i++){
 let x=43+i*40,y=z===5?38:535
 rect('#0c151d',x,y,38,640-y);rect(i===1?'#763527':'#4a5050',x+3,y,29,640-y)
 rect('#a2acac77',x+7,y,5,640-y)
 for(let j=0;j<5;j++)rect('#252c34',x-3,93*j+161,44,12)
 }
 if(z===7)for(let i=0;i<18;i++)stroke(i%2?'#100e0c':'#ac832b',23,46*i,570,46*i+27,608)
 }else if(z===6&&!n){
 rect('#201b1a',0,99,896,495)
 for(let i=0;i<4;i++)for(let j=0;j<27;j++){
 let x=j*32+19,y=i*117+116
 rect(['#63332a','#525b4c','#84684d','#4b555f'][Math.floor(hash(j+i*27)*4)],x,y,28,98)
 rect('#ddc69b',x+4,y+12,20,36);rect('#241f1d',x+8,y+68,12,12)
 }
 }else if(z===8){
 for(let i=0;i<140;i++){
 let x=hash(81*i)*896,y=hash(i)*125+Math.sin(x*.021)*68
 b.fillStyle=i%4?'#17291dd9':'#243f35ec';b.beginPath();b.arc(x,y,16+hash(88*i)*44,0,Math.PI*2);b.fill()
 }
 }
 b.save();b.globalAlpha=.12;b.globalCompositeOperation='multiply';b.drawImage(img.plaster,0,0,896,640);b.restore()
}
