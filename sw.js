const C='sa-v1796375291471',F=["./","index.html","mqtt.min.js","fonts.css","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png","fonts/ChakraPetch-500-latin-ext.woff2","fonts/ChakraPetch-500-latin.woff2","fonts/ChakraPetch-600-latin-ext.woff2","fonts/ChakraPetch-600-latin.woff2","fonts/ChakraPetch-700-latin-ext.woff2","fonts/ChakraPetch-700-latin.woff2","fonts/Teko-500-latin-ext.woff2","fonts/Teko-500-latin.woff2","fonts/Teko-600-latin-ext.woff2","fonts/Teko-600-latin.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put('index.html',cp));return res}).catch(()=>caches.match('index.html')));return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(x=>x||fetch(r)))});
