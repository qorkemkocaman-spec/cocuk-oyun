/* ==========================================================================
   Çocuk Oyun — Resmi Maskot: HALP (ortak/halp.js)
   Hakan Alp'in sevimli animasyon çiziminden esinlenen, sarı-altın saçlı,
   kapüşonlu geometrik montlu, %100 kod içi vektörel (SVG) oyun karakterimiz.
   ========================================================================== */
(function (global) {
  'use strict';

  function halpTamSvg(ifade) {
    const mod = ifade || 'mutlu';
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
    </svg>`;
  }

  function halpYuzSvg(ifade) {
    const mod = ifade || 'mutlu';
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
    </svg>`;
  }

  global.CocukHalp = {
    ad: 'Halp',
    tamSvg: halpTamSvg,
    yuzSvg: halpYuzSvg
  };
})(window);
