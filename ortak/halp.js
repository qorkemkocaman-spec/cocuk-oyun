/* ==========================================================================
   Çocuk Oyun — Resmi Maskot: HALP (ortak/halp.js)
   Hakan Alp'in sevimli animasyon çiziminden esinlenen, sarı-altın saçlı,
   kapüşonlu geometrik montlu, %100 kod içi vektörel (SVG) oyun karakterimiz.
   ========================================================================== */
(function (global) {
  'use strict';

  const KOSTUM_KEY = 'cocuk_oyun_halp_kostum_v1';

  function aktifKostumGetir(ozelId) {
    if (ozelId) return ozelId;
    try {
      const ham = localStorage.getItem(KOSTUM_KEY);
      if (ham) {
        const veri = JSON.parse(ham);
        if (veri && veri.aktif) return veri.aktif;
      }
    } catch (_) {}
    return 'klasik';
  }

  function tamKostumArka(k) {
    if (k === 'pelerin') {
      return `
        <path d="M32 76C16 86 11 106 16 122C28 126 42 122 50 116L84 118C96 122 106 120 107 108C105 94 96 82 86 76Z" fill="#E63946" stroke="#8C1722" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M26 88C20 98 20 110 24 117" stroke="#FF7B85" stroke-width="2.4" stroke-linecap="round" opacity="0.65"/>
      `;
    }
    if (k === 'kanat') {
      return `
        <g>
          <path d="M34 86C14 68 6 76 10 92C13 102 22 106 32 104Z" fill="#FF9F1C" stroke="#8F4B00" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M32 95C16 92 12 102 18 112C24 118 32 114 36 108Z" fill="#FFD166" stroke="#8F4B00" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M86 86C106 68 114 76 110 92C107 102 98 106 88 104Z" fill="#FF9F1C" stroke="#8F4B00" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M88 95C104 92 108 102 102 112C96 118 88 114 84 108Z" fill="#FFD166" stroke="#8F4B00" stroke-width="2.2" stroke-linejoin="round"/>
        </g>
      `;
    }
    if (k === 'ejderha') {
      return `
        <g>
          <path d="M35 84L8 64L16 88L8 102L34 104Z" fill="#22A559" stroke="#14532D" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M85 84L112 64L104 88L112 102L86 104Z" fill="#22A559" stroke="#14532D" stroke-width="2.4" stroke-linejoin="round"/>
        </g>
      `;
    }
    if (k === 'tavsan') {
      return `
        <g>
          <ellipse cx="45" cy="14" rx="7" ry="18" transform="rotate(-12 45 14)" fill="#FFFFFF" stroke="#64748B" stroke-width="2.4"/>
          <ellipse cx="45" cy="15" rx="3.2" ry="11" transform="rotate(-12 45 15)" fill="#FDA4AF"/>
          <ellipse cx="77" cy="14" rx="7" ry="18" transform="rotate(12 77 14)" fill="#FFFFFF" stroke="#64748B" stroke-width="2.4"/>
          <ellipse cx="77" cy="15" rx="3.2" ry="11" transform="rotate(12 77 15)" fill="#FDA4AF"/>
        </g>
      `;
    }
    return '';
  }

  function tamKostumOn(k) {
    if (k === 'gozluk') {
      return `
        <g>
          <rect x="36" y="54" width="23" height="15" rx="6" fill="#18B4C9" stroke="#2B3044" stroke-width="2.6"/>
          <rect x="63" y="53" width="23" height="15" rx="6" fill="#18B4C9" stroke="#2B3044" stroke-width="2.6"/>
          <path d="M59 60.5H63" stroke="#2B3044" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M40 58L47 64M67 57L74 63" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity="0.75"/>
        </g>
      `;
    }
    if (k === 'pelerin') {
      return `
        <path d="M44 78Q60 88 77 78" stroke="#E63946" stroke-width="5" stroke-linecap="round" fill="none"/>
        <path d="M61 90L63.3 94.8L68.6 95.4L64.7 99L65.7 104.2L61 101.6L56.3 104.2L57.3 99L53.4 95.4L58.7 94.8Z" fill="#FFD43B" stroke="#B87600" stroke-width="1.6" stroke-linejoin="round"/>
      `;
    }
    if (k === 'tac') {
      return `
        <g>
          <path d="M40 24L45 7L55 16L61 4L67 16L77 7L82 24Z" fill="#FFD43B" stroke="#9C6500" stroke-width="2.5" stroke-linejoin="round"/>
          <circle cx="61" cy="17" r="3" fill="#E63946"/>
          <circle cx="49" cy="19" r="2.3" fill="#38BDF8"/>
          <circle cx="73" cy="19" r="2.3" fill="#32C86D"/>
        </g>
      `;
    }
    if (k === 'korsan') {
      return `
        <g>
          <path d="M24 31C32 10 52 5 61 5C72 5 88 10 96 31C80 26 42 26 24 31Z" fill="#2B3044" stroke="#151822" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M26 29C44 23 78 23 94 29" stroke="#FFD43B" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M61 11L63 15.2L67.6 15.8L64.2 18.8L65 23.3L61 21L57 23.3L57.8 18.8L54.4 15.8L59 15.2Z" fill="#FFD43B"/>
        </g>
      `;
    }
    if (k === 'sihirbaz') {
      return `
        <g>
          <ellipse cx="61" cy="27" rx="34" ry="7.5" fill="#6D4AFF" stroke="#3D22A8" stroke-width="2.5"/>
          <path d="M38 26L58 1L84 26Z" fill="#7E5EFF" stroke="#3D22A8" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M58 10L59.7 13.5L63.5 14L60.7 16.5L61.4 20.2L58 18.3L54.6 20.2L55.3 16.5L52.5 14L56.3 13.5Z" fill="#FFD43B"/>
          <circle cx="71" cy="20" r="2" fill="#FFF3B0"/>
        </g>
      `;
    }
    if (k === 'astronot') {
      return `
        <g>
          <circle cx="61" cy="53" r="37" fill="rgba(165, 232, 255, 0.24)" stroke="#4F8CF7" stroke-width="3.2"/>
          <path d="M35 37C41 25 53 20 65 20" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity="0.7"/>
          <line x1="89" y1="30" x2="98" y2="14" stroke="#4F8CF7" stroke-width="3" stroke-linecap="round"/>
          <circle cx="99" cy="12" r="4.5" fill="#FFD43B" stroke="#B87600" stroke-width="2"/>
        </g>
      `;
    }
    if (k === 'kaptan') {
      return `
        <g>
          <path d="M32 25C36 10 86 10 90 25Z" fill="#FFFFFF" stroke="#1E3A8A" stroke-width="2.5"/>
          <rect x="33" y="23" width="56" height="7" rx="3" fill="#1E3A8A"/>
          <circle cx="61" cy="18" r="4" fill="#FFD43B" stroke="#9C6500" stroke-width="1.5"/>
        </g>
      `;
    }
    if (k === 'asci') {
      return `
        <g>
          <path d="M38 26C32 14 42 5 52 9C56 2 68 2 72 9C82 5 90 14 84 26Z" fill="#FFFFFF" stroke="#64748B" stroke-width="2.4" stroke-linejoin="round"/>
          <rect x="38" y="23" width="46" height="8" rx="3" fill="#F1F5F9" stroke="#64748B" stroke-width="2"/>
        </g>
      `;
    }
    if (k === 'dino') {
      return `
        <g>
          <path d="M32 28C34 10 88 10 90 28Z" fill="#22A559" stroke="#14532D" stroke-width="2.5"/>
          <polygon points="44,14 49,4 54,13" fill="#FFD43B" stroke="#9C6500" stroke-width="1.8"/>
          <polygon points="57,12 62,2 67,12" fill="#FFD43B" stroke="#9C6500" stroke-width="1.8"/>
          <polygon points="70,14 75,5 80,15" fill="#FFD43B" stroke="#9C6500" stroke-width="1.8"/>
        </g>
      `;
    }
    if (k === 'doktor') {
      return `
        <g>
          <path d="M44 76C40 94 50 104 61 104C72 104 82 94 78 76" stroke="#334155" stroke-width="3.5" fill="none" stroke-linecap="round"/>
          <circle cx="61" cy="104" r="6" fill="#38BDF8" stroke="#0369A1" stroke-width="2.2"/>
          <rect x="52" y="12" width="18" height="14" rx="4" fill="#FFFFFF" stroke="#E63946" stroke-width="2.2"/>
          <path d="M61 15V23M57 19H65" stroke="#E63946" stroke-width="2.8" stroke-linecap="round"/>
        </g>
      `;
    }
    if (k === 'itfaiye') {
      return `
        <g>
          <path d="M26 30C30 8 92 8 96 30L100 34H22Z" fill="#E63946" stroke="#8C1722" stroke-width="2.5" stroke-linejoin="round"/>
          <polygon points="61,11 69,24 53,24" fill="#FFD43B" stroke="#9C6500" stroke-width="1.8"/>
        </g>
      `;
    }
    if (k === 'kasif') {
      return `
        <g>
          <ellipse cx="61" cy="27" rx="36" ry="7" fill="#D4A373" stroke="#7F4F24" stroke-width="2.4"/>
          <path d="M38 25C40 10 82 10 84 25Z" fill="#E6BE8A" stroke="#7F4F24" stroke-width="2.4"/>
          <rect x="38" y="21" width="46" height="5" fill="#22A559"/>
        </g>
      `;
    }
    if (k === 'bilim') {
      return `
        <g>
          <circle cx="48" cy="61" r="10.5" fill="rgba(165, 243, 252, 0.45)" stroke="#6366F1" stroke-width="3"/>
          <circle cx="74" cy="60.5" r="10.5" fill="rgba(165, 243, 252, 0.45)" stroke="#6366F1" stroke-width="3"/>
          <path d="M58.5 60.5H63.5" stroke="#6366F1" stroke-width="3"/>
        </g>
      `;
    }
    if (k === 'sovalye') {
      return `
        <g>
          <path d="M32 30C34 9 88 9 90 30Z" fill="#94A3B8" stroke="#334155" stroke-width="2.5"/>
          <path d="M57 10C60 1 70 1 76 11C69 10 63 11 57 10Z" fill="#E63946" stroke="#8C1722" stroke-width="1.8"/>
          <line x1="61" y1="12" x2="61" y2="30" stroke="#334155" stroke-width="2.5"/>
        </g>
      `;
    }
    if (k === 'ninja') {
      return `
        <g>
          <path d="M29 36Q61 31 93 36V44Q61 39 29 44Z" fill="#E63946" stroke="#8C1722" stroke-width="2"/>
          <rect x="52" y="34" width="18" height="9" rx="3" fill="#CBD5E1" stroke="#334155" stroke-width="1.8"/>
          <path d="M92 39L106 33L102 44Z" fill="#E63946" stroke="#8C1722" stroke-width="1.8"/>
        </g>
      `;
    }
    if (k === 'asa') {
      return `
        <g>
          <line x1="94" y1="108" x2="106" y2="62" stroke="#8B5CF6" stroke-width="4.2" stroke-linecap="round"/>
          <polygon points="106,48 109.5,56 118,57 111.5,63 113,71 106,67 99,71 100.5,63 94,57 102.5,56" fill="#FFD43B" stroke="#B87600" stroke-width="1.8"/>
        </g>
      `;
    }
    if (k === 'kedi') {
      return `
        <g>
          <polygon points="34,30 39,10 53,24" fill="#FB923C" stroke="#7C2D12" stroke-width="2.4" stroke-linejoin="round"/>
          <polygon points="88,30 83,10 69,24" fill="#FB923C" stroke="#7C2D12" stroke-width="2.4" stroke-linejoin="round"/>
          <polygon points="39,26 42,16 49,23" fill="#FDA4AF"/>
          <polygon points="83,26 80,16 73,23" fill="#FDA4AF"/>
        </g>
      `;
    }
    if (k === 'robot') {
      return `
        <g>
          <line x1="61" y1="22" x2="61" y2="8" stroke="#475569" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="61" cy="7" r="5" fill="#38BDF8" stroke="#0369A1" stroke-width="2"/>
          <rect x="40" y="21" width="42" height="7" rx="3.5" fill="#94A3B8" stroke="#334155" stroke-width="2"/>
        </g>
      `;
    }
    if (k === 'cicek') {
      return `
        <g>
          <circle cx="42" cy="25" r="7" fill="#F06595" stroke="#9D174D" stroke-width="1.8"/>
          <circle cx="61" cy="21" r="8" fill="#FFD43B" stroke="#B45309" stroke-width="1.8"/>
          <circle cx="80" cy="25" r="7" fill="#A855F7" stroke="#6B21A8" stroke-width="1.8"/>
          <circle cx="61" cy="21" r="3" fill="#FFFFFF"/>
        </g>
      `;
    }
    if (k === 'sampiyon') {
      return `
        <g>
          <path d="M46 77L61 95L76 77" stroke="#E63946" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="61" cy="99" r="9.5" fill="#FFD43B" stroke="#9C6500" stroke-width="2.2"/>
          <polygon points="61,93 62.8,97 67,97.5 64,100.3 64.7,104.5 61,102.5 57.3,104.5 58,100.3 55,97.5 59.2,97" fill="#FFFFFF"/>
        </g>
      `;
    }
    return '';
  }

  function yuzKostumOn(k) {
    if (k === 'gozluk') {
      return `
        <g>
          <rect x="17" y="31" width="13.5" height="9" rx="3.5" fill="#18B4C9" stroke="#2B3044" stroke-width="1.8"/>
          <rect x="33.5" y="30.5" width="13.5" height="9" rx="3.5" fill="#18B4C9" stroke="#2B3044" stroke-width="1.8"/>
          <path d="M30.5 35H33.5" stroke="#2B3044" stroke-width="2"/>
        </g>
      `;
    }
    if (k === 'bilim') {
      return `<circle cx="24" cy="35" r="6.5" fill="rgba(165,243,252,0.45)" stroke="#6366F1" stroke-width="2"/><circle cx="40" cy="35" r="6.5" fill="rgba(165,243,252,0.45)" stroke="#6366F1" stroke-width="2"/><path d="M30.5 35H33.5" stroke="#6366F1" stroke-width="2"/>`;
    }
    if (k === 'tac') {
      return `<path d="M20 14L23 5L29 10L32 3L35 10L41 5L44 14Z" fill="#FFD43B" stroke="#9C6500" stroke-width="1.7" stroke-linejoin="round"/>`;
    }
    if (k === 'korsan') {
      return `<path d="M12 18C18 6 46 6 52 18C42 15 22 15 12 18Z" fill="#2B3044" stroke="#151822" stroke-width="1.8"/><circle cx="32" cy="11.5" r="2.4" fill="#FFD43B"/>`;
    }
    if (k === 'sihirbaz') {
      return `<ellipse cx="32" cy="16" rx="20" ry="4" fill="#6D4AFF" stroke="#3D22A8" stroke-width="1.6"/><path d="M19 15L32 2L45 15Z" fill="#7E5EFF" stroke="#3D22A8" stroke-width="1.6"/>`;
    }
    if (k === 'astronot') {
      return `<circle cx="32" cy="32" r="28" fill="rgba(165, 232, 255, 0.2)" stroke="#4F8CF7" stroke-width="2.4"/>`;
    }
    if (k === 'kedi') {
      return `<polygon points="15,18 18,6 26,15" fill="#FB923C" stroke="#7C2D12" stroke-width="1.8"/><polygon points="49,18 46,6 38,15" fill="#FB923C" stroke="#7C2D12" stroke-width="1.8"/>`;
    }
    if (k === 'cicek') {
      return `<circle cx="21" cy="14" r="4.5" fill="#F06595"/><circle cx="32" cy="12" r="5" fill="#FFD43B"/><circle cx="43" cy="14" r="4.5" fill="#A855F7"/>`;
    }
    if (k === 'itfaiye') {
      return `<path d="M13 18C17 6 47 6 51 18Z" fill="#E63946" stroke="#8C1722" stroke-width="1.8"/>`;
    }
    if (k === 'ninja') {
      return `<path d="M12 20Q32 17 52 20V25Q32 22 12 25Z" fill="#E63946"/>`;
    }
    if (k === 'robot') {
      return `<line x1="32" y1="13" x2="32" y2="5" stroke="#475569" stroke-width="2.4"/><circle cx="32" cy="4.5" r="3.2" fill="#38BDF8"/>`;
    }
    return '';
  }

  function halpTamSvg(ifade, kostumId) {
    const mod = ifade || 'mutlu';
    const kostum = aktifKostumGetir(kostumId);
    const agiz = mod === 'sevinc'
      ? `<path d="M55 72.5Q62 81 69 72.5Z" fill="#E87A7A" stroke="#5A3E2B" stroke-width="2" stroke-linejoin="round"/>`
      : (mod === 'merakli'
        ? `<ellipse cx="62" cy="74.5" rx="3.2" ry="3.8" fill="#E87A7A" stroke="#5A3E2B" stroke-width="2"/>`
        : `<path d="M56.5 73.5Q59.2 76.5 62 73.8Q64.8 76.5 67.5 73.5" stroke="#5A3E2B" stroke-width="2.3" stroke-linecap="round" fill="none"/>`);

    const kaslar = mod === 'sevinc'
      ? `<path d="M43 52Q48.5 48 53 51" stroke="#8C621C" stroke-width="2.5" stroke-linecap="round"/>
         <path d="M67 50Q72.5 47 77 50.5" stroke="#8C621C" stroke-width="2.5" stroke-linecap="round"/>`
      : `<path d="M44 53Q48.5 50.5 53 52" stroke="#8C621C" stroke-width="2.4" stroke-linecap="round"/>
         <path d="M67 51.5Q72 49.5 76.5 51.5" stroke="#8C621C" stroke-width="2.4" stroke-linecap="round"/>`;

    return `<svg viewBox="0 0 120 132" fill="none" role="img" aria-label="Halp">
      <!-- Yumuşak sticker gölgesi -->
      <ellipse cx="60" cy="122" rx="34" ry="6.5" fill="#E8DEC9" opacity="0.7"/>
      ${tamKostumArka(kostum)}

      <!-- Kapüşon arka kısmı (koyu geometrik mont) -->
      <path d="M27 83C22 76 25 65 34 65H82C89 65 92 75 87 83Z" fill="#464D58" stroke="#30353E" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M30 78L42 67L50 78Z" fill="#5A6372" opacity="0.6"/>

      <!-- Oturan bacaklar -->
      <ellipse cx="60" cy="116" rx="28" ry="10" fill="#353A44" stroke="#262A32" stroke-width="2.6"/>

      <!-- Kapüşonlu geometrik şişme mont gövdesi -->
      <path d="M31 85C33 77 43 74 59 74C75 74 84 78 88 87L92 110C92 115 86 118 80 118H39C33 118 28 114 29 109L31 85Z" fill="#4B525E" stroke="#2E333C" stroke-width="2.8" stroke-linejoin="round"/>

      <!-- Geometrik desenler (mont üstü) -->
      <g opacity="0.55">
        <polygon points="35,88 49,82 46,98" fill="#687282"/>
        <polygon points="48,98 61,88 58,108" fill="#3A404A"/>
        <polygon points="65,86 81,82 77,98" fill="#687282"/>
        <polygon points="75,98 89,94 87,112" fill="#3A404A"/>
        <polygon points="34,104 47,100 44,115" fill="#3A404A"/>
        <polygon points="64,103 78,100 75,115" fill="#626C7C"/>
      </g>

      <!-- Sol ve sağ kabarık mont kolları -->
      <path d="M33 85C24 91 22 106 27 114C31 118 39 116 42 110L44 93" fill="#525A68" stroke="#2E333C" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M84 85C93 91 95 106 90 114C86 118 79 116 76 110L75 94" fill="#525A68" stroke="#2E333C" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>

      <!-- Beyaz iç tişört yakası ve orta fermuar -->
      <path d="M51 77L61 85L70 77Z" fill="#FFFFFF" stroke="#2E333C" stroke-width="2"/>
      <line x1="61" y1="84" x2="61" y2="118" stroke="#9EA7B5" stroke-width="3" stroke-dasharray="3 2"/>
      <rect x="58.5" y="84" width="5" height="6" rx="1.8" fill="#B5BDC9" stroke="#2E333C" stroke-width="1.6"/>
      <!-- Göğüs cep fermuarı -->
      <rect x="44" y="94" width="5" height="7" rx="1.5" fill="#7D8696" stroke="#2E333C" stroke-width="1.5"/>

      <!-- Sol kulak -->
      <circle cx="29.5" cy="67" r="7.5" fill="#FFE0C2" stroke="#5A3E2B" stroke-width="2.6"/>
      <path d="M27.5 66C29.5 64.5 31.5 66 30.5 68.5" stroke="#D99B78" stroke-width="2" stroke-linecap="round"/>

      <!-- Yuvarlak sevimli chibi kafa -->
      <path d="M31 54C31 35 45 26 61 26C78 26 90 36 90 54C90 73 79 84 61 84C42 84 31 73 31 54Z" fill="#FFE4C9" stroke="#5A3E2B" stroke-width="2.8"/>
      <!-- Yumuşak çene gölgesi -->
      <path d="M36 70C42 80 52 82 62 82C73 82 82 77 86 68C81 74 71 78 60 78C49 78 40 75 36 70Z" fill="#FAD2B4" opacity="0.65"/>

      <!-- SARI-ALTIN TONLU SEVİMLİ SAÇLAR -->
      <path d="M29 61C24 53 23 40 28 32C26 30 27 26 32 27C30 22 34 18 39 22C46 14 63 11 76 16C81 15 88 15 90 19C87 22 86 24 89 27C94 34 94 46 90 53C87 46 85 41 82 39C80 44 73 46 67 42C63 47 54 47 50 42C45 47 38 46 36 42C34 49 33 56 34 62C31 63 30 62 29 61Z" fill="#EDBE45" stroke="#6B4A23" stroke-width="2.8" stroke-linejoin="round"/>
      <!-- Altın-sarı ışıltı katmanı -->
      <path d="M40 24C50 18 67 17 79 22C72 22 62 23 52 28C45 31 40 31 36 28Z" fill="#FCE286" opacity="0.85"/>
      <ellipse cx="47" cy="31" rx="6" ry="3.2" transform="rotate(-14 47 31)" fill="#FFF0B0" opacity="0.75"/>
      <ellipse cx="67" cy="27" rx="7" ry="3.4" transform="rotate(8 67 27)" fill="#FFF0B0" opacity="0.75"/>
      <ellipse cx="33" cy="43" rx="3.8" ry="5.5" transform="rotate(-10 33 43)" fill="#F9DC7E" opacity="0.55"/>

      <!-- Kaşlar -->
      ${kaslar}

      <!-- Büyük parlak sevimli chibi gözler -->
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

      <!-- Pembe yanaklar, minik burun ve gülümseme -->
      <ellipse cx="40.5" cy="71.5" rx="6" ry="3.6" fill="#F99F8F" opacity="0.58"/>
      <ellipse cx="81.5" cy="70.5" rx="6" ry="3.6" fill="#F99F8F" opacity="0.58"/>
      <circle cx="62" cy="67.5" r="1.4" fill="#D99B78"/>
      ${agiz}
      ${tamKostumOn(kostum)}
    </svg>`;
  }

  function halpYuzSvg(ifade, kostumId) {
    const mod = ifade || 'mutlu';
    const kostum = aktifKostumGetir(kostumId);
    const agiz = mod === 'sevinc'
      ? `<path d="M27 42.5Q32 48.5 37 42.5Z" fill="#E87A7A" stroke="#5A3E2B" stroke-width="1.6" stroke-linejoin="round"/>`
      : `<path d="M28 43Q30 45.2 32 43.2Q34 45.2 36 43" stroke="#5A3E2B" stroke-width="1.9" stroke-linecap="round" fill="none"/>`;

    return `<svg viewBox="0 0 64 64" fill="none" role="img" aria-label="Halp">
      <circle cx="32" cy="32" r="30" fill="#FFF2CC" stroke="#F4C45D" stroke-width="2.4"/>
      <circle cx="13.5" cy="37" r="4.5" fill="#FFE0C2" stroke="#5A3E2B" stroke-width="1.8"/>
      <path d="M14 31C14 19 22 14 32 14C43 14 50 20 50 31C50 43 43 50 32 50C21 50 14 43 14 31Z" fill="#FFE4C9" stroke="#5A3E2B" stroke-width="2"/>
      <!-- Sarı-altın saç -->
      <path d="M13 35C10 29 10 21 14 16C13 13 16 11 19 13C24 8 34 7 43 10C47 10 51 11 51 14C49 16 50 18 51 20C53 25 53 31 50 35C48 30 47 26 45 25C43 28 39 29 36 26C33 29 28 29 25 26C22 29 18 28 17 26C16 30 15 33 16 36Z" fill="#EDBE45" stroke="#6B4A23" stroke-width="2" stroke-linejoin="round"/>
      <ellipse cx="25" cy="17" rx="4.5" ry="2.2" transform="rotate(-12 25 17)" fill="#FFF0B0" opacity="0.8"/>
      <ellipse cx="38" cy="15.5" rx="5" ry="2.3" transform="rotate(8 38 15.5)" fill="#FFF0B0" opacity="0.8"/>
      <!-- Gözler -->
      <ellipse cx="24.5" cy="36" rx="4.1" ry="4.5" fill="#3B251B"/>
      <circle cx="23.2" cy="34.2" r="1.5" fill="#FFFFFF"/>
      <ellipse cx="39.5" cy="35.5" rx="4.1" ry="4.5" fill="#3B251B"/>
      <circle cx="38.2" cy="33.7" r="1.5" fill="#FFFFFF"/>
      <!-- Yanak & gülümseme -->
      <ellipse cx="19.5" cy="41.5" rx="3.8" ry="2.3" fill="#F99F8F" opacity="0.6"/>
      <ellipse cx="44.5" cy="41" rx="3.8" ry="2.3" fill="#F99F8F" opacity="0.6"/>
      ${agiz}
      ${yuzKostumOn(kostum)}
    </svg>`;
  }

  global.CocukHalp = {
    ad: 'Halp',
    aktifKostum: aktifKostumGetir,
    tamSvg: halpTamSvg,
    yuzSvg: halpYuzSvg
  };
})(window);
