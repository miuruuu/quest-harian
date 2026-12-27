// Ambil versi terbaru kalau online, pakai simpanan kalau offline
const CACHE = 'quest-v17';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-180-punk.png', 'icon-512-punk.png',
  'fonts/inter-tight-latin-wght-normal.woff2', 'fonts/jetbrains-mono-latin-wght-normal.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
