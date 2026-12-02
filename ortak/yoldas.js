/* ==========================================================================
   Halp — Evcil Dostlar / Yoldaş (Pet) Sistemi (ortak/yoldas.js)
   6 sevimli yoldaş, Lv.1..Lv.5 büyütme & ışıltı, Ana Menü ve Macera uyumlu!
   ========================================================================== */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'cocuk_oyun_yoldas_v1';
  const dinleyiciler = [];
  let stilEklendi = false;
  let modalEl = null;

  const SEVIYE_MALIYET = [0, 0, 12, 20, 30, 45];

  const YOLDASLAR = [
    { id: 'kedi', ad: 'Pamuk Kedi', alt: 'Mırıldayan tatlı dost', ikon: '🐱', fiyat: 10, renk: '#FB923C' },
    { id: 'baykus', ad: 'Bilge Baykuş', alt: 'Kitapları seven uçar dost', ikon: '🦉', fiyat: 18, renk: '#8B5CF6' },
    { id: 'yunus', ad: 'Neşeli Yunus', alt: 'Dalgalarda sıçrayan dost', ikon: '🐬', fiyat: 25, renk: '#0EA5E9' },
    { id: 'robot', ad: 'Mini Robot', alt: 'Akıllı uçan yardımcı', ikon: '🤖', fiyat: 35, renk: '#14B8A6' },
    { id: 'yildiz', ad: 'Kayan Yıldız', alt: 'Gökten inen ışık dostu', ikon: '⭐', fiyat: 45, renk: '#F59E0B' },
    { id: 'ejder', ad: 'Minik Ejderha', alt: 'Uçan efsane kanatlı dost', ikon: '🐉', fiyat: 65, renk: '#EF4444' }
  ];

  function okuVeri() {
    try {
      const ham = localStorage.getItem(STORAGE_KEY);
      if (ham) {
        const p = JSON.parse(ham);
        if (p && typeof p === 'object') {
          const aciklar = Array.isArray(p.aciklar) ? p.aciklar.filter((id) => YOLDASLAR.some((y) => y.id === id)) : [];
          const aktif = (p.aktif && aciklar.includes(p.aktif)) ? p.aktif : null;
          const seviyeler = p.seviyeler && typeof p.seviyeler === 'object' ? p.seviyeler : {};
          return { aciklar, aktif, seviyeler };
        }
      }
    } catch (_) {}
    return { aciklar: [], aktif: null, seviyeler: {} };
  }

  function yazVeri(v) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(v)); } catch (_) {}
  }

  function seviyeAl(veri, id) {
    if (!id) return 1;
    const s = Number(veri.seviyeler && veri.seviyeler[id]);
    return Number.isFinite(s) ? Math.max(1, Math.min(5, Math.floor(s))) : 1;
  }

  function yoldasSvg(id, seviye) {
    const lv = Math.max(1, Math.min(5, Number(seviye) || 1));
    const filtre = lv >= 2
      ? `filter:drop-shadow(0 0 ${2 + lv}px ${lv >= 4 ? '#FACC15' : '#38BDF8'})`
      : '';
    const aura = lv >= 3
      ? `<circle cx="32" cy="34" r="24" fill="${lv >= 5 ? 'rgba(250,204,21,0.28)' : 'rgba(56,189,248,0.22)'}"/>`
      : '';
    const tac = lv >= 5
      ? `<path d="M23 12L26 5L32 9L38 5L41 12Z" fill="#FFD43B" stroke="#B45309" stroke-width="1.4" stroke-linejoin="round"/>`
      : '';

    let govde = '';
    if (id === 'kedi') {
      govde = `
        <path d="M16 26L19 13L28 21Z" fill="#FB923C" stroke="#9A3412" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M48 26L45 13L36 21Z" fill="#FB923C" stroke="#9A3412" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="32" cy="36" r="18" fill="#FDBA74" stroke="#9A3412" stroke-width="2.4"/>
        <circle cx="25" cy="34" r="3.2" fill="#2B3044"/><circle cx="39" cy="34" r="3.2" fill="#2B3044"/>
        <circle cx="24" cy="32.8" r="1.2" fill="#FFFFFF"/><circle cx="38" cy="32.8" r="1.2" fill="#FFFFFF"/>
        <polygon points="32,38 29,41 35,41" fill="#F43F5E"/>
        <path d="M27 44Q32 48 37 44" stroke="#9A3412" stroke-width="2" stroke-linecap="round"/>
      `;
    } else if (id === 'baykus') {
      govde = `
        <ellipse cx="32" cy="37" rx="18" ry="19" fill="#8B5CF6" stroke="#4C1D95" stroke-width="2.4"/>
        <ellipse cx="32" cy="44" rx="11" ry="9" fill="#EDE9FE"/>
        <circle cx="25" cy="31" r="6.5" fill="#FFFFFF" stroke="#4C1D95" stroke-width="2"/>
        <circle cx="39" cy="31" r="6.5" fill="#FFFFFF" stroke="#4C1D95" stroke-width="2"/>
        <circle cx="25.5" cy="31" r="3" fill="#1E1B4B"/><circle cx="38.5" cy="31" r="3" fill="#1E1B4B"/>
        <polygon points="32,34 28.5,39 35.5,39" fill="#F59E0B"/>
      `;
    } else if (id === 'yunus') {
      govde = `
        <path d="M12 40C14 22 30 16 44 22C52 26 56 36 52 44C44 50 22 50 12 40Z" fill="#38BDF8" stroke="#0369A1" stroke-width="2.4"/>
        <path d="M24 19L30 10L34 19Z" fill="#0EA5E9" stroke="#0369A1" stroke-width="2" stroke-linejoin="round"/>
        <path d="M20 42Q34 46 46 41" stroke="#E0F2FE" stroke-width="4" stroke-linecap="round"/>
        <circle cx="40" cy="32" r="3" fill="#0F172A"/><circle cx="39.2" cy="31" r="1.1" fill="#FFFFFF"/>
        <path d="M44 37Q49 40 53 37" stroke="#0369A1" stroke-width="2" stroke-linecap="round"/>
      `;
    } else if (id === 'robot') {
      govde = `
        <line x1="32" y1="10" x2="32" y2="18" stroke="#0F766E" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="32" cy="9" r="3.5" fill="#FACC15" stroke="#0F766E" stroke-width="1.6"/>
        <rect x="14" y="18" width="36" height="32" rx="11" fill="#2DD4BF" stroke="#0F766E" stroke-width="2.4"/>
        <rect x="19" y="25" width="26" height="14" rx="6" fill="#0F172A"/>
        <circle cx="26" cy="32" r="3.4" fill="#38BDF8"/><circle cx="38" cy="32" r="3.4" fill="#38BDF8"/>
        <path d="M26 44H38" stroke="#0F766E" stroke-width="2.5" stroke-linecap="round"/>
      `;
    } else if (id === 'yildiz') {
      govde = `
        <polygon points="32,10 38.5,24 54,26 42.5,36.5 45.5,52 32,44.5 18.5,52 21.5,36.5 10,26 25.5,24" fill="#FACC15" stroke="#B45309" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="26.5" cy="32" r="2.8" fill="#451A03"/><circle cx="37.5" cy="32" r="2.8" fill="#451A03"/>
        <circle cx="25.7" cy="31" r="1" fill="#FFFFFF"/><circle cx="36.7" cy="31" r="1" fill="#FFFFFF"/>
        <path d="M27.5 38Q32 42 36.5 38" stroke="#451A03" stroke-width="2" stroke-linecap="round"/>
      `;
    } else if (id === 'ejder') {
      govde = `
        <path d="M10 32C4 22 10 15 19 24Z" fill="#FB923C" stroke="#9A3412" stroke-width="2" stroke-linejoin="round"/>
        <path d="M54 32C60 22 54 15 45 24Z" fill="#FB923C" stroke="#9A3412" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="32" cy="36" r="17" fill="#EF4444" stroke="#7F1D1D" stroke-width="2.4"/>
        <ellipse cx="32" cy="43" rx="10" ry="7" fill="#FEF08A"/>
        <circle cx="25" cy="33" r="3.2" fill="#FEF08A"/><circle cx="39" cy="33" r="3.2" fill="#FEF08A"/>
        <circle cx="25" cy="33" r="1.6" fill="#450A0A"/><circle cx="39" cy="33" r="1.6" fill="#450A0A"/>
        <path d="M27 42Q32 46 37 42" stroke="#7F1D1D" stroke-width="2" stroke-linecap="round"/>
      `;
    }

    return `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true" style="${filtre}">${aura}${govde}${tac}</svg>`;
  }

  /* Halp'in Macerası Canvas sahnesinde yoldaşı çiz! */
  function canvasCiz(ctx, x, y, zaman) {
    const v = okuVeri();
    if (!v.aktif) return;
    const lv = seviyeAl(v, v.aktif);
    const olcek = 0.85 + lv * 0.06;
    const sal = Math.sin(zaman * 5.2) * 5;
    ctx.save();
    ctx.translate(x, y + sal);
    ctx.scale(olcek, olcek);

    if (lv >= 2) {
      ctx.fillStyle = lv >= 4 ? 'rgba(250, 204, 21, 0.28)' : 'rgba(56, 189, 248, 0.24)';
      ctx.beginPath();
      ctx.arc(0, 0, 17 + Math.sin(zaman * 7) * 2, 0, Math.PI * 2);
      ctx.fill();
    }

    const renkMap = {
      kedi: '#FDBA74', baykus: '#8B5CF6', yunus: '#38BDF8',
      robot: '#2DD4BF', yildiz: '#FACC15', ejder: '#EF4444'
    };
    const kenarMap = {
      kedi: '#9A3412', baykus: '#4C1D95', yunus: '#0369A1',
      robot: '#0F766E', yildiz: '#B45309', ejder: '#7F1D1D'
    };

    if (v.aktif === 'ejder' || v.aktif === 'baykus') {
      const kanat = Math.sin(zaman * 12) * 5;
      ctx.fillStyle = v.aktif === 'ejder' ? '#FB923C' : '#A78BFA';
      ctx.beginPath();
      ctx.ellipse(-12, -2 + kanat * 0.4, 7, 4, -0.4, 0, Math.PI * 2);
      ctx.ellipse(12, -2 + kanat * 0.4, 7, 4, 0.4, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = renkMap[v.aktif] || '#FACC15';
    ctx.strokeStyle = kenarMap[v.aktif] || '#78350F';
    ctx.lineWidth = 2;
    if (v.aktif === 'robot') {
      ctx.beginPath();
      ctx.roundRect(-11, -10, 22, 20, 6);
      ctx.fill();
      ctx.stroke();
    } else if (v.aktif === 'yildiz') {
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? 13 : 6;
        const a = (Math.PI * i) / 5 - Math.PI / 2;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, 11.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Sevimli gözler
    ctx.fillStyle = v.aktif === 'robot' ? '#38BDF8' : '#1E293B';
    ctx.beginPath();
    ctx.arc(-4, -1, 2.2, 0, Math.PI * 2);
    ctx.arc(4, -1, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-4.6, -1.8, 0.8, 0, Math.PI * 2);
    ctx.arc(3.4, -1.8, 0.8, 0, Math.PI * 2);
    ctx.fill();

    if (lv >= 5) {
      ctx.fillStyle = '#FFD43B';
      ctx.beginPath();
      ctx.moveTo(-5, -12); ctx.lineTo(-3, -17); ctx.lineTo(0, -14); ctx.lineTo(3, -17); ctx.lineTo(5, -12);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function sayaclariGuncelle() {
    const v = okuVeri();
    const aktifObj = YOLDASLAR.find((y) => y.id === v.aktif);
    const lv = v.aktif ? seviyeAl(v, v.aktif) : 0;
    document.querySelectorAll('[data-yoldas-sayac]').forEach((el) => {
      el.textContent = aktifObj
        ? `${aktifObj.ikon} Lv.${lv}`
        : `${v.aciklar.length}/${YOLDASLAR.length}`;
    });
    const slot = document.getElementById('ana-yoldas-slot');
    if (slot) {
      if (v.aktif) {
        slot.innerHTML = yoldasSvg(v.aktif, lv);
        slot.classList.remove('gizli');
      } else {
        slot.innerHTML = '';
        slot.classList.add('gizli');
      }
    }
  }

  function bildir() {
    sayaclariGuncelle();
    const v = okuVeri();
    dinleyiciler.forEach((fn) => {
      try { fn(v); } catch (_) {}
    });
  }

  function stilleriEkle() {
    if (stilEklendi) return;
    stilEklendi = true;
    const style = document.createElement('style');
    style.id = 'halp-yoldas-stilleri';
    style.textContent = `
      .yoldas-katman {
        position: fixed; inset: 0; background: rgba(24, 30, 52, 0.62);
        backdrop-filter: blur(4px); display: flex; align-items: center;
        justify-content: center; padding: 12px; z-index: 75;
      }
      .yoldas-katman.gizli { display: none; }
      .yoldas-kart {
        width: 100%; max-width: 600px; max-height: 92dvh; overflow-y: auto;
        background: #FFFDF7; border: 3px solid #EC4899; border-radius: 28px;
        box-shadow: 0 18px 42px rgba(24, 30, 52, 0.34); padding: 16px;
        display: flex; flex-direction: column; gap: 10px;
      }
      .yoldas-kart > * { flex-shrink: 0; }
      .yoldas-ust { display: flex; align-items: center; gap: 10px; }
      .yoldas-ust h2 { margin: 0; font-size: 1.18rem; font-weight: 900; color: #2B3044; flex: 1; }
      .yoldas-bakiye {
        padding: 5px 11px; border-radius: 999px; background: #FFF3C4;
        border: 2px solid #F4C45D; font-weight: 900; color: #8A4B00; font-size: 0.9rem;
      }
      .yoldas-vitrin {
        display: flex; align-items: center; gap: 12px; padding: 12px;
        border-radius: 20px; background: linear-gradient(135deg, #FDF2F8 0%, #EEF2FF 100%);
        border: 2px solid #F9A8D4;
      }
      .yoldas-vitrin-svg { width: 72px; height: 72px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
      .yoldas-vitrin-svg svg { width: 100%; height: 100%; }
      .yoldas-vitrin-bilgi { flex: 1; min-width: 0; }
      .yoldas-vitrin-bilgi strong { display: block; font-size: 1rem; font-weight: 900; color: #2B3044; }
      .yoldas-vitrin-bilgi span { display: block; font-size: 0.8rem; font-weight: 700; color: #64748B; }
      .yoldas-vitrin-aksiyon { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 6px; }
      .yoldas-btn-mini {
        min-height: 36px; padding: 4px 12px; border-radius: 12px; border: 2px solid #C026D3;
        background: linear-gradient(180deg, #D946EF 0%, #A21CAF 100%); color: #FFFFFF;
        font: inherit; font-size: 0.8rem; font-weight: 900; cursor: pointer;
      }
      .yoldas-btn-mini.gizle-btn {
        background: #FFFFFF; border-color: #CBD5E1; color: #475569;
      }
      .yoldas-btn-mini:disabled { opacity: 0.55; cursor: default; }
      .yoldas-mesaj {
        min-height: 18px; text-align: center; font-size: 0.86rem; font-weight: 800; color: #9333EA;
      }
      .yoldas-izgara {
        display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px;
      }
      .yoldas-oge {
        border-radius: 18px; border: 2.5px solid #E8DEC9; background: #FFFFFF;
        padding: 10px 6px; display: flex; flex-direction: column; align-items: center;
        gap: 4px; cursor: pointer; text-align: center;
      }
      .yoldas-oge.secili { background: #FDF2F8; border-color: #EC4899; box-shadow: 0 4px 0 #EC4899; }
      .yoldas-oge.acik { background: #F0FDF4; border-color: #86EFAC; }
      .yoldas-oge-svg { width: 52px; height: 52px; }
      .yoldas-oge-ad { font-size: 0.82rem; font-weight: 900; color: #2B3044; }
      .yoldas-oge-durum { font-size: 0.74rem; font-weight: 900; color: #9A5B00; }
      @media (max-width: 420px) {
        .yoldas-izgara { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      }
    `;
    document.head.appendChild(style);
  }

  function modalOlustur() {
    if (modalEl) return modalEl;
    stilleriEkle();
    const div = document.createElement('div');
    div.id = 'halp-yoldas-katman';
    div.className = 'yoldas-katman gizli';
    div.setAttribute('role', 'dialog');
    div.setAttribute('aria-modal', 'true');
    div.setAttribute('aria-labelledby', 'yoldas-baslik');
    div.innerHTML = `
      <div class="yoldas-kart">
        <div class="yoldas-ust">
          <h2 id="yoldas-baslik">🐾 Halp’in Evcil Dostları</h2>
          <span id="yoldas-bakiye" class="yoldas-bakiye">★ 0</span>
          <button type="button" id="btn-yoldas-x" class="ikon-btn kare" aria-label="Yoldaşları kapat">✕</button>
        </div>
        <div id="yoldas-vitrin" class="yoldas-vitrin"></div>
        <div id="yoldas-mesaj" class="yoldas-mesaj" role="status" aria-live="polite"></div>
        <div id="yoldas-izgara" class="yoldas-izgara"></div>
      </div>
    `;
    div.addEventListener('click', (e) => { if (e.target === div) kapat(); });
    div.querySelector('#btn-yoldas-x').addEventListener('click', () => {
      if (global.CocukSes) global.CocukSes.tikla();
      kapat();
    });
    document.body.appendChild(div);
    modalEl = div;
    return modalEl;
  }

  function mesajGoster(m) {
    if (!modalEl) return;
    const el = modalEl.querySelector('#yoldas-mesaj');
    if (el) el.textContent = m || '';
  }

  function yoldasTikla(y) {
    const v = okuVeri();
    if (v.aciklar.includes(y.id)) {
      v.aktif = y.id;
      yazVeri(v);
      if (global.CocukSes) global.CocukSes.tikla();
      mesajGoster(`${y.ikon} ${y.ad} artık Halp’in yanında geziyor!`);
      bildir();
      modalCiz();
      return;
    }
    const bakiye = global.CocukYildiz ? global.CocukYildiz.bakiye() : 0;
    if (bakiye < y.fiyat) {
      if (global.CocukSes) global.CocukSes.uyari();
      mesajGoster(`${y.ad} için ${y.fiyat - bakiye} ★ daha kazanmalısın!`);
      return;
    }
    if (global.CocukYildiz) global.CocukYildiz.harca(y.fiyat);
    v.aciklar.push(y.id);
    v.aktif = y.id;
    v.seviyeler[y.id] = 1;
    yazVeri(v);
    if (global.CocukKonfeti) global.CocukKonfeti.patlat(75);
    if (global.CocukSes) {
      global.CocukSes.kazandin();
      global.CocukSes.halpKonus('harika_2');
    }
    mesajGoster(`🎉 ${y.ikon} ${y.ad} senin yeni yoldaşın oldu!`);
    bildir();
    modalCiz();
  }

  function yoldasYukselt(id) {
    const v = okuVeri();
    if (!id || !v.aciklar.includes(id)) return;
    const lv = seviyeAl(v, id);
    if (lv >= 5) return;
    const maliyet = SEVIYE_MALIYET[lv + 1];
    const bakiye = global.CocukYildiz ? global.CocukYildiz.bakiye() : 0;
    if (bakiye < maliyet) {
      if (global.CocukSes) global.CocukSes.uyari();
      mesajGoster(`Lv.${lv + 1} büyütme için ${maliyet - bakiye} ★ daha gerekli!`);
      return;
    }
    if (global.CocukYildiz) global.CocukYildiz.harca(maliyet);
    v.seviyeler[id] = lv + 1;
    yazVeri(v);
    if (global.CocukKonfeti) global.CocukKonfeti.patlat(65);
    if (global.CocukSes) global.CocukSes.kazandin();
    const yObj = YOLDASLAR.find((x) => x.id === id);
    mesajGoster(`✨ ${yObj.ad} artık Lv.${lv + 1} oldu ve daha parlak ışıldıyor!`);
    bildir();
    modalCiz();
  }

  function yoldasGizle() {
    const v = okuVeri();
    v.aktif = null;
    yazVeri(v);
    if (global.CocukSes) global.CocukSes.tikla();
    mesajGoster('Yoldaş dinlenmeye çekildi. İstediğin zaman tekrar çağırabilirsin!');
    bildir();
    modalCiz();
  }

  function modalCiz() {
    const el = modalOlustur();
    const v = okuVeri();
    const bakiye = global.CocukYildiz ? global.CocukYildiz.bakiye() : 0;
    el.querySelector('#yoldas-bakiye').textContent = `★ ${bakiye}`;

    const vitrin = el.querySelector('#yoldas-vitrin');
    const aktifObj = YOLDASLAR.find((y) => y.id === v.aktif);
    if (aktifObj) {
      const lv = seviyeAl(v, aktifObj.id);
      const maxMi = lv >= 5;
      const m = maxMi ? 0 : SEVIYE_MALIYET[lv + 1];
      vitrin.innerHTML = `
        <div class="yoldas-vitrin-svg">${yoldasSvg(aktifObj.id, lv)}</div>
        <div class="yoldas-vitrin-bilgi">
          <strong>${aktifObj.ikon} ${aktifObj.ad} (Lv.${lv}/5)</strong>
          <span>${aktifObj.alt} • Ana Menü ve Macera’da Halp’le gezer!</span>
          <div class="yoldas-vitrin-aksiyon">
            <button type="button" id="btn-yoldas-yukselt" class="yoldas-btn-mini" ${maxMi ? 'disabled' : ''}>
              ${maxMi ? '👑 Maksimum Lv.5!' : `✨ Büyüt → Lv.${lv + 1} (★ ${m})`}
            </button>
            <button type="button" id="btn-yoldas-gizle" class="yoldas-btn-mini gizle-btn">Dinlendir</button>
          </div>
        </div>
      `;
      const yBtn = vitrin.querySelector('#btn-yoldas-yukselt');
      if (yBtn && !maxMi) yBtn.addEventListener('click', () => yoldasYukselt(aktifObj.id));
      vitrin.querySelector('#btn-yoldas-gizle').addEventListener('click', yoldasGizle);
    } else {
      vitrin.innerHTML = `
        <div class="yoldas-vitrin-svg" style="font-size:2.4rem;">🐾</div>
        <div class="yoldas-vitrin-bilgi">
          <strong>Henüz seçili bir yoldaş yok</strong>
          <span>Aşağıdan sevimli bir evcil dost seç; Halp ile birlikte maceralara katılsın!</span>
        </div>
      `;
    }

    const izgara = el.querySelector('#yoldas-izgara');
    izgara.innerHTML = '';
    YOLDASLAR.forEach((y) => {
      const acik = v.aciklar.includes(y.id);
      const secili = v.aktif === y.id;
      const lv = seviyeAl(v, y.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.yoldasId = y.id;
      btn.className = 'yoldas-oge' + (secili ? ' secili' : (acik ? ' acik' : ''));
      btn.innerHTML = `
        <span class="yoldas-oge-svg">${yoldasSvg(y.id, acik ? lv : 1)}</span>
        <span class="yoldas-oge-ad">${y.ad}</span>
        <span class="yoldas-oge-durum">${secili ? `✓ Yanında (Lv.${lv})` : (acik ? `Çağır (Lv.${lv})` : `★ ${y.fiyat}`)}</span>
      `;
      btn.addEventListener('click', () => yoldasTikla(y));
      izgara.appendChild(btn);
    });
  }

  function ac() {
    modalOlustur();
    mesajGoster('');
    modalCiz();
    modalEl.classList.remove('gizli');
  }

  function kapat() {
    if (modalEl) modalEl.classList.add('gizli');
  }

  function bagla() {
    document.querySelectorAll('[data-yoldas-btn]').forEach((btn) => {
      if (btn.dataset.yoldasBagli) return;
      btn.dataset.yoldasBagli = '1';
      btn.addEventListener('click', () => {
        if (global.CocukSes) global.CocukSes.tikla();
        ac();
      });
    });
    sayaclariGuncelle();
  }

  global.CocukYoldas = {
    YOLDASLAR,
    durum: okuVeri,
    aktif: () => okuVeri().aktif,
    svg: yoldasSvg,
    canvasCiz,
    ac,
    kapat,
    yenile: bildir,
    dinle(fn) { if (typeof fn === 'function') dinleyiciler.push(fn); },
    bagla
  };

  document.addEventListener('DOMContentLoaded', bagla);
})(window);
