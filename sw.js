// يخلي الموقع يفتح بسرعة ويشتغل حتى لو النت ضعيف. يجيب أحدث نسخة أول، ولو ما فيه نت يستخدم المحفوظ.
const C='darb-v4';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','config.js','manifest.webmanifest','fonts/bahij-400.ttf','fonts/bahij-800.ttf','icons/icon-192.png','practice.css?v=8','data2.js?v=5','tales.js?v=5','check.js?v=5','explain.js?v=5','practice.js?v=11','lex.js?v=5'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.status===200&&!u.pathname.endsWith('.pdf')){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match('index.html'))))});
