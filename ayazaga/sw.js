// Kampüslü: Ayazağa
const CACHE='kampusluaz-v1.4',EK='kampuslu-ek1';
const files=['./','surum.json','manifest.webmanifest','apple-touch-icon.png','icon-192.png','icon-512.png','icon-192-maskable.png','icon-512-maskable.png'];
const kok=new URL('./',self.registration.scope).href,urls=new Set(files.map(file=>new URL(file,kok).href));
// index.html ile ./ aynı sayfadır; telefonda tek kopya durur.
const adres=a=>{const u=new URL(a);u.search='';u.hash='';return u.href===kok+'index.html'?kok:u.href};
// 'no-cache' = sunucuya "değişti mi" diye sorar. Sayfa az önce indiyse 304 döner, oyun ikinci kez inmez.
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await Promise.all([...urls].map(async url=>{
  const r=await fetch(new Request(url,{cache:'no-cache'}));
  if(!r.ok||r.redirected)throw new Error(url+' '+r.status);
  await cache.put(url,r)
 }));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const names=await caches.keys();
 await Promise.all(names.filter(k=>/^kampusluaz-v\d/.test(k)&&k!==CACHE).map(k=>caches.delete(k)));
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=adres(e.request.url);
 // Manzaralar ve çalgı kaydı sürümden sürüme değişmez: telefondaki kopya varsa ağa hiç çıkılmaz.
 if(/\/(manzara\/[\w-]+\.webp|calgi\.mp3)$/.test(url)&&url.startsWith(self.location.origin)){
  e.respondWith((async()=>{
   const cache=await caches.open(EK),eski=await cache.match(url);if(eski)return eski;
   const r=await fetch(e.request);if(r.status===200){const k=r.clone();e.waitUntil(cache.put(url,k).catch(()=>{}))}
   return r
  })());return
 }
 if(!urls.has(url))return;
 // Yanıt beklemeden sayfaya akar, kopyası arkada kaydedilir.
 const ag=fetch(e.request);
 e.waitUntil(ag.then(r=>{if(!r.ok||r.redirected)return;const k=r.clone();return caches.open(CACHE).then(c=>c.put(url,k))}).catch(()=>{}));
 e.respondWith((async()=>{
  const eski=await (await caches.open(CACHE)).match(url);
  if(!eski)return ag;
  // Ağ yoksa hemen, ağ çok yavaşsa 4 saniye sonra telefondaki kopya açılır.
  return Promise.race([ag.catch(()=>eski),new Promise(o=>setTimeout(o,4000,eski))])
 })())
});
