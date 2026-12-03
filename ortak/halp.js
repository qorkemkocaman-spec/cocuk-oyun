/* ==========================================================================
   Çocuk Oyun — Resmi Maskot: HALP (ortak/halp.js)
   - 6 Yuvalı Giydirme Sistemi (Başlık, Üst, Pantolon, Kolluk, Ayakkabı, El Aksesuarı)
   - 10 Tam Set (60 Parça): Normal, Doğa Kaşifi, Türk Milli Takım, Deniz Kaptanı,
     Astronot, Gökbilimci, Gümüş Muhafız, Altın Savaşçı, Süper Kahraman, Ejder
   - Gerçek Parça Bazlı Parlama: +1..+7 arası kademeli parıltı + ★1..★5 Yıldız Işıltısı
     doğrudan giyilen her kıyafet parçasının kendi üstünde katlanarak parlar!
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
    const u = eq.giyilen.ust;
    const b = eq.giyilen.baslik;
    if (u === 'ust_ejder' || b === 'baslik_ejder') return 'ejder';
    if (u === 'ust_kahraman' || b === 'baslik_kahraman') return 'pelerin';
    if (u === 'ust_savasci' || b === 'baslik_savasci') return 'savasci';
    if (u === 'ust_sovalye' || b === 'baslik_sovalye') return 'sovalye';
    if (u === 'ust_buyucu' || b === 'baslik_buyucu') return 'sihirbaz';
    if (u === 'ust_uzay' || b === 'baslik_astronot') return 'astronot';
    if (u === 'ust_korsan' || b === 'baslik_korsan') return 'korsan';
    if (u === 'ust_millitakim' || b === 'baslik_millitakim') return 'millitakim';
    if (u === 'ust_kasif' || b === 'baslik_kasif') return 'kasif';
    try {
      const ham = localStorage.getItem(ESKI_KEY);
      if (ham) {
        const v = JSON.parse(ham);
        if (v && v.aktif) return v.aktif;
      }
    } catch (_) {}
    return 'klasik';
  }

  function parcaSeviye(eq, itemId) {
    if (!itemId || String(itemId).endsWith('_klasik')) return { plus: 0, isilti: 0 };
    const s = eq && eq.seviyeler && eq.seviyeler[itemId];
    if (!s || typeof s !== 'object') return { plus: 0, isilti: 0 };
    const plus = Number.isFinite(s.plus) ? Math.max(0, Math.min(7, s.plus)) : 0;
    const hamIsilti = Number.isFinite(s.isilti) ? s.isilti : (Number.isFinite(s.reb) ? s.reb : 0);
    const isilti = Math.max(0, Math.min(5, hamIsilti));
    return { plus, isilti };
  }

  function toplamParlamaBilgisi(eq) {
    let maxPlus = 0;
    let maxIsilti = 0;
    let topIsilti = 0;
    let isiltiParca = 0;
    let parlakParca = 0;
    const g = eq.giyilen || VARSAYILAN_GIYILEN;
    Object.keys(VARSAYILAN_GIYILEN).forEach((yuva) => {
      const id = g[yuva];
      const s = parcaSeviye(eq, id);
      if (s.plus > maxPlus) maxPlus = s.plus;
      if (s.plus >= 1 || s.isilti >= 1) parlakParca += 1;
      if (s.isilti > 0) {
        if (s.isilti > maxIsilti) maxIsilti = s.isilti;
        topIsilti += s.isilti;
        isiltiParca += 1;
      }
    });
    return { maxPlus, maxIsilti, topIsilti, isiltiParca, parlakParca };
  }

  /* ========================================================================
     GERÇEK PARÇA BAZLI PARLAMA SİSTEMİ (+1..+7 ve ★1..★5 Yıldız Işıltısı)
     Kıyafet basıldıkça doğrudan o parçanın kendi kenarı, parlaklığı ve
     üstündeki ışık parıltısı adım adım güçlenir!
     ======================================================================== */
  function parcaFiltreStili(sev) {
    const p = sev.plus;
    const i = sev.isilti;
    if (i >= 5) {
      return 'filter: drop-shadow(0 0 2.5px #FFFFFF) drop-shadow(0 0 6px #FDE047) drop-shadow(0 0 11px #F43F5E) drop-shadow(0 0 15px #38BDF8) brightness(1.16) saturate(1.22);';
    }
    if (i === 4) {
      return 'filter: drop-shadow(0 0 2.2px #FFFFFF) drop-shadow(0 0 5.5px #34D399) drop-shadow(0 0 10px #38BDF8) brightness(1.14) saturate(1.18);';
    }
    if (i === 3) {
      return 'filter: drop-shadow(0 0 2px #FFFFFF) drop-shadow(0 0 5px #FDE047) drop-shadow(0 0 9px #F59E0B) brightness(1.12) saturate(1.16);';
    }
    if (i === 2) {
      return 'filter: drop-shadow(0 0 2px #FFFFFF) drop-shadow(0 0 4.5px #C084FC) drop-shadow(0 0 8px #9333EA) brightness(1.1) saturate(1.14);';
    }
    if (i === 1) {
      return 'filter: drop-shadow(0 0 1.8px #FFFFFF) drop-shadow(0 0 4px #7DD3FC) drop-shadow(0 0 7px #0284C7) brightness(1.08) saturate(1.1);';
    }
    if (p >= 7) {
      return 'filter: drop-shadow(0 0 1.8px #FFFFFF) drop-shadow(0 0 4.5px #FACC15) brightness(1.07);';
    }
    if (p >= 5) {
      return 'filter: drop-shadow(0 0 1.4px #FFFFFF) drop-shadow(0 0 3.4px #60A5FA) brightness(1.05);';
    }
    if (p >= 3) {
      return 'filter: drop-shadow(0 0 2.4px rgba(125,211,252,0.85)) brightness(1.03);';
    }
    if (p >= 1) {
      return 'filter: drop-shadow(0 0 1.3px rgba(255,255,255,0.75)) brightness(1.02);';
    }
    return '';
  }

  function parcaPariltiNoktalari(yuva, sev) {
    const p = sev.plus;
    const i = sev.isilti;
    if (p < 4 && i <= 0) return '';

    const bolgeler = {
      baslik: [[46, 18], [76, 18], [61, 8]],
      ust: [[44, 88], [78, 92], [61, 102]],
      pantolon: [[46, 118], [76, 118]],
      kolluk: [[27, 107], [95, 107]],
      ayakkabi: [[42, 130], [80, 130]],
      aksesuar: [[105, 66], [112, 80], [99, 54]]
    }[yuva] || [];

    const renk = i >= 5 ? '#FDE047'
      : (i === 4 ? '#6EE7B7'
        : (i === 3 ? '#FBBF24'
          : (i === 2 ? '#E879F9'
            : (i === 1 ? '#7DD3FC' : '#FFFFFF'))));

    const adet = i >= 3 ? bolgeler.length : (i >= 1 || p >= 6 ? Math.min(2, bolgeler.length) : 1);
    const boyut = i >= 4 ? 5.2 : (i >= 1 ? 4.2 : 3.2);
    const sure = i >= 3 ? '1.1s' : '1.7s';

    let html = '';
    for (let k = 0; k < adet; k++) {
      const [x, y] = bolgeler[k];
      const delay = `${(k * 0.35).toFixed(2)}s`;
      html += `
        <path d="M${x} ${y - boyut}L${x + boyut * 0.3} ${y - boyut * 0.3}L${x + boyut} ${y}L${x + boyut * 0.3} ${y + boyut * 0.3}L${x} ${y + boyut}L${x - boyut * 0.3} ${y + boyut * 0.3}L${x - boyut} ${y}L${x - boyut * 0.3} ${y - boyut * 0.3}Z" fill="${renk}" stroke="#FFFFFF" stroke-width="0.6">
          <animate attributeName="opacity" values="0.15;1;0.15" dur="${sure}" begin="${delay}" repeatCount="indefinite"/>
        </path>`;
    }
    return html;
  }

  function parcaSarmala(yuva, icerik, sev) {
    if (!icerik) return '';
    const stil = parcaFiltreStili(sev);
    const yildizlar = parcaPariltiNoktalari(yuva, sev);
    if (!stil && !yildizlar) return icerik;
    const anim = sev.isilti >= 2
      ? `<animate attributeName="opacity" values="0.93;1;0.93" dur="${Math.max(1.0, 2.2 - sev.isilti * 0.22).toFixed(2)}s" repeatCount="indefinite"/>`
      : '';
    return `<g style="${stil}">${icerik}${anim}</g>${yildizlar}`;
  }

  /* Gövde üstü ince kayan ışık şeridi (+5..+7 ve ★1..★5 kıyafet parıltısı için) */
  function kiyafetIsikDalgaOn(bilgi) {
    if (bilgi.maxIsilti <= 0 && bilgi.maxPlus < 5) return '';
    const i = bilgi.maxIsilti;
    const renk = i >= 5 ? '#FDE047'
      : (i === 4 ? '#34D399'
        : (i === 3 ? '#FBBF24'
          : (i === 2 ? '#D8B4FE'
            : (i === 1 ? '#7DD3FC' : '#FFFFFF'))));

    const pariltiSayi = i >= 5 ? 8 : (i >= 3 ? 6 : (i >= 1 ? 4 : 2));
    const noktalar = [
      [36, 86, 0.0], [86, 88, 0.25], [61, 96, 0.5], [44, 118, 0.75],
      [78, 124, 0.15], [26, 108, 0.45], [96, 106, 0.65], [61, 16, 0.35]
    ];
    let html = '<g pointer-events="none">';
    for (let k = 0; k < pariltiSayi; k++) {
      const [x, y, d] = noktalar[k];
      const r = i >= 4 ? 2.4 : 1.8;
      html += `
        <circle cx="${x}" cy="${y}" r="${r}" fill="${renk}" opacity="0.85">
          <animate attributeName="cy" values="${y + 4};${y - 10};${y + 4}" dur="${Math.max(1.1, 2.3 - i * 0.2).toFixed(2)}s" begin="${d}s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0;0.95;0" dur="${Math.max(1.1, 2.3 - i * 0.2).toFixed(2)}s" begin="${d}s" repeatCount="indefinite"/>
        </circle>`;
    }
    html += '</g>';
    return html;
  }

  /* Arka ışık hale katmanı (yalnızca kıyafet parlatıldıkça yumuşakça belirir — halkalar değil ışık!) */
  function arkaIsiltiHalesi(bilgi) {
    if (bilgi.maxIsilti <= 0 && bilgi.maxPlus < 6) return '';
    const i = bilgi.maxIsilti;
    const renk = i >= 5 ? '#F43F5E'
      : (i === 4 ? '#10B981'
        : (i === 3 ? '#F59E0B'
          : (i === 2 ? '#A855F7'
            : (i === 1 ? '#38BDF8' : '#FDE047'))));
    const r = 38 + i * 4;
    const op = i > 0 ? (0.14 + i * 0.05) : 0.12;
    return `
      <g opacity="${op.toFixed(2)}">
        <ellipse cx="62" cy="88" rx="${r}" ry="${r + 12}" fill="${renk}">
          <animate attributeName="opacity" values="0.55;1;0.55" dur="${Math.max(1.2, 2.4 - i * 0.2).toFixed(2)}s" repeatCount="indefinite"/>
        </ellipse>
      </g>`;
  }

  /* ========================================================================
     1) ÜST ARKA KATMAN (Pelerin / Kanat)
     ======================================================================== */
  function ustArkaSvg(ustId) {
    if (ustId === 'ust_kahraman') {
      return `<path d="M30 78C14 88 10 112 16 128C28 132 42 126 52 120L84 120C96 126 106 126 108 112C106 96 96 84 86 78Z" fill="#E63946" stroke="#8C1722" stroke-width="2.6" stroke-linejoin="round"/>`;
    }
    if (ustId === 'ust_sovalye') {
      return `<path d="M31 80C18 90 15 112 20 126C32 129 44 124 54 119H82C92 124 102 124 104 112C102 96 93 85 84 80Z" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="2.4" stroke-linejoin="round"/>`;
    }
    if (ustId === 'ust_savasci') {
      return `<path d="M29 79C14 91 12 114 19 128C32 130 46 124 56 120H82C94 125 104 125 106 112C104 94 94 84 85 79Z" fill="#B91C1C" stroke="#7F1D1D" stroke-width="2.5" stroke-linejoin="round"/>`;
    }
    if (ustId === 'ust_buyucu') {
      return `<path d="M30 80C16 92 14 114 21 127C35 130 48 123 60 120H80C92 124 102 123 103 111C101 95 92 84 84 80Z" fill="#312E81" stroke="#1E1B4B" stroke-width="2.4" stroke-linejoin="round"/>`;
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

  /* ========================================================================
     2) PANTOLON / ŞORT KATMANI (10 Set)
     ======================================================================== */
  function pantolonSvg(id) {
    if (id === 'pantolon_millitakim') {
      return `
        <g>
          <rect x="40" y="108" width="18" height="16" rx="4" fill="#FFFFFF" stroke="#B91C1C" stroke-width="2.3"/>
          <rect x="64" y="108" width="18" height="16" rx="4" fill="#FFFFFF" stroke="#B91C1C" stroke-width="2.3"/>
          <rect x="39" y="106" width="44" height="8" rx="3" fill="#DC2626" stroke="#991B1B" stroke-width="2"/>
          <rect x="42" y="122" width="13" height="8" rx="3" fill="#FFE0C2" stroke="#5A3E2B" stroke-width="1.6"/>
          <rect x="67" y="122" width="13" height="8" rx="3" fill="#FFE0C2" stroke="#5A3E2B" stroke-width="1.6"/>
        </g>`;
    }
    const renk = {
      pantolon_klasik: { f: '#3B4D6B', s: '#1E293B', d: '#64748B' },
      pantolon_kasif: { f: '#8D6E4C', s: '#5C4327', d: '#C49A6C' },
      pantolon_korsan: { f: '#1E3A5F', s: '#0F172A', d: '#F59E0B' },
      pantolon_uzay: { f: '#E2E8F0', s: '#475569', d: '#38BDF8' },
      pantolon_buyucu: { f: '#312E81', s: '#1E1B4B', d: '#C084FC' },
      pantolon_sovalye: { f: '#94A3B8', s: '#334155', d: '#E2E8F0' },
      pantolon_savasci: { f: '#7F1D1D', s: '#450A0A', d: '#FACC15' },
      pantolon_kahraman: { f: '#2563EB', s: '#1E3A8A', d: '#FACC15' },
      pantolon_ejder: { f: '#5B21B6', s: '#3B0764', d: '#F59E0B' }
    }[id] || { f: '#3B4D6B', s: '#1E293B', d: '#64748B' };

    return `
      <g>
        <rect x="40" y="110" width="17" height="20" rx="6" fill="${renk.f}" stroke="${renk.s}" stroke-width="2.5"/>
        <rect x="65" y="110" width="17" height="20" rx="6" fill="${renk.f}" stroke="${renk.s}" stroke-width="2.5"/>
        <rect x="39" y="106" width="44" height="10" rx="4" fill="${renk.f}" stroke="${renk.s}" stroke-width="2.4"/>
        <rect x="44" y="116" width="9" height="4" rx="2" fill="${renk.d}"/>
        <rect x="69" y="116" width="9" height="4" rx="2" fill="${renk.d}"/>
      </g>`;
  }

  /* ========================================================================
     3) AYAKKABI / ÇİZME KATMANI (10 Set)
     ======================================================================== */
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
      ayakkabi_millitakim: { f: '#DC2626', s: '#7F1D1D', taban: '#FFFFFF' },
      ayakkabi_korsan: { f: '#451A03', s: '#1C1917', taban: '#FACC15' },
      ayakkabi_uzay: { f: '#38BDF8', s: '#0369A1', taban: '#FFFFFF' },
      ayakkabi_buyucu: { f: '#4338CA', s: '#1E1B4B', taban: '#FDE047' },
      ayakkabi_sovalye: { f: '#CBD5E1', s: '#334155', taban: '#64748B' },
      ayakkabi_savasci: { f: '#D97706', s: '#78350F', taban: '#FEF08A' },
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

  /* ========================================================================
     4) ÜST GÖVDE & ZIRH / FORMA KATMANI (10 Set)
     ======================================================================== */
  function ustGovdeSvg(id) {
    if (id === 'ust_millitakim') {
      return `
        <g>
          <path d="M33 85C35 77 45 74 61 74C77 74 86 78 89 87L91 108C91 112 86 114 80 114H41C35 114 31 111 31 107L33 85Z" fill="#DC2626" stroke="#881337" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- Beyaz göğüs şeridi -->
          <rect x="32" y="88" width="58" height="12" fill="#FFFFFF" opacity="0.96"/>
          <!-- Ay-Yıldız arması -->
          <circle cx="57" cy="94" r="4.2" fill="#DC2626"/>
          <circle cx="58.6" cy="94" r="3.3" fill="#FFFFFF"/>
          <polygon points="65,91.4 65.9,93.2 67.8,93.4 66.4,94.6 66.8,96.4 65,95.4 63.2,96.4 63.6,94.6 62.2,93.4 64.1,93.2" fill="#DC2626"/>
          <!-- Kısa forma kolları + kol teni -->
          <path d="M35 85C27 89 24 98 28 104C32 107 38 104 41 99L43 90" fill="#DC2626" stroke="#881337" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M87 85C95 89 98 98 94 104C90 107 84 104 81 99L79 90" fill="#DC2626" stroke="#881337" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M27 101C26 105 27 109 30 111" stroke="#FFE0C2" stroke-width="6.5" stroke-linecap="round"/>
          <path d="M95 101C96 105 95 109 92 111" stroke="#FFE0C2" stroke-width="6.5" stroke-linecap="round"/>
          <path d="M52 76Q61 83 70 76" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
        </g>`;
    }

    if (id === 'ust_klasik') {
      return `
        <g>
          <!-- Logo Halp'in koyu füme kapüşonlu fermuarlı ceketi -->
          <path d="M29 84C24 76 28 66 37 66H85C92 66 95 76 89 84Z" fill="#46505E" stroke="#2B313C" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M33 85C35 77 45 74 61 74C77 74 86 78 89 87L91 108C91 112 86 114 80 114H41C35 114 31 111 31 107L33 85Z" fill="#4B5563" stroke="#2B313C" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M35 85C25 90 22 103 27 110C31 114 39 112 42 106L44 92" fill="#46505E" stroke="#2B313C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M87 85C97 90 100 103 95 110C91 114 83 112 80 106L78 92" fill="#46505E" stroke="#2B313C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Fermuar başlığı, tırtıklı fermuar ve yan cep -->
          <rect x="57.5" y="76" width="7" height="6" rx="1.6" fill="#CBD5E1" stroke="#2B313C" stroke-width="1.6"/>
          <line x1="61" y1="84" x2="61" y2="112" stroke="#B4BFCF" stroke-width="3.4" stroke-dasharray="3.2 2.4"/>
          <rect x="40" y="96" width="7" height="10" rx="2" fill="#64748B" stroke="#2B313C" stroke-width="1.8"/>
        </g>`;
    }

    const stil = {
      ust_kasif: { ana: '#22A559', kenar: '#14532D', kol: '#16A34A', detay: '#FDE047', omuz: '', simge: '<circle cx="61" cy="96" r="5" fill="#FDE047" stroke="#854D0E" stroke-width="1.6"/>' },
      ust_korsan: { ana: '#1E3A8A', kenar: '#0F172A', kol: '#1D4ED8', detay: '#FACC15', omuz: '<ellipse cx="35" cy="84" rx="7" ry="4" fill="#FACC15" stroke="#92400E" stroke-width="1.6"/><ellipse cx="87" cy="84" rx="7" ry="4" fill="#FACC15" stroke="#92400E" stroke-width="1.6"/>', simge: '<circle cx="53" cy="92" r="2.2" fill="#FACC15"/><circle cx="69" cy="92" r="2.2" fill="#FACC15"/><circle cx="53" cy="102" r="2.2" fill="#FACC15"/><circle cx="69" cy="102" r="2.2" fill="#FACC15"/>' },
      ust_uzay: { ana: '#F8FAFC', kenar: '#475569', kol: '#E2E8F0', detay: '#38BDF8', omuz: '', simge: '<rect x="52" y="90" width="18" height="12" rx="3" fill="#38BDF8" stroke="#0369A1" stroke-width="1.8"/><circle cx="57" cy="96" r="2" fill="#EF4444"/><circle cx="65" cy="96" r="2" fill="#22C55E"/>' },
      ust_buyucu: { ana: '#3730A3', kenar: '#1E1B4B', kol: '#4338CA', detay: '#FDE047', omuz: '', simge: '<polygon points="61,88 63,93 68,94 64,97 65,102 61,99 57,102 58,97 54,94 59,93" fill="#FDE047"/><circle cx="46" cy="100" r="2" fill="#C4B5FD"/><circle cx="76" cy="100" r="2" fill="#C4B5FD"/>' },
      ust_sovalye: { ana: '#CBD5E1', kenar: '#334155', kol: '#94A3B8', detay: '#38BDF8', omuz: '<path d="M27 86C27 77 39 76 42 84L37 91Z" fill="#E2E8F0" stroke="#334155" stroke-width="2"/><path d="M95 86C95 77 83 76 80 84L85 91Z" fill="#E2E8F0" stroke="#334155" stroke-width="2"/>', simge: '<path d="M53 88H69V99L61 106L53 99Z" fill="#2563EB" stroke="#1E3A8A" stroke-width="1.8"/><polygon points="61,90.5 62.6,94.2 66.6,94.6 63.6,97.2 64.5,101.2 61,99.1 57.5,101.2 58.4,97.2 55.4,94.6 59.4,94.2" fill="#FDE047"/>' },
      ust_savasci: { ana: '#991B1B', kenar: '#450A0A', kol: '#B91C1C', detay: '#FACC15', omuz: '<path d="M24 85C24 75 39 73 43 83L37 92Z" fill="#F59E0B" stroke="#78350F" stroke-width="2.2"/><path d="M98 85C98 75 83 73 79 83L85 92Z" fill="#F59E0B" stroke="#78350F" stroke-width="2.2"/>', simge: '<path d="M48 86H74L70 105H52Z" fill="#F59E0B" stroke="#78350F" stroke-width="1.8"/><circle cx="61" cy="95" r="4.5" fill="#FEF08A" stroke="#92400E" stroke-width="1.4"/>' },
      ust_kahraman: { ana: '#2563EB', kenar: '#1E3A8A', kol: '#1D4ED8', detay: '#FACC15', omuz: '', simge: '<polygon points="61,88 63.5,93.5 69.5,94.2 65,98.2 66.2,104 61,101 55.8,104 57,98.2 52.5,94.2 58.5,93.5" fill="#FFD43B" stroke="#B45309" stroke-width="1.5"/>' },
      ust_ejder: { ana: '#6D28D9', kenar: '#3B0764', kol: '#7C3AED', detay: '#FACC15', omuz: '<path d="M24 84L38 76L42 86L32 92Z" fill="#FACC15" stroke="#78350F" stroke-width="2"/><path d="M98 84L84 76L80 86L90 92Z" fill="#FACC15" stroke="#78350F" stroke-width="2"/>', simge: '<path d="M51 90L61 104L71 90Z" fill="#FACC15" stroke="#B45309" stroke-width="1.6"/><circle cx="61" cy="95" r="3" fill="#EC4899"/>' }
    }[id] || { ana: '#4B5563', kenar: '#2B313C', kol: '#46505E', detay: '#B4BFCF', omuz: '', simge: '' };

    return `
      <g>
        <path d="M29 83C24 76 27 65 36 65H84C91 65 94 75 89 83Z" fill="${stil.ana}" stroke="${stil.kenar}" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M33 85C35 77 45 74 61 74C77 74 86 78 89 87L91 108C91 112 86 114 80 114H41C35 114 31 111 31 107L33 85Z" fill="${stil.ana}" stroke="${stil.kenar}" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M35 85C25 90 22 103 27 110C31 114 39 112 42 106L44 92" fill="${stil.kol}" stroke="${stil.kenar}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M87 85C97 90 100 103 95 110C91 114 83 112 80 106L78 92" fill="${stil.kol}" stroke="${stil.kenar}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        ${stil.omuz}
        <path d="M52 77L61 84L70 77Z" fill="#FFFFFF" stroke="${stil.kenar}" stroke-width="1.8"/>
        <line x1="61" y1="84" x2="61" y2="113" stroke="${stil.detay}" stroke-width="2.4" stroke-dasharray="3 2"/>
        ${stil.simge}
      </g>`;
  }

  /* ========================================================================
     5) KOLLUK / ELDİVEN KATMANI (10 Set)
     ======================================================================== */
  function kollukSvg(id) {
    if (id === 'kolluk_klasik') {
      return `
        <g>
          <circle cx="29" cy="111" r="6.5" fill="#FFF0DC" stroke="#5C3419" stroke-width="2.3"/>
          <circle cx="93" cy="111" r="6.5" fill="#FFF0DC" stroke="#5C3419" stroke-width="2.3"/>
        </g>`;
    }
    const stil = {
      kolluk_kasif: { f: '#84CC16', s: '#3F6212', bant: '#FACC15' },
      kolluk_millitakim: { f: '#FFF0DC', s: '#991B1B', bant: '#DC2626' },
      kolluk_korsan: { f: '#FFF0DC', s: '#78350F', bant: '#FACC15' },
      kolluk_uzay: { f: '#38BDF8', s: '#0369A1', bant: '#FFFFFF' },
      kolluk_buyucu: { f: '#6366F1', s: '#1E1B4B', bant: '#FDE047' },
      kolluk_sovalye: { f: '#CBD5E1', s: '#334155', bant: '#38BDF8' },
      kolluk_savasci: { f: '#F59E0B', s: '#78350F', bant: '#DC2626' },
      kolluk_kahraman: { f: '#EF4444', s: '#991B1B', bant: '#FACC15' },
      kolluk_ejder: { f: '#F59E0B', s: '#92400E', bant: '#A855F7' }
    }[id] || { f: '#FFF0DC', s: '#5C3419', bant: '#94A3B8' };

    return `
      <g>
        <rect x="23" y="102" width="14" height="6" rx="3" fill="${stil.bant}" stroke="${stil.s}" stroke-width="1.8"/>
        <circle cx="29" cy="111" r="6.5" fill="${stil.f}" stroke="${stil.s}" stroke-width="2.2"/>
        <rect x="85" y="102" width="14" height="6" rx="3" fill="${stil.bant}" stroke="${stil.s}" stroke-width="1.8"/>
        <circle cx="93" cy="111" r="6.5" fill="${stil.f}" stroke="${stil.s}" stroke-width="2.2"/>
      </g>`;
  }

  /* ========================================================================
     6) EL AKSESUARI (10 Set — Çocuk dostu, kesici/silah yok!)
     ======================================================================== */
  function aksesuarSvg(id) {
    if (id === 'aksesuar_klasik') {
      return ''; // Normal başlangıç halinde eli boştur!
    }
    if (id === 'aksesuar_buyutec') {
      return `
        <g>
          <line x1="94" y1="110" x2="105" y2="82" stroke="#B45309" stroke-width="4.5" stroke-linecap="round"/>
          <circle cx="108" cy="70" r="11" fill="rgba(186,230,253,0.75)" stroke="#F59E0B" stroke-width="3.6"/>
          <path d="M103 65C105 63 108 63 111 65" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
        </g>`;
    }
    if (id === 'aksesuar_millitakim') {
      return `
        <g>
          <circle cx="105" cy="108" r="11.5" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.2"/>
          <polygon points="105,101 109.5,104.5 108,110 102,110 100.5,104.5" fill="#DC2626"/>
          <circle cx="105" cy="97" r="2.2" fill="#1E293B"/>
          <circle cx="115" cy="106" r="2.2" fill="#1E293B"/>
          <circle cx="95" cy="106" r="2.2" fill="#1E293B"/>
        </g>`;
    }
    if (id === 'aksesuar_korsan') {
      return `
        <g>
          <rect x="95" y="74" width="12" height="34" rx="4" transform="rotate(18 101 91)" fill="#D97706" stroke="#78350F" stroke-width="2.2"/>
          <rect x="99" y="64" width="10" height="16" rx="3" transform="rotate(18 104 72)" fill="#FACC15" stroke="#78350F" stroke-width="2"/>
          <ellipse cx="108" cy="64" rx="6" ry="3.2" transform="rotate(18 108 64)" fill="#BAE6FD" stroke="#78350F" stroke-width="1.6"/>
        </g>`;
    }
    if (id === 'aksesuar_fener') {
      return `
        <g>
          <polygon points="106,66 95,46 118,46" fill="#FEF08A" opacity="0.65"/>
          <rect x="97" y="80" width="10" height="28" rx="4" transform="rotate(14 102 94)" fill="#0284C7" stroke="#0C4A6E" stroke-width="2.2"/>
          <ellipse cx="106" cy="75" rx="7.5" ry="4.5" transform="rotate(14 106 75)" fill="#FACC15" stroke="#B45309" stroke-width="2"/>
        </g>`;
    }
    if (id === 'aksesuar_buyucu') {
      return `
        <g>
          <line x1="94" y1="114" x2="107" y2="66" stroke="#4338CA" stroke-width="4.2" stroke-linecap="round"/>
          <circle cx="108" cy="62" r="9.5" fill="#C4B5FD" stroke="#4338CA" stroke-width="2.2"/>
          <path d="M108 55A6.5 6.5 0 1 0 113 66A4.8 4.8 0 1 1 108 55Z" fill="#FEF08A"/>
        </g>`;
    }
    if (id === 'aksesuar_sovalye') {
      return `
        <g>
          <path d="M93 84H117V104C117 113 105 121 105 121C105 121 93 113 93 104Z" fill="#2563EB" stroke="#CBD5E1" stroke-width="3.2" stroke-linejoin="round"/>
          <polygon points="105,91 107.2,96.2 112.5,97 108.5,100.8 109.5,106 105,103.2 100.5,106 101.5,100.8 97.5,97 102.8,96.2" fill="#FDE047"/>
        </g>`;
    }
    if (id === 'aksesuar_savasci') {
      return `
        <g>
          <line x1="95" y1="118" x2="106" y2="54" stroke="#B45309" stroke-width="4.2" stroke-linecap="round"/>
          <path d="M106 56H122L116 68L122 80H102Z" fill="#DC2626" stroke="#FACC15" stroke-width="2.2" stroke-linejoin="round"/>
          <polygon points="110,60 115,67 111,67 114,75 106,67 110,67" fill="#FEF08A"/>
        </g>`;
    }
    if (id === 'aksesuar_ruzgargulu') {
      return `
        <g>
          <line x1="94" y1="112" x2="106" y2="70" stroke="#475569" stroke-width="3.6" stroke-linecap="round"/>
          <path d="M106 70L96 58L108 58Z" fill="#EF4444"/>
          <path d="M106 70L118 60L118 72Z" fill="#3B82F6"/>
          <path d="M106 70L116 82L104 82Z" fill="#22C55E"/>
          <path d="M106 70L94 80L94 68Z" fill="#FACC15"/>
          <circle cx="106" cy="70" r="3.2" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.5"/>
        </g>`;
    }
    if (id === 'aksesuar_asa') {
      return `
        <g>
          <line x1="94" y1="112" x2="107" y2="66" stroke="#7C3AED" stroke-width="4.4" stroke-linecap="round"/>
          <polygon points="107,50 110.8,59 120,60 113,66.5 114.8,76 107,71 99.2,76 101,66.5 94,60 103.2,59" fill="#FFD43B" stroke="#B45309" stroke-width="1.8" stroke-linejoin="round"/>
          <circle cx="107" cy="64" r="3" fill="#EC4899"/>
        </g>`;
    }
    return '';
  }

  /* ========================================================================
     7) BAŞLIK / ŞAPKA / MİĞFER KATMANI (10 Set)
     ======================================================================== */
  function baslikSvg(id) {
    if (id === 'baslik_kasif') {
      return `
        <g>
          <ellipse cx="61" cy="27" rx="35" ry="7" fill="#D4A373" stroke="#7F4F24" stroke-width="2.4"/>
          <path d="M38 25C40 10 82 10 84 25Z" fill="#E6BE8A" stroke="#7F4F24" stroke-width="2.4"/>
          <rect x="38" y="21" width="46" height="5" fill="#22A559"/>
        </g>`;
    }
    if (id === 'baslik_millitakim') {
      return `
        <g>
          <path d="M33 34Q61 25 89 34L86 43Q61 35 36 43Z" fill="#DC2626" stroke="#881337" stroke-width="2.2" stroke-linejoin="round"/>
          <circle cx="58" cy="35" r="3.4" fill="#FFFFFF"/>
          <circle cx="59.4" cy="35" r="2.6" fill="#DC2626"/>
          <polygon points="65.2,32.7 65.9,34.2 67.5,34.4 66.3,35.4 66.6,37 65.2,36.1 63.8,37 64.1,35.4 62.9,34.4 64.5,34.2" fill="#FFFFFF"/>
        </g>`;
    }
    if (id === 'baslik_korsan') {
      return `
        <g>
          <path d="M24 30Q61 20 98 30Q88 11 61 9Q34 11 24 30Z" fill="#1E293B" stroke="#0F172A" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M31 28Q61 22 91 28" stroke="#FACC15" stroke-width="3" fill="none" stroke-linecap="round"/>
          <polygon points="61,13 63,18 68,18.5 64,21.5 65,26 61,23.5 57,26 58,21.5 54,18.5 59,18" fill="#FACC15"/>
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
    if (id === 'baslik_buyucu') {
      return `
        <g>
          <path d="M32 30C33 11 46 6 61 6C76 6 89 11 90 30Z" fill="#312E81" stroke="#1E1B4B" stroke-width="2.4" stroke-linejoin="round"/>
          <rect x="31" y="25" width="60" height="6.5" rx="3.2" fill="#FACC15" stroke="#92400E" stroke-width="1.8"/>
          <path d="M58 11A6 6 0 1 0 62 21.5A4.6 4.6 0 1 1 58 11Z" fill="#FEF08A"/>
          <polygon points="68,12.5 69.2,15.2 72,15.5 69.8,17.3 70.5,20 68,18.5 65.5,20 66.2,17.3 64,15.5 66.8,15.2" fill="#FEF08A"/>
        </g>`;
    }
    if (id === 'baslik_sovalye') {
      return `
        <g>
          <path d="M55 15C56 4 72 3 76 14C70 11 62 12 55 15Z" fill="#2563EB" stroke="#1E3A8A" stroke-width="2" stroke-linejoin="round"/>
          <path d="M31 44C30 22 44 12 61 12C78 12 92 22 91 44L84 37Q61 28 38 37Z" fill="#CBD5E1" stroke="#334155" stroke-width="2.6" stroke-linejoin="round"/>
          <line x1="61" y1="13" x2="61" y2="33" stroke="#64748B" stroke-width="2.4"/>
          <circle cx="61" cy="27" r="3" fill="#38BDF8"/>
        </g>`;
    }
    if (id === 'baslik_savasci') {
      return `
        <g>
          <path d="M33 34L22 14L41 24Z" fill="#FEF08A" stroke="#92400E" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M89 34L100 14L81 24Z" fill="#FEF08A" stroke="#92400E" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M32 42C32 21 45 12 61 12C77 12 90 21 90 42L83 35Q61 27 39 35Z" fill="#F59E0B" stroke="#78350F" stroke-width="2.6" stroke-linejoin="round"/>
          <circle cx="61" cy="24" r="4.5" fill="#DC2626" stroke="#FEF08A" stroke-width="1.6"/>
        </g>`;
    }
    if (id === 'baslik_kahraman') {
      return `
        <g>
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
    if (id === 'baslik_kasif') return `<ellipse cx="32" cy="15" rx="20" ry="4" fill="#D4A373" stroke="#7F4F24" stroke-width="1.6"/><path d="M19 14C21 6 43 6 45 14Z" fill="#E6BE8A" stroke="#7F4F24" stroke-width="1.6"/>`;
    if (id === 'baslik_millitakim') return `<path d="M15 18Q32 13 49 18L47 23Q32 19 17 23Z" fill="#DC2626"/><circle cx="32" cy="18" r="2.5" fill="#FFFFFF"/>`;
    if (id === 'baslik_korsan') return `<path d="M12 16Q32 10 52 16Q46 6 32 5Q18 6 12 16Z" fill="#1E293B"/><circle cx="32" cy="11" r="2.2" fill="#FACC15"/>`;
    if (id === 'baslik_astronot') return `<circle cx="32" cy="32" r="28" fill="rgba(165, 232, 255, 0.2)" stroke="#38BDF8" stroke-width="2.4"/>`;
    if (id === 'baslik_buyucu') return `<path d="M16 17C17 7 24 4 32 4C40 4 47 7 48 17Z" fill="#312E81"/><rect x="15" y="14" width="34" height="3.6" rx="1.8" fill="#FACC15"/><circle cx="32" cy="10" r="2.2" fill="#FEF08A"/>`;
    if (id === 'baslik_sovalye') return `<path d="M16 22C16 11 23 6 32 6C41 6 48 11 48 22L44 18Q32 14 20 18Z" fill="#CBD5E1" stroke="#334155" stroke-width="1.6"/>`;
    if (id === 'baslik_savasci') return `<path d="M16 22C16 11 23 6 32 6C41 6 48 11 48 22L44 18Q32 14 20 18Z" fill="#F59E0B" stroke="#78350F" stroke-width="1.6"/><circle cx="32" cy="13" r="2.6" fill="#DC2626"/>`;
    if (id === 'baslik_kahraman') return `<path d="M16 17Q32 13 48 17L45 22Q32 19 19 22Z" fill="#E63946"/><circle cx="32" cy="16" r="3" fill="#FFD43B"/>`;
    if (id === 'baslik_ejder') return `<path d="M19 15L22 5L29 10L32 3L35 10L42 5L45 15Z" fill="#FFD43B" stroke="#9C6500" stroke-width="1.7" stroke-linejoin="round"/>`;
    return '';
  }

  const TAM_SET_HARITA = {
    kasif: ['baslik_kasif', 'ust_kasif', 'pantolon_kasif', 'kolluk_kasif', 'ayakkabi_kasif', 'aksesuar_buyutec'],
    millitakim: ['baslik_millitakim', 'ust_millitakim', 'pantolon_millitakim', 'kolluk_millitakim', 'ayakkabi_millitakim', 'aksesuar_millitakim'],
    korsan: ['baslik_korsan', 'ust_korsan', 'pantolon_korsan', 'kolluk_korsan', 'ayakkabi_korsan', 'aksesuar_korsan'],
    astronot: ['baslik_astronot', 'ust_uzay', 'pantolon_uzay', 'kolluk_uzay', 'ayakkabi_uzay', 'aksesuar_fener'],
    buyucu: ['baslik_buyucu', 'ust_buyucu', 'pantolon_buyucu', 'kolluk_buyucu', 'ayakkabi_buyucu', 'aksesuar_buyucu'],
    sovalye: ['baslik_sovalye', 'ust_sovalye', 'pantolon_sovalye', 'kolluk_sovalye', 'ayakkabi_sovalye', 'aksesuar_sovalye'],
    savasci: ['baslik_savasci', 'ust_savasci', 'pantolon_savasci', 'kolluk_savasci', 'ayakkabi_savasci', 'aksesuar_savasci'],
    kahraman: ['baslik_kahraman', 'ust_kahraman', 'pantolon_kahraman', 'kolluk_kahraman', 'ayakkabi_kahraman', 'aksesuar_ruzgargulu'],
    ejder: ['baslik_ejder', 'ust_ejder', 'pantolon_ejder', 'kolluk_ejder', 'ayakkabi_ejder', 'aksesuar_asa']
  };

  function tamSetIdBul(eq) {
    const g = (eq && eq.giyilen) || VARSAYILAN_GIYILEN;
    const giy = [g.baslik, g.ust, g.pantolon, g.kolluk, g.ayakkabi, g.aksesuar];
    const anahtarlar = Object.keys(TAM_SET_HARITA);
    for (let i = 0; i < anahtarlar.length; i++) {
      const k = anahtarlar[i];
      const beklenen = TAM_SET_HARITA[k];
      if (beklenen.every((id, idx) => giy[idx] === id)) return k;
    }
    return null;
  }

  function tamSetEfektSvg(setId) {
    if (!setId) return '';
    if (setId === 'astronot') {
      return `
        <g class="halp-tamset-efekt" data-set-efekt="astronot">
          <ellipse cx="62" cy="68" rx="52" ry="18" fill="none" stroke="#38BDF8" stroke-width="1.6" stroke-dasharray="5 5" opacity="0.65" transform="rotate(-14 62 68)"/>
          <g>
            <animateTransform attributeName="transform" type="rotate" from="0 62 68" to="360 62 68" dur="7s" repeatCount="indefinite"/>
            <circle cx="14" cy="64" r="5.5" fill="#FACC15" stroke="#B45309" stroke-width="1.3"/>
            <ellipse cx="14" cy="64" rx="9.5" ry="2.6" fill="none" stroke="#FEF08A" stroke-width="1.4" transform="rotate(-18 14 64)"/>
            <circle cx="110" cy="72" r="3.6" fill="#38BDF8"/>
            <circle cx="102" cy="34" r="2.4" fill="#FFFFFF"/>
          </g>
        </g>`;
    }
    if (setId === 'millitakim') {
      return `
        <g class="halp-tamset-efekt" data-set-efekt="millitakim">
          <g opacity="0.92">
            <animateTransform attributeName="transform" type="translate" values="0,0; 0,-5; 0,0" dur="2.6s" repeatCount="indefinite"/>
            <circle cx="16" cy="40" r="6.5" fill="#DC2626" opacity="0.9"/>
            <circle cx="17.8" cy="40" r="4.8" fill="#FFFDF7"/>
            <polygon points="24,37 25,39.2 27.4,39.4 25.5,40.9 26.1,43.2 24,41.9 21.9,43.2 22.5,40.9 20.6,39.4 23,39.2" fill="#DC2626"/>
          </g>
          <g opacity="0.9">
            <animateTransform attributeName="transform" type="translate" values="0,0; 0,-6; 0,0" dur="3.1s" repeatCount="indefinite"/>
            <polygon points="108,34 110,38.5 115,39 111.2,42 112.4,47 108,44.2 103.6,47 104.8,42 101,39 106,38.5" fill="#EF4444" stroke="#FFFFFF" stroke-width="1.2"/>
            <circle cx="112" cy="94" r="3.4" fill="#EF4444"/>
            <circle cx="15" cy="96" r="3" fill="#FFFFFF" stroke="#DC2626" stroke-width="1.2"/>
          </g>
        </g>`;
    }
    if (setId === 'ejder') {
      return `
        <g class="halp-tamset-efekt" data-set-efekt="ejder">
          <path d="M16 118Q12 106 20 98Q24 108 18 118Z" fill="#F97316" opacity="0.88">
            <animate attributeName="opacity" values="0.3;0.95;0.3" dur="1.6s" repeatCount="indefinite"/>
            <animateTransform attributeName="transform" type="translate" values="0,4; 0,-12; 0,4" dur="1.6s" repeatCount="indefinite"/>
          </path>
          <path d="M108 114Q114 102 105 94Q101 104 108 114Z" fill="#FACC15" opacity="0.9">
            <animate attributeName="opacity" values="0.9;0.3;0.9" dur="1.9s" repeatCount="indefinite"/>
            <animateTransform attributeName="transform" type="translate" values="0,2; 0,-14; 0,2" dur="1.9s" repeatCount="indefinite"/>
          </path>
          <circle cx="22" cy="44" r="3.2" fill="#FDE047">
            <animate attributeName="cy" values="56;32;56" dur="2.2s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.2;1;0.2" dur="2.2s" repeatCount="indefinite"/>
          </circle>
          <circle cx="106" cy="48" r="2.8" fill="#FB923C">
            <animate attributeName="cy" values="62;34;62" dur="2.5s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.2;1;0.2" dur="2.5s" repeatCount="indefinite"/>
          </circle>
        </g>`;
    }
    if (setId === 'buyucu') {
      return `
        <g class="halp-tamset-efekt" data-set-efekt="buyucu">
          <g>
            <animateTransform attributeName="transform" type="rotate" from="0 62 66" to="-360 62 66" dur="8s" repeatCount="indefinite"/>
            <polygon points="15,52 17,57 22,58 18,61 19,66 15,63 11,66 12,61 8,58 13,57" fill="#C084FC" stroke="#FFFFFF" stroke-width="1"/>
            <polygon points="110,60 112,64 116,65 113,68 114,72 110,70 106,72 107,68 104,65 108,64" fill="#FDE047"/>
            <circle cx="62" cy="14" r="3" fill="#A855F7"/>
          </g>
        </g>`;
    }
    if (setId === 'sovalye') {
      return `
        <g class="halp-tamset-efekt" data-set-efekt="sovalye">
          <path d="M18 38L20 44L26 46L20 48L18 54L16 48L10 46L16 44Z" fill="#E0F2FE" stroke="#38BDF8" stroke-width="1">
            <animate attributeName="opacity" values="0.35;1;0.35" dur="1.8s" repeatCount="indefinite"/>
          </path>
          <path d="M108 42L110 47L115 49L110 51L108 56L106 51L101 49L106 47Z" fill="#FFFFFF" stroke="#60A5FA" stroke-width="1">
            <animate attributeName="opacity" values="1;0.35;1" dur="2.1s" repeatCount="indefinite"/>
          </path>
        </g>`;
    }
    if (setId === 'savasci') {
      return `
        <g class="halp-tamset-efekt" data-set-efekt="savasci">
          <path d="M16 44L19 51L26 54L19 57L16 64L13 57L6 54L13 51Z" fill="#FACC15" stroke="#B45309" stroke-width="1">
            <animate attributeName="opacity" values="0.4;1;0.4" dur="1.7s" repeatCount="indefinite"/>
          </path>
          <path d="M110 38L112 44L118 46L112 48L110 54L108 48L102 46L108 44Z" fill="#FEF08A" stroke="#D97706" stroke-width="1">
            <animate attributeName="opacity" values="1;0.4;1" dur="2s" repeatCount="indefinite"/>
          </path>
        </g>`;
    }
    if (setId === 'kahraman') {
      return `
        <g class="halp-tamset-efekt" data-set-efekt="kahraman">
          <path d="M19 36L12 48H18L14 59L25 46H19Z" fill="#FACC15" stroke="#EA580C" stroke-width="1.2" stroke-linejoin="round">
            <animate attributeName="opacity" values="0.35;1;0.35" dur="1.4s" repeatCount="indefinite"/>
          </path>
          <path d="M108 38L102 49H108L104 59L114 47H108Z" fill="#38BDF8" stroke="#0284C7" stroke-width="1.2" stroke-linejoin="round">
            <animate attributeName="opacity" values="1;0.35;1" dur="1.6s" repeatCount="indefinite"/>
          </path>
        </g>`;
    }
    if (setId === 'korsan') {
      return `
        <g class="halp-tamset-efekt" data-set-efekt="korsan">
          <circle cx="16" cy="52" r="4.5" fill="none" stroke="#38BDF8" stroke-width="1.8">
            <animate attributeName="cy" values="66;38;66" dur="2.8s" repeatCount="indefinite"/>
          </circle>
          <circle cx="110" cy="48" r="3.5" fill="#7DD3FC" opacity="0.8">
            <animate attributeName="cy" values="62;34;62" dur="2.4s" repeatCount="indefinite"/>
          </circle>
        </g>`;
    }
    if (setId === 'kasif') {
      return `
        <g class="halp-tamset-efekt" data-set-efekt="kasif">
          <path d="M16 46Q24 38 26 48Q18 54 16 46Z" fill="#22C55E" stroke="#15803D" stroke-width="1.2">
            <animateTransform attributeName="transform" type="translate" values="0,0; 3,-7; 0,0" dur="2.7s" repeatCount="indefinite"/>
          </path>
          <path d="M108 50Q116 42 118 52Q110 58 108 50Z" fill="#4ADE80" stroke="#15803D" stroke-width="1.2">
            <animateTransform attributeName="transform" type="translate" values="0,0; -3,-6; 0,0" dur="3s" repeatCount="indefinite"/>
          </path>
        </g>`;
    }
    return '';
  }

  function halpTamSvg(ifade, ozelDurum) {
    const mod = ifade || 'mutlu';
    const eq = ekipmanOku(ozelDurum);
    const g = eq.giyilen || VARSAYILAN_GIYILEN;
    const parlama = toplamParlamaBilgisi(eq);
    const tamSetId = tamSetIdBul(eq);

    const sBas = parcaSeviye(eq, g.baslik);
    const sUst = parcaSeviye(eq, g.ust);
    const sPan = parcaSeviye(eq, g.pantolon);
    const sKol = parcaSeviye(eq, g.kolluk);
    const sAya = parcaSeviye(eq, g.ayakkabi);
    const sAks = parcaSeviye(eq, g.aksesuar);

    const agiz = mod === 'sevinc'
      ? `<path d="M55 71Q58.5 76 62 71.5Q65.5 76 69 71" stroke="#5C3419" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`
      : (mod === 'merakli'
        ? `<ellipse cx="62" cy="73.5" rx="3.2" ry="3.6" fill="#E87A7A" stroke="#5C3419" stroke-width="2.1"/>`
        : `<path d="M56 71.5Q59 75.2 62 72Q65 75.2 68 71.5" stroke="#5C3419" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`);

    return `<svg viewBox="0 0 128 144" fill="none" aria-hidden="true">
      <!-- Yumuşak gölge -->
      <ellipse cx="62" cy="136" rx="30" ry="6" fill="rgba(43,48,68,0.14)"/>

      <!-- Kıyafet parlaklık yansıması (yalnızca özel parlatılmış kıyafetlerde) -->
      ${arkaIsiltiHalesi(parlama)}

      <!-- Üst Arka (Pelerin / Kanat) -->
      ${parcaSarmala('ust', ustArkaSvg(g.ust), sUst)}

      <!-- Pantolon -->
      ${parcaSarmala('pantolon', pantolonSvg(g.pantolon), sPan)}

      <!-- Ayakkabı -->
      ${parcaSarmala('ayakkabi', ayakkabiSvg(g.ayakkabi), sAya)}

      <!-- Üst Gövde & Kollar -->
      ${parcaSarmala('ust', ustGovdeSvg(g.ust), sUst)}

      <!-- Kolluk / Eldiven -->
      ${parcaSarmala('kolluk', kollukSvg(g.kolluk), sKol)}

      <!-- El Aksesuarı -->
      ${parcaSarmala('aksesuar', aksesuarSvg(g.aksesuar), sAks)}

      <!-- Kulaklar (Logo Halp ile birebir sıcak krem ten & koyu kahve çizgi) -->
      <circle cx="33" cy="60" r="6.4" fill="#FFF0DC" stroke="#5C3419" stroke-width="2.6"/>
      <path d="M31 58.5C32.5 58 34 59.5 33 61.5" stroke="#D99B78" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="91" cy="60" r="6.4" fill="#FFF0DC" stroke="#5C3419" stroke-width="2.6"/>
      <path d="M93 58.5C91.5 58 90 59.5 91 61.5" stroke="#D99B78" stroke-width="1.8" stroke-linecap="round"/>

      <!-- Baş / Yüz (Logo Halp) -->
      <ellipse cx="62" cy="57.5" rx="28.5" ry="26.5" fill="#FFF0DC" stroke="#5C3419" stroke-width="2.8"/>

      <!-- Saç (Logo Halp: Parlak Altın-Sarı Kabarık Kahkül + Sağ Üst Perçem + Parıltı) -->
      <path d="M33.5 55C30 43 32 29 44 22C53 17 68 16 79 19L84 16C84 21 86 24 89 31C92 39 92 47 90 54C87 46 84 40 78 39C74 44 68 45 63 41C58 46 51 46 47 42C42 46 37 47 35 45C34 48 34 52 33.5 55Z" fill="#FBC93D" stroke="#6B421A" stroke-width="2.7" stroke-linejoin="round"/>
      <!-- Saç üst parlak sarı yansımalar -->
      <ellipse cx="52" cy="27" rx="7" ry="3.2" transform="rotate(-14 52 27)" fill="#FEF08A" opacity="0.88"/>
      <ellipse cx="69" cy="24.5" rx="5.5" ry="2.6" transform="rotate(-8 69 24.5)" fill="#FEF08A" opacity="0.82"/>

      <!-- Kaşlar (Yumuşak kahverengi) -->
      <path d="M47.5 48.5Q52 46.5 56.5 48.5" stroke="#854D1E" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M67.5 48.5Q72 46.5 76.5 48.5" stroke="#854D1E" stroke-width="2.4" stroke-linecap="round"/>

      <!-- Büyük Parlak Koyu Kahverengi Logo Gözleri -->
      <circle cx="51.5" cy="58.5" r="6.4" fill="#3B2214"/>
      <ellipse cx="52" cy="61.5" rx="3.8" ry="2.2" fill="#6E3F22"/>
      <circle cx="49.5" cy="56.2" r="2.3" fill="#FFFFFF"/>
      <circle cx="54.2" cy="61" r="1.1" fill="#FFFFFF"/>

      <circle cx="72.5" cy="58.5" r="6.4" fill="#3B2214"/>
      <ellipse cx="73" cy="61.5" rx="3.8" ry="2.2" fill="#6E3F22"/>
      <circle cx="70.5" cy="56.2" r="2.3" fill="#FFFFFF"/>
      <circle cx="75.2" cy="61" r="1.1" fill="#FFFFFF"/>

      <!-- Pembe Yanaklar & Minik Pembe Burun & Sevimli w Gülüşü -->
      <ellipse cx="42.5" cy="66.5" rx="5" ry="2.8" fill="#F9A89B" opacity="0.72"/>
      <ellipse cx="81.5" cy="66.5" rx="5" ry="2.8" fill="#F9A89B" opacity="0.72"/>
      <circle cx="62" cy="65" r="1.8" fill="#E08E80"/>
      ${agiz}

      <!-- Başlık / Şapka / Miğfer -->
      ${parcaSarmala('baslik', baslikSvg(g.baslik), sBas)}

      <!-- Yükselen Parlama Kıvılcımları (yalnızca özel parlatılmış kıyafetlerde) -->
      ${kiyafetIsikDalgaOn(parlama)}

      <!-- 6/6 Tam Set Özel Hareketli Efekti (Normal kıyafette 0 efekt!) -->
      ${tamSetEfektSvg(tamSetId)}
    </svg>`;
  }

  function halpYuzSvg(ifade, ozelDurum) {
    const mod = ifade || 'mutlu';
    const eq = ekipmanOku(ozelDurum);
    const g = eq.giyilen || VARSAYILAN_GIYILEN;
    const sBas = parcaSeviye(eq, g.baslik);
    const agiz = mod === 'sevinc'
      ? `<path d="M26 44Q29 48.2 32 44.6Q35 48.2 38 44" stroke="#5C3419" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`
      : (mod === 'merakli'
        ? `<circle cx="32" cy="46" r="2.5" fill="#E87A7A" stroke="#5C3419" stroke-width="1.6"/>`
        : `<path d="M27 44.5Q29.5 47.6 32 45Q34.5 47.6 37 44.5" stroke="#5C3419" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`);

    return `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="34.5" r="23.5" fill="#FFF0DC" stroke="#5C3419" stroke-width="2.5"/>
      <path d="M9 32C7 22 9 11 19 7C27 4 38 4 46 7L50 5C50 9 52 12 54 17C56 23 56 28 54.5 33C52 26 49 22 44 21C41 25 36 26 32 23C28 27 23 27 20 24C16 27 12 27 10.5 26C10 28 9.5 30 9 32Z" fill="#FBC93D" stroke="#6B421A" stroke-width="2.2" stroke-linejoin="round"/>
      <ellipse cx="24" cy="12" rx="5.5" ry="2.4" transform="rotate(-12 24 12)" fill="#FEF08A" opacity="0.85"/>
      <ellipse cx="38" cy="10.5" rx="4.2" ry="2" fill="#FEF08A" opacity="0.8"/>
      <circle cx="23.5" cy="34" r="5" fill="#3B2214"/>
      <ellipse cx="24" cy="36.2" rx="3" ry="1.7" fill="#6E3F22"/>
      <circle cx="22" cy="32.2" r="1.8" fill="#FFFFFF"/>
      <circle cx="25.6" cy="35.8" r="0.9" fill="#FFFFFF"/>
      <circle cx="40.5" cy="34" r="5" fill="#3B2214"/>
      <ellipse cx="41" cy="36.2" rx="3" ry="1.7" fill="#6E3F22"/>
      <circle cx="39" cy="32.2" r="1.8" fill="#FFFFFF"/>
      <circle cx="42.6" cy="35.8" r="0.9" fill="#FFFFFF"/>
      <ellipse cx="16.5" cy="40.5" rx="4" ry="2.2" fill="#F9A89B" opacity="0.72"/>
      <ellipse cx="47.5" cy="40.5" rx="4" ry="2.2" fill="#F9A89B" opacity="0.72"/>
      <circle cx="32" cy="39.5" r="1.4" fill="#E08E80"/>
      ${agiz}
      ${parcaSarmala('baslik', yuzBaslikSvg(g.baslik), sBas)}
    </svg>`;
  }

  global.CocukHalp = {
    ad: 'Halp',
    tamSvg: halpTamSvg,
    yuzSvg: halpYuzSvg,
    aktifKostum: aktifKostumGetir,
    ekipmanOku,
    tamSetId: (ozelDurum) => tamSetIdBul(ekipmanOku(ozelDurum)),
    parlamaBilgisi: () => toplamParlamaBilgisi(ekipmanOku()),
    rebirthBilgisi: () => {
      const b = toplamParlamaBilgisi(ekipmanOku());
      return { maxReb: b.maxIsilti, topReb: b.topIsilti, rebParca: b.isiltiParca };
    }
  };
})(window);
