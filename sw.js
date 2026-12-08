/* JULIOS 3.2: offline fallback only. Never cache API requests, financial data or credentials. */
'use strict';
const CACHE='julios-app-offline-v3.2';
const OFFLINE=new URL('./offline.html',self.registration.scope).href;
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.add(new Request(OFFLINE,{cache:'reload'}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const k of await caches.keys()){if(k.startsWith('julios-app-offline-')&&k!==CACHE)await caches.delete(k);}await self.clients.claim();})()));
self.addEventListener('fetch',event=>{const req=event.request;const u=new URL(req.url);if(req.method!=='GET'||u.origin!==self.location.origin||!req.url.startsWith(self.registration.scope)||req.mode!=='navigate')return;event.respondWith((async()=>{try{return await fetch(req,{cache:'no-store'});}catch{return (await caches.match(OFFLINE,{cacheName:CACHE}))||new Response('JULIOS precisa de internet. Tente novamente.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}})());});
