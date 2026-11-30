/* ==========================================================================
   Halp — Halp'i Giydir / Yıldız Dükkanı (ortak/kostum.js)
   Çocukların biriktirdikleri ortak yıldızlarla Halp'e 8 farklı kostüm/aksesuar
   açıp giydirebildiği, seçilen kostümün hem ana menüde hem oyunlarda canlı
   göründüğü %100 çevrimdışı modül.
   ========================================================================== */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'cocuk_oyun_halp_kostum_v1';

  const KOSTUMLER = [
    { id: 'klasik', ad: 'Klasik Halp', ikon: '👦', fiyat: 0, aciklama: 'Halp’in sevilen sarı saçlı klasik görünümü!' },
    { id: 'gozluk', ad: 'Güneş Gözlüğü', ikon: '🕶️', fiyat: 3, aciklama: 'Turkuaz yıldızlı havalı güneş gözlüğü!' },
    { id: 'pelerin', ad: 'Süper Pelerin', ikon: '🦸', fiyat: 5, aciklama: 'Kırmızı süper kahraman pelerini ve göğüs yıldızı!' },
    { id: 'tac', ad: 'Altın Taç', ikon: '👑', fiyat: 8, aciklama: 'Renkli taşlarla süslü parlayan altın kral tacı!' },
    { id: 'korsan', ad: 'Korsan Şapkası', ikon: '🏴‍☠️', fiyat: 10, aciklama: 'Altın yıldızlı neşeli deniz kaşifi şapkası!' },
    { id: 'sihirbaz', ad: 'Sihirbaz Şapkası', ikon: '🧙', fiyat: 12, aciklama: 'Mor yıldızlı büyülü sihirbaz şapkası!' },
    { id: 'astronot', ad: 'Astronot Kaskı', ikon: '👨‍🚀', fiyat: 15, aciklama: 'Işıldayan camlı ve antenli uzay kaskı!' },
    { id: 'kanat', ad: 'Altın Kanatlar', ikon: '🪽', fiyat: 18, aciklama: 'Göklerde süzülen parlak altın kanatlar!' }
  ];

  const dinleyiciler = [];
  let modalEl = null;
  let stilEklendi = false;

  function okuVeri() {
    try {
      const ham = localStorage.getItem(STORAGE_KEY);
      if (ham) {
        const p = JSON.parse(ham);
        if (p && typeof p === 'object') {
          const aciklar = Array.isArray(p.aciklar) ? p.aciklar : ['klasik'];
          if (!aciklar.includes('klasik')) aciklar.unshift('klasik');
          return { aktif: p.aktif || 'klasik', aciklar };
        }
      }
    } catch (_) {}
    return { aktif: 'klasik', aciklar: ['klasik'] };
  }

  function yazVeri(veri) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(veri));
    } catch (_) {}
  }

  function bildir(aktifId) {
    sayaclariGuncelle();
    dinleyiciler.forEach((fn) => {
      try { fn(aktifId); } catch (_) {}
    });
  }

  function stilleriEkle() {
    if (stilEklendi) return;
    stilEklendi = true;
    const style = document.createElement('style');
    style.id = 'halp-kostum-stilleri';
    style.textContent = `
      .kostum-katman {
        position: fixed;
        inset: 0;
        background: rgba(35, 40, 62, 0.56);
        backdrop-filter: blur(4px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 14px;
        z-index: 70;
      }
      .kostum-katman.gizli { display: none; }
      .kostum-kart {
        width: 100%;
        max-width: 560px;
        max-height: 90dvh;
        overflow-y: auto;
        background: #FFFDF7;
        border: 3px solid #FFB74D;
        border-radius: 28px;
        box-shadow: 0 18px 42px rgba(35, 40, 62, 0.3);
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .kostum-ust {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .kostum-ust h2 {
        margin: 0;
        font-size: 1.32rem;
        font-weight: 900;
        color: #2B3044;
      }
      .kostum-bakiye {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        background: #FFF4CC;
        border: 2.5px solid #F4C45D;
        border-radius: 999px;
        padding: 6px 12px;
        font-size: 1rem;
        font-weight: 900;
        color: #9A5B00;
      }
      .kostum-onizleme {
        display: flex;
        align-items: center;
        gap: 14px;
        background: linear-gradient(135deg, #FFF7DF 0%, #FFEBC2 100%);
        border: 2.5px solid #F5CE72;
        border-radius: 22px;
        padding: 12px 14px;
      }
      .kostum-halp-vitrin {
        width: 104px;
        height: 112px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .kostum-halp-vitrin svg {
        width: 100%;
        height: 100%;
      }
      .kostum-halp-vitrin.zipla {
        animation: kostumZipla 0.45s ease;
      }
      @keyframes kostumZipla {
        0%, 100% { transform: translateY(0) scale(1); }
        45% { transform: translateY(-10px) scale(1.07); }
      }
      .kostum-onizleme-yazi {
        flex: 1;
        min-width: 0;
      }
      .kostum-onizleme-yazi strong {
        display: block;
        font-size: 1.12rem;
        color: #2B3044;
      }
      .kostum-onizleme-yazi p {
        margin: 4px 0 0;
        font-size: 0.88rem;
        font-weight: 700;
        color: #5C6378;
        line-height: 1.3;
      }
      .kostum-mesaj {
        margin: 0;
        padding: 8px 12px;
        border-radius: 14px;
        background: #FFF3D1;
        border: 2px solid #F5C356;
        color: #8A5100;
        font-size: 0.88rem;
        font-weight: 800;
        text-align: center;
      }
      .kostum-mesaj.gizli { display: none; }
      .kostum-izgara {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
      }
      .kostum-oge {
        min-height: 82px;
        padding: 10px 10px;
        border-radius: 20px;
        background: #FFFFFF;
        border: 2.5px solid #E8DEC9;
        box-shadow: 0 4px 0 #E8DEC9;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        text-align: center;
        cursor: pointer;
        transition: transform 0.1s ease;
      }
      .kostum-oge:active { transform: translateY(2px); }
      .kostum-oge.secili {
        background: #E8FBF1;
        border-color: #22A559;
        box-shadow: 0 4px 0 #1A8446;
      }
      .kostum-oge.kilitli {
        background: #FAF6EC;
      }
      .kostum-oge-ikon { font-size: 1.65rem; line-height: 1; }
      .kostum-oge-ad { font-size: 0.9rem; font-weight: 900; color: #2B3044; }
      .kostum-oge-durum {
        font-size: 0.78rem;
        font-weight: 900;
        padding: 3px 10px;
        border-radius: 999px;
      }
      .kostum-oge.secili .kostum-oge-durum { background: #22A559; color: #FFFFFF; }
      .kostum-oge.acik .kostum-oge-durum { background: #E3F2FF; color: #1956B4; }
      .kostum-oge.kilitli .kostum-oge-durum { background: #FFF2C2; color: #9A5B00; }
      .kostum-kapat-btn {
        min-height: 58px;
        width: 100%;
        font-size: 1.02rem;
      }
    `;
    document.head.appendChild(style);
  }

  function sayaclariGuncelle() {
    const veri = okuVeri();
    document.querySelectorAll('[data-kostum-sayac]').forEach((el) => {
      el.textContent = `${veri.aciklar.length}/${KOSTUMLER.length}`;
    });
  }

  function modalOlustur() {
    if (modalEl) return modalEl;
    stilleriEkle();
    const div = document.createElement('div');
    div.id = 'halp-kostum-katman';
    div.className = 'kostum-katman gizli';
    div.setAttribute('role', 'dialog');
    div.setAttribute('aria-modal', 'true');
    div.setAttribute('aria-labelledby', 'kostum-baslik');

    div.innerHTML = `
      <div class="kostum-kart">
        <div class="kostum-ust">
          <h2 id="kostum-baslik">👕 Halp'i Giydir</h2>
          <div class="kostum-bakiye" aria-label="Harcanabilir yıldız">⭐ <span id="kostum-bakiye-sayi">0</span></div>
        </div>
        <div class="kostum-onizleme">
          <div id="kostum-halp-vitrin" class="kostum-halp-vitrin"></div>
          <div class="kostum-onizleme-yazi">
            <strong id="kostum-aktif-ad">Klasik Halp</strong>
            <p id="kostum-aktif-aciklama">Seçtiğin kostümü Halp hem burada hem Halp'in Macerası'nda giyer!</p>
          </div>
        </div>
        <p id="kostum-mesaj" class="kostum-mesaj gizli" role="status" aria-live="polite"></p>
        <div id="kostum-izgara" class="kostum-izgara"></div>
        <button type="button" id="btn-kostum-kapat" class="ikon-btn renkli-turkuaz kostum-kapat-btn">
          <span>✓ Harika, Kapat</span>
        </button>
      </div>
    `;

    div.addEventListener('click', (e) => {
      if (e.target === div) kapat();
    });
    div.querySelector('#btn-kostum-kapat').addEventListener('click', () => {
      if (global.CocukSes) global.CocukSes.tikla();
      kapat();
    });

    document.body.appendChild(div);
    modalEl = div;
    return modalEl;
  }

  function modalCiz(ziplat) {
    const el = modalOlustur();
    const veri = okuVeri();
    const bakiye = global.CocukYildiz ? global.CocukYildiz.bakiye() : 0;
    const aktif = KOSTUMLER.find((k) => k.id === veri.aktif) || KOSTUMLER[0];

    el.querySelector('#kostum-bakiye-sayi').textContent = String(bakiye);
    el.querySelector('#kostum-aktif-ad').textContent = `${aktif.ikon} ${aktif.ad}`;
    el.querySelector('#kostum-aktif-aciklama').textContent = aktif.aciklama;

    const vitrin = el.querySelector('#kostum-halp-vitrin');
    if (global.CocukHalp) {
      vitrin.innerHTML = global.CocukHalp.tamSvg(ziplat ? 'sevinc' : 'mutlu', aktif.id);
    }
    if (ziplat) {
      vitrin.classList.remove('zipla');
      void vitrin.offsetWidth;
      vitrin.classList.add('zipla');
    }

    const izgara = el.querySelector('#kostum-izgara');
    izgara.innerHTML = '';
    KOSTUMLER.forEach((k) => {
      const acik = veri.aciklar.includes(k.id);
      const secili = veri.aktif === k.id;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'kostum-oge ' + (secili ? 'secili' : (acik ? 'acik' : 'kilitli'));
      btn.dataset.kostumId = k.id;
      btn.innerHTML = `
        <span class="kostum-oge-ikon" aria-hidden="true">${k.ikon}</span>
        <span class="kostum-oge-ad">${k.ad}</span>
        <span class="kostum-oge-durum">${secili ? '✓ Giydi' : (acik ? 'Giydir' : `⭐ ${k.fiyat} Yıldız`)}</span>
      `;
      btn.addEventListener('click', () => kostumSecVeyaAc(k));
      izgara.appendChild(btn);
    });
  }

  function mesajGoster(metin) {
    if (!modalEl) return;
    const m = modalEl.querySelector('#kostum-mesaj');
    if (!metin) {
      m.classList.add('gizli');
      return;
    }
    m.textContent = metin;
    m.classList.remove('gizli');
  }

  function kostumSecVeyaAc(k) {
    const veri = okuVeri();
    if (veri.aciklar.includes(k.id)) {
      veri.aktif = k.id;
      yazVeri(veri);
      mesajGoster(`${k.ikon} ${k.ad} giydirildi! Çok yakıştı!`);
      if (global.CocukSes) global.CocukSes.tikla();
      modalCiz(true);
      bildir(k.id);
      return;
    }

    if (!global.CocukYildiz || !global.CocukYildiz.harca(k.fiyat)) {
      const bakiye = global.CocukYildiz ? global.CocukYildiz.bakiye() : 0;
      const eksik = Math.max(1, k.fiyat - bakiye);
      mesajGoster(`Bu kostüm için ${eksik} yıldız daha lazım! Oyun oynayıp yıldız kazanabilirsin!`);
      if (global.CocukSes) {
        global.CocukSes.nazikUyari();
        global.CocukSes.halpKonus('kart_yetersiz');
      }
      return;
    }

    veri.aciklar.push(k.id);
    veri.aktif = k.id;
    yazVeri(veri);
    mesajGoster(`🎉 Yaşasın! ${k.ad} açıldı ve Halp hemen giydi!`);
    if (global.CocukKonfeti) global.CocukKonfeti.patlat(70);
    if (global.CocukSes) {
      global.CocukSes.kazandin();
      global.CocukSes.halpKonus('harika_1');
    }
    modalCiz(true);
    bildir(k.id);
  }

  function ac() {
    modalOlustur();
    mesajGoster('');
    modalCiz(false);
    modalEl.classList.remove('gizli');
  }

  function kapat() {
    if (modalEl) modalEl.classList.add('gizli');
  }

  function bagla() {
    document.querySelectorAll('[data-kostum-btn]').forEach((btn) => {
      if (btn.dataset.kostumBagli) return;
      btn.dataset.kostumBagli = '1';
      btn.addEventListener('click', () => {
        if (global.CocukSes) global.CocukSes.tikla();
        ac();
      });
    });
    sayaclariGuncelle();
  }

  global.CocukKostum = {
    KOSTUMLER,
    aktif() { return okuVeri().aktif; },
    ac,
    kapat,
    bagla,
    dinle(fn) { if (typeof fn === 'function') dinleyiciler.push(fn); }
  };

  document.addEventListener('DOMContentLoaded', bagla);
})(window);
