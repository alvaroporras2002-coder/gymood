const revision = 'motion-v6';
const cacheName = 'brava-' + revision;
const versioned = ['style.css','catalog.js','app.js','icon.svg','icon-192.png','manifest.webmanifest'];
const shell = ['./','./index.html','./hero-home.webp','./icon-192.png','./icon-512.png',...versioned.map(path => './' + path + '?v=' + revision)];
const breakfasts = Array.from({length:4},(_,i)=>'./photos/breakfast-'+i+'.webp');
const photos = ['exercise','food','recipe'].flatMap(kind => Array.from({length:9},(_,i)=>'./photos/'+kind+'-'+i+'.webp'));
self.addEventListener('install', event => event.waitUntil(caches.open(cacheName).then(cache => cache.addAll([...shell,...photos,...breakfasts]))));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('brava-') && key!==cacheName).map(key=>caches.delete(key))))));
self.addEventListener('fetch', event => {
  if(event.request.method!=='GET' || new URL(event.request.url).origin!==self.location.origin) return;
  const path = new URL(event.request.url).pathname;
  if(path.includes('/photos/catalog/') || path.includes('/photos/motion/')) {
    event.respondWith(caches.open(cacheName).then(async cache => {
      const existing = await cache.match(event.request);
      if(existing) return existing;
      const response = await fetch(event.request);
      if(response.ok) await cache.put(event.request,response.clone()).catch(()=>{});
      return response;
    }));
    return;
  }
  event.respondWith(fetch(event.request).then(response => {
    if(response.ok) {
      const copy = response.clone();
      caches.open(cacheName).then(cache=>cache.put(event.request,copy)).catch(()=>{});
    }
    return response;
  }).catch(async()=> (await caches.match(event.request)) || (event.request.mode==='navigate' && await caches.match('./index.html')) || Response.error()));
});
