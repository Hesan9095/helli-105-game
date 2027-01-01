import {activate} from './core.js'
import {identity} from './auth.js'
import {start,step,choose,buy,earn,upgrade} from './core.js'
const reply=(a,status=200,cookie)=>Response.json(a,{status,headers:{'Cache-Control':'no-store',...(cookie?{'Set-Cookie':cookie}:{})}})
const bad=(msg='درخواست نامعتبر',code=400)=>reply({error:msg},code)
// The first request on the new season retires old runs and resets scores once.
const release='1.19'
const ready=new WeakMap()
export async function season(db){
 if(!ready.has(db))ready.set(db,(async()=>{
 if(await db.prepare("SELECT 1 FROM seasons WHERE release=?").bind(release).first())return
 await db.batch([
 db.prepare("UPDATE players SET best=0, profile=json_set(json_remove(profile,'$.finishReceipt'),'$.best',0,'$.last',0),token=NULL,started=NULL,seed=NULL WHERE NOT EXISTS (SELECT 1 FROM seasons WHERE release=?)").bind(release),
 db.prepare("INSERT OR IGNORE INTO seasons(release,reset_at) VALUES (?,?)").bind(release,Date.now())
 ])
 })().catch(err=>{ready.delete(db);throw err}))
 return ready.get(db)
}
export default {async fetch(req,env){
 const u=new URL(req.url),a=u.pathname.slice(5)
 if(!u.pathname.startsWith('/api/')){
  const asset=await env.ASSETS.fetch(req)
  if(!/^\/build-[a-f0-9]{12}\//.test(u.pathname)||asset.status!==200||/html/.test(asset.headers.get('content-type')))return asset
  const result=new Response(asset.body,asset)
  result.headers.set('Cache-Control','public, max-age=31536000, immutable')
  return result
 }
 if(req.method!=='POST'||(req.headers.get('Origin')&&!['https://'+u.host,u.origin].includes(req.headers.get('Origin')))||!req.headers.get('Content-Type')?.startsWith('application/json'))return bad()
 if(Number(req.headers.get('content-length'))>1100000)return bad()
 const q=(sql,...args)=>env.DB.prepare(sql).bind(...args)
 try{
 await season(env.DB)
 if(a==='members')return reply((await env.DB.prepare("SELECT nick,best FROM players JOIN accounts USING(uid) WHERE best>0 AND guest=0 ORDER BY best DESC,nick LIMIT 500").all()).results)
 if(a==='top')return reply((await env.DB.prepare("SELECT CASE WHEN guest=1 THEN substr(nick,1,instr(nick,'#')-1) ELSE nick END AS nick,best,coalesce(guest,0) guest FROM players LEFT JOIN accounts USING(uid) WHERE best>0 ORDER BY best DESC,nick LIMIT 500").all()).results)
 const raw=await req.text()
 if(raw.length>1100000)return bad()
 const data=JSON.parse(raw)
 if(!data||typeof data!=='object')return bad()
 const session=await identity(req,a,data,env.DB,q,reply,bad)
 if(session instanceof Response)return session
 if(!session)return a==='me'?reply({anonymous:true}):bad('دوباره وارد شو',401)
 const id=session.uid,guest=!!session.guest
 const row=await q('SELECT * FROM players WHERE uid=?',id).first()
 if(!row)return bad('پروفایل پیدا نشد')
 const p=upgrade(JSON.parse(row.profile)),name=row.nick.split('#')[0]
 p.best=Math.max(row.best,p.best||0,p.last||0)
 const receipt=typeof data.receipt==='string'&&/^[a-f0-9-]{36}$/.test(data.receipt)?data.receipt:null
 // A retry after a lost response must not pay out or replay the same run twice.
 if(a==='finish'&&!row.token&&receipt&&p.finishReceipt?.id===receipt)
  return reply({name,p,guest,newBest:p.finishReceipt.newBest,passed:[],alreadySaved:true})
 if(a==='start'){
 const weather=[1,2,3,4].includes(data.weather)?data.weather:0
 const token=crypto.randomUUID()+'.'+weather,seed=crypto.getRandomValues(new Uint32Array(1))[0]
 const ok=await q('UPDATE players SET token=?,started=?,seed=? WHERE uid=? AND profile=?',token,Date.now(),seed,id,row.profile).run()
 return ok.meta.changes?reply({token,seed,p}):bad()
 }
 let passed=[],newBest=false
 if(a==='buy'||a==='finish'){
 if(a==='buy'){if(!buy(p,data.i))return bad('اعتبار کافی نیست')}
 else{
 if(!row.token||data.token!==row.token||!Array.isArray(data.log)||data.log.length>60000)return bad('این دست قبلاً ثبت شده یا منقضی شده')
 let s=start(p,row.seed,Number(row.token.split('.')[1]||0)),m=0
 for(const [t,i] of data.log){
 if(!Number.isInteger(t)||t<s.t||t>360000||t>(Date.now()-row.started+2500)*.06||!Number.isInteger(i)||i<0||i>36)return bad()
 while(s.t<t){if(s.cards||s.end)return bad();step(s,m)}
 if(i>=35){if(!activate(s,i-35))return bad()}else if(i>=32){if(!s.cards)return bad();choose(s,i-32)}else m=i
 }
 if(!s.end)return bad('پایان بازی تأیید نشد')
 const before=p.best
 earn(p,s)
 newBest=p.best>before
 if(receipt)p.finishReceipt={id:receipt,newBest}
 if(newBest&&!guest){
  const rows=await q('SELECT nick FROM players JOIN accounts USING(uid) WHERE guest=0 AND uid<>? AND best>0 AND best>=? AND best<? ORDER BY best DESC,nick',id,before,p.best).all()
  passed=rows.results.map(r=>r.nick)
 }
 }
 let updated=await q('UPDATE players SET profile=?,best=MAX(best,?),token=NULL WHERE uid=? AND profile=? AND token IS ?',JSON.stringify(p),p.best,id,row.profile,row.token).run()
 if(!updated.meta.changes)return bad('حساب در جای دیگری تغییر کرده')
 }
 return reply({name,p,guest,passed,newBest})
 }catch(e){console.error(e.message);return bad('خطای ثبت اطلاعات',500)}
}}
