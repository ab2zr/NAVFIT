'use strict';
const ROOT=new URL('./',self.location.href);
const SHELL={"index.html":"203d57294433e941d46f234c2866a59a734e80af534bb5a3c165c2a5f735df42","manifest.webmanifest":"69568df203df2fd26f223138a09c1ececec239c2af7b5157963311ba75b70c91","apple-touch-icon.png":"9842c94e4c1388f6b38b0e50ec59baebe0117cabd82411d44e5af563bf88cf93","icon-192.png":"6c03936fe68bb67f1768dd3de5439c8f4a65af3606fc7d93667fa394d2cc45bd","icon-512.png":"5b7a19df5df68bde772540adee9738e193e52c61a4363a625c93b9274fbe186c"}, MEDIA={"video-barbell-bench-press.mp4":"2f0a6b3de577c7dddebfd961cc5adc0830e0075139e1d9712baedfb837cb137d","video-dumbbell-bench-press.mp4":"4a672966883d6720d51e95463ea0d2ea3f21aa4446ce3577dfd51e223f176dc9","video-incline-dumbbell-bench-press.mp4":"1918083b311ee0bf1d61c4d8c1faae086048bd277fef52882eba2edf1b894ff7","video-dumbbell-flys.mp4":"4f975e1e0f79a0eae5aed5537d7b96c50a80b4145ba606122fe3e42dabf9788c","video-cable-crossovers-bent-over.mp4":"b87b1b3c4161d05eb769549ec8a6460160c0e6a067af5de8507f0cea218efa55","video-pec-dec.mp4":"eab821cb993f91877c6c13b720b0caac3277483c32e827dd0a2f75119f705537","video-push-up.mp4":"ca962fe49ade5e3da1bcb4753c1cc477eecedec94acfad5fd20b8bab0f8d23a7","video-seated-dumbbell-press.mp4":"3e263e993c217d4b4ca38667e6b2eb407f3334827933532766053e347cf5cb8a","video-dumbbell-lateral-raise.mp4":"a9add5a9e8d0aaa4b5667bc11e3422c802a3a35942011de18cfd04b37d1f3e18","video-two-arm-cable-lateral-raise.mp4":"bbe5565fdfdc1be0b6a13156f505d6cfc74abea133d6aec0bba8964be95d983e","video-bent-over-dumbbell-reverse-fly.mp4":"aff2bd08d4cb687f3e4f1918c8196b983d72cac1c8b33abe46c7d6ab0dc06b32","video-cable-face-pull.mp4":"de7c3b05146ac0042ea0d6786bea7aff06215c1580a82dfb64fc887e9b0948a0","video-two-arm-dumbbell-extension.mp4":"e520632ae9f6ed6e3955badf6a4f4d125b33da962ce137a2080889546a9f82d4","video-ez-bar-skullcrusher.mp4":"b921addf1f8e8417f7b62b4c8c47ca45b13edaaa34269429a7407902bb888ad1","video-seated-cable-row.mp4":"855c11d0f0d9ed68ee342208832d94c93e40f9ed9f799fcc86812cef38ad28ef","video-lat-pull-down.mp4":"6e036970d11a21751ff82f0f510210aadd735fed2028dfd048d75ae19d35942f","video-tripod-dumbbell-row.mp4":"dd4ef7edc4516c2f2ea46427e201d234ad1ce9c80a2d16cea8452721bcaa84c9","video-bent-over-row.mp4":"bc4a8c75c6a3896f7206dcc12b9c31059f3a5c697d135a6b917bdd78636a0157","video-wide-grip-pull-up.mp4":"36cd4dd2c16527e1fc191e5f771a72dd28e4c4e66f8ad29b4af003c2f6ff4e93","video-straight-arm-lat-pull-down.mp4":"fa032c542b06b7193fc0818077a4616f30ce8467c5aaef329535497407d9b966","video-hyperextension.mp4":"d42636a992b73dab6b2ffbf26abbd786c2922aa3039c619c555b908fea16347f","video-alternating-standing-dumbbell-curl.mp4":"0465b43c0d93f74cb0428bdff85ad026471d08939a388dd43942b98ee482b4dd","video-standing-hammer-curl.mp4":"f90a9a3afe400bb1a303244763a9ad49a933848c07ebb2f44303a4762594a97d","video-cable-curl.mp4":"784f3bc1c6a2f1f3c95f0cc32dac382bcb29885a0d4659f22e383e6eb17d130f","video-standing-barbell-curl.mp4":"f4b18a0452de7b5fc10fe7fc8dd73ccda67204bd0bab788aef3bfcafe5f2b182","video-barbell-back-squat.mp4":"efeb07ad150adda0c4fb9c54ef8935d6ba72b20cbb9eb44fe83048b0725163f6","video-dumbbell-goblet-squat.mp4":"39c0a81cbc21d9fc99ceb5e25abafb519eb50e7b88c89e82c4a2a461e1e09cd8","video-leg-press.mp4":"8c176158b027eef44a33513b04cf83559605ce1b5237b48eeaf1fb9d03fcca76","video-leg-extension.mp4":"837dc42bc25d63d57acd710e34bbd370fabc480043c808496547c33cd49b6c5e","video-leg-curl.mp4":"f2c552258d97140b0e0b7265f29c97747389994f2f196737dc97b28859c5fbe8","video-dumbbell-romanian-deadlift.mp4":"b98fb5cffd6af912510759e65e478db1bfaab5e52f36adcf76f5a61127464c95","video-dumbbell-walking-lunge.mp4":"81fe03943392ad354e34973107285a8d5077979eb0c9598baf7e0d5c1a771c06","video-barbell-hip-thrust.mp4":"5a398e255028ed9b9344872d33cc23b0df577665b03ae6590c808cc7f8510e44","video-hip-abduction-machine.mp4":"8efc7033d7c6e8cc1b0f568ff3674a86ae0f522920537b6ee27040df4e10b7c2","video-hip-adduction-machine.mp4":"81e64b8fe0dd420ab8b6f4fd7c0c5131fac4e7358a90813006358f417e7a7183","video-standing-machine-calf-raise.mp4":"722bcb2ff5d63b6a295d950bdd8b9013d961c289611946f1c207106deefc9844","video-concept-2-rowing-machine.mp4":"8030ca48e72cb01c7c1ba991c430ab6e19cdd4128004498e10abbd027892d501","video-farmers-walk.mp4":"469d4731aac5046ee4d9c3a9a71b6338f1f1065139e55519b5cdd54b10bda976","video-sit-up.mp4":"c627ecaf66037b3b7865dfa611c9d4f1db576758e625bb235bd537f5281bf314","video-chin-up.mp4":"7621aa71a20fcf499fce6ea76aad0c85aca0a949321450c27a510e635d3515d2"}, VERSION='10.36.6-203d57294433';
const PREFIX='navfit-core:'+ROOT.pathname+':', CORE=PREFIX+VERSION;
const PACK='navfit-hd:'+ROOT.pathname, LEGACY='navfit-pwa-navfit-v10.32.3-hd-pwa-1';
const url=file=>new URL(file,ROOT).href;
async function valid(r,hash){
 if(!r||r.status!==200||r.redirected)return false;
 const bytes=await crypto.subtle.digest('SHA-256',await r.clone().arrayBuffer());
 return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')===hash;
}
async function verifiedFile(key,hash){
 const r=await fetch(key,{cache:'no-store',redirect:'error'});
 if(r.status!==200)throw Error('Fichier indisponible : '+key);
 const body=await r.arrayBuffer();
 const bytes=await crypto.subtle.digest('SHA-256',body);
 if(Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')!==hash)throw Error('Fichier incomplet : '+key);
 const headers=new Headers(r.headers);
 for(const name of ['content-encoding','content-length','transfer-encoding','vary'])headers.delete(name);
 return new Response(body,{headers});
}
async function populate(){
 const core=await caches.open(CORE);
 try{
  const older=(await caches.keys()).filter(k=>k.startsWith(PREFIX)&&k!==CORE).reverse();
  for(const [name,hash] of Object.entries(SHELL)){
   const key=url(name);let r;
   for(const k of older){const candidate=await (await caches.open(k)).match(key);if(await valid(candidate,hash)){r=candidate;break}}
   if(!r)r=await verifiedFile(key,hash);
   await core.put(key,r);
  }
 }catch(err){await caches.delete(CORE);throw err}

 // Reprendre uniquement les MP4 identiques de la version précédente, sans téléchargement.
 try{
  if(await caches.has(LEGACY)){
   const old=await caches.open(LEGACY),pack=await caches.open(PACK);
   for(const [file,hash] of Object.entries(MEDIA)){
    const key=url(file+'?v='+hash);
    if(await pack.match(key))continue;
    const r=await old.match(url(file));
    if(await valid(r,hash))await pack.put(key,r);
   }
  }
 }catch{}
}
self.addEventListener('install',e=>e.waitUntil(populate()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim();
 // Keep one previous core snapshot; a failed installation never replaces the active core.
 const previous=(await caches.keys()).filter(k=>k.startsWith(PREFIX)&&k!==CORE);
 for(const k of previous.slice(0,-1))await caches.delete(k);
 // L’ancien lot n’est retiré que si ses vidéos vérifiées ont été transférées.
 if(await caches.has(LEGACY)){
  const old=await caches.open(LEGACY),pack=await caches.open(PACK);
  if(!await old.match(url('index.html')))return;
  for(const [file,hash] of Object.entries(MEDIA)){
   if(await old.match(url(file))&&!await pack.match(url(file+'?v='+hash)))return;
  }
  await caches.delete(LEGACY);
 }
})()));
self.addEventListener('message',e=>{
 if(e.data?.type!=='ACTIVATE_NAVFIT'||!e.source?.url.startsWith(ROOT.href))return;
 e.waitUntil((async()=>{
  const windows=(await self.clients.matchAll({type:'window',includeUncontrolled:true})).filter(c=>c.url.startsWith(ROOT.href));
  if(windows.length!==1||windows[0].id!==e.source.id){e.ports[0]?.postMessage({type:'NAVFIT_UPDATE_DEFERRED'});return}
  await self.skipWaiting();
 })());
});
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;
 let file=u.pathname.slice(ROOT.pathname.length)||'index.html';
 if(!Object.hasOwn(SHELL,file))return;
 e.respondWith((async()=>{
  const c=await caches.open(CORE),key=url(file),saved=await c.match(key);
  if(saved)return saved;
  const res=await verifiedFile(key,SHELL[file]);
  try{await c.put(key,res.clone())}catch{}
  return res;
 })());
});
