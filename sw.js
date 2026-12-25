// Keeps a copy of Mandarin Talk on the phone, so it opens with no internet.
// make_upload.sh fills in the build number and the file list. Never edit the copy in upload/.
const BUILD="20261226010140",CACHE="mandarintalk-"+BUILD,FILES=["index.html","apple-touch-icon.png","app.css?v=20261226010140","app.js?v=20261226010140","extra.js?v=20261226010140","talks.js?v=20261226010140","lib/art.js?v=20261226010140","lib/pinyin-pro.js?v=20261226010140","modules/airport.js?v=20261226010140","modules/banquet.js?v=20261226010140","modules/cabin.js?v=20261226010140","modules/changi.js?v=20261226010140","modules/chinaaviation.js?v=20261226010140","modules/everyday.js?v=20261226010140","modules/hotel.js?v=20261226010140","modules/industry.js?v=20261226010140","modules/leaders.js?v=20261226010140","modules/list.js?v=20261226010140","modules/meetings.js?v=20261226010140","modules/negotiation.js?v=20261226010140","modules/office.js?v=20261226010140","modules/transport.js?v=20261226010140"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
// Other apps share this web address, so only remove this app's own old copies.
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("mandarintalk-")&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=="GET"||u.origin!==location.origin)return;
  const saved=()=>caches.open(CACHE).then(c=>c.match("index.html"));
  if(r.mode==="navigate"){   // the newest page when there is internet, the saved one after three seconds without
    e.respondWith(new Promise(ok=>{const t=setTimeout(()=>saved().then(x=>x&&ok(x)),3000);
      fetch(r).then(x=>{clearTimeout(t);x.ok?ok(x):saved().then(y=>ok(y||x))},()=>{clearTimeout(t);saved().then(x=>ok(x||Response.error()))})}));return}
  e.respondWith(caches.open(CACHE).then(c=>c.match(r)).then(x=>x||fetch(r)))});
