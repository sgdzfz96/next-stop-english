/* Offline-Betrieb. Bei JEDER Änderung an der App die Nummer erhöhen, sonst bekommen Geräte die neue Version nicht.
   Alle Dateien kommen aus demselben Stand, damit nie alte und neue gemischt werden. Der Fortschritt liegt woanders und bleibt. */
const C = 'nse-6', FILES = ['./', 'index.html', 'style.css', 'curriculum.js', 'logic.js', 'content.js', 'learn.js', 'ton.js', 'correct.js', 'app.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'fonts/cabin-latin-400-normal.woff2', 'fonts/cabin-latin-700-normal.woff2', 'fonts/hammersmith-one-latin-400-normal.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => (x.startsWith('nse-') && x !== C) || /^ton-[12]$/.test(x)).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  if (/\/ton\/\w+\.mp3$/.test(new URL(e.request.url).pathname)) return e.respondWith(ton(e.request));
  e.respondWith(caches.open(C).then(c => c.match(e.request, { ignoreSearch: true })).then(hit => hit || fetch(e.request)));
});
/* Tonaufnahmen: beim ersten Mal laden, dann auch offline da. Handys fragen Ton in Stücken an (Range). */
async function ton(req) {
  const url = req.url.split('?')[0], c = await caches.open('ton-3'); let res = await c.match(url);
  if (!res) { res = await fetch(url); if (res.status !== 200) return res; c.put(url, res.clone()).catch(() => {}); }
  const m = /^bytes=(\d+)-(\d*)$/.exec(req.headers.get('range') || ''); if (!m) return res;
  const b = await res.arrayBuffer(), n = b.byteLength, a = +m[1], z = Math.min(m[2] ? +m[2] : n - 1, n - 1);
  if (a >= n) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + n } });
  return new Response(b.slice(a, z + 1), { status: 206, headers: { 'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${a}-${z}/${n}`, 'Content-Length': String(z - a + 1) } });
}
