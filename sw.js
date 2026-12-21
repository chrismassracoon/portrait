// Offline copy of the page. The page itself: network first, saved copy if there is no connection. Fonts and the PDF library: saved copy first.
const V = 'portrait-092bffe2cc', LIB = 'portrait-lib';
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(['./', 'icon-192.png', 'manifest.webmanifest'])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('portrait-') && x !== V && x !== LIB).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  if (u.origin === location.origin) e.respondWith(fetch(r).then(x => { if (x.ok) { const y = x.clone(); caches.open(V).then(c => c.put(r.mode === 'navigate' ? './' : r, y)); } return x; }).catch(() => caches.match(r.mode === 'navigate' ? './' : r).then(x => x || Response.error())));
  else if (/^(fonts\.(googleapis|gstatic)|cdnjs\.cloudflare)\.com$/.test(u.hostname)) e.respondWith(caches.match(r).then(x => x || fetch(r).then(y => { if (y.ok || y.type === 'opaque') { const z = y.clone(); caches.open(LIB).then(c => c.put(r, z)); } return y; })));
});
