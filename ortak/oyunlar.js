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
      aciklama: '60 bölümlü macera haritası! 4×4, 6×6 ve 9×9 süreli bulmacalar.',
      yol: './oyunlar/sudoku/index.html',
      yas: '4–8 Yaş',
      zorlukSeviyesi: 3,
      zorlukEtiketi: '4×4 • 6×6 • 9×9',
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
    },
    {
      id: 'hafiza',
      ad: 'Hafıza ve Bilgi',
      aciklama: '60 bölümlü kart eşleştirme! Her eşleşmede Halp sesli bilgi anlatır.',
      yol: './oyunlar/hafiza/index.html',
      yas: '4–8 Yaş',
      zorlukSeviyesi: 2,
      zorlukEtiketi: '2–10 Çift • Sesli Bilgi',
      temaRengi: '#7B61FF',
      temaZemin: '#F1ECFF',
      onizlemeSvg: `
        <svg viewBox="0 0 240 168" fill="none" role="img" aria-label="Hafıza ve Bilgi önizlemesi">
          <rect x="0" y="0" width="240" height="168" rx="22" fill="#F1ECFF"/>
          <circle cx="28" cy="142" r="28" fill="#DFD4FF" opacity="0.7"/>
          <circle cx="212" cy="24" r="24" fill="#FFE6B3" opacity="0.7"/>

          <!-- Sol kart: Açık Ahtapot kartı -->
          <g transform="translate(28, 24) rotate(-6 42 54)">
            <rect x="0" y="0" width="84" height="108" rx="18" fill="#FFFFFF" stroke="#2EC982" stroke-width="4.5"/>
            <circle cx="42" cy="46" r="22" fill="#B185FF" stroke="#683CC9" stroke-width="2.6"/>
            <circle cx="35" cy="44" r="3.4" fill="#2B3044"/><circle cx="49" cy="44" r="3.4" fill="#2B3044"/>
            <path d="M37 52Q42 57 47 52" stroke="#2B3044" stroke-width="2.4" stroke-linecap="round"/>
            <path d="M26 70C25 63 32 62 33 67M37 73C37 66 43 65 44 71M49 71C50 65 56 66 56 73" stroke="#9B6BFF" stroke-width="5" stroke-linecap="round"/>
            <circle cx="68" cy="16" r="10" fill="#2EC982"/>
            <path d="M64 16L67 19L73 13" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          </g>

          <!-- Sağ kart: Kapalı yıldızlı kart -->
          <g transform="translate(126, 30) rotate(6 42 54)">
            <rect x="0" y="0" width="84" height="108" rx="18" fill="#7B61FF" stroke="#FFFFFF" stroke-width="4.5"/>
            <rect x="9" y="9" width="66" height="90" rx="12" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="6 5" opacity="0.5"/>
            <path d="M42 32L47.5 44.5L61 46L51 55L53.5 68L42 61.5L30.5 68L33 55L23 46L36.5 44.5L42 32Z" fill="#FFD95E" stroke="#FFFFFF" stroke-width="2.2" stroke-linejoin="round"/>
          </g>

          <!-- Orta üst: Bilgi ampulü rozeti -->
          <circle cx="120" cy="30" r="16" fill="#FFD166" stroke="#FFFFFF" stroke-width="3.5"/>
          <path d="M120 20C116.5 20 114 22.7 114 25.8C114 28 115.2 29.7 116.8 30.8V33H123.2V30.8C124.8 29.7 126 28 126 25.8C126 22.7 123.5 20 120 20Z" fill="#FFFDF5" stroke="#B87200" stroke-width="1.8"/>
          <path d="M117.5 36H122.5" stroke="#B87200" stroke-width="2" stroke-linecap="round"/>
        </svg>
      `
    },
    {
      id: 'matematik',
      ad: 'Matematik ve Örüntü',
      aciklama: '60 bölümlü görsel sayma, örüntü tamamlama, toplama ve çıkarma macerası!',
      yol: './oyunlar/matematik/index.html',
      yas: '4–8 Yaş',
      zorlukSeviyesi: 2,
      zorlukEtiketi: 'Sayma • Örüntü • + / −',
      temaRengi: '#FF7B54',
      temaZemin: '#FFF1EB',
      onizlemeSvg: `
        <svg viewBox="0 0 240 168" fill="none" role="img" aria-label="Matematik ve Örüntü önizlemesi">
          <rect x="0" y="0" width="240" height="168" rx="22" fill="#FFF2EB"/>
          <circle cx="28" cy="28" r="24" fill="#FFD8C2" opacity="0.65"/>
          <circle cx="212" cy="142" r="28" fill="#FFE6B3" opacity="0.7"/>

          <!-- Sol elma grubu (2 elma) -->
          <rect x="18" y="34" width="76" height="68" rx="18" fill="#FFFFFF" stroke="#FF9F7A" stroke-width="3.5"/>
          <circle cx="40" cy="70" r="14" fill="#FF595E"/><path d="M40 56C44 51 49 52 50 56C46 58 43 58 40 56Z" fill="#2EC982"/>
          <circle cx="72" cy="70" r="14" fill="#FF595E"/><path d="M72 56C76 51 81 52 82 56C78 58 75 58 72 56Z" fill="#2EC982"/>

          <!-- Artı işareti -->
          <circle cx="114" cy="68" r="15" fill="#FFD166" stroke="#FFFFFF" stroke-width="3"/>
          <path d="M114 61V75M107 68H121" stroke="#9C5200" stroke-width="3.4" stroke-linecap="round"/>

          <!-- Sağ elma grubu (1 elma) -->
          <rect x="134" y="34" width="50" height="68" rx="18" fill="#FFFFFF" stroke="#FF9F7A" stroke-width="3.5"/>
          <circle cx="159" cy="70" r="14" fill="#FF595E"/><path d="M159 56C163 51 168 52 169 56C165 58 162 58 159 56Z" fill="#2EC982"/>

          <!-- Eşittir 3 rozeti -->
          <rect x="192" y="42" width="34" height="52" rx="14" fill="#2EC982" stroke="#FFFFFF" stroke-width="3"/>
          <text x="209" y="77" text-anchor="middle" font-family="ui-rounded, system-ui, sans-serif" font-size="26" font-weight="900" fill="#FFFFFF">3</text>

          <!-- Alt mini örüntü şeridi -->
          <g transform="translate(36, 114)">
            <rect x="0" y="0" width="36" height="36" rx="10" fill="#FFFFFF" stroke="#E5D9C8" stroke-width="2.5"/>
            <circle cx="18" cy="18" r="10" fill="#FF6B6B"/>
            <rect x="44" y="0" width="36" height="36" rx="10" fill="#FFFFFF" stroke="#E5D9C8" stroke-width="2.5"/>
            <path d="M62 8L72 28H52Z" fill="#4D96FF"/>
            <rect x="88" y="0" width="36" height="36" rx="10" fill="#FFFFFF" stroke="#E5D9C8" stroke-width="2.5"/>
            <circle cx="106" cy="18" r="10" fill="#FF6B6B"/>
            <rect x="132" y="0" width="36" height="36" rx="10" fill="#FFF4D6" stroke="#FF9F1C" stroke-width="2.5" stroke-dasharray="5 3"/>
            <text x="150" y="25" text-anchor="middle" font-family="ui-rounded, system-ui, sans-serif" font-size="19" font-weight="900" fill="#E07A00">?</text>
          </g>
        </svg>
      `
    },
    {
      id: 'okuma',
      ad: 'Hece ve Harf Bahçesi',
      aciklama: 'İlkokula hazırlık! 120 bölüm, 72 sesli kelime: hece sayma, ilk ses, tren ve okuma.',
      yol: './oyunlar/okuma/index.html',
      yas: '4–8 Yaş',
      zorlukSeviyesi: 2,
      zorlukEtiketi: '120 Bölüm • 72 Kelime',
      temaRengi: '#20A4F3',
      temaZemin: '#E8F6FF',
      onizlemeSvg: `
        <svg viewBox="0 0 240 168" fill="none" role="img" aria-label="Hece ve Harf Bahçesi önizlemesi">
          <rect x="0" y="0" width="240" height="168" rx="22" fill="#E8F6FF"/>
          <circle cx="28" cy="26" r="24" fill="#CBEAFF" opacity="0.75"/>
          <circle cx="212" cy="144" r="28" fill="#FFE6B3" opacity="0.7"/>

          <!-- Üstte Elma görseli ve ses dalgası -->
          <rect x="84" y="14" width="72" height="66" rx="18" fill="#FFFFFF" stroke="#8CD0FB" stroke-width="3.5"/>
          <circle cx="120" cy="50" r="17" fill="#FF595E" stroke="#2B3044" stroke-width="2.4"/>
          <path d="M120 33C120 27 123 24 126 23" stroke="#7F4F24" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M122 29C126 24 132 24 134 29C129 32 125 32 122 29Z" fill="#2EC982" stroke="#2B3044" stroke-width="1.8"/>
          <circle cx="176" cy="36" r="15" fill="#20A4F3" stroke="#FFFFFF" stroke-width="3"/>
          <path d="M170 33V39H174L179 43V29L174 33H170Z" fill="#FFFFFF"/>
          <path d="M182 32C184 34 184 38 182 40" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>

          <!-- Alt kısımda sevimli Hece Treni (EL + MA) -->
          <g transform="translate(20, 92)">
            <!-- Mini Lokomotif -->
            <rect x="26" y="4" width="7" height="12" rx="2" fill="#FF6B6B" stroke="#2B3044" stroke-width="2"/>
            <rect x="4" y="10" width="18" height="24" rx="4" fill="#20A4F3" stroke="#2B3044" stroke-width="2.2"/>
            <rect x="8" y="14" width="10" height="8" rx="2" fill="#FFF4C2"/>
            <rect x="18" y="16" width="24" height="18" rx="5" fill="#FF8C42" stroke="#2B3044" stroke-width="2.2"/>
            <circle cx="14" cy="38" r="6" fill="#2B3044"/><circle cx="14" cy="38" r="2.5" fill="#FFD166"/>
            <circle cx="34" cy="38" r="6" fill="#2B3044"/><circle cx="34" cy="38" r="2.5" fill="#FFD166"/>

            <!-- Vagon 1: EL -->
            <rect x="52" y="10" width="64" height="32" rx="10" fill="#FFEFE8" stroke="#FF7B54" stroke-width="3"/>
            <text x="84" y="32" text-anchor="middle" font-family="ui-rounded, system-ui, sans-serif" font-size="19" font-weight="900" fill="#9C2E0E">EL</text>
            <circle cx="66" cy="44" r="5" fill="#2B3044"/><circle cx="102" cy="44" r="5" fill="#2B3044"/>

            <!-- Vagon 2: MA -->
            <rect x="126" y="10" width="66" height="32" rx="10" fill="#E7FAF0" stroke="#2EC982" stroke-width="3"/>
            <text x="159" y="32" text-anchor="middle" font-family="ui-rounded, system-ui, sans-serif" font-size="19" font-weight="900" fill="#0F6E42">MA</text>
            <circle cx="140" cy="44" r="5" fill="#2B3044"/><circle cx="178" cy="44" r="5" fill="#2B3044"/>

            <!-- Ray -->
            <line x1="2" y1="53" x2="198" y2="53" stroke="#B09B82" stroke-width="4" stroke-linecap="round"/>
          </g>
        </svg>
      `
    }
  ];
})(window);
