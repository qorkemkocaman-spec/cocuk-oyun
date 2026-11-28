/* ==========================================================================
   Çocuk Oyun — Oyuncu İsmi ve Kişiselleştirme (ortak/oyuncu.js)
   Oyuncunun adı yalnızca cihaz içinde localStorage alanında saklanır.
   ========================================================================== */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'cocuk_oyun_oyuncu_isim_v1';
  const VARSAYILAN_HITAP = 'Şampiyon';
  const listeners = [];

  function temizleIsim(raw) {
    if (typeof raw !== 'string') return '';
    return raw.replace(/\s+/g, ' ').trim().slice(0, 20);
  }

  function okuIsim() {
    try {
      return temizleIsim(localStorage.getItem(STORAGE_KEY) || '');
    } catch (_) {
      return '';
    }
  }

  function kaydetIsim(yeniIsim) {
    const temiz = temizleIsim(yeniIsim);
    try {
      if (temiz) {
        localStorage.setItem(STORAGE_KEY, temiz);
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch (_) {}
    listeners.forEach((fn) => {
      try {
        fn(temiz);
      } catch (_) {}
    });
    return temiz;
  }

  const CocukOyuncu = {
    isim() {
      return okuIsim();
    },

    hitap() {
      return okuIsim() || VARSAYILAN_HITAP;
    },

    kaydet(yeniIsim) {
      return kaydetIsim(yeniIsim);
    },

    dinle(fn) {
      if (typeof fn === 'function') {
        listeners.push(fn);
      }
    }
  };

  global.CocukOyuncu = CocukOyuncu;
})(window);
