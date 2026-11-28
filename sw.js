/* Çocuk Oyun — Network-First Service Worker */
const CACHE_NAME = 'cocuk-oyun-v4';

const PRECACHE_URLS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.json',
  './icon.svg',
  './og-image.svg',
  './ortak/ortak.css',
  './ortak/ses.js',
  './ortak/yildiz.js',
  './ortak/oyuncu.js',
  './ortak/halp.js',
  './ortak/bilgi.js',
  './ortak/oduller.js',
  './ortak/konfeti.js',
  './ortak/ekran.js',
  './ortak/pwa.js',
  './ortak/oyunlar.js',
  './oyunlar/sudoku/index.html',
  './oyunlar/sudoku/style.css',
  './oyunlar/sudoku/game.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

/* Network-First: önce ağdan en güncel dosyayı al, erişilemezse önbellekten sun */
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(request)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(request, responseToCache);
          });
        }
        return networkResponse;
      })
      .catch(() => caches.match(request).then((cached) => {
        if (cached) return cached;
        if (request.mode === 'navigate') {
          return caches.match('./index.html');
        }
        return new Response('Çevrimdışı', { status: 503, statusText: 'Offline' });
      }))
  );
});
