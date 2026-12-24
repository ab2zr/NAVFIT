/* NAVFIT · fichiers statiques uniquement. L'index et chaque ressource sont vérifiés avant installation. */
'use strict';
const ROOT=new URL('./',self.location.href);
const SHELL={"index.html": "df15f255e020a5685ccb63385e37420229c17a503310b3da015c139d8056e5a0", "manifest.webmanifest": "7d0497441cc02550bcd18edd7211cc46d8d198aa746f8d6d202dad8ec99ae009", "apple-touch-icon.png": "0996acd1211e79d23cb3cda6088e41337a3f3cd835ea1162e5fffaee70d72835", "icon-192.png": "b04b3fddd43dec9b8c235eb51f3ec9ba23a7dcb1d333de306cdd4b4f52205bb6", "icon-512.png": "a6548a70a94ebaaf81af3d1264d385026fd9d3c6867ee96b86bd0fb862d33e1c", "maskable-512.png": "a49fa70238b8526536d8d94c063fe568d515df8896dc2d2031350dea7e7f05f1"}, VERSION='11.0.4-143dd7ef2f98';
const PREFIX='navfit-core:'+ROOT.pathname+':',CORE=PREFIX+VERSION;
const url=file=>new URL(file,ROOT).href;
async function verified(r,name){
 if(!r||r.status!==200||r.redirected)return null;
 const bytes=await r.arrayBuffer();
 const digest=await crypto.subtle.digest('SHA-256',bytes);
 const hash=Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('');
 if(hash!==SHELL[name])return null;
 const headers=new Headers(r.headers);
 for(const k of ['content-length','content-encoding','transfer-encoding','vary'])headers.delete(k);
 return new Response(bytes,{headers});
}
async function recover(c,name){
 const key=url(name);
 const older=(await caches.keys()).filter(k=>k.startsWith(PREFIX)&&k!==CORE).reverse();
 let valid=null;
 for(const k of older){
  valid=await verified(await (await caches.open(k)).match(key),name);
  if(valid)break;
 }
 if(!valid)valid=await verified(await fetch(key,{redirect:'error',cache:'no-store'}),name);
 if(!valid)throw Error('Ressource indisponible ou incomplète');
 await c.put(key,valid.clone());return valid;
}
async function audit(repair){
 const c=await caches.open(CORE),bad=[];
 for(let file of Object.keys(SHELL)){
  try{
   if(!await verified(await c.match(url(file)),file)){
    if(repair)await recover(c,file);else bad.push(file);
   }
  }catch{bad.push(file)}
 }
 return {version:VERSION,bad};
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const existed=await caches.has(CORE);
 if((await audit(true)).bad.length){if(!existed)await caches.delete(CORE);throw Error('Installation incomplète')}
})()));
self.addEventListener('activate',ev=>ev.waitUntil((async()=>{
 await self.clients.claim();
 const old=(await caches.keys()).filter(k=>k.startsWith(PREFIX)&&k!==CORE);
 for(const k of old.slice(0,-1))await caches.delete(k);
})()));
self.addEventListener('message',ev=>{
 if(!ev.source?.url.startsWith(ROOT.href))return;
 const port=ev.ports[0],type=ev.data?.type;
 if(type==='NAVFIT11_CHECK')ev.waitUntil(audit(!!ev.data.repair).then(data=>port?.postMessage(data)));
 if(type!=='ACTIVATE_NAVFIT')return;
 ev.waitUntil((async()=>{
  const windows=(await self.clients.matchAll({type:'window',includeUncontrolled:true})).filter(c=>c.url.startsWith(ROOT.href));
  if(windows.length!==1||windows[0].id!==ev.source.id||(await audit(false)).bad.length){
   port?.postMessage({type:'NAVFIT_UPDATE_DEFERRED'});return
  }
  await self.skipWaiting();
 })());
});
self.addEventListener('fetch',ev=>{
 const req=ev.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;
 const file=u.pathname.slice(ROOT.pathname.length)||'index.html';
 if(!Object.hasOwn(SHELL,file))return;
 ev.respondWith((async()=>{
  const c=await caches.open(CORE),hit=await c.match(url(file));
  if(hit)return hit;
  try{return await recover(c,file)}catch{
   return new Response('NAVFIT · ressource indisponible. Reconnecte-toi au site d’origine pour réparer le cache. Ne supprime pas les données du navigateur.',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}})
  }
 })());
});
