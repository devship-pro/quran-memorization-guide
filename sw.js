const cacheName='riwaq-v2'
const assets=['./','index.html','app.js','style.css','icons.js','app.webmanifest','180.png','192.png','512.png','night.webp','amiri.woff2','vazirmatn.woff2']
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(assets)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
for(const n of await caches.keys())if(n.startsWith('riwaq-')&&n!==cacheName)await caches.delete(n)
await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
if(e.request.method==='GET')e.respondWith(caches.open(cacheName).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)))
})

