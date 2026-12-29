const C='linetrax-1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.add('./')));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.mode!=='navigate')return;
 e.respondWith((async()=>{
  const c=await caches.open(C),garde=await c.match('./');
  const reseau=fetch(e.request).then(r=>{if(r.ok)c.put('./',r.clone());return r});
  if(!garde)return reseau;
  return Promise.race([reseau.then(r=>r.ok?r:garde),new Promise(ok=>setTimeout(()=>ok(garde),4000))]).catch(()=>garde)
 })())});
