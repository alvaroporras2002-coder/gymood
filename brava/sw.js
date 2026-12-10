const cacheName = 'brava-v1';
const shell = ['./','./index.html','./style.css','./hero.webp','./catalog.js','./app.js','./icon.svg','./icon-192.png','./icon-512.png','./manifest.webmanifest'];
const photos = ['exercise','food','recipe'].flatMap(kind => Array.from({length:9},(_,i)=>'./photos/'+kind+'-'+i+'.webp'));
self.addEventListener('install', event => event.waitUntil(caches.open(cacheName).then(cache => cache.addAll([...shell,...photos]))));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('brava-') && key!==cacheName).map(key=>caches.delete(key))))));
self.addEventListener('fetch', event => {
  if(event.request.method!=='GET' || new URL(event.request.url).origin!==self.location.origin) return;
  event.respondWith(fetch(event.request).then(response => {
    if(response.ok) {
      const copy = response.clone();
      caches.open(cacheName).then(cache=>cache.put(event.request,copy)).catch(()=>{});
    }
    return response;
  }).catch(async()=> (await caches.match(event.request)) || (event.request.mode==='navigate' && await caches.match('./index.html')) || Response.error()));
});
