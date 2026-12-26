// Rangkaian dahulu, simpanan sebagai sandaran. Data Google tidak disimpan di sini.
const V = 'gurubertugas-0cba6fc5', FAIL = ['./', 'config.js', 'jspdf.umd.min.js', 'manifest.webmanifest', 'ikon-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FAIL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('gurubertugas-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const s = r.clone(); e.waitUntil(caches.open(V).then(c => c.put(e.request, s))); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('./') : Response.error()))));
});
