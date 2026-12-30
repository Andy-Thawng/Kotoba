// Andō 7.14.0: offline shell and pinned public SDKs only. Never cache auth/AI/database responses.
const CACHE='kotoba-electric-v7.14.0';
const FILES=['./','./index.html','./firebase-config.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./koto-mascot.webp','./emerald-192.png','./emerald-mascot.webp','./indigo-192.png','./indigo-mascot.webp','./electric-192.png','./brand-aurora.png','./brand-flamingo.png','./brand-lilac.png','./brand-cherry.png','./brand-burgundy.png','./brand-eclipse.png'];
const SDK='https://www.gstatic.com/firebasejs/11.10.0/';
const SDK_NAMES=['firebase-app-compat.js','firebase-auth-compat.js','firebase-firestore-compat.js'];
const isSDK=u=>u.origin==='https://www.gstatic.com'&&SDK_NAMES.some(n=>u.pathname==='/firebasejs/11.10.0/'+n);
const scoped=url=>new URL(url,self.registration.scope);
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(CACHE);
  // Do not activate an incomplete shell; keep the old worker if any mandatory asset fails.
  await c.addAll(FILES.map(f=>new Request(scoped(f),{cache:'reload'})));
  // Retain already downloaded SDKs across app upgrades. Optional fetch failure is harmless.
  const old=(await caches.keys()).filter(k=>k.startsWith('kotoba-')&&k!==CACHE);
  await Promise.allSettled(SDK_NAMES.map(async name=>{
    const url=SDK+name;
    for(const k of old){const response=await (await caches.open(k)).match(url);if(response&&(response.ok||response.type==='opaque')){await c.put(url,response);return;}}
    const response=await timedFetch(new Request(url,{mode:'no-cors',cache:'reload'}),6000);
    if(response.ok||response.type==='opaque')await c.put(url,response);
  }));
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  await Promise.all((await caches.keys()).filter(k=>k.startsWith('kotoba-')&&k!==CACHE).map(k=>caches.delete(k)));
  await self.clients.claim();
})()));
async function timedFetch(request,ms){const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),ms);try{return await fetch(request,{signal:controller.signal})}finally{clearTimeout(timer)}}
async function safePut(c,r,response){try{await c.put(r,response.clone())}catch(err){console.warn('Andō cache write failed',err)}}
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  const sdk=isSDK(u),local=u.origin===self.location.origin&&u.href.startsWith(self.registration.scope)&&(r.mode==='navigate'||FILES.some(f=>scoped(f).pathname===u.pathname));
  if(!sdk&&!local)return;
  e.respondWith((async()=>{
    const c=await caches.open(CACHE);
    const cached=await c.match(r,{ignoreSearch:true})||(local&&r.mode==='navigate'?await c.match(scoped('./index.html')):undefined);
    if(sdk&&cached)return cached;
    try{const response=await timedFetch(r,local?5000:10000);if(response.ok||response.type==='opaque'){await safePut(c,r,response);return response}if(response.status>=500&&cached)return cached;return response}
    catch(err){if(cached)return cached;return Response.error()}
  })());
});
