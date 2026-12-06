// Caches the app itself so it opens with no internet. Bump the version after editing any file.
const CACHE = 'music-v15';
const FILES = ['./', 'index.html', 'manifest.json', 'icon.png'];

self.oninstall = e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); // don't wait for every app window to close
self.onactivate = e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
self.onfetch = e => e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
