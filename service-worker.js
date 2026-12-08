const CACHE='energia-robot-pov-v4';
const FILES=['./','./index.html','./css/style.css','./css/cinema.css','./js/cinema.js','./js/learning.js','./js/app.js','./js/data.js','./js/theory.js','./js/quiz.js','./js/map.js','./js/map-borders.js','./js/progress.js','./manifest.webmanifest'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET')return;event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));return response}).catch(()=>caches.match('./index.html'))));});
