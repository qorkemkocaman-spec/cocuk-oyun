/* Halp — Network-First Service Worker */
const CACHE_NAME = 'halp-v53';

const PRECACHE_URLS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.json',
  './veri/gunluk-bilgiler.json',
  './veri/gunluk_1.mp3',
  './veri/gunluk_2.mp3',
  './veri/gunluk_3.mp3',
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
  './ortak/takvim.js',
  './ortak/yoldas.js',
  './ortak/basarim.js',
  './ortak/ebeveyn.js',
  './ortak/bulut-ayar.js',
  './ortak/hesap.js',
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
  './oyunlar/boyama/ekstra.js',
  './oyunlar/boyama/game.js',
  './oyunlar/yapboz/index.html',
  './oyunlar/yapboz/style.css',
  './oyunlar/yapboz/game.js',
  './oyunlar/uzay/index.html',
  './oyunlar/uzay/style.css',
  './oyunlar/uzay/game.js',
  './oyunlar/ingilizce/index.html',
  './oyunlar/ingilizce/style.css',
  './oyunlar/ingilizce/game.js',
  './oyunlar/ikikisilik/index.html',
  './oyunlar/ikikisilik/style.css',
  './oyunlar/ikikisilik/game.js',
  './oyunlar/dinozor/index.html',
  './oyunlar/dinozor/style.css',
  './oyunlar/dinozor/game.js',
  './oyunlar/harita/index.html',
  './oyunlar/harita/style.css',
  './oyunlar/harita/game.js',
  './oyunlar/trafik/index.html',
  './oyunlar/trafik/style.css',
  './oyunlar/trafik/game.js',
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
  './sesler/halp/nasil_uzay.mp3',
  './sesler/halp/nasil_ingilizce.mp3',
  './sesler/halp/nasil_ikikisilik.mp3',
  './sesler/halp/nasil_dinozor.mp3',
  './sesler/halp/nasil_harita.mp3',
  './sesler/halp/nasil_trafik.mp3',
  './sesler/halp/en_red.mp3',
  './sesler/halp/en_blue.mp3',
  './sesler/halp/en_yellow.mp3',
  './sesler/halp/en_green.mp3',
  './sesler/halp/en_orange.mp3',
  './sesler/halp/en_purple.mp3',
  './sesler/halp/en_one.mp3',
  './sesler/halp/en_two.mp3',
  './sesler/halp/en_cat.mp3',
  './sesler/halp/en_dog.mp3',
  './sesler/halp/en_bird.mp3',
  './sesler/halp/en_fish.mp3',
  './sesler/halp/en_lion.mp3',
  './sesler/halp/en_duck.mp3',
  './sesler/halp/en_frog.mp3',
  './sesler/halp/en_bear.mp3',
  './sesler/halp/en_apple.mp3',
  './sesler/halp/en_banana.mp3',
  './sesler/halp/en_sun.mp3',
  './sesler/halp/en_star.mp3',
  './sesler/halp/en_moon.mp3',
  './sesler/halp/en_tree.mp3',
  './sesler/halp/en_car.mp3',
  './sesler/halp/en_book.mp3',
  './sesler/halp/mq_topla.mp3',
  './sesler/halp/mq_islem.mp3',
  './sesler/halp/mq_cikar.mp3',
  './sesler/halp/mq_elma_harf.mp3',
  './sesler/halp/mq_kedi_harf.mp3',
  './sesler/halp/mq_ucgen.mp3',
  './sesler/halp/mq_kare.mp3',
  './sesler/halp/mq_sari_mavi.mp3',
  './sesler/halp/mq_kirmizi_sari.mp3',
  './sesler/halp/mq_kirmizi_mavi.mp3',
  './sesler/halp/mq_balik.mp3',
  './sesler/halp/mq_kardan_adam.mp3',
  './sesler/halp/mq_ari.mp3',
  './sesler/halp/mq_araba_hece.mp3',
  './sesler/halp/mq_oruntu.mp3',
  './sesler/halp/mq_mars.mp3',
  './sesler/halp/mq_saturn.mp3',
  './sesler/halp/mq_kagit.mp3',
  './sesler/halp/mq_gun_saat.mp3',
  './sesler/halp/mq_carp_3x2.mp3',
  './sesler/halp/mq_carp_2x3.mp3',
  './sesler/halp/mq_ingilizce.mp3'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.allSettled(
        PRECACHE_URLS.map((url) =>
          fetch(url, { cache: 'no-cache' })
            .then((res) => (res && res.ok ? cache.put(url, res) : null))
            .catch(() => null)
        )
      ))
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

/* Network-First: HTML/CSS/JS için HTTP önbelleğini atlayıp en güncel dosyayı al, çevrimdışıysa önbellekten sun */
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const kodVeyaSayfa = request.mode === 'navigate'
    || /\.(html|js|css|json)$/i.test(url.pathname)
    || url.pathname.includes('/veri/')
    || url.pathname.endsWith('/');

  const agIstegi = kodVeyaSayfa
    ? fetch(request, { cache: 'no-cache' })
    : fetch(request);

  event.respondWith(
    agIstegi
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
