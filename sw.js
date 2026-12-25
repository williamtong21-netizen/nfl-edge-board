const CACHE = 'edge-board-v2';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', './index.html', './manifest.webmanifest', './icon-192.png']))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;  // ESPN calls go straight to the network
  // a page always checks for a newer version (cheap: "not modified" when there is none); without this, phones keep an old one for 10 minutes
  const get = e.request.mode === 'navigate' ? fetch(e.request, { cache: 'no-cache' }).catch(() => fetch(e.request)) : fetch(e.request);
  e.respondWith(get.then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request)));
});
