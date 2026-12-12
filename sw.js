const CACHE='kotoba-indigo-v5.6-immersive-japanese';
const FILES=['./','./index.html','./firebase-config.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install', e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('kotoba-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  const sdk=u.origin==='https://www.gstatic.com'&&u.pathname.startsWith('/firebasejs/11.10.0/')&&u.pathname.endsWith('.js');
  const local=u.origin===self.location.origin&&u.href.startsWith(self.registration.scope)&& (r.mode==='navigate'||FILES.some(f=>new URL(f,self.registration.scope).pathname===u.pathname));
  if(!sdk&&!local)return;
  e.respondWith((async()=>{const c=await caches.open(CACHE);if(sdk){const old=await c.match(r);if(old)return old;}try{const response=await fetch(r);if(response.ok||response.type==='opaque')await c.put(r,response.clone());return response;}catch(err){const cached=await c.match(r,{ignoreSearch:true});if(cached)return cached;if(r.mode==='navigate')return await c.match(new URL('./index.html',self.registration.scope));throw err;}})());
});
