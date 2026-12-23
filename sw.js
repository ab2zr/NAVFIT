'use strict';
const VERSION='navfit-v10.20.2-pwa-1',PREFIX='navfit-pwa-',CACHE=PREFIX+VERSION;
const root=new URL('./',self.location.href);
const files=['index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','pwa.js','presentation.html','share.png'];
const urls=new Map(files.map(f=>[new URL(f,root).pathname,new URL(f,root).href]));
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(files.map(f=>new Request(new URL(f,root),{cache:'reload'})));})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('message',event=>{if(event.data?.type==='ACTIVATE_NAVFIT')event.waitUntil(self.skipWaiting());});
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==root.origin||!u.pathname.startsWith(root.pathname))return;if(r.mode==='navigate'){let target=u.pathname===root.pathname||u.pathname===root.pathname+'index.html'?new URL('index.html',root).href:u.pathname===root.pathname+'presentation.html'?new URL('presentation.html',root).href:null;if(!target)return;event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match(target)||await fetch(r);})());return;}if(!urls.has(u.pathname))return;event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match(urls.get(u.pathname))||await fetch(r);})());});
