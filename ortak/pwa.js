/* ==========================================================================
   Çocuk Oyun — PWA Service Worker Kaydı (ortak/pwa.js)
   ========================================================================== */
(function (global) {
  'use strict';

  function kaydet(swPath) {
    if (!('serviceWorker' in navigator)) return;
    window.addEventListener('load', () => {
      navigator.serviceWorker.register(swPath || './sw.js').catch(() => {
        /* Çevrimdışı veya desteklenmeyen ortamlarda sessizce devam et */
      });
    });
  }

  global.CocukPWA = { kaydet };
})(window);
