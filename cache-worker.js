// Only versioned, public game resources. Never intercept sessions or scores.
const prefix='helli105-static-',version='__BUILD__',bucket=prefix+version
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim()
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==bucket)await caches.delete(key)
})()))
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url)
 if(req.method!=='GET'||req.headers.has('range')||url.origin!==self.location.origin||
    !url.pathname.startsWith('/'+version+'/')||url.search||!/[.](webp|png|woff2|js|css|mp3|json)$/.test(url.pathname))return
 event.respondWith((async()=>{
  const cache=await caches.open(bucket).catch(()=>null)
  const hit=await cache?.match(req).catch(()=>null)
  if(hit)return hit
  const res=await fetch(req)
  if(cache&&res.status===200&&!res.redirected&&!/html/.test(res.headers.get('content-type'))&&!/private|no-store/.test(res.headers.get('cache-control'))){
   const write=cache.put(req,res.clone()).catch(()=>{})
   event.waitUntil(write)
  }
  return res
 })())
})
