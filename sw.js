/* Offline-Betrieb. Bei JEDER Änderung an der App die Nummer erhöhen, sonst bekommen Geräte die neue Version nicht.
   Alle Dateien kommen aus demselben Stand, damit nie alte und neue gemischt werden. Der Fortschritt liegt woanders und bleibt. */
const C = 'nse-2', FILES = ['./', 'index.html', 'style.css', 'curriculum.js', 'logic.js', 'content.js', 'learn.js', 'correct.js', 'app.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'fonts/cabin-latin-400-normal.woff2', 'fonts/cabin-latin-700-normal.woff2', 'fonts/hammersmith-one-latin-400-normal.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('nse-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(C).then(c => c.match(e.request, { ignoreSearch: true })).then(hit => hit || fetch(e.request)));
});
