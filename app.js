/* ==========================================================================
   Çocuk Oyun — Ana Menü Mantığı (app.js)
   ========================================================================== */
(function () {
  'use strict';

  function olusturZorlukNoktalari(seviye) {
    let html = '<span class="zorluk-noktalar" aria-hidden="true">';
    for (let i = 1; i <= 3; i++) {
      html += `<span class="zorluk-nokta${i <= seviye ? ' dolu' : ''}"></span>`;
    }
    html += '</span>';
    return html;
  }

  function oyunKartlariniCiz() {
    const izgara = document.getElementById('oyun-izgara');
    if (!izgara || !Array.isArray(window.COCUK_OYUNLAR)) return;

    izgara.innerHTML = '';

    window.COCUK_OYUNLAR.forEach((oyun) => {
      const kart = document.createElement('a');
      kart.className = 'oyun-kart';
      kart.href = oyun.yol;
      kart.id = `kart-${oyun.id}`;
      kart.setAttribute('aria-label', `${oyun.ad} oyununu aç (${oyun.yas})`);

      kart.innerHTML = `
        <div class="oyun-kart-onizleme">
          ${oyun.onizlemeSvg}
        </div>
        <div class="oyun-kart-govde">
          <h2 class="oyun-kart-baslik">${oyun.ad}</h2>
          <div class="oyun-kart-rozetler">
            <span class="rozet rozet-yas">${oyun.yas}</span>
            <span class="rozet rozet-zorluk">
              ${olusturZorlukNoktalari(oyun.zorlukSeviyesi || 1)}
              <span>${oyun.zorlukEtiketi || ''}</span>
            </span>
          </div>
          <p class="oyun-kart-aciklama">${oyun.aciklama}</p>
          <span class="oyun-oyna-btn">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M7 5.5L19 12L7 18.5V5.5Z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>
            </svg>
            <span>Oyna</span>
          </span>
        </div>
      `;

      kart.addEventListener('click', () => {
        if (window.CocukSes) window.CocukSes.tikla();
      });

      izgara.appendChild(kart);
    });
  }

  function isimAlaniniBagla() {
    const input = document.getElementById('ana-isim-input');
    const baslik = document.getElementById('ana-baslik');
    if (!input || !baslik || !window.CocukOyuncu) return;

    function guncelleBaslik(isim) {
      baslik.textContent = isim ? `Merhaba ${isim}, ben Halp!` : 'Merhaba, ben Halp!';
    }

    const kayitli = window.CocukOyuncu.isim();
    input.value = kayitli;
    guncelleBaslik(kayitli);

    input.addEventListener('input', () => {
      const temiz = window.CocukOyuncu.kaydet(input.value);
      guncelleBaslik(temiz);
      if (window.CocukHesap && typeof window.CocukHesap.kaydet === 'function') {
        window.CocukHesap.kaydet();
      }
    });
  }

  function halpBagla() {
    if (!window.CocukHalp) return;
    const anaSlot = document.getElementById('ana-halp-slot');
    const bilgiIkon = document.getElementById('bilgi-kart-halp-ikon');

    function maskotlariCiz() {
      if (anaSlot) anaSlot.innerHTML = window.CocukHalp.tamSvg('mutlu');
      if (bilgiIkon) bilgiIkon.innerHTML = window.CocukHalp.tamSvg('sevinc');
    }

    maskotlariCiz();

    if (window.CocukKostum && typeof window.CocukKostum.dinle === 'function') {
      window.CocukKostum.dinle(maskotlariCiz);
    }

    const halpBtn = document.getElementById('btn-halp-selam');
    if (halpBtn) {
      halpBtn.addEventListener('click', () => {
        if (anaSlot) {
          anaSlot.innerHTML = window.CocukHalp.tamSvg('sevinc');
          setTimeout(() => {
            anaSlot.innerHTML = window.CocukHalp.tamSvg('mutlu');
          }, 1800);
        }
        if (window.CocukSes) {
          window.CocukSes.tikla();
          window.CocukSes.halpKonus('merhaba');
        }
      });
    }
  }

  const KASIF_RUTBELERI = [
    { yildiz: 0, ikon: '🌱', ad: 'Minik Kaşif' },
    { yildiz: 15, ikon: '⭐', ad: 'Yıldız Toplayıcı' },
    { yildiz: 40, ikon: '🧭', ad: 'Meraklı Gezgin' },
    { yildiz: 80, ikon: '🎨', ad: 'Sanat Ustası' },
    { yildiz: 140, ikon: '🦕', ad: 'Doğa Bilgini' },
    { yildiz: 220, ikon: '🚀', ad: 'Uzay Yolcusu' },
    { yildiz: 340, ikon: '🦉', ad: 'Bilge Baykuş' },
    { yildiz: 500, ikon: '🛡️', ad: 'Altın Kahraman' },
    { yildiz: 700, ikon: '👑', ad: 'Süper Şampiyon' },
    { yildiz: 1000, ikon: '🌟', ad: 'Efsane Halp Ustası' }
  ];

  function rutbeCubugunuBagla() {
    const ikonEl = document.getElementById('rutbe-ikon');
    const adEl = document.getElementById('rutbe-ad');
    const seviyeEl = document.getElementById('rutbe-seviye');
    const sonrakiEl = document.getElementById('rutbe-sonraki');
    const dolguEl = document.getElementById('rutbe-cubuk-dolgu');
    if (!ikonEl || !adEl || !seviyeEl || !sonrakiEl || !dolguEl) return;

    function guncelle() {
      const toplam = window.CocukYildiz ? window.CocukYildiz.toplam() : 0;
      let idx = 0;
      for (let i = 0; i < KASIF_RUTBELERI.length; i++) {
        if (toplam >= KASIF_RUTBELERI[i].yildiz) idx = i;
      }
      const mevcut = KASIF_RUTBELERI[idx];
      const sonraki = KASIF_RUTBELERI[idx + 1] || null;

      ikonEl.textContent = mevcut.ikon;
      adEl.textContent = mevcut.ad;
      seviyeEl.textContent = `Seviye ${idx + 1}/${KASIF_RUTBELERI.length}`;

      if (sonraki) {
        const kalan = Math.max(0, sonraki.yildiz - toplam);
        const aralik = Math.max(1, sonraki.yildiz - mevcut.yildiz);
        const oran = Math.min(100, Math.max(4, Math.round(((toplam - mevcut.yildiz) / aralik) * 100)));
        sonrakiEl.textContent = `${sonraki.ikon} ${sonraki.ad} için ${kalan} ★ kaldı • Toplam: ★ ${toplam}`;
        dolguEl.style.width = `${oran}%`;
      } else {
        sonrakiEl.textContent = `En yüksek rütbeye ulaştın! 🎉 Toplam: ★ ${toplam}`;
        dolguEl.style.width = '100%';
      }
    }

    guncelle();
    if (window.CocukYildiz && typeof window.CocukYildiz.dinle === 'function') {
      window.CocukYildiz.dinle(guncelle);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (window.CocukEkran) window.CocukEkran.baslat();
    if (window.CocukPWA) window.CocukPWA.kaydet('./sw.js');
    halpBagla();
    isimAlaniniBagla();
    rutbeCubugunuBagla();
    oyunKartlariniCiz();
  });
})();

