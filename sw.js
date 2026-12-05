const CACHE = 'min-app-v1';
const FILER = ['./', 'index.html', 'manifest.json', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILER)));
  self.skipWaiting();
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
// Henter nyeste version online, og bruger den gemte kopi offline
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(svar => {
      if (svar.ok) { const kopi = svar.clone(); caches.open(CACHE).then(c => c.put(e.request, kopi)); }
      return svar;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
