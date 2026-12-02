/* ==========================================================================
   Çocuk Oyun — Yıldız Bakiyesi ve İlerleme Yönetimi (ortak/yildiz.js)
   Toplam kazanılan yıldızları ve kart açmak için harcanabilir yıldız bakiyesini
   yalnızca cihaz içinde localStorage alanında saklar.
   ========================================================================== */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'cocuk_oyun_yildiz_v1';
  const listeners = [];

  function okuVeri() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { toplam: 0, harcanan: 0, oyunlar: {} };
      const parsed = JSON.parse(raw);
      const toplam = Number.isFinite(parsed.toplam) ? Math.max(0, Math.floor(parsed.toplam)) : 0;
      const harcanan = Number.isFinite(parsed.harcanan) ? Math.max(0, Math.min(toplam, Math.floor(parsed.harcanan))) : 0;
      return {
        toplam,
        harcanan,
        oyunlar: parsed.oyunlar && typeof parsed.oyunlar === 'object' ? parsed.oyunlar : {}
      };
    } catch (_) {
      return { toplam: 0, harcanan: 0, oyunlar: {} };
    }
  }

  function yazVeri(veri) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(veri));
    } catch (_) {}
  }

  const GOREV_KEY = 'cocuk_oyun_gunluk_gorev_v1';
  const HAFTALIK_KEY = 'cocuk_oyun_haftalik_v1';

  function bugunTarih() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function buHaftaKodu() {
    const d = new Date();
    const gun = (d.getDay() + 6) % 7; // Pazartesi = 0
    const pzt = new Date(d.getFullYear(), d.getMonth(), d.getDate() - gun);
    return `${pzt.getFullYear()}-${String(pzt.getMonth() + 1).padStart(2, '0')}-${String(pzt.getDate()).padStart(2, '0')}`;
  }

  function haftalikYildizOku() {
    const hafta = buHaftaKodu();
    try {
      const ham = localStorage.getItem(HAFTALIK_KEY);
      if (ham) {
        const p = JSON.parse(ham);
        if (p && p.hafta === hafta) return Math.max(0, Math.floor(Number(p.yildiz) || 0));
      }
    } catch (_) {}
    return 0;
  }

  function haftalikYildizKaydet(miktar) {
    try {
      const hafta = buHaftaKodu();
      const mevcut = haftalikYildizOku();
      localStorage.setItem(HAFTALIK_KEY, JSON.stringify({ hafta, yildiz: mevcut + miktar }));
    } catch (_) {}
  }

  function gunlukYildizKaydet(miktar, oyunId) {
    if (!oyunId || oyunId === 'gorev' || oyunId === 'takvim' || oyunId === 'basarim') return;
    try {
      const tarih = bugunTarih();
      const ham = localStorage.getItem(GOREV_KEY);
      let g = ham ? JSON.parse(ham) : null;
      if (!g || g.tarih !== tarih) {
        g = { tarih, bolum: 0, yildiz: 0, bilgi: 0, alinan: {} };
      }
      g.bolum = (Number(g.bolum) || 0) + 1;
      g.yildiz = (Number(g.yildiz) || 0) + miktar;
      localStorage.setItem(GOREV_KEY, JSON.stringify(g));
    } catch (_) {}
  }

  function bildir(veri, degisim, oyunId) {
    const bakiye = Math.max(0, veri.toplam - veri.harcanan);
    listeners.forEach((fn) => {
      try {
        fn(bakiye, degisim, veri.toplam, oyunId);
      } catch (_) {}
    });
  }

  const CocukYildiz = {
    toplam() {
      return okuVeri().toplam;
    },

    bakiye() {
      const v = okuVeri();
      return Math.max(0, v.toplam - v.harcanan);
    },

    haftalik() {
      return haftalikYildizOku();
    },

    haftaKodu: buHaftaKodu,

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
      haftalikYildizKaydet(eklenen);
      gunlukYildizKaydet(eklenen, oyunId);
      bildir(veri, eklenen, oyunId);
      return Math.max(0, veri.toplam - veri.harcanan);
    },

    harca(miktar) {
      const tutar = Math.max(1, Math.floor(Number(miktar) || 0));
      const veri = okuVeri();
      const bakiye = Math.max(0, veri.toplam - veri.harcanan);
      if (bakiye < tutar) return false;
      veri.harcanan += tutar;
      yazVeri(veri);
      bildir(veri, -tutar);
      return true;
    },

    yenile() {
      bildir(okuVeri(), 0);
    },

    guncelle() {
      bildir(okuVeri(), 0);
    },

    dinle(fn) {
      if (typeof fn === 'function') {
        listeners.push(fn);
      }
    }
  };

  global.CocukYildiz = CocukYildiz;
})(window);
