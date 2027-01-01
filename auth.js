import {fresh} from './core.js'
const encoder=new TextEncoder()
const hex=bytes=>Array.from(new Uint8Array(bytes),a=>a.toString(16).padStart(2,'0')).join('')
const random=()=>hex(crypto.getRandomValues(new Uint8Array(32)))
const digest=async text=>hex(await crypto.subtle.digest('SHA-256',encoder.encode(text)))
async function hash(password,salt){
 const key=await crypto.subtle.importKey('raw',encoder.encode(password),'PBKDF2',false,['deriveBits'])
 return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:encoder.encode(salt),iterations:100000},key,256))
}
function equal(a,b){
 if(!a||!b||a.length!==b.length)return false
 let diff=0
 for(let i=0;i<a.length;i++)diff|=a.charCodeAt(i)^b.charCodeAt(i)
 return diff===0
}
const age=180*86400
export async function identity(req,a,data,db,q,reply,bad){
 const secure=new URL(req.url).protocol==='https:',cookie=secure?'__Host-h105':'h105'
 const key=(req.headers.get('Cookie')||'').split(';').map(s=>s.trim()).find(s=>s.startsWith(cookie+'='))?.split('=')[1]
 const now=Date.now(),old=key&&await digest(key)
 const set=(val,max)=>cookie+'='+val+'; Path=/; Max-Age='+max+'; HttpOnly; SameSite=Lax'+(secure?'; Secure':'')
 if(a==='logout'){
 if(old)await q('DELETE FROM sessions WHERE digest=?',old).run()
 return reply({ok:true},200,set('',0))
 }
 if(!['register','guest','login'].includes(a)){
 if(!old)return null
 return q('SELECT accounts.uid,accounts.guest FROM sessions JOIN accounts USING(uid) WHERE digest=? AND expires>?',old,now).first()
 }
 const nick=typeof data.name==='string'?data.name.trim().normalize('NFKC').replaceAll('ي','ی').replaceAll('ك','ک'):''
 const pass=data.password,guest=a==='guest',handle=nick.toLowerCase()
 if(!/^[-_a-zA-Z0-9\u0621-\u063A\u0641-\u064Aپچژگکی۰-۹]{2,18}$/u.test(nick))return bad('نام کاربری باید ۲ تا ۱۸ حرف یا عدد باشه')
 if(!guest&&(typeof pass!=='string'||pass.length<8||pass.length>128))return bad('رمز باید بین ۸ تا ۱۲۸ کاراکتر باشه')
 const ip=await digest((req.headers.get('CF-Connecting-IP')||'local')+':'+Math.floor(now/300000))
 const throttle=await q('INSERT INTO throttle VALUES(?,1,?) ON CONFLICT(bucket) DO UPDATE SET tries=tries+1 RETURNING tries',ip,now+300000).first()
 if(throttle.tries>30)return bad('تعداد تلاش زیاد بود. چند دقیقه دیگه امتحان کن.',429)
 let uid=random(),ops=[]
 if(a==='login'){
 const record=await q('SELECT * FROM accounts WHERE handle=? AND guest=0',handle).first()
 const h=await hash(pass,record?.salt||random())
 if(!equal(h,record?.verifier))return bad('نام کاربری یا رمز اشتباهه',401)
 uid=record.uid
 }else{
 const salt=guest?null:random(),verifier=guest?null:await hash(pass,salt)
 ops.push(q('INSERT INTO accounts VALUES(?,?,?,?,?)',uid,guest?'guest:'+uid:handle,salt,verifier,Number(guest)),q('INSERT INTO players(uid,nick,profile) VALUES(?,?,?)',uid,guest?nick+'#'+uid.slice(0,6):nick,JSON.stringify(fresh())))
 }
 const raw=random()
 if(old)ops.push(q('DELETE FROM sessions WHERE digest=?',old))
 ops.push(q('INSERT INTO sessions VALUES(?,?,?)',await digest(raw),uid,now+age*1000),q('DELETE FROM sessions WHERE expires<?',now),q('DELETE FROM throttle WHERE until_ms<?',now))
 try{await db.batch(ops)}catch(err){if(/unique/i.test(err.message))return bad('این نام کاربری قبلاً ثبت شده',409);throw err}
 const row=await q('SELECT nick,profile FROM players WHERE uid=?',uid).first()
 return reply({guest,name:row.nick.split('#')[0],p:JSON.parse(row.profile)},200,set(raw,age))
}
