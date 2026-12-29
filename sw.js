/* Offline-Betrieb: sofort aus dem Speicher, im Hintergrund aktualisieren */
const C = 'nse-1', FILES = ['./', 'index.html', 'style.css', 'curriculum.js', 'logic.js', 'content.js', 'correct.js', 'app.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'fonts/cabin-latin-400-normal.woff2', 'fonts/cabin-latin-700-normal.woff2', 'fonts/hammersmith-one-latin-400-normal.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('nse-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(C).then(async c => { const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }); if (hit) { e.waitUntil(net.catch(() => {})); return hit; } return net; }));
});
