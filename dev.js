import './build.js'
import {createServer} from 'node:http'
import {localDB} from './local-db.js'
import {readFileSync} from 'node:fs'
import {resolve,extname,sep} from 'node:path'
import worker from './server.js'
const {env}=localDB('local.sqlite')
const pi=process.argv.indexOf('--port'),port=Number(pi>0?process.argv[pi+1]:process.env.PORT||5173)
const root=resolve('dist/client')
createServer(async(req,res)=>{
 try{
 let url=new URL(req.url,'http://'+req.headers.host)
 if(url.pathname.startsWith('/api/')){
 let chunks=[];for await(let a of req)chunks.push(a)
 let headers=new Headers(req.headers)
 let r=await worker.fetch(new Request(url,{method:req.method,headers,body:req.method==='POST'?Buffer.concat(chunks):undefined}),env)
 res.writeHead(r.status,Object.fromEntries(r.headers));res.end(await r.text());return
 }
 let path=resolve(root,'.'+(url.pathname==='/'?'/index.html':url.pathname))
 if(!path.startsWith(root+sep))throw Error()
 let bytes=readFileSync(path)
 if(url.pathname.startsWith('/build-'))res.setHeader('Cache-Control','public, max-age=31536000, immutable')
 res.setHeader('content-type',({'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg'})[extname(path)]||'application/octet-stream');res.end(bytes)
 }catch{res.writeHead(404);res.end()}
}).listen(port,pi>0?'0.0.0.0':'127.0.0.1',()=>console.log('http://localhost:'+port))
