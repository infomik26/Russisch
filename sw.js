// Neueste Fassung aus dem Netz, ohne Internet die gespeicherte
const NAME="russisch-im-alltag-1",FILES=["./", "index.html", "manifest.webmanifest", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "yeseva-one-cyrillic-400-normal.woff2", "yeseva-one-latin-400-normal.woff2"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES)))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("russisch-im-alltag-")&&n!==NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith((async()=>{
    const c=await caches.open(NAME),old=await c.match(e.request,{ignoreSearch:true});
    const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
    if(!old)return net;
    // Bei schlechtem Empfang nicht länger als 3 Sekunden warten
    return Promise.race([net.catch(()=>old),new Promise(f=>setTimeout(()=>f(old),3000))]);
  })());
});
