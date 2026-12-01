/* ==========================================================================
   Çocuk Oyun — PWA Service Worker Kaydı ve Otomatik Güncelleme (ortak/pwa.js)
   ========================================================================== */
(function (global) {
  'use strict';

  const RELOAD_KEY = 'halp_sw_guncellendi_v1';

  function kaydet(swPath) {
    if (!('serviceWorker' in navigator)) return;

    const oncekiKontrol = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!oncekiKontrol) return;
      try {
        if (sessionStorage.getItem(RELOAD_KEY) === '1') {
          sessionStorage.removeItem(RELOAD_KEY);
          return;
        }
        sessionStorage.setItem(RELOAD_KEY, '1');
      } catch (_) {}
      window.location.reload();
    });

    window.addEventListener('load', () => {
      navigator.serviceWorker.register(swPath || './sw.js', { updateViaCache: 'none' })
        .then((reg) => {
          reg.update().catch(() => {});
        })
        .catch(() => {
          /* Çevrimdışı veya desteklenmeyen ortamlarda sessizce devam et */
        });
    });
  }

  global.CocukPWA = { kaydet };
})(window);
