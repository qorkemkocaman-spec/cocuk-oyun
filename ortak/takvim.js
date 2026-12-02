/* ==========================================================================
   Halp — 7 Günlük Giriş Hazine Takvimi (ortak/takvim.js)
   Her gün giriş yaptıkça büyüyen yıldız ödülleri ve seri sayacı
   ========================================================================== */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'cocuk_oyun_takvim_v1';
  const dinleyiciler = [];
  let stilEklendi = false;
  let modalEl = null;

  const ODULLER = [
    { gun: 1, yildiz: 5, ikon: '🎁', ad: 'Başlangıç Kesesi' },
    { gun: 2, yildiz: 8, ikon: '⭐', ad: 'Parlak Yıldızlar' },
    { gun: 3, yildiz: 12, ikon: '🧰', ad: 'Sürpriz Sandık' },
    { gun: 4, yildiz: 15, ikon: '🧭', ad: 'Kaşif Hazinesi' },
    { gun: 5, yildiz: 20, ikon: '🌟', ad: 'Yıldız Yağmuru' },
    { gun: 6, yildiz: 25, ikon: '👑', ad: 'Şampiyon Ödülü' },
    { gun: 7, yildiz: 50, ikon: '🏆', ad: 'Büyük Hazine!' }
  ];

  function bugunTarih() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function dunTarih() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function okuVeri() {
    try {
      const ham = localStorage.getItem(STORAGE_KEY);
      if (ham) {
        const p = JSON.parse(ham);
        if (p && typeof p === 'object') {
          return {
            sonTarih: typeof p.sonTarih === 'string' ? p.sonTarih : '',
            gun: Math.max(0, Math.min(7, Math.floor(Number(p.gun) || 0))),
            seri: Math.max(0, Math.floor(Number(p.seri) || 0)),
            toplamAlinan: Math.max(0, Math.floor(Number(p.toplamAlinan) || 0))
          };
        }
      }
    } catch (_) {}
    return { sonTarih: '', gun: 0, seri: 0, toplamAlinan: 0 };
  }

  function yazVeri(v) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(v)); } catch (_) {}
  }

  function durumHesapla() {
    const v = okuVeri();
    const bugun = bugunTarih();
    const dun = dunTarih();
    const bugunAlindi = v.sonTarih === bugun;
    let aktifGun = 1;
    if (bugunAlindi) {
      aktifGun = Math.max(1, Math.min(7, v.gun || 1));
    } else if (v.sonTarih === dun) {
      aktifGun = (v.gun % 7) + 1;
    } else {
      aktifGun = 1;
    }
    return {
      ...v,
      bugun,
      bugunAlindi,
      aktifGun,
      hazir: !bugunAlindi
    };
  }

  function bildir() {
    sayaclariGuncelle();
    const d = durumHesapla();
    dinleyiciler.forEach((fn) => {
      try { fn(d); } catch (_) {}
    });
  }

  function sayaclariGuncelle() {
    const d = durumHesapla();
    document.querySelectorAll('[data-takvim-sayac]').forEach((el) => {
      if (d.hazir) {
        el.textContent = '🎁 Ödül Hazır!';
        el.classList.add('hazir-odul');
      } else {
        el.textContent = `🔥 ${Math.max(1, d.seri)} Gün`;
        el.classList.remove('hazir-odul');
      }
    });
  }

  function stilleriEkle() {
    if (stilEklendi) return;
    stilEklendi = true;
    const style = document.createElement('style');
    style.id = 'halp-takvim-stilleri';
    style.textContent = `
      .takvim-katman {
        position: fixed; inset: 0; background: rgba(24, 30, 52, 0.62);
        backdrop-filter: blur(4px); display: flex; align-items: center;
        justify-content: center; padding: 12px; z-index: 75;
      }
      .takvim-katman.gizli { display: none; }
      .takvim-kart {
        width: 100%; max-width: 560px; max-height: 92dvh; overflow-y: auto;
        background: #FFFDF7; border: 3px solid #F59E0B; border-radius: 28px;
        box-shadow: 0 18px 42px rgba(24, 30, 52, 0.34); padding: 18px 16px;
        display: flex; flex-direction: column; gap: 12px;
      }
      .takvim-kart > * { flex-shrink: 0; }
      .takvim-ust { display: flex; align-items: center; gap: 10px; }
      .takvim-ust-yazi { flex: 1; min-width: 0; }
      .takvim-ust h2 { margin: 0; font-size: 1.22rem; font-weight: 900; color: #2B3044; }
      .takvim-ust p { margin: 2px 0 0; font-size: 0.84rem; font-weight: 700; color: #5B647A; }
      .takvim-seri-hap {
        display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px;
        border-radius: 999px; background: #FFF3C4; border: 2px solid #F4C45D;
        font-size: 0.84rem; font-weight: 900; color: #92400E; align-self: flex-start;
      }
      .takvim-izgara {
        display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px;
      }
      .takvim-gun {
        border-radius: 18px; border: 2.5px solid #E8DEC9; background: #FFFFFF;
        padding: 10px 6px; display: flex; flex-direction: column; align-items: center;
        justify-content: center; gap: 3px; text-align: center;
      }
      .takvim-gun.buyuk {
        grid-column: 1 / -1; flex-direction: row; gap: 12px; padding: 12px 14px;
        background: linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%); border-color: #F59E0B;
      }
      .takvim-gun.alindi {
        background: #ECFDF5; border-color: #6EE7B7; opacity: 0.88;
      }
      .takvim-gun.aktif {
        background: linear-gradient(135deg, #FFF7D6 0%, #FDE047 100%);
        border-color: #EA580C; box-shadow: 0 4px 0 #EA580C;
      }
      .takvim-gun-no { font-size: 0.74rem; font-weight: 900; color: #64748B; }
      .takvim-gun-ikon { font-size: 1.55rem; line-height: 1.1; }
      .takvim-gun-odul { font-size: 0.94rem; font-weight: 900; color: #B45309; }
      .takvim-gun-durum { font-size: 0.72rem; font-weight: 900; color: #15803D; }
      .takvim-al-btn {
        min-height: 54px; width: 100%; border-radius: 20px; border: 2.5px solid #C77C00;
        background: linear-gradient(180deg, #FFB703 0%, #F59E0B 100%);
        box-shadow: 0 5px 0 #C77C00; color: #FFFFFF; font: inherit;
        font-size: 1.02rem; font-weight: 900; cursor: pointer;
      }
      .takvim-al-btn:disabled {
        background: #E2E8F0; border-color: #CBD5E1; box-shadow: none;
        color: #64748B; cursor: default;
      }
      .takvim-mesaj {
        min-height: 18px; text-align: center; font-size: 0.88rem;
        font-weight: 800; color: #15803D;
      }
      @media (max-height: 500px) and (min-width: 560px) {
        .takvim-kart { max-width: 720px; padding: 12px 14px; gap: 8px; }
        .takvim-izgara { grid-template-columns: repeat(4, minmax(0, 1fr)); }
        .takvim-gun.buyuk { grid-column: span 2; }
      }
    `;
    document.head.appendChild(style);
  }

  function modalOlustur() {
    if (modalEl) return modalEl;
    stilleriEkle();
    const div = document.createElement('div');
    div.id = 'halp-takvim-katman';
    div.className = 'takvim-katman gizli';
    div.setAttribute('role', 'dialog');
    div.setAttribute('aria-modal', 'true');
    div.setAttribute('aria-labelledby', 'takvim-baslik');
    div.innerHTML = `
      <div class="takvim-kart">
        <div class="takvim-ust">
          <div class="takvim-ust-yazi">
            <h2 id="takvim-baslik">🎁 7 Günlük Hazine Takvimi</h2>
            <p>Her gün uğra, sürpriz yıldız sandıklarını aç!</p>
          </div>
          <button type="button" id="btn-takvim-x" class="ikon-btn kare" aria-label="Takvimi kapat">✕</button>
        </div>
        <div id="takvim-seri-hap" class="takvim-seri-hap">🔥 Seri: 0 Gün</div>
        <div id="takvim-izgara" class="takvim-izgara"></div>
        <div id="takvim-mesaj" class="takvim-mesaj" role="status" aria-live="polite"></div>
        <button type="button" id="btn-takvim-al" class="takvim-al-btn">🎁 Bugünün Ödülünü Al!</button>
      </div>
    `;
    div.addEventListener('click', (e) => { if (e.target === div) kapat(); });
    div.querySelector('#btn-takvim-x').addEventListener('click', () => {
      if (global.CocukSes) global.CocukSes.tikla();
      kapat();
    });
    div.querySelector('#btn-takvim-al').addEventListener('click', odulAl);
    document.body.appendChild(div);
    modalEl = div;
    return modalEl;
  }

  function odulAl() {
    const d = durumHesapla();
    if (!d.hazir) return;
    const odul = ODULLER[d.aktifGun - 1] || ODULLER[0];
    const dun = dunTarih();
    const yeniSeri = d.sonTarih === dun ? d.seri + 1 : 1;
    const yeniVeri = {
      sonTarih: d.bugun,
      gun: d.aktifGun,
      seri: yeniSeri,
      toplamAlinan: d.toplamAlinan + 1
    };
    yazVeri(yeniVeri);
    if (global.CocukYildiz) global.CocukYildiz.ekle(odul.yildiz, 'takvim');
    if (global.CocukKonfeti) global.CocukKonfeti.patlat(d.aktifGun === 7 ? 120 : 75);
    if (global.CocukSes) {
      global.CocukSes.kazandin();
      global.CocukSes.halpKonus(d.aktifGun === 7 ? 'zafer_3' : 'harika_1');
    }
    bildir();
    modalCiz(`🎉 ${odul.gun}. Gün Hazinesi açıldı: +${odul.yildiz} ★ kazandın!`);
  }

  function modalCiz(mesaj) {
    const el = modalOlustur();
    const d = durumHesapla();
    el.querySelector('#takvim-seri-hap').textContent = `🔥 Günlük Seri: ${d.seri} Gün • Toplam Sandık: ${d.toplamAlinan}`;
    const izgara = el.querySelector('#takvim-izgara');
    izgara.innerHTML = '';

    ODULLER.forEach((o) => {
      const alindi = d.bugunAlindi ? (o.gun <= d.aktifGun) : (o.gun < d.aktifGun);
      const aktif = !d.bugunAlindi && o.gun === d.aktifGun;
      const kart = document.createElement('div');
      kart.className = 'takvim-gun' + (o.gun === 7 ? ' buyuk' : '') + (alindi ? ' alindi' : (aktif ? ' aktif' : ''));
      kart.innerHTML = `
        <span class="takvim-gun-ikon" aria-hidden="true">${alindi ? '✅' : o.ikon}</span>
        <div>
          <div class="takvim-gun-no">${o.gun}. Gün${o.gun === 7 ? ' • ' + o.ad : ''}</div>
          <div class="takvim-gun-odul">+${o.yildiz} ★</div>
          <div class="takvim-gun-durum">${alindi ? 'Alındı' : (aktif ? 'Bugün Aç!' : 'Kilitli')}</div>
        </div>
      `;
      izgara.appendChild(kart);
    });

    const btn = el.querySelector('#btn-takvim-al');
    const aktifOdul = ODULLER[d.aktifGun - 1] || ODULLER[0];
    if (d.hazir) {
      btn.disabled = false;
      btn.textContent = `🎁 ${aktifOdul.gun}. Gün Ödülünü Al (+${aktifOdul.yildiz} ★)`;
    } else {
      btn.disabled = true;
      btn.textContent = '✓ Bugünün Hazinesini Aldın! Yarın Tekrar Gel';
    }

    el.querySelector('#takvim-mesaj').textContent = mesaj || '';
  }

  function ac() {
    modalOlustur();
    modalCiz('');
    modalEl.classList.remove('gizli');
  }

  function kapat() {
    if (modalEl) modalEl.classList.add('gizli');
  }

  function bagla() {
    document.querySelectorAll('[data-takvim-btn]').forEach((btn) => {
      if (btn.dataset.takvimBagli) return;
      btn.dataset.takvimBagli = '1';
      btn.addEventListener('click', () => {
        if (global.CocukSes) global.CocukSes.tikla();
        ac();
      });
    });
    sayaclariGuncelle();
  }

  global.CocukTakvim = {
    ODULLER,
    durum: durumHesapla,
    hazirMi: () => durumHesapla().hazir,
    ac,
    kapat,
    yenile: sayaclariGuncelle,
    dinle(fn) { if (typeof fn === 'function') dinleyiciler.push(fn); },
    bagla
  };

  document.addEventListener('DOMContentLoaded', bagla);
})(window);
