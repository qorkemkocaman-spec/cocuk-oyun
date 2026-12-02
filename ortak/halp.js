/* ==========================================================================
   Çocuk Oyun — Resmi Maskot: HALP (ortak/halp.js)
   6 Yuvalı Knight Online Tarzı Ekipman Giydirme (Başlık, Üst, Pantolon,
   Kolluk, Ayakkabı, El Aksesuarı) + Canlı Rebirth (+1..+5 Reb) Parlama Aurası!
   ========================================================================== */
(function (global) {
  'use strict';

  const EKIPMAN_KEY = 'cocuk_oyun_halp_ekipman_v2';
  const ESKI_KEY = 'cocuk_oyun_halp_kostum_v1';

  const VARSAYILAN_GIYILEN = {
    baslik: 'baslik_klasik',
    ust: 'ust_klasik',
    pantolon: 'pantolon_klasik',
    kolluk: 'kolluk_klasik',
    ayakkabi: 'ayakkabi_klasik',
    aksesuar: 'aksesuar_klasik'
  };

  function ekipmanOku(ozelDurum) {
    if (ozelDurum && typeof ozelDurum === 'object' && ozelDurum.giyilen) {
      return ozelDurum;
    }
    try {
      const ham = localStorage.getItem(EKIPMAN_KEY);
      if (ham) {
        const p = JSON.parse(ham);
        if (p && p.giyilen) {
          return {
            giyilen: Object.assign({}, VARSAYILAN_GIYILEN, p.giyilen),
            seviyeler: p.seviyeler || {}
          };
        }
      }
    } catch (_) {}
    return {
      giyilen: Object.assign({}, VARSAYILAN_GIYILEN),
      seviyeler: {}
    };
  }

  /* Macera oyunu vb. geriye dönük uyumluluk için tekil kostüm kimliği */
  function aktifKostumGetir(ozelId) {
    if (typeof ozelId === 'string' && ozelId) return ozelId;
    const eq = ekipmanOku();
    if (eq.giyilen.ust === 'ust_ejder') return 'ejderha';
    if (eq.giyilen.ust === 'ust_kahraman') return 'pelerin';
    if (eq.giyilen.ust === 'ust_uzay' || eq.giyilen.baslik === 'baslik_astronot') return 'astronot';
    if (eq.giyilen.baslik === 'baslik_ejder') return 'tac';
    if (eq.giyilen.baslik === 'baslik_kahraman') return 'pelerin';
    if (eq.giyilen.ust === 'ust_kasif' || eq.giyilen.baslik === 'baslik_kasif') return 'kasif';
    try {
      const ham = localStorage.getItem(ESKI_KEY);
      if (ham) {
        const v = JSON.parse(ham);
        if (v && v.aktif) return v.aktif;
      }
    } catch (_) {}
    return 'klasik';
  }

  function toplamRebirthBilgisi(eq) {
    let maxReb = 0;
    let topReb = 0;
    let rebParca = 0;
    const g = eq.giyilen || VARSAYILAN_GIYILEN;
    const sev = eq.seviyeler || {};
    Object.keys(VARSAYILAN_GIYILEN).forEach((yuva) => {
      const id = g[yuva];
      const s = sev[id];
      if (s && s.reb > 0) {
        if (s.reb > maxReb) maxReb = s.reb;
        topReb += s.reb;
        rebParca += 1;
      }
    });
    return { maxReb, topReb, rebParca };
  }

  /* Canlı Rebirth (+1..+5 Reb) Parlama Aurası (SVG Arka & Ön Kıvılcımlar) */
  function rebirthAuraArka(maxReb, topReb) {
    if (!maxReb || maxReb <= 0) return '';
    const palet = {
      1: { c1: '#38BDF8', c2: '#BAE6FD', r: 46, op: 0.42 },
      2: { c1: '#A855F7', c2: '#F0ABFC', r: 50, op: 0.50 },
      3: { c1: '#F59E0B', c2: '#FEF08A', r: 54, op: 0.56 },
      4: { c1: '#10B981', c2: '#6EE7B7', r: 56, op: 0.62 },
      5: { c1: '#EC4899', c2: '#FDE047', r: 59, op: 0.72 }
    }[Math.min(5, maxReb)];

    const halka2 = maxReb >= 2
      ? `<circle cx="62" cy="74" r="${palet.r + 4}" fill="none" stroke="${palet.c1}" stroke-width="${maxReb >= 4 ? 3.2 : 2.2}" stroke-dasharray="10 7" opacity="0.72">
          <animateTransform attributeName="transform" type="rotate" from="0 62 74" to="360 62 74" dur="${Math.max(4, 10 - maxReb)}s" repeatCount="indefinite"/>
        </circle>`
      : '';

    const isinlar = maxReb >= 3
      ? `<g stroke="${palet.c2}" stroke-width="3" stroke-linecap="round" opacity="0.7">
          <line x1="62" y1="8" x2="62" y2="20"/><line x1="62" y1="128" x2="62" y2="140"/>
          <line x1="6" y1="74" x2="18" y2="74"/><line x1="106" y1="74" x2="118" y2="74"/>
          <line x1="20" y1="30" x2="29" y2="39"/><line x1="104" y1="30" x2="95" y2="39"/>
          <line x1="20" y1="118" x2="29" y2="109"/><line x1="104" y1="118" x2="95" y2="109"/>
          <animate attributeName="opacity" values="0.35;0.9;0.35" dur="1.8s" repeatCount="indefinite"/>
        </g>`
      : '';

    const gokkusagi = maxReb >= 5
      ? `<circle cx="62" cy="74" r="58" fill="none" stroke="#38BDF8" stroke-width="2.6" stroke-dasharray="14 10" opacity="0.8">
          <animateTransform attributeName="transform" type="rotate" from="360 62 74" to="0 62 74" dur="5s" repeatCount="indefinite"/>
        </circle>`
      : '';

    return `
      <g class="halp-reb-aura">
        <circle cx="62" cy="74" r="${palet.r}" fill="${palet.c2}" opacity="${palet.op}">
          <animate attributeName="r" values="${palet.r - 3};${palet.r + 3};${palet.r - 3}" dur="2.1s" repeatCount="indefinite"/>
        </circle>
        <circle cx="62" cy="74" r="${palet.r - 12}" fill="${palet.c1}" opacity="${palet.op * 0.65}">
          <animate attributeName="opacity" values="${palet.op * 0.4};${palet.op * 0.85};${palet.op * 0.4}" dur="1.6s" repeatCount="indefinite"/>
        </circle>
        ${halka2}
        ${isinlar}
        ${gokkusagi}
      </g>
    `;
  }

  function rebirthKivilcimOn(maxReb, topReb) {
    if (!maxReb || maxReb <= 0) return '';
    const renkler = {
      1: ['#38BDF8', '#FFFFFF'],
      2: ['#C084FC', '#FDE047'],
      3: ['#FBBF24', '#FFFFFF'],
      4: ['#34D399', '#FDE047'],
      5: ['#F472B6', '#38BDF8', '#FDE047', '#34D399']
    }[Math.min(5, maxReb)];

    const noktalar = [
      [18, 34, 1.0, '0s'],
      [104, 30, 1.1, '0.4s'],
      [14, 96, 0.9, '0.8s'],
      [108, 102, 1.0, '0.2s'],
      [62, 10, 1.2, '0.6s'],
      [24, 62, 0.85, '1.0s'],
      [102, 66, 0.95, '0.5s']
    ];
    const adet = Math.min(noktalar.length, maxReb + (topReb >= 6 ? 2 : 1));
    let html = '<g class="halp-reb-kivilcim">';
    for (let i = 0; i < adet; i++) {
      const [x, y, s, delay] = noktalar[i];
      const col = renkler[i % renkler.length];
      html += `
        <path d="M${x} ${y - 6 * s}L${x + 1.8 * s} ${y - 1.8 * s}L${x + 6 * s} ${y}L${x + 1.8 * s} ${y + 1.8 * s}L${x} ${y + 6 * s}L${x - 1.8 * s} ${y + 1.8 * s}L${x - 6 * s} ${y}L${x - 1.8 * s} ${y - 1.8 * s}Z" fill="${col}" stroke="#FFFFFF" stroke-width="0.6">
          <animate attributeName="opacity" values="0.2;1;0.2" dur="1.4s" begin="${delay}" repeatCount="indefinite"/>
        </path>`;
    }
    html += '</g>';
    return html;
  }

  /* ---- 1) ÜST ARKA KATMAN (Pelerin / Kanat) ---- */
  function ustArkaSvg(ustId) {
    if (ustId === 'ust_kahraman') {
      return `<path d="M30 78C14 88 10 112 16 128C28 132 42 126 52 120L84 120C96 126 106 126 108 112C106 96 96 84 86 78Z" fill="#E63946" stroke="#8C1722" stroke-width="2.6" stroke-linejoin="round"/>`;
    }
    if (ustId === 'ust_ejder') {
      return `
        <g>
          <path d="M34 86L8 64L16 90L8 106L34 108Z" fill="#7C3AED" stroke="#4C1D95" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M88 86L114 64L106 90L114 106L88 108Z" fill="#7C3AED" stroke="#4C1D95" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M32 94L15 84L18 98Z" fill="#FACC15"/><path d="M90 94L107 84L104 98Z" fill="#FACC15"/>
        </g>`;
    }
    return '';
  }

  /* ---- 2) PANTOLON KATMANI ---- */
  function pantolonSvg(id) {
    const renk = {
      pantolon_klasik: { f: '#353A44', s: '#22262E', d: '#525A68' },
      pantolon_kasif: { f: '#8D6E4C', s: '#5C4327', d: '#C49A6C' },
      pantolon_uzay: { f: '#E2E8F0', s: '#475569', d: '#38BDF8' },
      pantolon_kahraman: { f: '#2563EB', s: '#1E3A8A', d: '#FACC15' },
      pantolon_ejder: { f: '#5B21B6', s: '#3B0764', d: '#F59E0B' }
    }[id] || { f: '#353A44', s: '#22262E', d: '#525A68' };

    return `
      <g>
        <rect x="40" y="110" width="17" height="20" rx="6" fill="${renk.f}" stroke="${renk.s}" stroke-width="2.5"/>
        <rect x="65" y="110" width="17" height="20" rx="6" fill="${renk.f}" stroke="${renk.s}" stroke-width="2.5"/>
        <rect x="39" y="106" width="44" height="10" rx="4" fill="${renk.f}" stroke="${renk.s}" stroke-width="2.4"/>
        <rect x="44" y="116" width="9" height="4" rx="2" fill="${renk.d}"/>
        <rect x="69" y="116" width="9" height="4" rx="2" fill="${renk.d}"/>
      </g>`;
  }

  /* ---- 3) AYAKKABI KATMANI ---- */
  function ayakkabiSvg(id) {
    if (id === 'ayakkabi_ejder') {
      return `
        <g>
          <path d="M35 129C35 124 41 122 50 122H57V135H36C34 135 35 132 35 129Z" fill="#F59E0B" stroke="#92400E" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M65 122H72C81 122 87 124 87 129C87 132 88 135 86 135H65V122Z" fill="#F59E0B" stroke="#92400E" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M34 127L26 121L30 130Z" fill="#FEF08A" stroke="#B45309" stroke-width="1.5"/>
          <path d="M88 127L96 121L92 130Z" fill="#FEF08A" stroke="#B45309" stroke-width="1.5"/>
        </g>`;
    }
    const stil = {
      ayakkabi_klasik: { f: '#EF4444', s: '#991B1B', taban: '#FFFFFF' },
      ayakkabi_kasif: { f: '#78350F', s: '#451A03', taban: '#D97706' },
      ayakkabi_uzay: { f: '#38BDF8', s: '#0369A1', taban: '#FFFFFF' },
      ayakkabi_kahraman: { f: '#DC2626', s: '#7F1D1D', taban: '#FACC15' }
    }[id] || { f: '#EF4444', s: '#991B1B', taban: '#FFFFFF' };

    return `
      <g>
        <path d="M35 129C35 124 41 122 50 122H57V135H36C34 135 35 132 35 129Z" fill="${stil.f}" stroke="${stil.s}" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M65 122H72C81 122 87 124 87 129C87 132 88 135 86 135H65V122Z" fill="${stil.f}" stroke="${stil.s}" stroke-width="2.4" stroke-linejoin="round"/>
        <rect x="36" y="132" width="21" height="3.5" rx="1.6" fill="${stil.taban}"/>
        <rect x="65" y="132" width="21" height="3.5" rx="1.6" fill="${stil.taban}"/>
      </g>`;
  }

  /* ---- 4) ÜST GÖVDE & KOLLAR ---- */
  function ustGovdeSvg(id) {
    const stil = {
      ust_klasik: { ana: '#4B525E', kenar: '#2E333C', kol: '#525A68', detay: '#9EA7B5', simge: '' },
      ust_kasif: { ana: '#22A559', kenar: '#14532D', kol: '#16A34A', detay: '#FDE047', simge: '<circle cx="61" cy="96" r="5" fill="#FDE047" stroke="#854D0E" stroke-width="1.6"/>' },
      ust_uzay: { ana: '#F8FAFC', kenar: '#475569', kol: '#E2E8F0', detay: '#38BDF8', simge: '<rect x="52" y="90" width="18" height="12" rx="3" fill="#38BDF8" stroke="#0369A1" stroke-width="1.8"/><circle cx="57" cy="96" r="2" fill="#EF4444"/><circle cx="65" cy="96" r="2" fill="#22C55E"/>' },
      ust_kahraman: { ana: '#2563EB', kenar: '#1E3A8A', kol: '#1D4ED8', detay: '#FACC15', simge: '<polygon points="61,88 63.5,93.5 69.5,94.2 65,98.2 66.2,104 61,101 55.8,104 57,98.2 52.5,94.2 58.5,93.5" fill="#FFD43B" stroke="#B45309" stroke-width="1.5"/>' },
      ust_ejder: { ana: '#6D28D9', kenar: '#3B0764', kol: '#7C3AED', detay: '#FACC15', simge: '<path d="M51 90L61 104L71 90Z" fill="#FACC15" stroke="#B45309" stroke-width="1.6"/><circle cx="61" cy="95" r="3" fill="#EC4899"/>' }
    }[id] || { ana: '#4B525E', kenar: '#2E333C', kol: '#525A68', detay: '#9EA7B5', simge: '' };

    return `
      <!-- Kapüşon arka -->
      <path d="M29 83C24 76 27 65 36 65H84C91 65 94 75 89 83Z" fill="${stil.ana}" stroke="${stil.kenar}" stroke-width="2.6" stroke-linejoin="round"/>
      <!-- Gövde -->
      <path d="M33 85C35 77 45 74 61 74C77 74 86 78 89 87L91 108C91 112 86 114 80 114H41C35 114 31 111 31 107L33 85Z" fill="${stil.ana}" stroke="${stil.kenar}" stroke-width="2.8" stroke-linejoin="round"/>
      <!-- Kollar -->
      <path d="M35 85C25 90 22 103 27 110C31 114 39 112 42 106L44 92" fill="${stil.kol}" stroke="${stil.kenar}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M87 85C97 90 100 103 95 110C91 114 83 112 80 106L78 92" fill="${stil.kol}" stroke="${stil.kenar}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Yaka & detay -->
      <path d="M52 77L61 84L70 77Z" fill="#FFFFFF" stroke="${stil.kenar}" stroke-width="1.8"/>
      <line x1="61" y1="84" x2="61" y2="113" stroke="${stil.detay}" stroke-width="2.6" stroke-dasharray="3 2"/>
      ${stil.simge}
    `;
  }

  /* ---- 5) KOLLUK / ELDİVEN KATMANI ---- */
  function kollukSvg(id) {
    const stil = {
      kolluk_klasik: { f: '#FFE0C2', s: '#5A3E2B', bant: '#94A3B8' },
      kolluk_kasif: { f: '#84CC16', s: '#3F6212', bant: '#FACC15' },
      kolluk_uzay: { f: '#38BDF8', s: '#0369A1', bant: '#FFFFFF' },
      kolluk_kahraman: { f: '#EF4444', s: '#991B1B', bant: '#FACC15' },
      kolluk_ejder: { f: '#F59E0B', s: '#92400E', bant: '#A855F7' }
    }[id] || { f: '#FFE0C2', s: '#5A3E2B', bant: '#94A3B8' };

    return `
      <g>
        <rect x="23" y="102" width="14" height="6" rx="3" fill="${stil.bant}" stroke="${stil.s}" stroke-width="1.8"/>
        <circle cx="29" cy="111" r="6.5" fill="${stil.f}" stroke="${stil.s}" stroke-width="2.2"/>
        <rect x="85" y="102" width="14" height="6" rx="3" fill="${stil.bant}" stroke="${stil.s}" stroke-width="1.8"/>
        <circle cx="93" cy="111" r="6.5" fill="${stil.f}" stroke="${stil.s}" stroke-width="2.2"/>
      </g>`;
  }

  /* ---- 6) EL AKSESUARI (Çocuklara uygun sihirli/eğlenceli eşyalar — kılıç/silah yok!) ---- */
  function aksesuarSvg(id, aksReb) {
    const glow = aksReb > 0
      ? `<circle cx="107" cy="68" r="${10 + aksReb * 2}" fill="${aksReb >= 3 ? '#FDE047' : '#7DD3FC'}" opacity="0.55">
           <animate attributeName="r" values="${9 + aksReb * 2};${13 + aksReb * 2};${9 + aksReb * 2}" dur="1.4s" repeatCount="indefinite"/>
         </circle>`
      : '';

    if (id === 'aksesuar_buyutec') {
      return `
        <g>${glow}
          <line x1="94" y1="110" x2="105" y2="82" stroke="#B45309" stroke-width="4.5" stroke-linecap="round"/>
          <circle cx="108" cy="70" r="11" fill="rgba(186,230,253,0.75)" stroke="#F59E0B" stroke-width="3.6"/>
          <path d="M103 65C105 63 108 63 111 65" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
        </g>`;
    }
    if (id === 'aksesuar_fener') {
      return `
        <g>${glow}
          <polygon points="106,66 95,46 118,46" fill="#FEF08A" opacity="0.65"/>
          <rect x="97" y="80" width="10" height="28" rx="4" transform="rotate(14 102 94)" fill="#0284C7" stroke="#0C4A6E" stroke-width="2.2"/>
          <ellipse cx="106" cy="75" rx="7.5" ry="4.5" transform="rotate(14 106 75)" fill="#FACC15" stroke="#B45309" stroke-width="2"/>
        </g>`;
    }
    if (id === 'aksesuar_ruzgargulu') {
      return `
        <g>${glow}
          <line x1="94" y1="112" x2="106" y2="70" stroke="#475569" stroke-width="3.6" stroke-linecap="round"/>
          <g>
            <path d="M106 70L96 58L108 58Z" fill="#EF4444"/>
            <path d="M106 70L118 60L118 72Z" fill="#3B82F6"/>
            <path d="M106 70L116 82L104 82Z" fill="#22C55E"/>
            <path d="M106 70L94 80L94 68Z" fill="#FACC15"/>
            <circle cx="106" cy="70" r="3.2" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.5"/>
          </g>
        </g>`;
    }
    if (id === 'aksesuar_asa') {
      return `
        <g>${glow}
          <line x1="94" y1="112" x2="107" y2="66" stroke="#7C3AED" stroke-width="4.4" stroke-linecap="round"/>
          <polygon points="107,50 110.8,59 120,60 113,66.5 114.8,76 107,71 99.2,76 101,66.5 94,60 103.2,59" fill="#FFD43B" stroke="#B45309" stroke-width="1.8" stroke-linejoin="round"/>
          <circle cx="107" cy="64" r="3" fill="#EC4899"/>
        </g>`;
    }
    /* aksesuar_klasik: Neşeli minik yıldızlı kaşif bayrağı */
    return `
      <g>${glow}
        <line x1="95" y1="112" x2="103" y2="72" stroke="#92400E" stroke-width="3.4" stroke-linecap="round"/>
        <path d="M103 73L119 78L101 87Z" fill="#FF9F1C" stroke="#B45309" stroke-width="1.8" stroke-linejoin="round"/>
        <circle cx="107" cy="79" r="2.2" fill="#FFFDF7"/>
      </g>`;
  }

  /* ---- 7) BAŞLIK / ŞAPKA KATMANI ---- */
  function baslikSvg(id) {
    if (id === 'baslik_kasif') {
      return `
        <g>
          <ellipse cx="61" cy="27" rx="35" ry="7" fill="#D4A373" stroke="#7F4F24" stroke-width="2.4"/>
          <path d="M38 25C40 10 82 10 84 25Z" fill="#E6BE8A" stroke="#7F4F24" stroke-width="2.4"/>
          <rect x="38" y="21" width="46" height="5" fill="#22A559"/>
        </g>`;
    }
    if (id === 'baslik_astronot') {
      return `
        <g>
          <circle cx="61" cy="53" r="36" fill="rgba(165, 232, 255, 0.22)" stroke="#38BDF8" stroke-width="3.2"/>
          <path d="M35 37C41 25 53 20 65 20" stroke="#FFFFFF" stroke-width="3.8" stroke-linecap="round" opacity="0.72"/>
          <line x1="89" y1="30" x2="98" y2="14" stroke="#38BDF8" stroke-width="3" stroke-linecap="round"/>
          <circle cx="99" cy="12" r="4.5" fill="#FFD43B" stroke="#B87600" stroke-width="2"/>
        </g>`;
    }
    if (id === 'baslik_kahraman') {
      return `
        <g>
          <path d="M31 48Q61 42 91 48V64Q76 58 61 63Q46 58 31 64Z" fill="#2563EB" opacity="0.22"/>
          <path d="M34 32Q61 24 88 32L84 42Q61 36 38 42Z" fill="#E63946" stroke="#8C1722" stroke-width="2.2" stroke-linejoin="round"/>
          <polygon points="61,20 64,29 73,30 66,35 68,43 61,39 54,43 56,35 49,30 58,29" fill="#FFD43B" stroke="#B45309" stroke-width="1.6"/>
        </g>`;
    }
    if (id === 'baslik_ejder') {
      return `
        <g>
          <path d="M38 25L44 7L54 17L61 3L68 17L78 7L84 25Z" fill="#FFD43B" stroke="#9C6500" stroke-width="2.5" stroke-linejoin="round"/>
          <circle cx="61" cy="17" r="3.4" fill="#A855F7"/>
          <circle cx="48" cy="19" r="2.4" fill="#38BDF8"/>
          <circle cx="74" cy="19" r="2.4" fill="#22C55E"/>
        </g>`;
    }
    return '';
  }

  function yuzBaslikSvg(id) {
    if (id === 'baslik_kasif') {
      return `<ellipse cx="32" cy="15" rx="20" ry="4" fill="#D4A373" stroke="#7F4F24" stroke-width="1.6"/><path d="M19 14C21 6 43 6 45 14Z" fill="#E6BE8A" stroke="#7F4F24" stroke-width="1.6"/>`;
    }
    if (id === 'baslik_astronot') {
      return `<circle cx="32" cy="32" r="28" fill="rgba(165, 232, 255, 0.2)" stroke="#38BDF8" stroke-width="2.4"/>`;
    }
    if (id === 'baslik_kahraman') {
      return `<path d="M16 17Q32 13 48 17L45 22Q32 19 19 22Z" fill="#E63946"/><circle cx="32" cy="16" r="3" fill="#FFD43B"/>`;
    }
    if (id === 'baslik_ejder') {
      return `<path d="M19 15L22 5L29 10L32 3L35 10L42 5L45 15Z" fill="#FFD43B" stroke="#9C6500" stroke-width="1.7" stroke-linejoin="round"/>`;
    }
    return '';
  }

  function halpTamSvg(ifade, ozelDurum) {
    const mod = ifade || 'mutlu';
    const eq = ekipmanOku(ozelDurum);
    const g = eq.giyilen || VARSAYILAN_GIYILEN;
    const rebBilgi = toplamRebirthBilgisi(eq);
    const aksReb = (eq.seviyeler && eq.seviyeler[g.aksesuar] && eq.seviyeler[g.aksesuar].reb) || 0;

    const agiz = mod === 'sevinc'
      ? `<path d="M55 72.5Q62 81 69 72.5Z" fill="#E87A7A" stroke="#5A3E2B" stroke-width="2" stroke-linejoin="round"/>`
      : (mod === 'merakli'
        ? `<ellipse cx="62" cy="74.5" rx="3.2" ry="3.8" fill="#E87A7A" stroke="#5A3E2B" stroke-width="2"/>`
        : `<path d="M56.5 73.5Q59.2 76.5 62 73.8Q64.8 76.5 67.5 73.5" stroke="#5A3E2B" stroke-width="2.3" stroke-linecap="round" fill="none"/>`);

    const kaslar = mod === 'sevinc'
      ? `<path d="M43 52Q48.5 48 53 51" stroke="#8C621C" stroke-width="2.5" stroke-linecap="round"/>
         <path d="M67 50Q72.5 47 77 50.5" stroke="#8C621C" stroke-width="2.5" stroke-linecap="round"/>`
      : `<path d="M44 53Q48.5 50.5 53 52" stroke="#8C621C" stroke-width="2.4" stroke-linecap="round"/>
         <path d="M67 51.5Q72.5 49.5 76.5 51.5" stroke="#8C621C" stroke-width="2.4" stroke-linecap="round"/>`;

    return `<svg viewBox="0 0 124 144" fill="none" role="img" aria-label="Halp">
      ${rebirthAuraArka(rebBilgi.maxReb, rebBilgi.topReb)}
      <!-- Yumuşak zemin gölgesi -->
      <ellipse cx="61" cy="136" rx="34" ry="5.5" fill="#E8DEC9" opacity="0.72"/>
      ${ustArkaSvg(g.ust)}
      ${pantolonSvg(g.pantolon)}
      ${ayakkabiSvg(g.ayakkabi)}
      ${ustGovdeSvg(g.ust)}
      ${kollukSvg(g.kolluk)}

      <!-- Sol kulak -->
      <circle cx="29.5" cy="67" r="7.5" fill="#FFE0C2" stroke="#5A3E2B" stroke-width="2.6"/>
      <path d="M27.5 66C29.5 64.5 31.5 66 30.5 68.5" stroke="#D99B78" stroke-width="2" stroke-linecap="round"/>

      <!-- Yuvarlak sevimli chibi kafa -->
      <path d="M31 54C31 35 45 26 61 26C78 26 90 36 90 54C90 73 79 84 61 84C42 84 31 73 31 54Z" fill="#FFE4C9" stroke="#5A3E2B" stroke-width="2.8"/>
      <path d="M36 70C42 80 52 82 62 82C73 82 82 77 86 68C81 74 71 78 60 78C49 78 40 75 36 70Z" fill="#FAD2B4" opacity="0.65"/>

      <!-- Sarı-altın saç -->
      <path d="M29 61C24 53 23 40 28 32C26 30 27 26 32 27C30 22 34 18 39 22C46 14 63 11 76 16C81 15 88 15 90 19C87 22 86 24 89 27C94 34 94 46 90 53C87 46 85 41 82 39C80 44 73 46 67 42C63 47 54 47 50 42C45 47 38 46 36 42C34 49 33 56 34 62C31 63 30 62 29 61Z" fill="#EDBE45" stroke="#6B4A23" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M40 24C50 18 67 17 79 22C72 22 62 23 52 28C45 31 40 31 36 28Z" fill="#FCE286" opacity="0.85"/>
      <ellipse cx="47" cy="31" rx="6" ry="3.2" transform="rotate(-14 47 31)" fill="#FFF0B0" opacity="0.75"/>
      <ellipse cx="67" cy="27" rx="7" ry="3.4" transform="rotate(8 67 27)" fill="#FFF0B0" opacity="0.75"/>

      ${kaslar}

      <!-- Parlak sevimli gözler -->
      <g>
        <ellipse cx="48.5" cy="63" rx="6.6" ry="7.2" fill="#3B251B"/>
        <ellipse cx="49" cy="66" rx="4.2" ry="2.6" fill="#6B4433"/>
        <circle cx="46.2" cy="60" r="2.5" fill="#FFFFFF"/>
        <circle cx="51.4" cy="65.8" r="1.1" fill="#FFFFFF"/>
        <ellipse cx="73" cy="62" rx="6.6" ry="7.2" fill="#3B251B"/>
        <ellipse cx="73.5" cy="65" rx="4.2" ry="2.6" fill="#6B4433"/>
        <circle cx="70.7" cy="59" r="2.5" fill="#FFFFFF"/>
        <circle cx="75.8" cy="64.8" r="1.1" fill="#FFFFFF"/>
      </g>

      <ellipse cx="40.5" cy="71.5" rx="6" ry="3.6" fill="#F99F8F" opacity="0.58"/>
      <ellipse cx="81.5" cy="70.5" rx="6" ry="3.6" fill="#F99F8F" opacity="0.58"/>
      <circle cx="62" cy="67.5" r="1.4" fill="#D99B78"/>
      ${agiz}
      ${baslikSvg(g.baslik)}
      ${aksesuarSvg(g.aksesuar, aksReb)}
      ${rebirthKivilcimOn(rebBilgi.maxReb, rebBilgi.topReb)}
    </svg>`;
  }

  function halpYuzSvg(ifade, ozelDurum) {
    const mod = ifade || 'mutlu';
    const eq = ekipmanOku(ozelDurum);
    const g = eq.giyilen || VARSAYILAN_GIYILEN;
    const reb = toplamRebirthBilgisi(eq).maxReb;
    const halka = reb > 0 ? (reb >= 3 ? '#F59E0B' : '#38BDF8') : '#F4C45D';
    const agiz = mod === 'sevinc'
      ? `<path d="M27 42.5Q32 48.5 37 42.5Z" fill="#E87A7A" stroke="#5A3E2B" stroke-width="1.6" stroke-linejoin="round"/>`
      : `<path d="M28 43Q30 45.2 32 43.2Q34 45.2 36 43" stroke="#5A3E2B" stroke-width="1.9" stroke-linecap="round" fill="none"/>`;

    return `<svg viewBox="0 0 64 64" fill="none" role="img" aria-label="Halp">
      <circle cx="32" cy="32" r="30" fill="#FFF2CC" stroke="${halka}" stroke-width="${reb > 0 ? 3.2 : 2.4}"/>
      <circle cx="13.5" cy="37" r="4.5" fill="#FFE0C2" stroke="#5A3E2B" stroke-width="1.8"/>
      <path d="M14 31C14 19 22 14 32 14C43 14 50 20 50 31C50 43 43 50 32 50C21 50 14 43 14 31Z" fill="#FFE4C9" stroke="#5A3E2B" stroke-width="2"/>
      <path d="M13 35C10 29 10 21 14 16C13 13 16 11 19 13C24 8 34 7 43 10C47 10 51 11 51 14C49 16 50 18 51 20C53 25 53 31 50 35C48 30 47 26 45 25C43 28 39 29 36 26C33 29 28 29 25 26C22 29 18 28 17 26C16 30 15 33 16 36Z" fill="#EDBE45" stroke="#6B4A23" stroke-width="2" stroke-linejoin="round"/>
      <ellipse cx="25" cy="17" rx="4.5" ry="2.2" transform="rotate(-12 25 17)" fill="#FFF0B0" opacity="0.8"/>
      <ellipse cx="38" cy="15.5" rx="5" ry="2.3" transform="rotate(8 38 15.5)" fill="#FFF0B0" opacity="0.8"/>
      <ellipse cx="24.5" cy="36" rx="4.1" ry="4.5" fill="#3B251B"/>
      <circle cx="23.2" cy="34.2" r="1.5" fill="#FFFFFF"/>
      <ellipse cx="39.5" cy="35.5" rx="4.1" ry="4.5" fill="#3B251B"/>
      <circle cx="38.2" cy="33.7" r="1.5" fill="#FFFFFF"/>
      <ellipse cx="19.5" cy="41.5" rx="3.8" ry="2.3" fill="#F99F8F" opacity="0.6"/>
      <ellipse cx="44.5" cy="41" rx="3.8" ry="2.3" fill="#F99F8F" opacity="0.6"/>
      ${agiz}
      ${yuzBaslikSvg(g.baslik)}
    </svg>`;
  }

  global.CocukHalp = {
    ad: 'Halp',
    aktifKostum: aktifKostumGetir,
    ekipmanDurum: ekipmanOku,
    rebirthBilgisi: toplamRebirthBilgisi,
    tamSvg: halpTamSvg,
    yuzSvg: halpYuzSvg
  };
})(window);
