// Run after "npm run build" with webgpu@0.6.2 and @napi-rs/canvas@1.2.1
// installed as test-only dependencies. This validates Three.js resource
// bindings through Dawn's null backend. It does not compare rendered pixels.
import {create,globals} from 'webgpu'
import {createCanvas,Image,Path2D,Canvas} from '@napi-rs/canvas'
import {readdirSync,readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {start,step,choose,fresh} from './core.js'

Object.assign(globalThis,globals,{
 Image,HTMLImageElement:Image,HTMLCanvasElement:Canvas,Path2D,OffscreenCanvas:Canvas,
 VideoFrame:class{},ImageBitmap:class{},HTMLVideoElement:class{},
 self:globalThis,window:globalThis,devicePixelRatio:1,
 requestAnimationFrame:()=>1,cancelAnimationFrame:()=>{},
 document:{createElement:()=>createCanvas(1,1),createElementNS:()=>createCanvas(1,1)}
})
navigator.gpu=create(['backend=null'])
const root=resolve('dist/client',readdirSync('dist/client').find(x=>x.startsWith('build-')))
const renderer=resolve(root,readdirSync(root).find(x=>x.startsWith('scene-')))
const view=await import(pathToFileURL(renderer))
process.chdir(root)
globalThis.fetch=async path=>new Response(readFileSync(path))
let cfg,frame
const errors=[]
const target={
 configure(c){
  cfg=c
  c.device.addEventListener('uncapturederror',event=>errors.push(event.error.message))
  // Dawn on Node has no DOM image importer. Texture creation and bindings
  // are real, but no image data needs to be uploaded for this test.
  c.device.queue.copyExternalImageToTexture=()=>{}
 },
 getCurrentTexture(){
  if(!frame||frame.width!==canvas.width||frame.height!==canvas.height){
   frame?.destroy()
   frame=cfg.device.createTexture({size:[canvas.width,canvas.height],format:cfg.format,usage:cfg.usage})
  }
  return frame
 }
}
const canvas={width:400,height:300,style:{},getContext(type){assert.equal(type,'webgpu');return target}}
const p=fresh()
try{
 await view.init(canvas)
 for(let n=0;n<24;n++){
  const seed=n*10171,settings={quality:n%3,weather:n%4}
  globalThis.innerWidth=n%3===0?398:1024
  globalThis.innerHeight=n%3===0?846:640
  // Repeat the same loadout first to reproduce the original failure.
  if(n>=2)p.equip=[6+n%4,10+n%3,13+(n>>1)%3,16+(n>>2)%3,19+n%11,30+n%3,34+n%2,36+n%3]
  view.display(p,n%2?'rider':'chaser');view.draw(null,settings,300,'shop');view.draw(null,settings,500,'cards');view.outfit(p)
  const s=start(p,seed)
  view.draw(s,settings,0,'play')
  if(!seed)continue
  for(let i=0;i<2000;i++){
   s.hp=100;s.gap=12;step(s,1)
   if(s.cards)choose(s,0)
   if(i%80===0)view.draw(s,settings,i,'play')
  }
  s.death=1;s.end=n%2?'wreck':'caught'
  view.draw(s,settings,2100,'ending')
  await cfg.device.queue.onSubmittedWorkDone()
 }
 assert.deepEqual(errors,[])
 console.log('PASS: 24 WebGPU launches, retries and loadout changes')
}finally{
 frame?.destroy()
 view.shutdown()
 delete navigator.gpu
}
