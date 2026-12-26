// Kampüslü: Ayazağa
const CACHE='kampusluaz-v1.0';
const files=['./','index.html','surum.json','manifest.webmanifest','apple-touch-icon.png','icon-192.png','icon-512.png','icon-192-maskable.png','icon-512-maskable.png'];
const urls=new Set(files.map(file=>new URL(file,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll([...urls].map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const names=await caches.keys();
 await Promise.all(names.filter(k=>/^kampusluaz-v\d/.test(k)&&k!==CACHE).map(k=>caches.delete(k)));
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);
 url.search='';url.hash='';
 if(!urls.has(url.href))return;
 e.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  try{
   const r=await fetch(e.request);
   if(r.ok&&!r.redirected)await cache.put(url.href,r.clone()).catch(()=>{});
   return r
  }catch{return await cache.match(url.href)||Response.error()}
 })())
});
