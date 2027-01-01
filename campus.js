import {T,pi,sin,cos,mesh,egg,box,add,rod,line,loft,group,fuse,glow,shadow,paint,skinGeom,cache,sign,tag,brass,dark,basic,plane,material,texture,metal} from './kit.js'
import {wallDetail,img,walls,floors,posters,hash,section} from './design.js'
import {obstacleScale,classroomAt,inTunnel,roomNames,gateAt,gateName,names,radios,roadside,clamp} from './core.js'
import {human} from './models.js'
const red=basic(0xff4734),ice=basic(0xd4faff),gold=basic(0xffd67a),ink=0x172123,silver=0x929fa5
let sandRoad,ceiling,wallMats,floorMats,labels,prints,tunnelFloor
const roadPlane=new T.PlaneGeometry(1,1,14,8)
export function sandMap(base){
 return paint((ctx,w,h)=>{
  ctx.drawImage(base,0,0,w,h)
  const bank=ctx.createLinearGradient(0,0,w,0)
  for(const [x,c] of [[0,'#efb770ee'],[.16,'#d997535f'],[.5,'#d99c4a39'],[.84,'#d997535f'],[1,'#efb770ee']])bank.addColorStop(x,c)
  ctx.fillStyle=bank;ctx.fillRect(0,0,w,h)
  for(let i=0;i<4800;i++){
   const x=hash(i*37),y=hash(i*13+9)
   ctx.fillStyle=i%3?'#ffdb924a':'#81553247'
   ctx.fillRect(x*w,y*h,1+hash(i)*3+Math.abs(x-.5)**4*80,1.7)
  }
 },768,512)
}
export function textures(){
 ceiling=material(paint((b,w,h)=>wallDetail(b,3,w,h),768,512),.195)
 ceiling.color.set(0x7c7775)
 wallMats=walls.map(a=>material(texture(a),.145));floorMats=floors.map(a=>material(texture(a),.19,26))
 sandRoad=material(sandMap(floors[1]),.12);sandRoad.color.set(0xfbc999);sandRoad.emissive.set(0xf2b16b)
 tunnelFloor=material(floorMats[1].map,0,10)
 labels=roomNames.map((k,i)=>sign(k,i===4?'#9a000a':[9,14].includes(i)?'#9a480f':'#073e43','#fffbed',90))
 prints=posters.map(k=>basic(0xefe3ca,{map:texture(img['posters/'+k+'-el']),side:T.DoubleSide}))
}
function torn(i){
 // Separate paper edge meshes curl and lose corners, the printing is unchanged.
 return skinGeom(16,12,(u,v,x,y)=>{
 let torn=i%4,dx=0,dy=0
 if(torn){if(y===16)dy=(hash(x+i)*.1+(x===4?.114:0))
 if(x===0&&y===torn*3)dx=.146
 if(x===12&&y>12)dx=-.052*(y-12)}
 return [u-.5+dx,.5-v+dy,.023*sin(u*11+v*5)+.16*Math.pow(v,8)*u]
 })
}
function tree(g,x,z,i){
 rod(g,0x443129,[x,.03,z],[x+.1,4,z+.2],.186,.055)
 for(let j=0;j<6;j++){
 const a=j*1.97+i,X=x+1.15*sin(a),Z=z+.95*cos(a),Y=3.9+1.43*hash(j+i)
 rod(g,0x553828,[x,2.5,z],[X,Y,Z],.082,.025)
 for(let k=0;k<3;k++){
  const dx=.7*sin(a+k*2.1),dz=.7*cos(a+k*2.1)
  rod(g,0x624630,[X,Y-.4,Z],[X+dx,Y+.53,Z+dz],.046,.012)
  egg(g,k?0x71843e:0x96a653,X+dx,Y+.53,Z+dz,.31,.24,.34)
 }
 const colors=[0x525739,0x375040,0x716735,0x756136]
 for(let b=0;b<5;b++){
 let a=hash(124*j+b+i)*6.28,c=hash(94*i+j*15+b)
 const v=egg(g,colors[(b+j+i)%4],X+.58*sin(a),Y+.147+.6*c,Z+.56*cos(a),.38+.29*c,.4+.25*c,.51)
 v.rotation.set(c,a,1.61*c)
 }
 }
}
// Open-front rooms are complete units. The front edge faces the track.
function classroom(g){
 const back=mesh(g,plane,wallMats[0],0,2.68,-7.46,11.8,5.38,1)
 box(g,0xb0a28d,0,.036,-3.7,11.9,.109,7.56)
 box(g,0x685148,0,5.37,-3.66,12.16,.24,8.24)
 for(let i of [-1,1]){
 box(g,0x80675b,i*5.83,2.68,-3.75,.185,5.35,7.6)
 const wall=mesh(g,plane,wallMats[1],i*5.939,2.68,-3.75,7.6,5.35,1)
 wall.rotation.y=i*pi/2
 for(let z of [-2,-5.6]){
 box(g,0x374651,i*5.963,2.53,z,.06,2.62,2.69)
 for(let q of [-1,1])box(g,0x7e9caa,i*6,2.53,z+q*.65,.04,2.42,1.21)
 box(g,0xd7c196,i*6,1.16,z,.29,.12,2.88)
 }
 box(g,0xe0c99f,i*5.8,2.67,.03,.32,5.4,.33)
 box(g,0x8e5749,i*5.8,1,.03,.4,2,.42)
 box(g,ice,i*2.8,5.148,-3.55,2.95,.116,.32)
 glow(g,0x95ffff,i*2.8,5.03,-3.51,4,.86,.38)
 }
 const board=mesh(g,plane,labels[0],0,4.48,.43,5.95,1.48,1)
 box(g,0x352b29,0,4.47,.3,5.56,1.47,.17)
 for(let i of [-1,1])box(g,0x201d20,1.9*i,4.91,.25,.067,.91,.07)
 const school=group(g),office=group(g),wash=group(g),damage=group(g)
 glow(damage,0xff2118,0,2.4,-6.9,9,5,.79)
 box(damage,red,0,3.98,-6.7,3.8,.12,.19)
 for(const side of [-1,1]){
  glow(damage,0xff0804,side*3.6,2,-.85,5.5,5,.92)
  box(damage,red,side*3.6,3.45,-.5,2.8,.13,.14).rotation.z=side*.19
  for(let n=0;n<9;n++){
   const x=side*(2.55+hash(n)*2.5)
   const y=.7+hash(n+63)*2
   egg(damage,0x681316,x,.118,-.62-hash(n+19),.24+hash(n)*.5,.025,.38)
   egg(damage,0x401f1c,x,y,-.2,.124,.103,.023)
   egg(damage,ink,x,y,-.165,.072,.061,.021)
  }
  box(damage,0xa59275,side*3.76,1.67,-.35,3.16,3.23,.2)
  for(let n=0;n<7;n++)box(damage,0x7c1315,side*(2.32+n*.23),1.6,-.218,.084,.35+hash(n+37)*2,.03)
  for(const j of [-1,1])box(damage,0x503629,side*3.72,2.22,-.09,3.04,.17,.11).rotation.z=j*.53
 }
 for(let i=0;i<36;i++){
  const x=(hash(i*41)-.5)*10,y=.2+hash(i*56)*3.1
  egg(damage,0xc0a28b,x,y,-7.2,.09,.07,.032)
  egg(damage,0x231e21,x,y,-7.16,.045,.045,.021)
  if(i<14)box(damage,0x742628,x,y-.27,-7.15,.023,.34+hash(i)*.45,.012)
 }
 for(let i=0;i<15;i++)box(damage,0x76614c,(hash(i*174)-.5)*8,.11,-2-hash(i*35)*4,.65,.16,.28).rotation.y=i*1.6
 const lessons=[
  'نصب سیستم‌عامل ویندوز','مدیریت فایل‌ها در لینوکس','تولید محتوای الکترونیک','الگوریتم و روندنما','طراحی گرافیکی با رایانه',
  'طراحی جدول در پایگاه داده','پرس‌وجو با SQL','طراحی صفحه با HTML','قالب‌بندی با CSS','برنامه‌نویسی سمت سرور',
  'کابل‌کشی شبکه','پیکربندی شبکهٔ بی‌سیم','نصب سرویس‌های شبکه','امنیت شبکه','تجارت الکترونیک'
 ].map((title,i)=>sign(['دهم','یازدهم','دوازدهم'][Math.floor(i/5)]+'  •  '+title,'#123f36','#f7eccf',42))
 const lesson=mesh(g,plane,lessons[0],0,2.65,-7.08,5.3,1.36,1)
 for(let i of [-1,0,1])for(let j=0;j<2;j++){
 const set=group(school,3.4*i,.1,-1.92-2.55*j)
 desk(set,0,2.39)
 for(let k of [-1,1]){
 let chair=group(set,k*.66,0,-.69);seat(chair);fuse(chair)
 box(set,k>0?0x96443b:0x397374,k*.584,.925,0,.521,.073,.37).rotation.y=i*.32
 }
 fuse(set)
 }
 for(let j of [-1,1]){
 const bookcase=group(office,4.31*j,0,-6.8)
 box(bookcase,0x523624,0,1.65,0,2.56,3.33,.61)
 for(let i=0;i<4;i++)for(let k=0;k<10;k++){
 let y=.44+i*.76
 box(bookcase,[0x9a4c39,0x3d625f,0xd7b179,0x505456][(i+k)%4],k*.227-1.04,y,.312,.19,.6,.33)
 box(bookcase,0xe0d5ae,k*.227-1.04,y+.08,.49,.13,.057,.024)
 }
 fuse(bookcase)
 const table=group(office,2.4*j,.1,-3.7);desk(table,.42,3.3);seat(table);laptop(table)
 table.scale.setScalar(1.31);fuse(table)
 }
 tag(office,'دبیرستان علامه حلی ۷',0,3.17,-7.26,4.48,1.22)
 for(let i=-2;i<=2;i++){
 box(wash,0x7cadb2,i*2,2.1,-6.77,1.72,1.95,.12)
 egg(wash,0xe9ebe3,i*2,1,-6,.81,.34,.7)
 rod(wash,0x99a7aa,[i*2,.1,-6],[i*2,.85,-6],.26)
 rod(wash,0x848e91,[i*2,1.1,-6.41],[i*2,1.7,-6.41],.065)
 box(wash,0xb8c1b8,i*2,1.67,-6.25,.12,.12,.41)
 }
 for(let o of [g,school,office,wash,damage])fuse(o)
 return (idx,z)=>{back.material=wallMats[z*2+1];board.material=labels[idx];lesson.visible=idx<15;if(lesson.visible)lesson.material=lessons[idx];damage.visible=idx===4;wash.visible=idx===19;school.visible=idx<15&&idx!==4;office.visible=idx>=15&&idx!==19}
}
// The dune profile repeats on the same 26-tile cycle as the road mesh.
export function desertTile(g,i){
 const dunes=group(g),oasis=group(g)
 for(const side of [-1,1]){
  const ridge=skinGeom(5,22,(u,v)=>{
   const a=(i+.5-v)*pi*2/26+side*2
   const crest=.31+.09*sin(3*a)+.065*cos(5*a)
   const wave=(1-Math.min(1,Math.abs(u-crest)*2.6))**1.6
   const y=wave*(5+2*sin(a*4)+1.7*cos(a*3))+u*(5+3*cos(a+8*u))+.15*sin(69*u+a*2)
   const light=(.7+.26*Math.tanh((crest-u)*29)+.04*sin(u*69+a*2))
   return [side*(12.8+41*u),y-.2,(v-.5)*8.08,.74*light,.372*light,.13*light]
  },side<0)
  mesh(dunes,ridge,cache.duneMat??=new T.MeshLambertMaterial({vertexColors:true}),0,0,0,1,1,1)
  const stone=cache.stone??=new T.SphereGeometry(1,5,4)
  for(let n=0;n<7;n++){
   const k=hash(i*53+n*9+side),r=.08+.42*k**3
   mesh(oasis,stone,n%2?0x99613d:0xc98e55,side*(7+hash(n*78+i+side)*5),r*.26,k*7-3.5,r*1.4,r,r).rotation.y=i+n
  }
  const x=side*(8+hash(i+side)*3)
  for(let n=0;n<9;n++)rod(oasis,n%2?0xcfa451:0x967238,[x,0,1.6],[x+.5*cos(n*2.4),.27+hash(i+n)*.44,1.6+.5*sin(n*2.4)],.065,.008)
  if((i+side+1)%4===0){
   const palm=group(oasis,side*11,0,-1),h=4.7+hash(i*71)*2.6
   rod(palm,0x805032,[0,0,0],[.46,h,0],.32,.15)
   for(let n=0;n<10;n++){
    const y=h*(.07+.09*n)
    rod(palm,0x9d6639,[.46*y/h,y,0],[.46*y/h,y+.18,0],.32-.016*n,.36-.016*n)
   }
   for(let n=0;n<14;n++){
    const a=n*2.4,r=2.4+hash(n+i),lift=n%3
    const leaf=skinGeom(28,2,(u,v)=>{
     const edge=(u-.5)*Math.sin(pi*v)**.5*(.66+.39*cos(v*pi*28))
     return [edge,1.1*sin(v*pi)+v*(lift-1.2)-Math.abs(edge)*.58,v*r]
    })
    const mat=cache['frond'+lift]??=new T.MeshLambertMaterial({color:[0x6c6727,0x6f803a,0x96a94b][lift],side:T.DoubleSide})
    mesh(palm,leaf,mat,.46,h,0,1,1,1).rotation.y=a
   }
   for(let j=0;j<4;j++){
    const x=.46+.34*sin(j*1.57),z=.34*cos(j*1.57)
    rod(palm,0x776225,[.46,h,0],[x,h-.48,z],.04,.024)
    for(let k=0;k<8;k++)egg(palm,k%2?0xb44e15:0xda8823,x+.085*sin(k*2.4),h-.46-.04*k,z+.085*cos(k*2.4),.061,.1,.063)
   }
   fuse(palm);shadow(palm,5,3)
  }
 }
 fuse(oasis)
 return {dunes,oasis}
}
export function chunk(i){
 const g=new T.Group(),hall=group(g),yard=group(g),base=group(g),room=group(g),snow=group(g)
 let desert
 const tunnel=group(g)
 for(const dir of [-1,1]){
  box(tunnel,0x323942,dir*6.31,1.98,0,.52,4.6,8.08)
  box(tunnel,0x424851,dir*5.01,5.39,0,.49,4.13,8.08).rotation.z=dir*.725
  box(tunnel,0x151b23,dir*5.96,2,3.79,.3,4.18,.33)
  box(tunnel,0x191f27,dir*4.72,5.35,3.79,.27,4.2,.34).rotation.z=dir*.725
  box(tunnel,0xec9b39,dir*6.018,.93,0,.08,.18,8.05)
  box(tunnel,0x969285,dir*5.9,.21,0,.53,.42,8.04)
  for(let j=0;j<4;j++)box(tunnel,0x15181b,dir*5.61,.24,j*2-3,.06,.32,.87)
  for(let j of [-1,1])box(tunnel,gold,dir*5.82,1.98+j*.27,2,.075,.19,.92).rotation.x=-j*.65
  box(tunnel,0x343b42,dir*2.62,6.66,0,.22,.14,5.65)

 }
 box(tunnel,0x232934,0,6.99,0,7.85,.46,8.09)
 box(tunnel,0x161d28,0,6.72,3.8,7.1,.27,.35)
 const emergency=group(tunnel,0,6.52,0)
 box(emergency,ice,0,0,0,2.64,.08,.19)
 glow(emergency,0xa4eeff,0,-.09,0,4.65,1.3,.52)
 fuse(tunnel)
 const floor=mesh(g,roadPlane,floorMats[0],0,0,0,12.61,8.023,1)
 floor.rotation.x=-pi/2
 // Paved central strip and gardens use exactly the same sheared endpoints.
 const land=box(g,0x757844,0,-.14,0,126,.22,8.1)
 const grass=cache.turf??=paint((c,w,h)=>{
 c.fillStyle='#d4d0b3';c.fillRect(0,0,w,h)
 for(let j=0;j<16000;j++){
 c.fillStyle=j%2?'#46362738':'#ffffef44';c.fillRect(hash(j*63)*w,hash(j+171)*h,2,2.3)
 }
 let rim=c.createLinearGradient(0,0,w,0);rim.addColorStop(0,'#201d18b0');rim.addColorStop(.32,'#44322200');rim.addColorStop(.65,'#35292100');rim.addColorStop(1,'#152423b0')
 c.fillStyle=rim;c.fillRect(0,0,w,h)
 })
 const lawns=[-1,1].map(j=>{
 const ground=mesh(g,plane,basic(0x92964d,{map:grass}),j*15.1,-.015,0,17.56,8.01,1)
 ground.rotation.x=-pi/2;return ground
 })
 const campus=group(g),labelRoom=classroom(campus);campus.scale.set(1.24,1.18,1.27)
 const hedge=group(g)
 for(let j of [-1,1]){
 box(base,0xbda27d,j*6.28,.083,0,.18,.167,8.02)
 box(base,0xe2aa50,j*4.644,.009,0,.087,.016,8.01)
 for(let k of [-2,2])box(base,0xe6d5aa,j*1.6,.011,k,.065,.014,1.77)
 box(hall,0x463a30,j*6.62,3.33,0,.287,6.7,.287)
 box(hall,0xc3ab83,j*6.62,1.22,0,.38,2.44,.38)
 box(hall,0x89624a,j*6.6,6.5,0,.29,.38,8.02)
 box(hall,0x826e59,j*4.27,6.69,0,.17,.24,8.02)
 // School across the yard
 let z0=24+j*2
 box(yard,0x975749,j*z0,4.88,0,.85,9.91,8.06)
 for(let h of [1.81,4.96,8.05]){
 for(let z of [-2,2]){
 box(yard,0x3e5264,j*(z0-.48),h,z,.2,2.39,3.28)
 box(yard,hash(i*z*h)>.63?0xffd48a:0x77919e,j*(z0-.59),h,z,.041,2.12,3)
 box(yard,0x3b312c,j*(z0-.62),h,z,.056,2.21,.085)
 box(yard,0x3b312c,j*(z0-.62),h+.39,z,.056,.098,3.2)
 }
 box(yard,0xedc196,j*(z0-.53),h+1.42,0,.37,.21,8.01)
 }
 for(let n=0;n<6;n++){
 const x=j*(5.04+hash(4*i+n)*.967),z=hash(n*89+i)*7.76-3.86
 box(base,n%2?0x826449:0xd6c495,x,.04,z,.108,.09,.175).rotation.y=n
 egg(snow,0xd8edfa,x,.071,z,.428,.141,.662)
 }
 }
 tree(hedge,i%2?10:-10,0,i)
 for(let side of [-1,1]){
  const x=side*13.8
  box(hedge,0x6e4836,x,.2,0,3.4,.4,1.1)
  for(let n=0;n<11;n++)egg(hedge,n%3?0x4c7039:0x9ca74e,x+hash(n*94)*3-1.5,.51,hash(n*15)-.5,.31,.26,.29)
  box(hedge,0x354543,side*8.8,.53,2.6,.38,1.06,.38)
  box(hedge,0xc3cfbf,side*8.8,1.1,2.6,.45,.10,.45)
 }
 const garden=group(g)
 for(const side of [-1,1]){
  const x=side*17
  if(i%2){
   for(const j of [-1,1])box(garden,metal,x+j*1.55,1.25,0,.085,2.5,.085)
   box(garden,0x438475,x,2.48,0,3.7,.16,2.45)
   box(garden,0xb97b4d,x,.52,0,3.38,.17,1.26)
   for(const j of [-1,1])box(garden,metal,x+j*1.1,.23,0,.16,.5,1)
  }else{
   box(garden,0xddd5ba,x,1.6,0,.12,3.2,.12)
   box(garden,0xf1ebcf,x,3.1,0,2.2,1.32,.13)
   box(garden,0xe14e25,x,2.82,.45,.72,.075,.65)
   for(let j=-2;j<=2;j++)box(garden,0xe4dabc,x+j*.14,2.56,.74,.022,.45,.022)
  }
 }
 fuse(garden)
 const footprint=group(hedge,i%2?10:-10,0,0);shadow(footprint,7.7,6.2)
 for(let j of [-1,1]){
 const patio=group(g,j*19.2,0,0);shadow(patio,7,16)
 }
 const timber=group(hedge,i%2?-8.6:8.6,0,0)
 timber.rotation.y=i%2?1.57:-1.57
 for(let z of [-.32,0,.32])box(timber,0x945637,0,.61,z,3.92,.125,.296)
 for(let x of [-1.55,1.55])box(timber,0x26383d,x,.31,0,.153,.59,.78)
 box(timber,0xb67b4d,0,1,-.43,3.91,.61,.13);fuse(timber)
 const notice=group(g),paper=mesh(notice,torn(i+1),prints[0],0,2.3,.18,2.18,3.04,1)
 paper.rotation.z=(hash(i*13)-.5)*.375
 box(notice,0x674939,0,2.29,0,2.49,3.43,.24)
 for(let x of [-.86,.86])box(notice,0x4c3729,x,1,-.07,.14,2,.16)
 const fallen=mesh(g,torn(i%3+1),prints[0],0,.093,0,1.78,2.45,.28)
 fallen.rotation.order='YXZ';fallen.rotation.x=-pi/2;fallen.rotation.y=hash(i)*1.5-.75
 const dirt=group(fallen)
 for(let k=0;k<31;k++)box(dirt,k%2?0x75614a:0x8a7662,hash(k+i)-.5,hash(2*k+i)-.5,.047,.011+hash(k)*.036,.013,.005)
 fuse(dirt)
 for(let n=0;n<7;n++){
  const x=hash(i*31+n)*8.8-4.4,z=hash(17*n+i)*7-3.5
  box(base,n%2?0xece4d3:0xd6c39b,x,.028,z,.33,.012,.44).rotation.y=n*.37
  if(n%3===0)box(base,0x857f74,x,.039,z,.14,.007,.026)
  if(n%2)box(base,0x75655c,x+.48,.038,z+.16,.12,.062,.18).rotation.y=n
 }
 for(let n=0;n<4;n++)box(base,n%2?0xb89775:0xd8c9a6,(hash(i+n*53)-.5)*9,.018,hash(i*421+n)*6.8-3.4,.243,.008,.331).rotation.y=i+n
 box(room,cache.lintel??=material(texture(img.asphalt),.32),0,5.7,3,13.12,1.93,.51)
 for(let j of [-1,1])box(room,0x844630,6.26*j,2.45,3,.43,4.91,.52)
 const banner=mesh(room,plane,labels[4],0,5.678,3.28,6.51,1.57,1)
 const bleeding=group(room)
 for(let l=0;l<20;l++)box(bleeding,0x74090d,hash(l)*6.2-3.1,4.91,3.31,.072,hash(l*13)*.846,.013)
 glow(bleeding,0xff1018,0,5.45,3.32,10,4,.57)
 box(hall,0x574741,0,6.57,0,13.5,.32,.42)
 const lamps=group(hall)
 for(let j of [-1,1])box(lamps,dark,j*1.41,6.32,0,.029,.54,.029)
 box(lamps,0x171e23,0,6.141,0,3.31,.16,.39)
 const tube=box(lamps,ice,0,6.03,0,3.2,.083,.23),halo=glow(lamps,0x9cf8ff,0,5.98,.07,5.98,1.48,.55)
 for(let n of [hall,base,yard,room,snow,bleeding,hedge,notice,lamps])fuse(n)
 return {g,frame(s,n,t,cfg,distant=false){
 tunnel.visible=inTunnel(s,n*8)
 const sec=section(s,n),gate=gateAt(s,n*8),gateID=gateName(gate?.kind)
 const eventSpace=s.encounters?.some(o=>Math.abs(o.d-n*8)<=12)
 const center=gate&&gate.d===n*8,roomIndex=classroomAt(s,n)
 hall.visible=!!gate||!sec.ext&&(n+90)%9<4
 const sandy=cfg.weather===3
 if(sandy&&!desert)desert=desertTile(g,i)
 yard.visible=!sandy
 if(desert){
  desert.dunes.visible=sandy&&!tunnel.visible
  desert.oasis.visible=desert.dunes.visible&&!gate&&!eventSpace&&roomIndex===null&&!distant&&!s.items.some(o=>Math.abs(o.x)>4&&Math.abs(o.d-n*8)<9)
 }
 snow.visible=!distant&&cfg.weather===2;land.material=cache['land'+cfg.weather]??=new T.MeshLambertMaterial({color:[0x8c874e,0x466553,0xd1e4f2,0xd39855][cfg.weather]})
 for(let grass of lawns)grass.material.color.set([0x9c9e63,0x567974,0xedfaff,0xffcb89][cfg.weather])
 room.visible=!!gate&&gateID!==4&&gate.d-8===n*8;bleeding.visible=gateID===4
 if(gate)banner.material=labels[gateID]
 const mouth=sandy&&s.tunnels.some(t=>Math.min(Math.abs(t.start-n*8),Math.abs(t.end-n*8))<27)
 floor.material=sandy&&(mouth||sec.ext)?sandRoad:floorMats[sec.ext?1:0]
 campus.visible=!!center||roomIndex!==null
 if(campus.visible){
 hall.visible=false
 const side=center?Math.sign(gate.x):n%2?1:-1
 campus.position.x=side*9.25;campus.rotation.y=-side*.98
 labelRoom(center?gateID:roomIndex,sec.z)
 }
 garden.visible=!sandy&&!eventSpace&&!distant&&!gate&&!campus.visible&&n%5===1
 hedge.visible=!sandy&&!eventSpace&&!distant&&!campus.visible&&n%3===0&&!gate&&!s.items.some(o=>o.kind==='mehrshad'&&Math.abs(o.d-n*8)<10)
 notice.visible=!s.bikes.some(o=>Math.abs(o.d-8*n)<35)&&!eventSpace&&n>=0&&n%4===1&&!campus.visible&&!gate&&!s.items.some(o=>Math.abs(o.x)>4&&Math.abs(o.d-8*n)<10)
 if(notice.visible){notice.position.x=n%8===1?6.18:-6.18;notice.rotation.y=-Math.sign(notice.position.x)*.71;paper.material=prints[(Math.floor(n/4)+s.route)%8]}
 fallen.visible=n>=0&&n%7===3
 if(fallen.visible){fallen.position.x=n%2?4.62:-4.62;fallen.material=prints[(s.route+Math.floor(n/7))%8]}
 lamps.visible=!room.visible
 if(tunnel.visible){
  emergency.visible=!!s.powers[13]&&n%2===0
  hall.visible=campus.visible=garden.visible=notice.visible=hedge.visible=fallen.visible=snow.visible=false
  floor.material=mouth?sandRoad:tunnelFloor
  return false
 }
 const outage=cfg.weather===1&&cfg.flicker&&s.storm>.3&&sin(t*6+n*.4)>.42
 const on=!outage&&lamps.visible&&(gate||sec.lit)&&!(cfg.flicker&&sin(t*2.7+n)>.91&&cos(t*46)>.1)
 tube.material=on?ice:metal;halo.visible=!!on
 return on&&hall.visible
 }}
}
function desk(g,z=.31,w=1.55){
 for(let i of [-1,1])for(let j of [-1,1])box(g,ink,i*w*.431,.414,z+j*.265,.072,.835,.072)
 box(g,0x573828,0,.535,z+.267,w*.96,.54,.069)
 box(g,0xa7774a,0,.83,z,w,.103,.74)
 box(g,0x503523,0,.805,z+.371,w,.045,.016)
}
function seat(g){
 box(g,0x154f70,0,.49,0,.66,.092,.54);box(g,0x1a6289,0,.75,-.24,.66,.601,.081)
 for(let j of [-1,1])for(let i of [-1,1])box(g,dark,i*.254,.23,j*.175,.04,.46,.045)
}
function bottle(parent,type,x,y,z,size){
 const g=group(parent,x,y,z)
 const [body,label,name]={
  cola:[0x4e2519,0xb72219,'نوشابه'],malt:[0x875120,0x306038,'دلستر'],doogh:[0xf5f3df,0x145c9b,'آبعلی']
 }[type]
 g.scale.setScalar(size)
 loft(g,body,[[0,.18,.18],[.06,.21,.21],[.55,.21,.21],[.74,.19,.19],[.87,.095,.095],[1,.09,.09]])
 rod(g,label,[0,.22,0],[0,.53,0],.218)
 rod(g,label,[0,1,0],[0,1.065,0],.105)
 tag(g,name,0,.39,.22,.38,.157,'#'+label.toString(16),'#ffffff',90)
 box(g,0xffffed,-.12,.66,.16,.028,.18,.018)
 fuse(g)
}
function router(g){
 box(g,ink,0,.115,0,1,.22,.59)
 for(let j=0;j<4;j++){
  const x=(j-1.5)*.26
  rod(g,ink,[x,.16,-.24],[x*1.33,.78,-.34],.026)
  box(g,0x63edba,x,.12,.302,.09,.04,.02)
 }
 for(let i=-3;i<=3;i++)box(g,0x505b5d,.09*i,.232,0,.034,.014,.27)
 fuse(g)
}
function laptop(g){
 box(g,0x21252b,0,.925,.412,.673,.04,.352)
 box(g,0x20282c,0,1.136,.548,.68,.414,.035).rotation.x=.105
 for(let j=-5;j<=5;j++)for(let n=0;n<3;n++)box(g,0x88919a,j*.052,.949,.35+n*.045,.041,.012,.034)
 box(g,0x4ba9b0,0,1.033,.569,.55,.033,.01)
 tag(g,'۹۹٪',0,1.144,.58,.4,.153,'#003a41','#74faec')
}
export const standby=basic(0x8c4822),tuning=basic(0x8bffcf)
function radio(g){
 const set=g.userData.radio=group(g,.68,0,1.36)
 box(set,0x594132,0,.34,0,1,.68,.47)
 box(set,0xbe702a,0,.96,0,1.12,.58,.38)
 box(set,ink,0,.97,.198,1.04,.48,.025)
 for(const j of [-1,1]){
  egg(set,silver,j*.323,.96,.222,.19,.19,.036)
  egg(set,ink,j*.323,.96,.242,.166,.166,.038)
  egg(set,0x596470,j*.323,.96,.268,.081,.081,.018)
  box(set,ink,j*.31,1.31,0,.05,.15,.06)
 }
 box(set,ink,0,1.39,0,.66,.05,.06)
 rod(set,silver,[.45,1.24,0],[.7,1.97,0],.014)
 tag(set,'FM',0,.91,.226,.21,.115,'#172123','#fff')
 fuse(set)
 g.userData.tuner=box(set,standby,0,1.07,.228,.226,.092,.017)
 g.userData.light=glow(set,0x61ffcf,0,1.07,.28,.8,.53,.8)
}
export function object(type,variant=0){
 const g=new T.Group(),birds=[],side=roadside.includes(type)||gateName(type)!=null
 let person,marker,item,light,smoke,fx=[]
 if(type==='gun'){
 item=group(g);const silver=basic(0xffdd8f)
 box(item,silver,.107,.04,0,.454,.087,.074)
 box(item,0x553127,-.196,-.082,0,.106,.241,.08).rotation.z=-.38
 rod(item,brass,[-.169,.008,0],[-.021,.008,0],.091)
 box(item,silver,.31,.102,0,.028,.041,.04)
 line(item,brass,.014,[-.133,0,0],[-.08,-.103,0],[0,-.085,0],[.033,.022,0])
 glow(g,0xffaf36,0,1.07,-.11,1.62,1.27,.79)
 marker=group(g,0,1.745,0)
 for(let i of [-1,1])box(marker,gold,i*.077,0,0,.193,.041,.046).rotation.z=i*.62
 fuse(item)
 }else if(type==='red105'){
 tag(g,'۱۰۵',0,2.19,0,1.77,1.18,'#3d0103','#ff352c',88)
 box(g,0x39211a,0,1.2,-.063,1.961,3.28,.116)
 for(let i=0;i<7;i++)box(g,0x760509,i*.18-.46,1.54,.007,.056,.34+hash(i),.016)
 glow(g,0xff1918,0,1.51,.11,4.3,4.6,.64)
 }else if(type==='man'||side){
 const sitting=['qandi','mashhadi','rahim'].includes(type)||(type==='moza'&&variant%2)
 person=human(g,type==='man'?['kia','abtin','mehrshad','khadem'][variant%4]:type,30,sitting||type==='goli'?'seat':'stand')
 if(sitting)seat(g)
 if(type==='man'){
  marker=group(g,0,2.05,0)
  const orange=basic(0xff8000)
  for(const dir of [-1,1])box(marker,orange,dir*.055,.053,0,.186,.05,.046).rotation.z=dir*.79
  box(marker,orange,0,.145,0,.052,.176,.048)
  const splash=group(g)
  g.userData.drops=Array.from({length:10},(_,i)=>egg(splash,i%2?0xa5191b:0x821018,0,0,0,.026,.041,.024))
  g.userData.splash=splash
 }
 if(type==='mehrshad'){
  const court=group(g,3,-.033,-1)
  box(court,0x718058,0,.015,0,5.2,.04,5.8)
  for(let j of [-1,1]){
   box(court,0xf5ebca,j*2.52,.04,0,.05,.01,5.6)
   box(court,0xf5ebca,0,.04,j*2.8,5.06,.01,.05)
   rod(court,silver,[j*2.35,0,0],[j*2.35,1.72,0],.035)
   for(let a=0;a<6;a++)box(court,a%2?red:ice,j*2.16,1.73+a*.105,0,.033,.105,.033)
  }
  for(let j=-11;j<=11;j++)box(court,0xe7dcbf,j*.20,1.39,0,.008,.57,.012)
  for(let j=0;j<5;j++)box(court,0xe7dcbf,0,1.12+j*.14,0,4.7,.012,.014)
  const mates=[human(court,'abtin'),human(court,'khadem')]
  mates[0].g.position.set(.9,0,-1.7);mates[1].g.position.set(-1.2,0,1.4)
  const ball=egg(court,0xffe6a8,0,2,0,.12,.12,.12)
  g.userData.volley={ball,mates}
 }
 if(type==='goli'){
  const bike=group(g,0,0,.17)
  for(let z of [-.68,.67]){egg(bike,ink,0,.33,z,.117,.31,.31);egg(bike,silver,0,.33,z,.127,.19,.19)}
  rod(bike,metal,[0,.64,-.52],[0,.32,.69],.094)
  rod(bike,metal,[0,.96,.46],[0,.33,.67],.044)
  box(bike,0x7d251a,0,.75,.22,.38,.32,.54)
  box(bike,ink,0,.77,-.32,.37,.14,.53)
  rod(bike,silver,[-.32,1.04,.45],[.32,1.04,.45],.033)
  glow(bike,0xffe2a5,0,.84,.64,.42,.29,.26)
  for(const j of [-1,1]){
   rod(bike,silver,[j*.1,.36,.68],[j*.1,1.12,.42],.035)
   rod(bike,metal,[j*.18,.91,.48],[j*.35,1.24,.48],.022)
   egg(bike,ink,j*.35,1.24,.48,.084,.05,.034)
   egg(bike,metal,j*.116,.33,.67,.022,.125,.125)
  }
  box(bike,red,0,.79,-.76,.245,.083,.058)
  rod(bike,silver,[.22,.38,-.23],[.22,.5,-.81],.074)
  person.g.position.set(0,.66,0)
 }
 if(side){
 if(type!=='goli')tag(g,names[type],0,sitting?2.05:2.39,0,1.75,.46,'#152735','#fff1c8')
 if(type==='abbas'){
 desk(g);tag(g,'دوغ آبعلی',0,.55,.631,1.4,.382)
 for(let j=-2;j<=2;j++)bottle(g,'doogh',j*.224,.89,.36,.45)
 tag(g,'شیشه‌ای ۲۵۰ میلی‌لیتر',0,.355,.638,1.18,.14,'#174870')
 for(let j=0;j<5;j++)box(g,0x234d36,.48+j*.145,.26,.49,.041,.32,.055)
 box(g,0x377155,.77,.24,.25,.58,.47,.7)
 tag(g,'گازدار',.77,.25,.61,.46,.22,'#1c5340','#fff')
 }else if(type==='moza'){
 if(!sitting){person.torso.rotation.x=-.15;person.limbs[1].leg.rotation.x=-.88;person.limbs[1].shin.rotation.x=1.89}
 smoke=glow(g,0xe7e7de,.31,1.67,.34,.32,.41,.41)
 for(let j=0;j<4;j++){
 const bird=group(g)
 egg(bird,0x8095af,0,0,0,.11,.14,.245);egg(bird,0x2f545d,0,.14,.15,.092,.116,.11);egg(bird,brass,0,.168,.27,.03,.029,.051)
 birds.push({bird,wings:[-1,1].map(i=>egg(bird,0xabb7c6,.18*i,.02,0,.223,.04,.16))})
 }
 }else if(type==='abtin'){
 desk(g);box(g,ink,0,.928,.336,1.48,.114,.57)
 for(let j of [-1,1]){
 box(g,0x19151c,j*.975,.757,0,.431,1.514,.41)
 for(let y of [.432,1.09]){egg(g,0x4b4952,j*.975,y,.218,.19,.19,.041);egg(g,ink,j*.975,y,.25,.144,.14,.044)}
 rod(g,0x7a7786,[j*.389,.995,.36],[j*.389,1.002,.36],.203)
 fx.push(glow(g,j<0?0x58ffff:0xcf24fb,j*.971,1.31,.243,2.08,2.1,.87))
 }
 for(let j of [-1,1])for(let n=0;n<4;n++){
  box(g,n%2?0xfe8545:0x56f1ff,j*(.29+n*.094),.995,.591,.076,.012,.058)
  box(g,0x758390,j*.106,1.008,.18+n*.094,.085,.031,.033)
 }
 tag(g,'DJ  ABTIN',0,.521,.632,1.394,.359,'#250938','#79f4ff')
 }else if(type==='khadem'){desk(g);const wifi=group(g,0,.89,.39);wifi.scale.setScalar(.68);router(wifi);tag(g,'VPN  •  WiFi',0,.56,.63,1.326,.4,'#043632','#50ffb3')}
 else if(type==='goli'){
 egg(g,0xe1d8bc,.34,.185,.278,.18,.18,.18)
 for(let j=0;j<6;j++)egg(g,ink,.34+.121*cos(j),.185+.121*sin(j),.39,.05,.05,.049)
 }else if(sitting){
 desk(g,.405,1.85);laptop(g)
 if(type==='rahim'){
 const pad=group(g,.562,.956,.481);pad.rotation.x=-.28
 egg(pad,0xb4bbbf,0,.009,0,.167,.061,.063)
 for(let j of [-1,1])egg(pad,0x303342,.128*j,-.013,.002,.059,.087,.058)
 box(pad,0x111722,-.093,.022,.059,.058,.013,.008);box(pad,0x111722,-.093,.022,.059,.013,.055,.008)
 for(let n=0;n<3;n++)egg(pad,[0x4be2bd,0xff6964,0xffc544][n],.105+.032*cos(n*2.1),.024+.023*sin(n*2.1),.058,.011,.011,.01)
 tag(g,'دانلود بازی  ·  ۹۹٪',0,.497,.714,1.41,.334,'#112443','#9bdefa')
 for(let j of [-1,1])egg(pad,ink,j*.056,.05,.022,.026,.021,.026)
 fuse(pad)
 }
 if(type!=='rahim'){
 for(let j=0;j<3;j++)box(g,[0xcda77a,0x437975,0x934428][j],.63,.985+j*.055,.38,.39,.048,.32).rotation.y=j*.1
 tag(g,type==='qandi'?'اخطار سرعت':'دفتر انضباط',0,.54,.709,1.52,.32,'#6e2825')
 box(g,0xe0cda9,.543,.918,.451,.314,.073,.37);rod(g,0xf1e8d9,[-.57,.88,.33],[-.57,1.109,.33],.086)}
 }
 }
 }else if(['cola','malt','doogh'].includes(type)){
  for(const j of [-1,0,1])bottle(g,type,j*.344,0,j*.14,.81)
 }else if(type==='phone'){
  box(g,ink,0,.13,0,.52,.11,.91).rotation.x=.24
  box(g,0x51dddc,0,.19,0,.444,.028,.79).rotation.x=.24
  box(g,ink,0,.289,-.311,.14,.03,.04)
 }else if(type==='modem')router(g)
 else if(type==='laptop'){
  const pc=group(g,0,-1.36,-.55)
  pc.scale.setScalar(1.55);laptop(pc);fuse(pc)
 }else if(type==='files'||type==='papers'){
  for(let i=0;i<10;i++){
   box(g,i%3||type==='papers'?0xfff5d8:0xc27f32,sin(i)*.17,.034+i*.044,cos(i)*.1,.79,.046,.57).rotation.y=i*.17
  }
  if(type==='files')box(g,0xc5832c,0,.485,0,.83,.07,.65)
 }else if(type==='bin'){
  box(g,0x256459,0,.65,0,1.05,1.18,.94)
  box(g,0x183731,0,1.31,0,1.16,.14,1.03)
  for(const j of [-1,1])egg(g,ink,j*.51,.19,-.29,.085,.19,.19)
  tag(g,'بازیافت',0,.86,.477,.81,.33,'#e9e1bd','#17443d')
 }else if(type==='trash'){
  for(let j=0;j<7;j++)egg(g,j%2?0x434342:0x363b45,sin(j)*.47,.22,cos(j)*.29,.26,.22+hash(j)*.25,.27)
  for(let j=0;j<4;j++)box(g,0xb1a98d,cos(j)*.33,.49,sin(j)*.23,.18,.1,.23).rotation.z=j
 }else if(type==='speaker'){
  box(g,ink,0,.69,0,.97,1.38,.64)
  for(const y of [.37,1.01]){
   egg(g,silver,0,y,.32,.31,.31,.051)
   egg(g,0x28252c,0,y,.35,.27,.27,.066)
   egg(g,0xba8038,0,y,.41,.108,.108,.034)
  }
 }else if(type==='books'){
 for(let i=0;i<3;i++)for(let j=0;j<8+i*3;j++){
 const v=group(g,(i-1)*.512,.074+j*.113,0)
 v.rotation.y=sin(j*49)*.24
 box(v,0xe6d5a9,0,0,0,.49,.088,.67)
 box(v,[0x9d3928,0x266051,0xcb8c34][j%3],0,.052,0,.51,.027,.69)
 box(v,[0x9d3928,0x266051,0xcb8c34][j%3],0,0,.338,.51,.111,.03)
 }
 for(let v of [...g.children])for(let child of [...v.children]){g.attach(child);if(!v.children.length)v.removeFromParent()}
 }else if(type==='roadblock'){
 for(let j of [-1,1]){box(g,0x423d39,j*.77,.665,0,.126,1.33,.144);box(g,ink,j*.77,.11,0,.32,.196,.77)}
 box(g,0xebc175,0,1,0,2,.56,.18)
 for(let j=-3;j<=3;j++)box(g,0x982915,j*.262,1,.095,.14,.51,.01).rotation.z=-.37
 for(let j of [-1,1]){egg(g,red,j*.766,1.41,0,.086,.17,.086);fx.push(glow(g,0xff3d1b,j*.766,1.45,.15,.87,.87))}
 }else if(type==='drums'){
 for(let j of [-1,1]){
 const x=j*.444
 rod(g,j===1?0x992f1c:0x31718b,[x,0,0],[x,1.42,0],.418)
 for(let h of [.04,.52,1.02,1.42])rod(g,0x554744,[x,h-.04,0],[x,h,0],.437)
 box(g,0xf3d08a,x,.79,.41,.38,.38,.02).rotation.z=.786
 }
 }else if(type==='planter'){
 loft(g,0x9a4a30,[[0,.44,.44],[.72,.66,.66],[.74,.73,.73],[.86,.73,.73],[.86,0,0]])
 for(let i=0;i<17;i++)egg(g,i%2?0x567932:0x94a750,.36*sin(i),1+.42*hash(i),.38*cos(i),.13,.65,.122).rotation.z=sin(i)*.75
 }else if(type==='server'){
 box(g,ink,0,1.16,0,1.44,2.32,.928)
 for(let i=0;i<9;i++){
 box(g,0x49585d,0,.23+.23*i,.49,1.29,.19,.104)
 for(let j=0;j<4;j++)box(g,j===3?red:ice,.51-.09*j,.23+.23*i,.551,.051,.053,.02)
 }
 tag(g,'SERVER',0,2.15,.568,1.17,.294,'#422222')
 }else if(type==='bench'){
 for(let j of [-1,1]){
 box(g,0x4c4e55,.84*j,.39,0,.083,.78,.68)
 box(g,0x4c4e55,.84*j,1,-.33,.082,.87,.06)
 }
 for(let i=0;i<4;i++)box(g,0xc27c41,0,.742,.21*i-.32,2.043,.103,.194)
 for(let i=0;i<3;i++)box(g,0x985636,0,.929+.187*i,-.33,2.043,.17,.127)
 }else if(type==='trolley'){
  for(let j of [-1,1])for(let z of [-.54,.54])egg(g,ink,j*.65,.18,z,.13,.17,.17)
  for(let h of [.37,1.02])box(g,0x4d7076,0,h,0,1.48,.10,1.28)
  for(let j of [-1,1])for(let z of [-.57,.57])rod(g,silver,[j*.64,.21,z],[j*.64,1.21,z],.05)
 }else if(type==='barrier'){
  for(let j of [-1,1])box(g,0x3e4543,j*.68,.66,0,.14,1.32,.29)
  box(g,0xffa425,0,1.02,0,2.04,.48,.21)
  for(let j=-2;j<=2;j++)box(g,0x302b29,j*.40,1.02,.12,.17,.45,.02).rotation.z=.49
 }else if(type==='crates'){
  for(let j=0;j<3;j++){
   const crate=group(g,(j%2-.5)*.8,.28+Math.floor(j/2)*.52,j===2?.1:0)
   box(crate,0x726041,0,0,0,.81,.55,.72)
   for(let x of [-.27,.27])box(crate,0xa18251,x,0,.37,.085,.55,.03)
   fuse(crate)
  }
 }else if(type==='tires'){
  for(let j=0;j<4;j++)loft(g,j%2?0x303638:0x24292a,[[j*.24,.52,.52],[j*.24+.05,.61,.61],[j*.24+.19,.61,.61],[j*.24+.24,.49,.49],[j*.24+.24,.31,.31]])
 }else if(type==='locker'){
 box(g,0x403938,0,1.225,0,1.675,2.45,.676)
 for(let j of [-1,1]){
 box(g,j<0?0x764238:0x975a43,j*.414,1.223,.348,.795,2.383,.053)
 for(let i=0;i<6;i++)box(g,ink,j*.414,2.225-i*.059,.38,.53,.026,.012)
 box(g,brass,j*.104,1.332,.398,.089,.293,.051)
 }
 }else if(type==='rubble'){
 for(let i=0;i<26;i++){let a=i*2.4,m=i/26;box(g,[0x695747,0x8f6c52,0xaba18c,0x62413a][i%4],m*.825*sin(a),.15+.886*(1-m),m*.601*cos(a),.473,.37,.518).rotation.set(.45*i,a,.36*i)}
 }else if(type==='cart'){
 box(g,0x4a524c,0,.841,0,1.673,1.096,1.028)
 for(let j of [-1,1])for(let i of [-1,1])egg(g,ink,j*.64,.204,i*.364,.114,.213,.213)
 box(g,0x262f2e,0,1.409,0,1.78,.123,1.116)
 for(let j=-3;j<=3;j++)box(g,brass,j*.209,.816,.519,.133,.294,.014).rotation.z=-.393
 }else{
 desk(g,0,1.943)
 for(let i of [-1,1]){const g2=group(g,i*.442,.91,0);seat(g2);g2.rotation.y=.63*i;fuse(g2)}
 }
 if(radios.includes(type))radio(g)
 if(obstacleScale[type])g.scale.setScalar(obstacleScale[type])
 if(side)g.scale.setScalar(1.72)
 if(type==='man')g.scale.setScalar(1.36)
 fuse(g);shadow(g,side?2.61:2.96,2.04)
 return {g,person,birds,marker,item,fx,smoke}
}


// One pooled miniature scene per action, using the same rigs as the roadside cast.
export function encounter(kind){
 const g=new T.Group(),actors=[]
 const snores=[]
 const pair=kind==='greeting'||kind==='laughter'
 const seated=kind==='nap'||kind==='code'
 const names={greeting:['kia','abbas'],laughter:['mehrshad','abtin'],code:['rahim'],nap:['moza'],fitness:['goli'],bluetooth:['abtin'],volley:['mehrshad']}
 for(const [i,name] of names[kind].entries()){
  const actor=human(g,name,30,seated?'seat':'stand')
  actors.push(actor)
  const side=i?1:-1
  actor.g.position.x=pair?side*(kind==='greeting'?.54:.48):0
  actor.g.rotation.y=pair?-side*(kind==='greeting'?pi/2:.81):0
  shadow(actor.g,1.3,1)
 }
 if(seated){
  seat(g);desk(g,.6)
  if(kind==='code'){
   const laptop=group(g,0,.91,.5)
   laptop.scale.setScalar(.75)
   box(laptop,ink,0,0,0,.78,.042,.42)
   box(laptop,ink,0,.221,.19,.78,.46,.052)
   tag(laptop,'</>',0,.22,.221,.62,.32,'#0c2638','#51f1dd',90)
   glow(laptop,0x89e6ee,0,.24,-.04,1.2,1,.5)
   fuse(laptop)
  }else{
   for(let j=0;j<3;j++){
    const z=group(g,-.15+j*.125,1.39+j*.205,.47)
    const w=.09+j*.037
    for(const dir of [-1,1])box(z,ice,0,dir*w*.48,0,w,.024,.024)
    box(z,ice,0,0,0,.024,1.35*w,.024).rotation.z=-.75
    snores.push(z)
   }
   box(g,0xc4ae8b,0,.893,.52,.72,.042,.44)
   box(g,0xf8e6bc,0,.92,.52,.68,.02,.415)
   box(g,0x9d4131,0,.942,.52,.71,.03,.44)
  }
 }
 let ball
 if(kind==='volley'){
  ball=group(g)
  egg(ball,0xffedb2,0,0,0,.18,.18,.18)
  for(const j of [-1,1])egg(ball,0x1857bd,.084*j,0,0,.049,.166,.166)
  fuse(ball)
 }
 if(kind==='bluetooth'){
  const phone=group(actors[0].limbs[0].fore,0,-.32,.03)
  box(phone,ink,0,0,0,.17,.29,.035)
  for(const side of [-1,1])tag(phone,'♫',0,0,.021*side,.16,.26,'#102868','#78f6ff',95)
  for(const j of [-1,1]){
   box(g,ink,j*.82,.46,0,.52,.92,.49)
   for(const y of [.29,.69])egg(g,0x437fbd,j*.82,y,.25,.18,.18,.047)
  }
 }
 if(kind==='fitness'){
  for(const {fore} of actors[0].limbs){
   const weight=group(fore,0,-.28,0)
   rod(weight,silver,[-.195,0,0],[.195,0,0],.034)
   for(const j of [-1,1]){
    rod(weight,ink,[.1*j,0,0],[.177*j,0,0],.124)
    rod(weight,0xd69f41,[.178*j,0,0],[.196*j,0,0],.054)
   }
   fuse(weight)
  }
 }
 fuse(g);g.scale.setScalar(1.79)
 return {g,animate(t){
  const tap=Math.min(1,.78+.33*cos(t*4))
  for(const [i,a] of actors.entries()){
   a.animate(t)
   if(kind==='volley'){
    const reach=Math.max(0,cos(t*3))
    ball.position.set(.27+.75*(1-reach),1.95+Math.sin(t*3)*.7,1.35-1.04*cos(t*3))
    ball.rotation.z=t*6
    a.h.rotation.x=-.34*sin(t*3)
    a.limbs[1].arm.rotation.x=-1.1-reach*1.78
    a.limbs[1].fore.rotation.x=-.39
   }else if(kind==='bluetooth'){
    a.h.rotation.z=.14*sin(t*6)
    a.limbs[0].arm.rotation.x=-.97
    a.limbs[0].fore.rotation.x=-1.28
    a.limbs[1].arm.rotation.x=-1.91+.55*sin(t*5)
   }else if(kind==='greeting'){
    // Facing each other, the raised palms meet on the same side.
    a.h.rotation.y=.04*sin(3*t)
    const {arm,fore}=a.limbs[i]
    arm.rotation.set(-.42-tap*1.32,0,0)
    fore.rotation.set(-.9+.48*tap,0,0)
   }else if(kind==='laughter'){
    const wave=sin(t*12+i)
    a.torso.rotation.x=.24+.104*wave
    a.h.rotation.x=-.46+.15*wave
    for(const {arm,fore,j} of a.limbs){
     arm.rotation.set(-.54,0,j*.038)
     fore.rotation.set(-1.94,.0,-.72*j)
    }
   }else if(kind==='nap'){
    a.torso.rotation.x=.75+.05*sin(t*2)
    snores.forEach((z,n)=>{z.position.y=1.41+n*.205+.06*sin(t*3-n);z.scale.setScalar(.84+.16*sin(t*3-n))})
    a.h.rotation.x=.43
    a.h.rotation.z=-.3
    for(const {arm,fore,j} of a.limbs){
     arm.rotation.set(-1.81,0,j*.35);fore.rotation.set(-.96,0,-.9*j)
    }
   }else if(kind==='code'){
    a.torso.rotation.x=.045
    a.h.rotation.x=.28+.09*sin(t*2)
    for(const {arm,fore,j} of a.limbs){
     arm.rotation.set(-.4,0,0);fore.rotation.set(-1.81+.15*j*sin(t*16),0,-.23*j)
    }
   }else{
    for(const {arm,fore,j} of a.limbs){
     arm.rotation.set(-.18,0,j*.23)
     fore.rotation.set(-1.48-1.03*j*sin(t*4),0,0)
    }
   }
  }
 }}
}
