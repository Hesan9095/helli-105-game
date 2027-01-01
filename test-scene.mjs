import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {createCanvas, Image,Path2D, Canvas} from '@napi-rs/canvas'
import {readFileSync,writeFileSync} from 'node:fs'
import {start,step,choose,fresh,fill} from './core.js'
Object.assign(globalThis,{Image,HTMLImageElement:Image,HTMLCanvasElement:Canvas,Path2D,OffscreenCanvas:Canvas,self:globalThis,window:globalThis,devicePixelRatio:1,
 document:{createElement:()=>createCanvas(1,1),createElementNS:()=>createCanvas(1,1)},
 fetch:async path=>new Response(readFileSync(path))})
const scene=await import('./scene.js')
process.chdir('public')
let a=createCanvas(680,440)
await scene.init(a)
let p=fresh(),s=start(p,7654)
scene.outfit(p)
for(let [i,w,h,d,n,m] of [[28,800,480,114,3],[29,800,480,260,3],[30,800,480,260,3],[21,800,480,115,3],[22,800,480,177,3],[23,800,480,236,3],[24,800,480,170,3],[25,800,480,265,3],[26,390,816,275,3],[27,390,816,175,3],[11,740,442,0,0,'intro'],[12,390,844,0,1,'intro'],[13,740,442,0,0,'intro'],[14,740,442,0,2,'intro'],[1,740,442,95,3],[2,366,765,93,3],[3,748,455,143,2],[4,744,442,201,0],[5,740,460,401,1],[6,775,428,154,0,'cards'],[7,367,806,148,0,'cards'],[8,392,821,141,1,'shop'],[9,720,446,145,1,'shop'],[10,720,446,42,0],[15,740,442,44,0],[16,740,442,44,0],[17,740,442,44,0]]){
 globalThis.innerWidth=w;globalThis.innerHeight=h
 if(i>=21||i===11)s=start(p,i>=28?64:7654)
 s.d=d;fill(s)
 if(i>=22&&i!==28){
  const f=s.forks[0]
  f.choice=[22,23,26].includes(i)?f.bridge:-f.bridge
  s.x=f.choice*3.15
  if(i>=29){s.gallop=1;s.v=29;s.stride=i===29?.1:1.7}
 }
 if(m==='shop')scene.display(p,i===8?'mount':'chaser')
 if(i===10){s=start(p,364);s.d=42;s.runnerGap=s.gap=4.35;scene.outfit(p)}
 if(i>=15&&i<18){
 const kind=['mehrshad','goli','red105'][i-15]
 if(i===16)s.bikes=[{id:916,kind,x:-5.55,d:20,bikeX:-3.2,look:1,turn:1,raceDistance:4}]
 else s.items.push({id:900+i,kind,x:i===15?-5.55:5.55,d:i===17?56:53})
 }
 console.log(i,d,s.items.filter(o=>o.d>=d&&o.d<d+50).map(o=>o.kind))
 scene.draw(s,{quality:2,weather:n},({11:770,12:2340,13:4510,14:6720})[i]||5000,m)
 writeFileSync(join(tmpdir(),'h105-scene-'+i+'.png'),a.toBuffer('image/png'))
}
