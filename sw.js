// Сайт продолжает работать, если на планшете пропал интернет: сначала сеть, если её нет — сохранённая копия.
const C="kejs-v1";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","index.html","fonts/Gilroy-Extrabold.ttf","fonts/Inter-Bold.ttf","fonts/Inter-Medium.ttf","fonts/SF-Pro-Display-Black.otf","img/pizza.jpg","img/chicken.jpg","img/twister.jpg","img/logo-aicha.jpg","img/logo-zhengda.jpg"])))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
