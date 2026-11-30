/* ==========================================================================
   Halp — Günlük Mini Görevler (ortak/gorevler.js)
   Her gün yenilenen 3 küçük, çocuk dostu görev:
   1. Bugün 1 Bölüm Tamamla (+2 ⭐)
   2. Bugün 3 Yıldız Kazan (+3 ⭐)
   3. Halp'ten 1 Yeni Bilgi Dinle (+2 ⭐)
   Tüm oyunlar ve Halp ile Öğren üzerinden otomatik takip edilir!
   ========================================================================== */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'cocuk_oyun_gunluk_gorev_v1';

  const GOREVLER = [
    { id: 'bolum', ikon: '🎮', baslik: 'Bugün 1 Bölüm Tamamla', alan: 'bolum', hedef: 1, odul: 2 },
    { id: 'yildiz', ikon: '⭐', baslik: 'Bugün 3 Yıldız Kazan', alan: 'yildiz', hedef: 3, odul: 3 },
    { id: 'bilgi', ikon: '💡', baslik: 'Halp’ten 1 Bilgi Dinle', alan: 'bilgi', hedef: 1, odul: 2 }
  ];

  let modalEl = null;
  let stilEklendi = false;

  function bugunTarih() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function okuVeri() {
    const tarih = bugunTarih();
    try {
      const ham = localStorage.getItem(STORAGE_KEY);
      if (ham) {
        const p = JSON.parse(ham);
        if (p && p.tarih === tarih) {
          return {
            tarih,
            bolum: Number(p.bolum) || 0,
            yildiz: Number(p.yildiz) || 0,
            bilgi: Number(p.bilgi) || 0,
            alinan: p.alinan && typeof p.alinan === 'object' ? p.alinan : {}
          };
        }
      }
    } catch (_) {}
    return { tarih, bolum: 0, yildiz: 0, bilgi: 0, alinan: {} };
  }

  function yazVeri(veri) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(veri));
    } catch (_) {}
  }

  function hazirOdulSayisi(veri) {
    let sayi = 0;
    GOREVLER.forEach((g) => {
      const mevcut = Math.min(g.hedef, Number(veri[g.alan]) || 0);
      if (mevcut >= g.hedef && !veri.alinan[g.id]) sayi++;
    });
    return sayi;
  }

  function tamamSayisi(veri) {
    let sayi = 0;
    GOREVLER.forEach((g) => {
      if (veri.alinan[g.id]) sayi++;
    });
    return sayi;
  }

  function stilleriEkle() {
    if (stilEklendi) return;
    stilEklendi = true;
    const style = document.createElement('style');
    style.id = 'halp-gorev-stilleri';
    style.textContent = `
      .gorev-katman {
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
      .gorev-katman.gizli { display: none; }
      .gorev-kart {
        width: 100%;
        max-width: 480px;
        max-height: 90dvh;
        overflow-y: auto;
        background: #FFFDF7;
        border: 3px solid #4FBF9F;
        border-radius: 28px;
        box-shadow: 0 18px 42px rgba(35, 40, 62, 0.3);
        padding: 18px 16px;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .gorev-ust {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .gorev-maskot {
        width: 60px;
        height: 60px;
        flex-shrink: 0;
      }
      .gorev-maskot svg { width: 100%; height: 100%; }
      .gorev-ust h2 {
        margin: 0;
        font-size: 1.3rem;
        font-weight: 900;
        color: #165B4B;
      }
      .gorev-ust p {
        margin: 2px 0 0;
        font-size: 0.86rem;
        font-weight: 700;
        color: #4F6863;
      }
      .gorev-liste {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .gorev-satir {
        background: #FFFFFF;
        border: 2.5px solid #DCEEE8;
        border-radius: 20px;
        padding: 12px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .gorev-satir.tamam {
        background: #ECFCF3;
        border-color: #2EC486;
      }
      .gorev-satir-ust {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .gorev-baslik-grup {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 0.98rem;
        font-weight: 900;
        color: #2B3044;
      }
      .gorev-ikon { font-size: 1.35rem; }
      .gorev-odul-rozet {
        background: #FFF3C4;
        border: 2px solid #F4C45D;
        color: #9A5B00;
        border-radius: 999px;
        padding: 3px 10px;
        font-size: 0.82rem;
        font-weight: 900;
        white-space: nowrap;
      }
      .gorev-bar-satir {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .gorev-ray {
        flex: 1;
        height: 12px;
        background: #EAE4D7;
        border-radius: 999px;
        overflow: hidden;
      }
      .gorev-dolgu {
        height: 100%;
        background: linear-gradient(90deg, #2EC4B6 0%, #32C86D 100%);
        border-radius: 999px;
        transition: width 0.25s ease;
      }
      .gorev-sayi {
        font-size: 0.84rem;
        font-weight: 900;
        color: #4E566A;
        min-width: 34px;
        text-align: right;
      }
      .gorev-satir .gorev-al-btn,
      .gorev-satir .gorev-al-btn:hover,
      .gorev-satir .gorev-al-btn:focus {
        min-height: 56px;
        width: 100%;
        font-size: 0.98rem;
        background: linear-gradient(180deg, #FFB703 0%, #F59E0B 100%);
        border-color: #C77C00;
        box-shadow: 0 5px 0 #C77C00;
        color: #FFFFFF;
      }
      .gorev-satir .gorev-al-btn:active { box-shadow: 0 1px 0 #C77C00; }
      .gorev-alindi-etiket {
        font-size: 0.86rem;
        font-weight: 900;
        color: #1A874D;
        text-align: center;
      }
      .gorev-kapat-btn {
        min-height: 58px;
        width: 100%;
        font-size: 1.02rem;
      }
    `;
    document.head.appendChild(style);
  }

  function sayaclariGuncelle() {
    const veri = okuVeri();
    const hazir = hazirOdulSayisi(veri);
    const tamam = tamamSayisi(veri);
    document.querySelectorAll('[data-gorev-sayac]').forEach((el) => {
      if (hazir > 0) {
        el.textContent = `🎁 ${hazir} Ödül!`;
        el.classList.add('hazir-odul');
      } else {
        el.textContent = `${tamam}/${GOREVLER.length}`;
        el.classList.remove('hazir-odul');
      }
    });
  }

  function modalOlustur() {
    if (modalEl) return modalEl;
    stilleriEkle();
    const div = document.createElement('div');
    div.id = 'halp-gorev-katman';
    div.className = 'gorev-katman gizli';
    div.setAttribute('role', 'dialog');
    div.setAttribute('aria-modal', 'true');
    div.setAttribute('aria-labelledby', 'gorev-baslik');

    div.innerHTML = `
      <div class="gorev-kart">
        <div class="gorev-ust">
          <div id="gorev-maskot" class="gorev-maskot" aria-hidden="true"></div>
          <div>
            <h2 id="gorev-baslik">🎯 Günlük Mini Görevler</h2>
            <p>Görevleri tamamla, ekstra yıldız ödüllerini topla!</p>
          </div>
        </div>
        <div id="gorev-liste" class="gorev-liste"></div>
        <button type="button" id="btn-gorev-kapat" class="ikon-btn renkli-turkuaz gorev-kapat-btn">
          <span>Tamam, Haydi Oynayalım!</span>
        </button>
      </div>
    `;

    div.addEventListener('click', (e) => {
      if (e.target === div) kapat();
    });
    div.querySelector('#btn-gorev-kapat').addEventListener('click', () => {
      if (global.CocukSes) global.CocukSes.tikla();
      kapat();
    });

    document.body.appendChild(div);
    modalEl = div;
    return modalEl;
  }

  function modalCiz() {
    const el = modalOlustur();
    const veri = okuVeri();
    if (global.CocukHalp) {
      el.querySelector('#gorev-maskot').innerHTML = global.CocukHalp.yuzSvg('sevinc');
    }

    const liste = el.querySelector('#gorev-liste');
    liste.innerHTML = '';

    GOREVLER.forEach((g) => {
      const mevcut = Math.min(g.hedef, Number(veri[g.alan]) || 0);
      const yuzde = Math.round((mevcut / g.hedef) * 100);
      const bitti = mevcut >= g.hedef;
      const alindi = Boolean(veri.alinan[g.id]);

      const kart = document.createElement('div');
      kart.className = 'gorev-satir' + (bitti ? ' tamam' : '');

      let altHtml = '';
      if (alindi) {
        altHtml = `<div class="gorev-alindi-etiket">✓ Harika! +${g.odul} Yıldız ödülünü aldın!</div>`;
      } else if (bitti) {
        altHtml = `<button type="button" class="ikon-btn gorev-al-btn" data-odul-al="${g.id}"><span>🎁 Ödülü Al (+${g.odul} ⭐)</span></button>`;
      }

      kart.innerHTML = `
        <div class="gorev-satir-ust">
          <div class="gorev-baslik-grup">
            <span class="gorev-ikon" aria-hidden="true">${g.ikon}</span>
            <span>${g.baslik}</span>
          </div>
          <span class="gorev-odul-rozet">+${g.odul} ⭐</span>
        </div>
        <div class="gorev-bar-satir">
          <div class="gorev-ray"><div class="gorev-dolgu" style="width:${yuzde}%"></div></div>
          <span class="gorev-sayi">${mevcut}/${g.hedef}</span>
        </div>
        ${altHtml}
      `;

      const alBtn = kart.querySelector('[data-odul-al]');
      if (alBtn) {
        alBtn.addEventListener('click', () => odulAl(g));
      }

      liste.appendChild(kart);
    });
  }

  function odulAl(g) {
    const veri = okuVeri();
    const mevcut = Number(veri[g.alan]) || 0;
    if (mevcut < g.hedef || veri.alinan[g.id]) return;

    veri.alinan[g.id] = true;
    yazVeri(veri);

    if (global.CocukYildiz) {
      global.CocukYildiz.ekle(g.odul, 'gorev');
    }
    if (global.CocukKonfeti) global.CocukKonfeti.patlat(80);
    if (global.CocukSes) {
      global.CocukSes.kazandin();
      global.CocukSes.halpKonus('harika_2');
    }
    sayaclariGuncelle();
    modalCiz();
  }

  function ac() {
    modalOlustur();
    modalCiz();
    modalEl.classList.remove('gizli');
  }

  function kapat() {
    if (modalEl) modalEl.classList.add('gizli');
  }

  function bagla() {
    document.querySelectorAll('[data-gorev-btn]').forEach((btn) => {
      if (btn.dataset.gorevBagli) return;
      btn.dataset.gorevBagli = '1';
      btn.addEventListener('click', () => {
        if (global.CocukSes) global.CocukSes.tikla();
        ac();
      });
    });
    sayaclariGuncelle();
  }

  global.CocukGorev = {
    GOREVLER,
    durum: okuVeri,
    guncelle: sayaclariGuncelle,
    ac,
    kapat,
    bagla
  };

  document.addEventListener('DOMContentLoaded', bagla);
})(window);
