/* Halp — Network-First Service Worker */
const CACHE_NAME = 'halp-v30';

const PRECACHE_URLS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.json',
  './gorseller/halp-ust-bar.png',
  './gorseller/halp-ikon-192.png',
  './gorseller/halp-ikon-512.png',
  './gorseller/halp-og.png',
  './ortak/ortak.css',
  './ortak/ses.js',
  './ortak/yildiz.js',
  './ortak/oyuncu.js',
  './ortak/halp.js',
  './ortak/bilgi.js',
  './ortak/oduller.js',
  './ortak/kostum.js',
  './ortak/gorevler.js',
  './ortak/konfeti.js',
  './ortak/ekran.js',
  './ortak/pwa.js',
  './ortak/rehber.js',
  './ortak/oyunlar.js',
  './oyunlar/sudoku/index.html',
  './oyunlar/sudoku/style.css',
  './oyunlar/sudoku/game.js',
  './oyunlar/hafiza/index.html',
  './oyunlar/hafiza/style.css',
  './oyunlar/hafiza/game.js',
  './oyunlar/matematik/index.html',
  './oyunlar/matematik/style.css',
  './oyunlar/matematik/game.js',
  './oyunlar/okuma/index.html',
  './oyunlar/okuma/style.css',
  './oyunlar/okuma/game.js',
  './oyunlar/kodlama/index.html',
  './oyunlar/kodlama/style.css',
  './oyunlar/kodlama/game.js',
  './oyunlar/atolye/index.html',
  './oyunlar/atolye/style.css',
  './oyunlar/atolye/game.js',
  './oyunlar/saat/index.html',
  './oyunlar/saat/style.css',
  './oyunlar/saat/game.js',
  './oyunlar/muzik/index.html',
  './oyunlar/muzik/style.css',
  './oyunlar/muzik/game.js',
  './oyunlar/doga/index.html',
  './oyunlar/doga/style.css',
  './oyunlar/doga/game.js',
  './oyunlar/macera/index.html',
  './oyunlar/macera/style.css',
  './oyunlar/macera/game.js',
  './oyunlar/boyama/index.html',
  './oyunlar/boyama/style.css',
  './oyunlar/boyama/game.js',
  './oyunlar/yapboz/index.html',
  './oyunlar/yapboz/style.css',
  './oyunlar/yapboz/game.js',
  './oyunlar/uzay/index.html',
  './oyunlar/uzay/style.css',
  './oyunlar/uzay/game.js',
  './sesler/halp/merhaba.mp3',
  './sesler/halp/basla.mp3',
  './sesler/halp/bos_sec.mp3',
  './sesler/halp/cakisma.mp3',
  './sesler/halp/ipucu.mp3',
  './sesler/halp/harika_1.mp3',
  './sesler/halp/harika_2.mp3',
  './sesler/halp/harika_3.mp3',
  './sesler/halp/az_kaldi.mp3',
  './sesler/halp/kilitli.mp3',
  './sesler/halp/zafer_1.mp3',
  './sesler/halp/zafer_2.mp3',
  './sesler/halp/zafer_3.mp3',
  './sesler/halp/kart_yetersiz.mp3',
  './sesler/halp/quiz_dogru.mp3',
  './sesler/halp/quiz_tekrar.mp3',
  './sesler/halp/nasil_sudoku.mp3',
  './sesler/halp/nasil_hafiza.mp3',
  './sesler/halp/nasil_matematik.mp3',
  './sesler/halp/nasil_okuma.mp3',
  './sesler/halp/nasil_kodlama.mp3',
  './sesler/halp/nasil_atolye.mp3',
  './sesler/halp/nasil_saat.mp3',
  './sesler/halp/nasil_muzik.mp3',
  './sesler/halp/nasil_doga.mp3',
  './sesler/halp/nasil_macera.mp3',
  './sesler/halp/nasil_boyama.mp3',
  './sesler/halp/nasil_yapboz.mp3',
  './sesler/halp/nasil_uzay.mp3'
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
