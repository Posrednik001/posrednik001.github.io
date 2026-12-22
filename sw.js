const CACHE_NAME = 'newyear-omsk-2027-assets-v1';
const CORE_ASSETS = [
  '/icon-192.png',
  '/icon-512.png',
  '/shrift.ttf',
  '/images/bg-newyear.jpg',
  '/images/bg-newyear-mob-1.jpg',
  '/images/about-photo.jpg',
  '/images/info.jpg',
  '/images/og-cover.jpg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;

  // Кэшируем только шрифты и картинки, HTML всегда идёт напрямую из сети
  if (/\.(ttf|woff2?|jpg|jpeg|png|webp)$/i.test(url.pathname)) {
    e.respondWith(
      caches.match(e.request).then((cached) => {
        if (cached) return cached;
        return fetch(e.request).then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy));
          }
          return res;
        });
      })
    );
  }
});
