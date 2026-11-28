/* ==========================================================================
   Çocuk Oyun — Yıldız ve İlerleme Yönetimi (ortak/yildiz.js)
   Tüm ödüller yalnızca cihaz içinde localStorage alanında saklanır.
   ========================================================================== */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'cocuk_oyun_yildiz_v1';
  const listeners = [];

  function okuVeri() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { toplam: 0, oyunlar: {} };
      const parsed = JSON.parse(raw);
      return {
        toplam: Number.isFinite(parsed.toplam) ? Math.max(0, Math.floor(parsed.toplam)) : 0,
        oyunlar: parsed.oyunlar && typeof parsed.oyunlar === 'object' ? parsed.oyunlar : {}
      };
    } catch (_) {
      return { toplam: 0, oyunlar: {} };
    }
  }

  function yazVeri(veri) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(veri));
    } catch (_) {}
  }

  function bildir(toplam, eklenen) {
    listeners.forEach((fn) => {
      try {
        fn(toplam, eklenen);
      } catch (_) {}
    });
  }

  const CocukYildiz = {
    toplam() {
      return okuVeri().toplam;
    },

    oyunYildizi(oyunId) {
      const veri = okuVeri();
      return Number(veri.oyunlar[oyunId]) || 0;
    },

    ekle(miktar, oyunId) {
      const eklenen = Math.max(1, Math.floor(Number(miktar) || 1));
      const veri = okuVeri();
      veri.toplam += eklenen;
      if (oyunId) {
        veri.oyunlar[oyunId] = (Number(veri.oyunlar[oyunId]) || 0) + eklenen;
      }
      yazVeri(veri);
      bildir(veri.toplam, eklenen);
      return veri.toplam;
    },

    dinle(fn) {
      if (typeof fn === 'function') {
        listeners.push(fn);
      }
    }
  };

  global.CocukYildiz = CocukYildiz;
})(window);
