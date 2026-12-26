const prefix='rosiecraft-family-';
const cacheId=prefix+'a3d14b5257ea35';
const files=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./favicon.ico","./assets/game-a3d14b5257ea35.js","./assets/game-a3d14b5257ea35.css"];
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(cacheId);
  await c.addAll(files.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const ids=await caches.keys();
  await Promise.all(ids.filter(k=>k.startsWith(prefix)&&k!==cacheId).map(k=>caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
  e.respondWith((async()=>{
    const cache=await caches.open(cacheId);
    const cached=await cache.match(req,{ignoreSearch:true});
    if(cached && req.mode!=='navigate') return cached;
    try {
      const response=await fetch(req,{cache:'no-cache'});
      if(response.ok || !cached)return response;
    } catch(error){ if(!cached) throw error; }
    return cached;
  })());
});
