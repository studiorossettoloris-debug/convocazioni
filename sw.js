/* Real Terme Blu Convocazioni 2.2: copia locale dell'app per usarla anche senza internet */
const C='rtb-convocazioni-2.2';
const FILES=['./','anton.woff2','apple-touch-icon.png','icon-192.png','icon-512.png','index.html','jspdf.umd.min.js','jszip.min.js','kaushan.woff2','logo-acp.jpg','logo-rt.jpg','manifest.webmanifest','splash.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const keep=(req,res)=>{if(res&&res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(req,cp))}return res};
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
  /* pagina e chiave.txt: prima la rete (versione aggiornata), senza rete la copia salvata; le risposte di errore non si salvano */
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>res.ok?keep('index.html',res):caches.match('index.html').then(m=>m||res)).catch(()=>caches.match('index.html')));return}
  if(u.pathname.endsWith('/chiave.txt')){e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>res.ok?keep('chiave.txt',res):res).catch(()=>caches.match('chiave.txt').then(m=>m||Response.error())));return}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>keep(r,res))))});
