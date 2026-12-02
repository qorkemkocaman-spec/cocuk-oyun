/* ==========================================================================
   Halp — Başarım & Kupa Odası (ortak/basarim.js)
   20 çocuk dostu başarım rozeti + açıldıkça ekstra yıldız ödülleri!
   ========================================================================== */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'cocuk_oyun_basarim_v1';
  const dinleyiciler = [];
  let stilEklendi = false;
  let modalEl = null;

  const SAGA_KEYS = [
    'cocuk_oyun_sudoku_saga_v1', 'cocuk_oyun_hafiza_saga_v1', 'cocuk_oyun_matematik_saga_v1',
    'cocuk_oyun_kodlama_saga_v1', 'cocuk_oyun_atolye_saga_v1', 'cocuk_oyun_saat_saga_v1',
    'cocuk_oyun_muzik_saga_v1', 'cocuk_oyun_doga_saga_v1', 'cocuk_oyun_macera_ilerleme_v1',
    'cocuk_oyun_yapboz_ilerleme_v1', 'cocuk_oyun_uzay_ilerleme_v1', 'cocuk_oyun_ingilizce_ilerleme_v1',
    'cocuk_oyun_dinozor_ilerleme_v1', 'cocuk_oyun_harita_ilerleme_v1', 'cocuk_oyun_trafik_ilerleme_v1'
  ];

  const BASARIMLAR = [
    { id: 'ilk_yildiz', ikon: '🌱', ad: 'İlk Yıldızım', aciklama: 'İlk yıldızını kazan!', odul: 5, kontrol: (o) => o.yildiz >= 1 },
    { id: 'yildiz_25', ikon: '⭐', ad: 'Parlayan Kaşif', aciklama: 'Toplam 25 yıldız topla!', odul: 8, kontrol: (o) => o.yildiz >= 25 },
    { id: 'yildiz_100', ikon: '🌟', ad: 'Yıldız Avcısı', aciklama: 'Toplam 100 yıldız topla!', odul: 12, kontrol: (o) => o.yildiz >= 100 },
    { id: 'yildiz_300', ikon: '💫', ad: 'Gökyüzü Ustası', aciklama: 'Toplam 300 yıldız topla!', odul: 20, kontrol: (o) => o.yildiz >= 300 },
    { id: 'yildiz_1000', ikon: '👑', ad: 'Efsane Halp Şampiyonu', aciklama: 'Toplam 1000 yıldız biriktir!', odul: 30, kontrol: (o) => o.yildiz >= 1000 },
    { id: 'bolum_10', ikon: '🎮', ad: 'Oyun Sever', aciklama: '10 bölüm veya sayfa tamamla!', odul: 8, kontrol: (o) => o.bolum >= 10 },
    { id: 'bolum_50', ikon: '🏅', ad: 'Bölüm Ustası', aciklama: '50 bölüm veya sayfa tamamla!', odul: 15, kontrol: (o) => o.bolum >= 50 },
    { id: 'bolum_150', ikon: '🏆', ad: 'Büyük Maceracı', aciklama: '150 bölüm veya sayfa tamamla!', odul: 25, kontrol: (o) => o.bolum >= 150 },
    { id: 'cesitlilik_5', ikon: '🧭', ad: 'Meraklı Gezgin', aciklama: 'En az 5 farklı oyundan yıldız kazan!', odul: 10, kontrol: (o) => o.oyunCesidi >= 5 },
    { id: 'cesitlilik_10', ikon: '🚀', ad: 'Her Alanda Başarılı', aciklama: 'En az 10 farklı oyundan yıldız kazan!', odul: 20, kontrol: (o) => o.oyunCesidi >= 10 },
    { id: 'kart_1', ikon: '🃏', ad: 'İlk Koleksiyon Kartı', aciklama: 'İlk koleksiyon kartını aç!', odul: 5, kontrol: (o) => o.kart >= 1 },
    { id: 'kart_12', ikon: '🐉', ad: 'Kart Kaşifi', aciklama: '12 koleksiyon kartı topla!', odul: 15, kontrol: (o) => o.kart >= 12 },
    { id: 'kart_36', ikon: '💎', ad: 'Tam Albüm Koleksiyoneri', aciklama: '36 kartın tamamını topla!', odul: 30, kontrol: (o) => o.kart >= 36 },
    { id: 'kostum_10', ikon: '🛡️', ad: 'Moda Kaşifi', aciklama: 'En az 10 kostüm parçası aç!', odul: 10, kontrol: (o) => o.ekipman >= 10 },
    { id: 'tam_set', ikon: '✨', ad: '6/6 Tam Set Kahramanı', aciklama: 'Herhangi bir setin 6 parçasını birden giy!', odul: 15, kontrol: (o) => o.tamSet },
    { id: 'isilti_1', ikon: '🌠', ad: 'İlk Yıldız Işıltısı', aciklama: 'Bir kıyafete ★1 Yıldız Işıltısı bas!', odul: 15, kontrol: (o) => o.maxIsilti >= 1 },
    { id: 'isilti_5', ikon: '🔥', ad: '★5 Efsane Parlaklık', aciklama: 'Bir kıyafeti ★5 Yıldız Işıltısına çıkar!', odul: 25, kontrol: (o) => o.maxIsilti >= 5 },
    { id: 'yoldas_1', ikon: '🐾', ad: 'Yeni Dostluk', aciklama: 'İlk evcil dostunu sahiplen!', odul: 10, kontrol: (o) => o.yoldas >= 1 },
    { id: 'yoldas_lv5', ikon: '🐲', ad: 'Süper Yoldaş', aciklama: 'Bir evcil dostunu Lv.5 yap!', odul: 20, kontrol: (o) => o.maxYoldasLv >= 5 },
    { id: 'seri_3', ikon: '🎁', ad: 'Hazine Avcısı', aciklama: 'Hazine Takviminden 3 sandık aç!', odul: 12, kontrol: (o) => o.takvimAlinan >= 3 }
  ];

  function okuVeri() {
    try {
      const ham = localStorage.getItem(STORAGE_KEY);
      if (ham) {
        const p = JSON.parse(ham);
        if (p && p.alinan && typeof p.alinan === 'object') return { alinan: p.alinan };
      }
    } catch (_) {}
    return { alinan: {} };
  }

  function yazVeri(v) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(v)); } catch (_) {}
  }

  function ozetTopla() {
    let yildiz = 0;
    let oyunCesidi = 0;
    try {
      const y = JSON.parse(localStorage.getItem('cocuk_oyun_yildiz_v1') || '{}');
      yildiz = Math.max(0, Number(y.toplam) || 0);
      if (y.oyunlar && typeof y.oyunlar === 'object') {
        oyunCesidi = Object.keys(y.oyunlar).filter((k) => !['gorev', 'takvim', 'basarim'].includes(k) && Number(y.oyunlar[k]) > 0).length;
      }
    } catch (_) {}

    let bolum = 0;
    SAGA_KEYS.forEach((k) => {
      try {
        const p = JSON.parse(localStorage.getItem(k) || '{}');
        if (p && p.yildizlar) {
          Object.values(p.yildizlar).forEach((v) => { if (Number(v) > 0) bolum += 1; });
        }
      } catch (_) {}
    });
    try {
      const ok = JSON.parse(localStorage.getItem('cocuk_oyun_okuma_ilerleme_v1') || '{}');
      if (ok && ok.bolumler) Object.values(ok.bolumler).forEach((b) => { if (b && Number(b.yildiz) > 0) bolum += 1; });
    } catch (_) {}
    try {
      const boy = JSON.parse(localStorage.getItem('cocuk_oyun_boyama_v1') || '[]');
      if (Array.isArray(boy)) bolum += boy.length;
    } catch (_) {}

    let kart = 0;
    try {
      const k = JSON.parse(localStorage.getItem('cocuk_oyun_mitoloji_kartlar_v1') || '{}');
      if (Array.isArray(k.aciklar)) kart = k.aciklar.length;
    } catch (_) {}

    let ekipman = 6;
    let maxIsilti = 0;
    let tamSet = false;
    try {
      const eq = JSON.parse(localStorage.getItem('cocuk_oyun_halp_ekipman_v2') || '{}');
      if (Array.isArray(eq.aciklar)) ekipman = eq.aciklar.length;
      if (eq.seviyeler) {
        Object.values(eq.seviyeler).forEach((s) => {
          if (s && typeof s === 'object') {
            const v = Number.isFinite(s.isilti) ? s.isilti : (Number.isFinite(s.reb) ? s.reb : 0);
            maxIsilti = Math.max(maxIsilti, v);
          }
        });
      }
      if (global.CocukHalp && typeof global.CocukHalp.tamSetId === 'function') {
        tamSet = Boolean(global.CocukHalp.tamSetId(eq));
      }
    } catch (_) {}

    let yoldas = 0;
    let maxYoldasLv = 0;
    try {
      const yo = JSON.parse(localStorage.getItem('cocuk_oyun_yoldas_v1') || '{}');
      if (Array.isArray(yo.aciklar)) yoldas = yo.aciklar.length;
      if (yo.seviyeler) {
        Object.values(yo.seviyeler).forEach((lv) => { maxYoldasLv = Math.max(maxYoldasLv, Number(lv) || 0); });
      }
    } catch (_) {}

    let takvimAlinan = 0;
    try {
      const tk = JSON.parse(localStorage.getItem('cocuk_oyun_takvim_v1') || '{}');
      takvimAlinan = Math.max(Number(tk.toplamAlinan) || 0, Number(tk.seri) || 0);
    } catch (_) {}

    return { yildiz, oyunCesidi, bolum, kart, ekipman, maxIsilti, tamSet, yoldas, maxYoldasLv, takvimAlinan };
  }

  function durumHesapla() {
    const v = okuVeri();
    const ozet = ozetTopla();
    let acikSayi = 0;
    let hazirSayi = 0;
    const liste = BASARIMLAR.map((b) => {
      const tamam = Boolean(b.kontrol(ozet));
      const alindi = Boolean(v.alinan[b.id]);
      if (tamam || alindi) acikSayi += 1;
      if (tamam && !alindi) hazirSayi += 1;
      return { ...b, tamam, alindi };
    });
    return { liste, acikSayi, hazirSayi, toplam: BASARIMLAR.length };
  }

  function sayaclariGuncelle() {
    const d = durumHesapla();
    document.querySelectorAll('[data-basarim-sayac]').forEach((el) => {
      if (d.hazirSayi > 0) {
        el.textContent = `🏅 ${d.hazirSayi} Ödül!`;
        el.classList.add('hazir-odul');
      } else {
        el.textContent = `${d.acikSayi}/${d.toplam}`;
        el.classList.remove('hazir-odul');
      }
    });
  }

  function bildir() {
    sayaclariGuncelle();
    const d = durumHesapla();
    dinleyiciler.forEach((fn) => {
      try { fn(d); } catch (_) {}
    });
  }

  function stilleriEkle() {
    if (stilEklendi) return;
    stilEklendi = true;
    const style = document.createElement('style');
    style.id = 'halp-basarim-stilleri';
    style.textContent = `
      .basarim-katman {
        position: fixed; inset: 0; background: rgba(24, 30, 52, 0.62);
        backdrop-filter: blur(4px); display: flex; align-items: center;
        justify-content: center; padding: 12px; z-index: 75;
      }
      .basarim-katman.gizli { display: none; }
      .basarim-kart {
        width: 100%; max-width: 640px; max-height: 92dvh; overflow-y: auto;
        background: #FFFDF7; border: 3px solid #8B5CF6; border-radius: 28px;
        box-shadow: 0 18px 42px rgba(24, 30, 52, 0.34); padding: 16px;
        display: flex; flex-direction: column; gap: 10px;
      }
      .basarim-kart > * { flex-shrink: 0; }
      .basarim-ust { display: flex; align-items: center; gap: 10px; }
      .basarim-ust-yazi { flex: 1; min-width: 0; }
      .basarim-ust h2 { margin: 0; font-size: 1.2rem; font-weight: 900; color: #2B3044; }
      .basarim-ust p { margin: 2px 0 0; font-size: 0.82rem; font-weight: 700; color: #5B647A; }
      .basarim-ozet {
        display: flex; align-items: center; justify-content: space-between; gap: 8px;
        padding: 8px 12px; border-radius: 16px; background: #F5F3FF; border: 2px solid #DDD6FE;
        font-size: 0.84rem; font-weight: 900; color: #5B21B6;
      }
      .basarim-liste {
        display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px;
      }
      .basarim-oge {
        border-radius: 18px; border: 2.5px solid #E8DEC9; background: #FFFFFF;
        padding: 10px; display: flex; flex-direction: column; gap: 6px;
      }
      .basarim-oge.kilitli { opacity: 0.72; background: #F8FAFC; }
      .basarim-oge.hazir { background: #FFFBEB; border-color: #F59E0B; box-shadow: 0 3px 0 #F59E0B; }
      .basarim-oge.alindi { background: #ECFDF5; border-color: #6EE7B7; }
      .basarim-oge-ust { display: flex; align-items: center; gap: 8px; }
      .basarim-ikon { font-size: 1.55rem; line-height: 1; flex-shrink: 0; }
      .basarim-ad { font-size: 0.86rem; font-weight: 900; color: #1E293B; line-height: 1.15; }
      .basarim-aciklama { font-size: 0.75rem; font-weight: 700; color: #64748B; }
      .basarim-al-btn {
        min-height: 38px; width: 100%; border-radius: 12px; border: 2px solid #D97706;
        background: linear-gradient(180deg, #FBBF24 0%, #F59E0B 100%); color: #FFFFFF;
        font: inherit; font-size: 0.8rem; font-weight: 900; cursor: pointer;
      }
      .basarim-durum { font-size: 0.76rem; font-weight: 900; color: #15803D; }
      .basarim-durum.kilitli { color: #94A3B8; }
      @media (max-width: 500px) {
        .basarim-liste { grid-template-columns: 1fr; }
      }
    `;
    document.head.appendChild(style);
  }

  function modalOlustur() {
    if (modalEl) return modalEl;
    stilleriEkle();
    const div = document.createElement('div');
    div.id = 'halp-basarim-katman';
    div.className = 'basarim-katman gizli';
    div.setAttribute('role', 'dialog');
    div.setAttribute('aria-modal', 'true');
    div.setAttribute('aria-labelledby', 'basarim-baslik');
    div.innerHTML = `
      <div class="basarim-kart">
        <div class="basarim-ust">
          <div class="basarim-ust-yazi">
            <h2 id="basarim-baslik">🏅 Başarım & Kupa Odası</h2>
            <p>Kupaları aç, ekstra yıldız ödüllerini topla!</p>
          </div>
          <button type="button" id="btn-basarim-x" class="ikon-btn kare" aria-label="Kupa odasını kapat">✕</button>
        </div>
        <div id="basarim-ozet" class="basarim-ozet"></div>
        <div id="basarim-liste" class="basarim-liste"></div>
      </div>
    `;
    div.addEventListener('click', (e) => { if (e.target === div) kapat(); });
    div.querySelector('#btn-basarim-x').addEventListener('click', () => {
      if (global.CocukSes) global.CocukSes.tikla();
      kapat();
    });
    document.body.appendChild(div);
    modalEl = div;
    return modalEl;
  }

  function odulAl(b) {
    const v = okuVeri();
    if (v.alinan[b.id]) return;
    v.alinan[b.id] = true;
    yazVeri(v);
    if (global.CocukYildiz) global.CocukYildiz.ekle(b.odul, 'basarim');
    if (global.CocukKonfeti) global.CocukKonfeti.patlat(70);
    if (global.CocukSes) {
      global.CocukSes.kazandin();
      global.CocukSes.halpKonus('harika_1');
    }
    bildir();
    modalCiz();
  }

  function modalCiz() {
    const el = modalOlustur();
    const d = durumHesapla();
    el.querySelector('#basarim-ozet').innerHTML = `
      <span>🏆 Açılan Kupa: ${d.acikSayi} / ${d.toplam}</span>
      <span>${d.hazirSayi > 0 ? `🎁 ${d.hazirSayi} Ödül Seni Bekliyor!` : 'Oynadıkça yeni kupalar açılır!'}</span>
    `;
    const listeEl = el.querySelector('#basarim-liste');
    listeEl.innerHTML = '';

    // Önce ödülü hazır olanlar, sonra açılanlar, sonra kilitliler
    const sirali = d.liste.slice().sort((a, b) => {
      const pa = (a.tamam && !a.alindi) ? 0 : (a.alindi ? 1 : 2);
      const pb = (b.tamam && !b.alindi) ? 0 : (b.alindi ? 1 : 2);
      return pa - pb;
    });

    sirali.forEach((b) => {
      const kart = document.createElement('div');
      const durumSinif = (b.tamam && !b.alindi) ? ' hazir' : (b.alindi ? ' alindi' : ' kilitli');
      kart.className = 'basarim-oge' + durumSinif;
      kart.dataset.basarimId = b.id;
      let altHtml = '';
      if (b.tamam && !b.alindi) {
        altHtml = `<button type="button" class="basarim-al-btn">🎁 Ödülü Al (+${b.odul} ★)</button>`;
      } else if (b.alindi) {
        altHtml = `<span class="basarim-durum">✅ Kupa Kazanıldı (+${b.odul} ★)</span>`;
      } else {
        altHtml = `<span class="basarim-durum kilitli">🔒 Ödül: +${b.odul} ★</span>`;
      }
      kart.innerHTML = `
        <div class="basarim-oge-ust">
          <span class="basarim-ikon" aria-hidden="true">${b.ikon}</span>
          <div>
            <div class="basarim-ad">${b.ad}</div>
            <div class="basarim-aciklama">${b.aciklama}</div>
          </div>
        </div>
        ${altHtml}
      `;
      const btn = kart.querySelector('.basarim-al-btn');
      if (btn) btn.addEventListener('click', () => odulAl(b));
      listeEl.appendChild(kart);
    });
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
    document.querySelectorAll('[data-basarim-btn]').forEach((btn) => {
      if (btn.dataset.basarimBagli) return;
      btn.dataset.basarimBagli = '1';
      btn.addEventListener('click', () => {
        if (global.CocukSes) global.CocukSes.tikla();
        ac();
      });
    });
    sayaclariGuncelle();
    if (global.CocukYildiz && typeof global.CocukYildiz.dinle === 'function') {
      global.CocukYildiz.dinle(() => sayaclariGuncelle());
    }
    if (global.CocukKostum && typeof global.CocukKostum.dinle === 'function') {
      global.CocukKostum.dinle(() => sayaclariGuncelle());
    }
    if (global.CocukYoldas && typeof global.CocukYoldas.dinle === 'function') {
      global.CocukYoldas.dinle(() => sayaclariGuncelle());
    }
  }

  global.CocukBasarim = {
    BASARIMLAR,
    durum: durumHesapla,
    ac,
    kapat,
    yenile: sayaclariGuncelle,
    dinle(fn) { if (typeof fn === 'function') dinleyiciler.push(fn); },
    bagla
  };

  document.addEventListener('DOMContentLoaded', bagla);
})(window);
