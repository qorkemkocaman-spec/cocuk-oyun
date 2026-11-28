/* ==========================================================================
   Çocuk Oyun — Oyun Kataloğu Tek Veri Kaynağı (ortak/oyunlar.js)
   Yeni oyun eklendiğinde yalnızca bu listeye bir nesne eklenir.
   ========================================================================== */
(function (global) {
  'use strict';

  global.COCUK_OYUNLAR = [
    {
      id: 'sudoku',
      ad: 'Çocuk Sudokusu',
      aciklama: 'Hayvanlar, meyveler, şekiller ve rakamlarla eğlenceli bulmaca!',
      yol: './oyunlar/sudoku/index.html',
      yas: '4–8 Yaş',
      zorlukSeviyesi: 2, // 1: Kolay, 2: Kademeli (4x4 & 6x6), 3: İleri
      zorlukEtiketi: '4×4 • 6×6',
      temaRengi: '#2EC4B6',
      temaZemin: '#E5FAF7',
      onizlemeSvg: `
        <svg viewBox="0 0 240 168" fill="none" role="img" aria-label="Çocuk Sudokusu önizlemesi">
          <rect x="0" y="0" width="240" height="168" rx="22" fill="#E6FAF7"/>
          <circle cx="30" cy="26" r="24" fill="#C4F1EA" opacity="0.7"/>
          <circle cx="216" cy="146" r="32" fill="#FFE6B3" opacity="0.65"/>

          <!-- 2x2 sevimli mini sudoku tahtası -->
          <rect x="52" y="16" width="136" height="136" rx="22" fill="#FFFFFF" stroke="#2EC4B6" stroke-width="5"/>
          <line x1="120" y1="22" x2="120" y2="146" stroke="#9EE6DF" stroke-width="4" stroke-linecap="round"/>
          <line x1="58" y1="84" x2="182" y2="84" stroke="#9EE6DF" stroke-width="4" stroke-linecap="round"/>

          <!-- Sol üst: Aslan (mini) -->
          <g transform="translate(66, 26)">
            <circle cx="22" cy="24" r="19" fill="#FF9F1C"/>
            <circle cx="22" cy="25" r="13" fill="#FFD166"/>
            <circle cx="17" cy="23" r="2.2" fill="#2B3044"/>
            <circle cx="27" cy="23" r="2.2" fill="#2B3044"/>
            <path d="M19 29 Q22 32 25 29" stroke="#2B3044" stroke-width="2" stroke-linecap="round" fill="none"/>
          </g>

          <!-- Sağ üst: Kırmızı Elma -->
          <g transform="translate(130, 26)">
            <circle cx="22" cy="28" r="15" fill="#FF6B6B"/>
            <path d="M22 13 C22 8 27 6 31 8 C30 13 26 15 22 13 Z" fill="#2EC982"/>
            <circle cx="17" cy="23" r="3" fill="#FFFFFF" opacity="0.45"/>
          </g>

          <!-- Sol alt: Yıldız -->
          <g transform="translate(66, 92)">
            <path d="M22 6 L27 17 L39 18.5 L30 27 L32.5 39 L22 33 L11.5 39 L14 27 L5 18.5 L17 17 Z" fill="#FFC933" stroke="#E09F00" stroke-width="2" stroke-linejoin="round"/>
          </g>

          <!-- Sağ alt: Seçili boş kutu + soru / parıltı -->
          <rect x="130" y="94" width="44" height="44" rx="12" fill="#FFF4D6" stroke="#FF9F1C" stroke-width="3" stroke-dasharray="6 4"/>
          <text x="152" y="124" text-anchor="middle" font-family="ui-rounded, system-ui, sans-serif" font-size="24" font-weight="900" fill="#FF9F1C">?</text>
        </svg>
      `
    }
  ];
})(window);
