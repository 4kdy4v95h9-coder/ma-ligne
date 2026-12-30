const C='linetrax-1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.add('./')));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.mode!=='navigate')return;
 e.respondWith((async()=>{
  const c=await caches.open(C),url=e.request.url,garde=await c.match('./'),exact=await c.match(url);
  const reseau=fetch(url,{cache:'no-store'}).then(async r=>{if(r.ok){const a=r.clone(),b=r.clone();await c.put('./',a);for(const k of await c.keys())if(k.url.includes('?v='))await c.delete(k);await c.put(url,b)}return r});
  if(!garde)return reseau;
  const sur=reseau.then(r=>r.ok?r:garde).catch(()=>garde);
  if(!exact)return sur;
  return Promise.race([sur,new Promise(ok=>setTimeout(()=>ok(garde),4000))])
 })())});
