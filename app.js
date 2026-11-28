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

      const oyunYildiz = window.CocukYildiz ? window.CocukYildiz.oyunYildizi(oyun.id) : 0;
      const yildizRozet = oyunYildiz > 0
        ? `<span class="oyun-kart-yildiz" aria-label="Bu oyundan kazanılan yıldız: ${oyunYildiz}">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 2L14.9 8.1L21.6 9L16.7 13.7L17.9 20.4L12 17.1L6.1 20.4L7.3 13.7L2.4 9L9.1 8.1L12 2Z" fill="#FFC933" stroke="#D69B00" stroke-width="1.6" stroke-linejoin="round"/>
            </svg>
            ${oyunYildiz}
          </span>`
        : '';

      kart.innerHTML = `
        <div class="oyun-kart-onizleme">
          ${oyun.onizlemeSvg}
          ${yildizRozet}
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
    });
  }

  function halpBagla() {
    if (!window.CocukHalp) return;
    const anaSlot = document.getElementById('ana-halp-slot');
    if (anaSlot) anaSlot.innerHTML = window.CocukHalp.tamSvg('mutlu');

    const bilgiIkon = document.getElementById('bilgi-kart-halp-ikon');
    if (bilgiIkon) bilgiIkon.innerHTML = window.CocukHalp.tamSvg('sevinc');

    const halpBtn = document.getElementById('btn-halp-selam');
    if (halpBtn) {
      halpBtn.addEventListener('click', () => {
        const ad = window.CocukOyuncu ? window.CocukOyuncu.hitap() : 'Şampiyon';
        if (anaSlot) {
          anaSlot.innerHTML = window.CocukHalp.tamSvg('sevinc');
          setTimeout(() => {
            anaSlot.innerHTML = window.CocukHalp.tamSvg('mutlu');
          }, 1800);
        }
        if (window.CocukSes) {
          window.CocukSes.tikla();
          window.CocukSes.konus(`Merhaba ${ad}! Ben Halp! Birlikte oyun oynayalım ve harika yeni bilgiler öğrenelim!`);
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (window.CocukEkran) window.CocukEkran.baslat();
    if (window.CocukPWA) window.CocukPWA.kaydet('./sw.js');
    halpBagla();
    isimAlaniniBagla();
    oyunKartlariniCiz();
  });
})();
