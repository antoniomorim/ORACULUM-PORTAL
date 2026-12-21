'use strict';
const CACHE='oraculum-shell-2026-12-21-v2';
const SHELL=['./','./index.html','./style.css','./main.js','./manifest.json','./icons/oraculum.svg','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{const r=event.request;if(r.method!=='GET')return;const url=new URL(r.url);if(url.origin!==self.location.origin)return;
 if(url.pathname.endsWith('/data/latest.json')||url.pathname.endsWith('/data/archive.json')||url.pathname.endsWith('/data/pergaminhos/latest.json')){
  const cacheKey=new Request(new URL(url.pathname,self.location.origin));
  event.respondWith(fetch(new Request(r,{cache:'no-store'})).then(resp=>{if(resp.ok){const clone=resp.clone();caches.open(CACHE).then(cache=>cache.put(cacheKey,clone));}return resp;}).catch(async()=>await (await caches.open(CACHE)).match(cacheKey)||new Response('Dados indisponíveis',{status:503})));return;
 }
 if(r.mode==='navigate'){
  event.respondWith(fetch(new Request(r,{cache:'no-store'})).then(resp=>{if(resp.ok)caches.open(CACHE).then(c=>c.put('./index.html',resp.clone()));return resp;}).catch(async()=>await caches.match('./index.html')||Response.error()));return;
 }
 event.respondWith(caches.match(r).then(cached=>cached||fetch(r)));
});
