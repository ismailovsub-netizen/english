importScripts('offline-videos-sw.js');   // plays the downloaded videos
const CACHE = 'english-abd7df9942', FILES = ["./","app.js","data.js","figures.js","icon-180.png","icon-192.png","icon-512.png","icon-maskable.png","index.html","manifest.webmanifest","offline-videos-sw.js","offline-videos.js","style.css"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting())));
// Other subject apps share this origin, so only this app's old caches are deleted.
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('english-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope) || e.request.url.includes('/v/')) return; // videos are streamed, never stored
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, {ignoreSearch: true})).then(r => r || fetch(e.request)));
});
