import assert from 'node:assert/strict'
import {createCanvas, Image,Path2D,Canvas} from '@napi-rs/canvas'
import {readFileSync} from 'node:fs'
import {availableLooks,buy,cast,fresh,lookOptions,start} from './core.js'
Object.assign(globalThis,{Image,HTMLImageElement:Image,HTMLCanvasElement:Canvas,Path2D,OffscreenCanvas:Canvas,self:globalThis,window:globalThis,devicePixelRatio:1,innerWidth:480,innerHeight:680,document:{createElement:()=>createCanvas(1,1),createElementNS:()=>createCanvas(1,1)},fetch:async path=>new Response(readFileSync(path))})
const scene=await import('./scene.js')
process.chdir('public')
const canvas=createCanvas(480,680)
await scene.init(canvas)
let p=fresh()
p.money=5000
let checked=0
for(let i=19;i<19+cast.length;i++){
 assert(buy(p,i))
 const options=availableLooks(i).filter(id=>lookOptions[id])
 assert(options.length>=2)
 assert(!buy(p,availableLooks(i===19?20:19).find(id=>lookOptions[id])))
 const balance=p.money
 for(const look of options){
  assert(buy(p,look))
  assert.equal(p.money,balance)
  scene.display(p,'rider')
  scene.draw(start(p,37),{quality:1,weather:0},500,'shop')
  checked++
 }
 assert(buy(p,i===19?20:19))
 assert(buy(p,i))
 assert.equal(p.equip[5],options.at(-1))
}
console.log(checked+' variants rendered and tested across '+cast.length+' riders')
