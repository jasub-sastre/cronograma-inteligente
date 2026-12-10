// Service worker: guarda la app para abrirla sin internet. Red primero (para recibir actualizaciones), caché si no hay red.
// Si publicas una versión nueva, no hace falta tocar nada: la red primero ya la trae. Sube el número solo si quieres limpiar cachés viejas.
const C='disciplina-v3';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon-192.png','assets/semana-1.webp','assets/semana-2.webp','assets/semana-3.webp','assets/semana-4.webp','assets/semana-5.webp','assets/semana-6.webp','assets/nunito.woff2'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))))});
