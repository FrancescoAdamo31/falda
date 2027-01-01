// Falda: con internet prende sempre l'ultima versione, senza internet usa la copia salvata
const C="falda-100",F=["./","calcoli/","anteprime.webp","calcoli/anteprime.webp","manifest.webmanifest","icona-192.png","icona-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!=C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!="GET"||u.origin!=location.origin||u.pathname.endsWith("versione.json"))return;
  const nav=r.mode=="navigate",k=nav?u.pathname.includes("/calcoli")?"calcoli/":"./":r,save=caches.open(C),
  net=fetch(nav?new Request(r.url,{cache:"no-cache"}):r).then(async a=>{if(a.ok)await(await save).put(k,a.clone());return a}),
  old=save.then(c=>c.match(k));
  e.respondWith(nav?Promise.race([net,new Promise((_,n)=>setTimeout(n,4000))]).then(a=>a.ok?a:old.then(o=>o||a)).catch(()=>old.then(o=>o||net)):old.then(o=>o||net));e.waitUntil(net.catch(()=>{}))});
