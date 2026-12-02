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
    },
    {
      id: 'kodlama',
      ad: 'Kodlama Labirenti',
      aciklama: '60 bölümlü yön ve algoritma macerası! Okları diz, anahtarı al, portaldan geç.',
      yol: './oyunlar/kodlama/index.html',
      yas: '4–8 Yaş',
      zorlukSeviyesi: 2,
      zorlukEtiketi: '4×4 • Anahtar • Portal',
      temaRengi: '#19B87A',
      temaZemin: '#E7FAF1',
      onizlemeSvg: `
        <svg viewBox="0 0 240 168" fill="none" role="img" aria-label="Kodlama Labirenti önizlemesi">
          <rect x="0" y="0" width="240" height="168" rx="22" fill="#E7FAF1"/>
          <circle cx="28" cy="144" r="26" fill="#C4F4DD" opacity="0.75"/>
          <circle cx="216" cy="24" r="24" fill="#FFE6B3" opacity="0.7"/>

          <!-- Mini 3x2 labirent tahtası -->
          <rect x="26" y="14" width="188" height="92" rx="18" fill="#FFFFFF" stroke="#19B87A" stroke-width="4"/>
          <g fill="#F3FCF7" stroke="#BCEBD4" stroke-width="2">
            <rect x="38" y="24" width="48" height="32" rx="8"/>
            <rect x="96" y="24" width="48" height="32" rx="8"/>
            <rect x="154" y="24" width="48" height="32" rx="8"/>
            <rect x="38" y="64" width="48" height="32" rx="8"/>
            <rect x="96" y="64" width="48" height="32" rx="8"/>
            <rect x="154" y="64" width="48" height="32" rx="8"/>
          </g>

          <!-- Sol üst: Mini Halp ikonu -->
          <circle cx="62" cy="40" r="12" fill="#FFE4C9" stroke="#5A3E2B" stroke-width="2"/>
          <path d="M51 37C51 30 57 27 63 27C69 27 74 31 73 37C70 34 66 34 62 35C58 34 54 34 51 37Z" fill="#EDBE45" stroke="#6B4A23" stroke-width="1.6"/>
          <circle cx="58" cy="41" r="1.8" fill="#3B251B"/><circle cx="66" cy="41" r="1.8" fill="#3B251B"/>
          <path d="M59 45Q62 47.5 65 45" stroke="#5A3E2B" stroke-width="1.6" stroke-linecap="round"/>

          <!-- Orta üst: Sevimli çalı engeli -->
          <circle cx="114" cy="42" r="8" fill="#2BB673" stroke="#187D4C" stroke-width="1.8"/>
          <circle cx="126" cy="42" r="8" fill="#2BB673" stroke="#187D4C" stroke-width="1.8"/>
          <circle cx="120" cy="36" r="9" fill="#3ED187" stroke="#187D4C" stroke-width="1.8"/>

          <!-- Sağ üst: Parlayan Yıldız Hedef -->
          <path d="M178 27L181.6 34.4L189.8 35.6L183.8 41.4L185.2 49.5L178 45.7L170.8 49.5L172.2 41.4L166.2 35.6L174.4 34.4L178 27Z" fill="#FFD133" stroke="#C98A00" stroke-width="1.8" stroke-linejoin="round"/>

          <!-- Alt orta: Altın Anahtar -->
          <circle cx="112" cy="80" r="6" fill="#FFD133" stroke="#B87A00" stroke-width="2"/>
          <path d="M118 80H131M126 80V85M130 80V84" stroke="#D99400" stroke-width="2.6" stroke-linecap="round"/>

          <!-- Noktalı yol izi -->
          <path d="M62 56V80H94M144 80H178V56" stroke="#19B87A" stroke-width="3.2" stroke-dasharray="5 4" stroke-linecap="round" stroke-linejoin="round"/>

          <!-- Altta 4 renkli yön kod bloğu -->
          <g transform="translate(34, 118)">
            <rect x="0" y="0" width="36" height="36" rx="10" fill="#FF8C3B" stroke="#CC6218" stroke-width="2"/>
            <path d="M18 26L11 18H15V10H21V18H25L18 26Z" fill="#FFFFFF"/>

            <rect x="46" y="0" width="36" height="36" rx="10" fill="#19B87A" stroke="#108657" stroke-width="2"/>
            <path d="M26 18L18 25V21H10V15H18V11L26 18Z" transform="translate(46,0)" fill="#FFFFFF"/>

            <rect x="92" y="0" width="36" height="36" rx="10" fill="#19B87A" stroke="#108657" stroke-width="2"/>
            <path d="M26 18L18 25V21H10V15H18V11L26 18Z" transform="translate(92,0)" fill="#FFFFFF"/>

            <rect x="138" y="0" width="36" height="36" rx="10" fill="#3D8BFF" stroke="#2364C7" stroke-width="2"/>
            <path d="M18 10L25 18H21V26H15V18H11L18 10Z" transform="translate(138,0)" fill="#FFFFFF"/>
          </g>
        </svg>
      `
    },
    {
      id: 'atolye',
      ad: 'Şekil, Gölge ve Renk Atölyesi',
      aciklama: '60 bölümlü sanat ve görsel algı atölyesi! Gölge eşleştir, renk karıştır, şekil tamamla.',
      yol: './oyunlar/atolye/index.html',
      yas: '4–8 Yaş',
      zorlukSeviyesi: 2,
      zorlukEtiketi: 'Gölge • Renk • Tangram',
      temaRengi: '#E85D9E',
      temaZemin: '#FFF0F7',
      onizlemeSvg: `
        <svg viewBox="0 0 240 168" fill="none" role="img" aria-label="Şekil, Gölge ve Renk Atölyesi önizlemesi">
          <rect x="0" y="0" width="240" height="168" rx="22" fill="#FFF0F7"/>
          <circle cx="28" cy="28" r="24" fill="#FFD6E8" opacity="0.75"/>
          <circle cx="212" cy="144" r="28" fill="#FFE6B3" opacity="0.75"/>

          <!-- Üst sıra: Sarı + Mavi = Yeşil boya karıştırma -->
          <rect x="20" y="18" width="200" height="62" rx="18" fill="#FFFFFF" stroke="#F4B2D2" stroke-width="3.2"/>
          <circle cx="52" cy="49" r="18" fill="#FFD43B" stroke="#C99200" stroke-width="2.4"/>
          <text x="84" y="56" text-anchor="middle" font-family="ui-rounded, system-ui, sans-serif" font-size="22" font-weight="900" fill="#9C5A00">+</text>
          <circle cx="116" cy="49" r="18" fill="#3B82F6" stroke="#1D55B3" stroke-width="2.4"/>
          <text x="148" y="56" text-anchor="middle" font-family="ui-rounded, system-ui, sans-serif" font-size="22" font-weight="900" fill="#9C5A00">=</text>
          <circle cx="184" cy="49" r="20" fill="#2EC971" stroke="#147D4B" stroke-width="2.6"/>

          <!-- Sol alt: Gölge kelebek kartı -->
          <rect x="24" y="92" width="88" height="62" rx="16" fill="#FFFFFF" stroke="#E896BE" stroke-width="2.6" stroke-dasharray="6 4"/>
          <path d="M67 122C60 107 46 107 48 119C49 125 56 127 65 125C55 128 51 136 58 140C63 143 67 134 67 128Z" fill="#2E3654"/>
          <path d="M69 122C76 107 90 107 88 119C87 125 80 127 71 125C81 128 85 136 78 140C73 143 69 134 69 128Z" fill="#2E3654"/>

          <!-- Sağ alt: Tangram ev + kesikli üçgen çatı -->
          <rect x="128" y="92" width="88" height="62" rx="16" fill="#FFFFFF" stroke="#9EC8FF" stroke-width="2.6"/>
          <polygon points="172,99 196,121 148,121" fill="#FFF2D6" stroke="#FF7B54" stroke-width="2.6" stroke-dasharray="5 3" stroke-linejoin="round"/>
          <rect x="154" y="121" width="36" height="26" rx="4" fill="#FFE6B3" stroke="#9C6B24" stroke-width="2.2"/>
          <rect x="167" y="131" width="10" height="16" rx="2" fill="#8C5932"/>
        </svg>
      `
    },
    {
      id: 'saat',
      ad: 'Saat ve Zaman Kaşifi',
      aciklama: '60 bölümlü analog ve dijital saat macerası! Tam saat, buçuk, çeyrek ve saat kurma.',
      yol: './oyunlar/saat/index.html',
      yas: '4–8 Yaş',
      zorlukSeviyesi: 2,
      zorlukEtiketi: 'Tam • Buçuk • Saat Kur',
      temaRengi: '#4F6DF5',
      temaZemin: '#EEF2FF',
      onizlemeSvg: `
        <svg viewBox="0 0 240 168" fill="none" role="img" aria-label="Saat ve Zaman Kaşifi önizlemesi">
          <rect x="0" y="0" width="240" height="168" rx="22" fill="#EEF2FF"/>
          <circle cx="30" cy="142" r="26" fill="#D5DFFF" opacity="0.75"/>
          <circle cx="212" cy="24" r="24" fill="#FFE6B3" opacity="0.75"/>

          <!-- Büyük sevimli analog saat -->
          <circle cx="88" cy="84" r="60" fill="#4F6DF5" stroke="#314AC7" stroke-width="4"/>
          <circle cx="88" cy="84" r="52" fill="#FFFFFF" stroke="#DCE5FF" stroke-width="2.5"/>
          <text x="88" y="47" text-anchor="middle" font-family="ui-rounded, system-ui, sans-serif" font-size="13" font-weight="900" fill="#2B3044">12</text>
          <text x="128" y="89" text-anchor="middle" font-family="ui-rounded, system-ui, sans-serif" font-size="13" font-weight="900" fill="#2B3044">3</text>
          <text x="88" y="129" text-anchor="middle" font-family="ui-rounded, system-ui, sans-serif" font-size="13" font-weight="900" fill="#2B3044">6</text>
          <text x="48" y="89" text-anchor="middle" font-family="ui-rounded, system-ui, sans-serif" font-size="13" font-weight="900" fill="#2B3044">9</text>
          <!-- Mavi yelkovan (12) + Kırmızı akrep (3) -->
          <line x1="88" y1="88" x2="88" y2="52" stroke="#3D8BFF" stroke-width="5" stroke-linecap="round"/>
          <line x1="85" y1="84" x2="114" y2="84" stroke="#FF595E" stroke-width="6" stroke-linecap="round"/>
          <circle cx="88" cy="84" r="6" fill="#FFD133" stroke="#2B3044" stroke-width="2.2"/>

          <!-- Sağda dijital saat kartı + güneş ikonu -->
          <rect x="158" y="34" width="66" height="44" rx="14" fill="#FFFFFF" stroke="#4F6DF5" stroke-width="3"/>
          <text x="191" y="63" text-anchor="middle" font-family="ui-rounded, system-ui, sans-serif" font-size="19" font-weight="900" fill="#314AC7">03:00</text>

          <rect x="158" y="90" width="66" height="44" rx="14" fill="#FFF7DF" stroke="#FFD166" stroke-width="3"/>
          <circle cx="191" cy="112" r="10" fill="#FFD133" stroke="#D98A00" stroke-width="2"/>
          <path d="M191 96V99M191 125V128M175 112H178M204 112H207" stroke="#FF9F1C" stroke-width="2.4" stroke-linecap="round"/>
        </svg>
      `
    },
    {
      id: 'muzik',
      ad: 'Müzik ve Ritim Bahçesi',
      aciklama: '60 bölümlü renkli ksilofon, melodi tekrarı, enstrüman sesleri ve nota şarkıları!',
      yol: './oyunlar/muzik/index.html',
      yas: '4–8 Yaş',
      zorlukSeviyesi: 2,
      zorlukEtiketi: 'Ksilofon • Çalgılar • Nota',
      temaRengi: '#F59E0B',
      temaZemin: '#FFF8E5',
      onizlemeSvg: `
        <svg viewBox="0 0 240 168" fill="none" role="img" aria-label="Müzik ve Ritim Bahçesi önizlemesi">
          <rect x="0" y="0" width="240" height="168" rx="22" fill="#FFF8E5"/>
          <circle cx="28" cy="28" r="24" fill="#FFE4A3" opacity="0.75"/>
          <circle cx="212" cy="142" r="28" fill="#FFD4E5" opacity="0.7"/>

          <!-- Ahşap ksilofon çerçevesi -->
          <rect x="22" y="54" width="196" height="96" rx="20" fill="#F2D7AA" stroke="#C99E5E" stroke-width="3.5"/>

          <!-- 6 renkli ksilofon tuşu -->
          <rect x="34" y="64" width="24" height="76" rx="8" fill="#FF595E" stroke="#C72E34" stroke-width="2.2"/>
          <rect x="64" y="68" width="24" height="72" rx="8" fill="#FF924C" stroke="#C9611C" stroke-width="2.2"/>
          <rect x="94" y="72" width="24" height="68" rx="8" fill="#FFCA3A" stroke="#C48F00" stroke-width="2.2"/>
          <rect x="124" y="76" width="24" height="64" rx="8" fill="#2EC982" stroke="#17945A" stroke-width="2.2"/>
          <rect x="154" y="80" width="24" height="60" rx="8" fill="#3D8BFF" stroke="#1D5DC7" stroke-width="2.2"/>
          <rect x="184" y="84" width="24" height="56" rx="8" fill="#8A5CF6" stroke="#5F33C7" stroke-width="2.2"/>

          <!-- Çivi noktaları -->
          <g fill="#FFFFFF" opacity="0.85">
            <circle cx="46" cy="74" r="3"/><circle cx="76" cy="78" r="3"/><circle cx="106" cy="82" r="3"/>
            <circle cx="136" cy="86" r="3"/><circle cx="166" cy="90" r="3"/><circle cx="196" cy="94" r="3"/>
          </g>

          <!-- Uçuşan neşeli müzik notaları -->
          <g fill="#EC4899">
            <circle cx="66" cy="36" r="6"/><rect x="70" y="16" width="3.5" height="20" rx="1.5"/>
            <circle cx="88" cy="32" r="6"/><rect x="92" y="12" width="3.5" height="20" rx="1.5"/>
            <path d="M70 16L95.5 12V18L70 22Z"/>
          </g>
          <g fill="#3D8BFF">
            <circle cx="154" cy="38" r="6"/><rect x="158" y="18" width="3.5" height="20" rx="1.5"/>
            <path d="M158 18C166 18 170 22 170 28C166 25 162 24 158 24Z"/>
          </g>
        </svg>
      `
    },
    {
      id: 'doga',
      ad: 'Doğa ve Bilim Kaşifi',
      aciklama: '60 bölümlü keşif! Hayvan yaşam alanları, dört mevsim, geri dönüşüm ve sağlıklı besinler.',
      yol: './oyunlar/doga/index.html',
      yas: '4–8 Yaş',
      zorlukSeviyesi: 2,
      zorlukEtiketi: 'Yaşam • Mevsim • ♻️',
      temaRengi: '#22A559',
      temaZemin: '#E9FBF0',
      onizlemeSvg: `
        <svg viewBox="0 0 240 168" fill="none" role="img" aria-label="Doğa ve Bilim Kaşifi önizlemesi">
          <rect x="0" y="0" width="240" height="168" rx="22" fill="#E9FBF0"/>
          <circle cx="30" cy="26" r="24" fill="#C2F2D5" opacity="0.75"/>
          <circle cx="212" cy="144" r="28" fill="#FFE6B3" opacity="0.75"/>

          <!-- Ortada gülen Dünya gezegeni -->
          <circle cx="120" cy="76" r="46" fill="#4DB5FF" stroke="#1E74C7" stroke-width="3.5"/>
          <path d="M90 52C102 44 116 48 118 58C120 68 106 72 100 82C94 92 84 86 82 74C80 64 84 56 90 52Z" fill="#34C770"/>
          <path d="M132 46C146 46 158 56 156 70C154 82 142 88 134 80C126 72 124 54 132 46Z" fill="#34C770"/>
          <path d="M116 92C128 90 144 96 140 108C136 116 116 118 110 108C106 102 108 94 116 92Z" fill="#34C770"/>
          <!-- Sevimli yüz -->
          <circle cx="107" cy="72" r="3.2" fill="#2B3044"/><circle cx="133" cy="72" r="3.2" fill="#2B3044"/>
          <path d="M112 82Q120 89 128 82" stroke="#2B3044" stroke-width="2.6" stroke-linecap="round"/>

          <!-- Sol üst: Güneş • Sağ üst: Yaprak -->
          <circle cx="44" cy="48" r="14" fill="#FFD133" stroke="#D98A00" stroke-width="2.4"/>
          <path d="M196 34C206 42 208 56 198 66C190 66 182 58 184 46C186 38 190 36 196 34Z" fill="#22A559" stroke="#146B38" stroke-width="2.2"/>

          <!-- Altta 3 mini geri dönüşüm kutusu (Mavi, Sarı, Yeşil) -->
          <g transform="translate(52, 128)">
            <rect x="0" y="0" width="34" height="28" rx="7" fill="#3B82F6" stroke="#1D4ED8" stroke-width="2.2"/>
            <text x="17" y="20" text-anchor="middle" font-size="15" fill="#FFFFFF">♻</text>
            <rect x="51" y="0" width="34" height="28" rx="7" fill="#FBBF24" stroke="#B45309" stroke-width="2.2"/>
            <text x="68" y="20" text-anchor="middle" font-size="15" fill="#78350F">♻</text>
            <rect x="102" y="0" width="34" height="28" rx="7" fill="#22C55E" stroke="#15803D" stroke-width="2.2"/>
            <text x="119" y="20" text-anchor="middle" font-size="15" fill="#FFFFFF">♻</text>
          </g>
        </svg>
      `
    },
    {
      id: 'macera',
      ad: 'Halp’in Macerası',
      aciklama: '60 bölümlü eğitici Mario tarzı macera! ? bilgi kutularını çöz, Süper Mantar ve Hız Yıldızı kap, bayrağa ulaş!',
      yol: './oyunlar/macera/index.html',
      yas: '4–8 Yaş',
      zorlukSeviyesi: 2,
      zorlukEtiketi: 'Vadi • Çöl • Bulut',
      temaRengi: '#E63946',
      temaZemin: '#E5F6FF',
      onizlemeSvg: `
        <svg viewBox="0 0 240 168" fill="none" role="img" aria-label="Halp’in Macerası önizlemesi">
          <!-- Gökyüzü ve bulut -->
          <rect x="0" y="0" width="240" height="168" rx="22" fill="#7BD5FF"/>
          <circle cx="48" cy="34" r="14" fill="#FFFFFF" opacity="0.9"/>
          <circle cx="62" cy="28" r="17" fill="#FFFFFF" opacity="0.9"/>
          <circle cx="78" cy="34" r="13" fill="#FFFFFF" opacity="0.9"/>
          <circle cx="204" cy="30" r="16" fill="#FFE066"/>

          <!-- Uzak yeşil tepe -->
          <path d="M0 132Q65 78 130 132Z" fill="#63C784"/>
          <path d="M110 132Q175 88 240 132Z" fill="#4DB872"/>

          <!-- Havada Tuğla + Altın ? Soru Kutusu + Tuğla -->
          <g transform="translate(86, 36)">
            <rect x="0" y="0" width="26" height="26" rx="5" fill="#D97B3E" stroke="#8C4317" stroke-width="2.2"/>
            <line x1="2" y1="13" x2="24" y2="13" stroke="#8C4317" stroke-width="1.8"/>
            <rect x="28" y="0" width="28" height="26" rx="6" fill="#FFD43B" stroke="#B87600" stroke-width="2.4"/>
            <text x="42" y="19" text-anchor="middle" font-family="ui-rounded, system-ui, sans-serif" font-size="18" font-weight="900" fill="#FFFFFF">?</text>
            <rect x="58" y="0" width="26" height="26" rx="5" fill="#D97B3E" stroke="#8C4317" stroke-width="2.2"/>
            <line x1="60" y1="13" x2="82" y2="13" stroke="#8C4317" stroke-width="1.8"/>
          </g>

          <!-- Parlayan altın yıldızlar -->
          <path d="M128 11L130.6 16.5L136.6 17.3L132.2 21.4L133.3 27.3L128 24.4L122.7 27.3L123.8 21.4L119.4 17.3L125.4 16.5Z" fill="#FFD43B" stroke="#B87600" stroke-width="1.4"/>

          <!-- Klasik yeşil Mario borusu -->
          <rect x="148" y="102" width="30" height="32" fill="#24B35B" stroke="#147A3B" stroke-width="2.4"/>
          <rect x="143" y="92" width="40" height="12" rx="4" fill="#32C86D" stroke="#147A3B" stroke-width="2.4"/>

          <!-- Sağda yıldızlı bayrak direği -->
          <rect x="206" y="48" width="5" height="84" fill="#E2E8F0" stroke="#475569" stroke-width="1.6"/>
          <path d="M211 54L232 63L211 72Z" fill="#E63946" stroke="#9B1D26" stroke-width="1.6"/>
          <circle cx="208.5" cy="44" r="6" fill="#FFD43B" stroke="#B87600" stroke-width="1.6"/>

          <!-- Zıplayan Kahraman HALP! -->
          <g transform="translate(68, 92)">
            <!-- Kırmızı ayakkabılar & bacaklar -->
            <rect x="-10" y="12" width="9" height="6" rx="3" fill="#E63946" stroke="#2B3044" stroke-width="1.6"/>
            <rect x="3" y="8" width="9" height="6" rx="3" fill="#E63946" stroke="#2B3044" stroke-width="1.6"/>
            <!-- Geometrik mont gövde -->
            <rect x="-10" y="-4" width="20" height="16" rx="6" fill="#4B525E" stroke="#2E333C" stroke-width="2"/>
            <path d="M-4 -4L0 2L4 -4Z" fill="#FFFFFF"/>
            <!-- Kafa + Altın saç -->
            <circle cx="0" cy="-14" r="12" fill="#FFE4C9" stroke="#5A3E2B" stroke-width="2"/>
            <path d="M-12 -14C-14 -24 -6 -29 5 -27C14 -25 14 -17 11 -13C7 -17 2 -16 -2 -17C-6 -16 -9 -17 -12 -14Z" fill="#EDBE45" stroke="#6B4A23" stroke-width="2"/>
            <circle cx="-3" cy="-13" r="2.1" fill="#3B251B"/>
            <circle cx="5" cy="-13" r="2.1" fill="#3B251B"/>
            <path d="M-1 -8Q2 -5 5 -8" stroke="#5A3E2B" stroke-width="1.8" stroke-linecap="round"/>
          </g>

          <!-- Çim & Toprak zemin -->
          <rect x="0" y="132" width="240" height="36" fill="#C68447"/>
          <rect x="0" y="128" width="240" height="14" rx="5" fill="#2DB964" stroke="#1C8E48" stroke-width="2"/>
        </svg>
      `
    },
    {
      id: 'boyama',
      ad: 'Boyama ve Çizim Defteri',
      aciklama: '48 sayfa ve 4 mod: detaylı boyama, Sayı ile Boya, İşlem ile Boya, Piksel Boyama ve Sihirli Ayna çizimi!',
      yol: './oyunlar/boyama/index.html',
      yas: '4–8 Yaş',
      zorlukSeviyesi: 1,
      zorlukEtiketi: '48 Sayfa • 4 Boyama Türü',
      temaRengi: '#FF5C93',
      temaZemin: '#FFF0F6',
      onizlemeSvg: `
        <svg viewBox="0 0 240 168" fill="none" role="img" aria-label="Boyama ve Çizim Defteri önizlemesi">
          <rect x="0" y="0" width="240" height="168" rx="22" fill="#FFF0F6"/>
          <circle cx="32" cy="28" r="22" fill="#FFD6E7" opacity="0.8"/>
          <circle cx="208" cy="140" r="26" fill="#FFF0B8" opacity="0.8"/>
          <!-- Ressam Paleti -->
          <path d="M56 88C56 48 94 26 138 30C178 34 202 60 198 92C195 114 176 118 162 114C148 110 144 128 134 136C116 148 56 132 56 88Z" fill="#FFE6B3" stroke="#9C6500" stroke-width="3.2"/>
          <circle cx="94" cy="64" r="11" fill="#FF4D5A" stroke="#2B3044" stroke-width="2"/>
          <circle cx="128" cy="52" r="11" fill="#FFD43B" stroke="#2B3044" stroke-width="2"/>
          <circle cx="162" cy="64" r="11" fill="#22A559" stroke="#2B3044" stroke-width="2"/>
          <circle cx="172" cy="94" r="11" fill="#339AF0" stroke="#2B3044" stroke-width="2"/>
          <circle cx="88" cy="98" r="11" fill="#9775FA" stroke="#2B3044" stroke-width="2"/>
          <circle cx="122" cy="112" r="10" fill="#FFF0F6" stroke="#9C6500" stroke-width="2.5"/>
          <!-- Fırça -->
          <g transform="rotate(-32 162 112)">
            <rect x="130" y="106" width="66" height="11" rx="5" fill="#FF922B" stroke="#2B3044" stroke-width="2.2"/>
            <path d="M112 111.5C118 103 128 103 132 107V116C128 120 118 120 112 111.5Z" fill="#FF5C93" stroke="#2B3044" stroke-width="2.2"/>
          </g>
        </svg>
      `
    },
    {
      id: 'yapboz',
      ad: 'Yapboz Bahçesi',
      aciklama: '60 bölümlü yapboz (puzzle) macerası! 4, 6, 9 ve 12 parçalık sevimli resimleri tamamla!',
      yol: './oyunlar/yapboz/index.html',
      yas: '4–8 Yaş',
      zorlukSeviyesi: 2,
      zorlukEtiketi: '4 • 6 • 9–12 Parça',
      temaRengi: '#8B5CF6',
      temaZemin: '#F5EEFF',
      onizlemeSvg: `
        <svg viewBox="0 0 240 168" fill="none" role="img" aria-label="Yapboz Bahçesi önizlemesi">
          <rect x="0" y="0" width="240" height="168" rx="22" fill="#F5EEFF"/>
          <circle cx="28" cy="144" r="24" fill="#E3D4FF" opacity="0.8"/>
          <circle cx="212" cy="24" r="24" fill="#FFE6B3" opacity="0.8"/>
          <!-- 4 Renkli Yapboz Parçası -->
          <g transform="translate(56, 24)">
            <rect x="0" y="0" width="58" height="58" rx="12" fill="#FF6B6B" stroke="#FFFFFF" stroke-width="3"/>
            <circle cx="58" cy="29" r="10" fill="#FF6B6B"/>
            <rect x="64" y="0" width="58" height="58" rx="12" fill="#FFD43B" stroke="#FFFFFF" stroke-width="3"/>
            <circle cx="93" cy="58" r="10" fill="#FFD43B"/>
            <rect x="0" y="64" width="58" height="58" rx="12" fill="#32C86D" stroke="#FFFFFF" stroke-width="3"/>
            <circle cx="29" cy="64" r="10" fill="#32C86D"/>
            <rect x="74" y="72" width="58" height="58" rx="12" fill="#38BDF8" stroke="#FFFFFF" stroke-width="3" transform="rotate(8 103 101)"/>
            <path d="M98 86L102 94L111 95L104 101L106 110L98 106L90 110L92 101L85 95L94 94Z" fill="#FFF3B0"/>
          </g>
        </svg>
      `
    },
    {
      id: 'uzay',
      ad: 'Halp ile Uzay Macerası',
      aciklama: '60 bölümlü Güneş Sistemi roket uçuşu! Göktaşlarından kaç, yıldızları topla, 8 gezegeni keşfet!',
      yol: './oyunlar/uzay/index.html',
      yas: '4–8 Yaş',
      zorlukSeviyesi: 2,
      zorlukEtiketi: '60 Bölüm • 8 Gezegen',
      temaRengi: '#3B49DF',
      temaZemin: '#EEF2FF',
      onizlemeSvg: `
        <svg viewBox="0 0 240 168" fill="none" role="img" aria-label="Halp ile Uzay Macerası önizlemesi">
          <rect x="0" y="0" width="240" height="168" rx="22" fill="#182154"/>
          <!-- Yıldızlar -->
          <circle cx="28" cy="28" r="2.5" fill="#FFFFFF" opacity="0.9"/>
          <circle cx="76" cy="20" r="2" fill="#FFE066" opacity="0.9"/>
          <circle cx="136" cy="30" r="2.5" fill="#FFFFFF" opacity="0.8"/>
          <circle cx="44" cy="138" r="2.5" fill="#FFE066" opacity="0.9"/>
          <circle cx="118" cy="148" r="2" fill="#FFFFFF" opacity="0.85"/>
          <circle cx="212" cy="132" r="2.5" fill="#FFE066" opacity="0.85"/>
          <!-- Satürn -->
          <g transform="translate(184, 52)">
            <ellipse cx="0" cy="4" rx="40" ry="10" transform="rotate(-18)" fill="none" stroke="#FFE066" stroke-width="6" opacity="0.85"/>
            <circle cx="0" cy="0" r="24" fill="#FACC15" stroke="#B45309" stroke-width="2.5"/>
            <path d="M-21 -6Q0 -12 21 -6" stroke="#F59E0B" stroke-width="3.5" stroke-linecap="round"/>
            <path d="M-22 6Q0 12 22 6" stroke="#F59E0B" stroke-width="3.5" stroke-linecap="round"/>
          </g>
          <!-- Altın Uzay Yıldızı -->
          <path d="M138 112L142 120L151 121L144 127L146 136L138 131L130 136L132 127L125 121L134 120Z" fill="#FFD43B" stroke="#B87600" stroke-width="2"/>
          <!-- Halp'in Uzay Roketi -->
          <g transform="translate(82, 92) rotate(-14)">
            <path d="M-30 -8L-54 0L-30 8Z" fill="#FF922B"/>
            <path d="M-30 -4L-44 0L-30 4Z" fill="#FFE066"/>
            <path d="M-22 -13L-34 -25L-8 -13Z" fill="#E63946"/>
            <path d="M-22 13L-34 25L-8 13Z" fill="#E63946"/>
            <path d="M38 0Q18 -20 -26 -15L-26 15Q18 20 38 0Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="2.6"/>
            <path d="M38 0Q26 -11 16 -13L16 13Q26 11 38 0Z" fill="#E63946"/>
            <circle cx="-1" cy="0" r="12" fill="#74C0FC" stroke="#1D4FB8" stroke-width="2.5"/>
            <circle cx="-1" cy="2" r="7.5" fill="#FFE4C9"/>
            <path d="M-8.5 0A7.5 7.5 0 0 1 6.5 0Z" fill="#EDBE45"/>
            <circle cx="-3.5" cy="2" r="1.4" fill="#2B3044"/>
            <circle cx="1.5" cy="2" r="1.4" fill="#2B3044"/>
          </g>
        </svg>
      `
    },
    {
      id: 'ingilizce',
      ad: 'Halp ile İlk İngilizce',
      aciklama: '60 bölümlü sesli İngilizce kelime oyunu! Renkler, sayılar, hayvanlar ve meyveleri Halp’le öğren!',
      yol: './oyunlar/ingilizce/index.html',
      yas: '4–8 Yaş',
      zorlukSeviyesi: 1,
      zorlukEtiketi: '60 Bölüm • 24 Sesli Kelime',
      temaRengi: '#0EA5E9',
      temaZemin: '#E0F2FE',
      onizlemeSvg: `
        <svg viewBox="0 0 240 168" fill="none" role="img" aria-label="Halp ile İlk İngilizce Kelimeler önizlemesi">
          <rect x="0" y="0" width="240" height="168" rx="22" fill="#E0F2FE"/>
          <circle cx="30" cy="28" r="24" fill="#BAE6FD" opacity="0.8"/>
          <circle cx="212" cy="142" r="26" fill="#FEF08A" opacity="0.8"/>
          <!-- Üstte "ABC • Hello!" konuşma rozeti -->
          <rect x="34" y="16" width="172" height="44" rx="22" fill="#0284C7" stroke="#FFFFFF" stroke-width="3"/>
          <text x="120" y="45" text-anchor="middle" font-family="ui-rounded, system-ui, sans-serif" font-size="22" font-weight="900" fill="#FFFFFF">Hello! • ABC</text>
          <!-- Altta 2 sevimli resimli kelime kartı: Apple & Cat -->
          <g transform="translate(26, 74)">
            <rect x="0" y="0" width="88" height="78" rx="16" fill="#FFFFFF" stroke="#7DD3FC" stroke-width="3"/>
            <path d="M44 20C34 18 26 26 26 36C26 48 34 56 44 54C54 56 62 48 62 36C62 26 54 18 44 20Z" fill="#EF4444" stroke="#991B1B" stroke-width="2.4"/>
            <path d="M44 20C44 14 47 11 50 10" stroke="#78350F" stroke-width="2.6" stroke-linecap="round"/>
            <path d="M47 16C52 10 58 11 59 17C54 19 49 19 47 16Z" fill="#22C55E"/>
            <text x="44" y="70" text-anchor="middle" font-family="ui-rounded, system-ui, sans-serif" font-size="13" font-weight="900" fill="#0369A1">Apple</text>
          </g>
          <g transform="translate(126, 74)">
            <rect x="0" y="0" width="88" height="78" rx="16" fill="#FFFFFF" stroke="#FDBA74" stroke-width="3"/>
            <polygon points="28,28 32,12 42,22" fill="#FB923C" stroke="#7C2D12" stroke-width="2"/>
            <polygon points="60,28 56,12 46,22" fill="#FB923C" stroke="#7C2D12" stroke-width="2"/>
            <circle cx="44" cy="36" r="17" fill="#FDBA74" stroke="#7C2D12" stroke-width="2.2"/>
            <circle cx="38" cy="34" r="2.2" fill="#2B3044"/><circle cx="50" cy="34" r="2.2" fill="#2B3044"/>
            <polygon points="41,39 47,39 44,42" fill="#F43F5E"/>
            <text x="44" y="70" text-anchor="middle" font-family="ui-rounded, system-ui, sans-serif" font-size="13" font-weight="900" fill="#9A3412">Cat</text>
          </g>
        </svg>
      `
    },
    {
      id: 'ikikisilik',
      ad: '2 Kişilik Kardeş Yarışı',
      aciklama: 'Aynı ekranda iki kardeş ya da anne-baba ile 4 hızlı mini yarış: Renk, Toplama, Hayvan & Yıldız!',
      yol: './oyunlar/ikikisilik/index.html',
      yas: '4–8 Yaş',
      zorlukSeviyesi: 1,
      zorlukEtiketi: '2 Kişilik • 4 Mini Yarış',
      temaRengi: '#F97316',
      temaZemin: '#FFF7ED',
      onizlemeSvg: `
        <svg viewBox="0 0 240 168" fill="none" role="img" aria-label="2 Kişilik Kardeş Yarışı önizlemesi">
          <rect x="0" y="0" width="240" height="168" rx="22" fill="#FFF7ED"/>
          <rect x="12" y="14" width="102" height="140" rx="18" fill="#DBEAFE" stroke="#3B82F6" stroke-width="3"/>
          <rect x="126" y="14" width="102" height="140" rx="18" fill="#FFEDD5" stroke="#F97316" stroke-width="3"/>
          <text x="63" y="54" text-anchor="middle" font-family="ui-rounded, system-ui, sans-serif" font-size="14" font-weight="900" fill="#1D4ED8">1. Oyuncu</text>
          <text x="177" y="54" text-anchor="middle" font-family="ui-rounded, system-ui, sans-serif" font-size="14" font-weight="900" fill="#C2410C">2. Oyuncu</text>
          <circle cx="63" cy="100" r="24" fill="#3B82F6"/><text x="63" y="109" text-anchor="middle" font-size="24">⭐</text>
          <circle cx="177" cy="100" r="24" fill="#F97316"/><text x="177" y="109" text-anchor="middle" font-size="24">🏆</text>
          <circle cx="120" cy="84" r="22" fill="#1E293B" stroke="#FACC15" stroke-width="3"/>
          <text x="120" y="90" text-anchor="middle" font-family="ui-rounded, system-ui, sans-serif" font-size="16" font-weight="900" fill="#FDE047">VS</text>
        </svg>
      `
    },
    {
      id: 'dinozor',
      ad: 'Dinozor Kazı & Fosil',
      aciklama: '60 bölümlü kazı macerası! Parmağınla kumu kaz, fosil kemiklerini bul ve 12 dinozoru keşfet!',
      yol: './oyunlar/dinozor/index.html',
      yas: '4–8 Yaş',
      zorlukSeviyesi: 2,
      zorlukEtiketi: '60 Bölüm • 12 Fosil',
      temaRengi: '#D97706',
      temaZemin: '#FEF3C7',
      onizlemeSvg: `
        <svg viewBox="0 0 240 168" fill="none" role="img" aria-label="Dinozor Kazı ve Fosil Müzesi önizlemesi">
          <rect x="0" y="0" width="240" height="168" rx="22" fill="#FEF3C7"/>
          <rect x="18" y="22" width="204" height="124" rx="20" fill="#D97706" stroke="#78350F" stroke-width="3.5"/>
          <circle cx="118" cy="84" r="46" fill="#FFFBEB"/>
          <rect x="86" y="76" width="64" height="16" rx="7" fill="#FFFFFF" stroke="#B45309" stroke-width="3"/>
          <circle cx="86" cy="76" r="9" fill="#FFFFFF" stroke="#B45309" stroke-width="3"/>
          <circle cx="86" cy="92" r="9" fill="#FFFFFF" stroke="#B45309" stroke-width="3"/>
          <circle cx="150" cy="76" r="9" fill="#FFFFFF" stroke="#B45309" stroke-width="3"/>
          <circle cx="150" cy="92" r="9" fill="#FFFFFF" stroke="#B45309" stroke-width="3"/>
          <text x="44" y="54" font-size="26">🦖</text>
          <text x="176" y="130" font-size="26">⛏️</text>
        </svg>
      `
    },
    {
      id: 'harita',
      ad: 'Türkiye & Dünya Haritası',
      aciklama: '60 bölümlü coğrafya keşfi! Türkiye şehirleri, kıtalar, hayvanlar ve dünya bayraklarını tanı!',
      yol: './oyunlar/harita/index.html',
      yas: '4–8 Yaş',
      zorlukSeviyesi: 2,
      zorlukEtiketi: '60 Bölüm • 🇹🇷 🌍 🚩',
      temaRengi: '#0D9488',
      temaZemin: '#CCFBF1',
      onizlemeSvg: `
        <svg viewBox="0 0 240 168" fill="none" role="img" aria-label="Türkiye ve Dünya Haritası önizlemesi">
          <rect x="0" y="0" width="240" height="168" rx="22" fill="#CCFBF1"/>
          <rect x="14" y="16" width="212" height="136" rx="20" fill="#BAE6FD" stroke="#0D9488" stroke-width="3.2"/>
          <path d="M36 62L82 48L142 46L198 58L208 94L188 122L126 126L54 114L32 88Z" fill="#FDE68A" stroke="#D97706" stroke-width="3" stroke-linejoin="round"/>
          <circle cx="84" cy="64" r="6" fill="#EF4444" stroke="#FFFFFF" stroke-width="2"/>
          <circle cx="122" cy="82" r="6" fill="#2563EB" stroke="#FFFFFF" stroke-width="2"/>
          <circle cx="154" cy="96" r="6" fill="#16A34A" stroke="#FFFFFF" stroke-width="2"/>
          <text x="58" y="48" font-size="22">🇹🇷</text>
          <text x="172" y="48" font-size="22">🌍</text>
          <text x="176" y="134" font-size="22">🎈</text>
        </svg>
      `
    },
    {
      id: 'trafik',
      ad: 'Trafik & Güvenli Şehir',
      aciklama: '60 bölümlü sürüş macerası! Kırmızı ışıkta DUR, yeşil ışıkta GİT ve yaya geçidinde yol ver!',
      yol: './oyunlar/trafik/index.html',
      yas: '4–8 Yaş',
      zorlukSeviyesi: 1,
      zorlukEtiketi: '60 Bölüm • 🚦 🚸 🚗',
      temaRengi: '#16A34A',
      temaZemin: '#DCFCE7',
      onizlemeSvg: `
        <svg viewBox="0 0 240 168" fill="none" role="img" aria-label="Trafik ve Güvenli Şehir önizlemesi">
          <rect x="0" y="0" width="240" height="168" rx="22" fill="#BAE6FD"/>
          <rect x="0" y="96" width="240" height="72" rx="16" fill="#334155"/>
          <rect x="20" y="128" width="34" height="6" rx="3" fill="#FACC15"/>
          <rect x="76" y="128" width="34" height="6" rx="3" fill="#FACC15"/>
          <rect x="132" y="128" width="34" height="6" rx="3" fill="#FACC15"/>
          <rect x="184" y="22" width="34" height="68" rx="10" fill="#1E293B" stroke="#FFFFFF" stroke-width="2.4"/>
          <circle cx="201" cy="39" r="8" fill="#EF4444"/>
          <circle cx="201" cy="56" r="8" fill="#FACC15"/>
          <circle cx="201" cy="73" r="8" fill="#22C55E"/>
          <rect x="44" y="96" width="84" height="30" rx="11" fill="#EF4444" stroke="#991B1B" stroke-width="2.6"/>
          <rect x="64" y="78" width="44" height="22" rx="9" fill="#FCA5A5" stroke="#991B1B" stroke-width="2.4"/>
          <circle cx="64" cy="128" r="11" fill="#0F172A"/><circle cx="108" cy="128" r="11" fill="#0F172A"/>
          <circle cx="64" cy="128" r="4" fill="#E2E8F0"/><circle cx="108" cy="128" r="4" fill="#E2E8F0"/>
        </svg>
      `
    }
  ];
})(window);
