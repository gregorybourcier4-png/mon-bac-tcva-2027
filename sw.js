const CACHE='tcva-terminale-v14';
const FILES=['./','./index.html','./e5-academy.html','./e5-simulateur.html','./manifest.webmanifest','./suivi-config.js','./suivi-eleve.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE&&(k==='tcva-v11'||k.startsWith('tcva-terminale-'))).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url),scope=new URL(self.registration.scope);
 if(e.request.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 // La page principale se met à jour en ligne ; le manuel reste disponible hors ligne.
 if(e.request.mode==='navigate'&&(url.pathname===scope.pathname||url.pathname===scope.pathname+'index.html')){
   e.respondWith(fetch(e.request).then(async response=>{
     if(response.ok){try{const cache=await caches.open(CACHE);await cache.put('./index.html',response.clone())}catch(e){}}
     return response
   }).catch(()=>caches.open(CACHE).then(c=>c.match('./index.html')).then(r=>r||Response.error())));
 }else{
   e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));
 }
});
