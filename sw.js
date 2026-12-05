const CACHE='study-garden-v4-0-0', V='4.0.0';
const FILES=['./','./index.html','./style.css?v='+V,'./app.js?v='+V,'./excel.js?v='+V,'./music.js?v='+V,'./config.js?v='+V,'./update.js?v='+V,'./storage-config.js?v='+V,'./cloud-files.js?v='+V,'./merge.js?v='+V,'./stability.js?v='+V,'./stem.js?v='+V,'./stem.css?v='+V,'./biostat.js?v='+V,'./biostat.css?v='+V,'./molecular.js?v='+V,'./molecular.css?v='+V,'./bioinfo.js?v='+V,'./bioinfo.css?v='+V,'./chemphys.js?v='+V,'./chemphys.css?v='+V,'./labbook.js?v='+V,'./labbook.css?v='+V,'./research.js?v='+V,'./research.css?v='+V,'./thesis.js?v='+V,'./thesis.css?v='+V,'./unimath.js?v='+V,'./unimath.css?v='+V,'./advanced.js?v='+V,'./advanced.css?v='+V,'./assets/garden.svg','./assets/icon.svg','./manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>/^study-garden-v\d/.test(k)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;
 if(u.pathname.endsWith('/version.json')){e.respondWith(fetch(r,{cache:'no-store'}));return;}
 e.respondWith((async()=>{try{return await fetch(r,{cache:'no-cache'});}catch(err){const c=await caches.open(CACHE);return await c.match(r)||(r.mode==='navigate'?await c.match('./index.html'):null)||Response.error();}})());
});
