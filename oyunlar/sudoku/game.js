/* ==========================================================================
   Çocuk Oyun — Çocuk Sudokusu (oyunlar/sudoku/game.js)
   - Oyun öncesi isim, tema ve dünya (4x4 / 6x6 / 9x9) seçimi
   - 60 bölümlü (her dünyada 20 bölüm) Candy Crush Saga tarzı macera haritası
   - Bitmask MRV hızlandırmalı tek çözümlü 4x4, 6x6 ve 9x9 bulmaca üreteci
   - 4 Evrensel Tema × 9 özel kod içi SVG sembol (36 adet SVG)
   - Süreli oynanış + 1–3 yıldız + yazılı ve sesli (Türkçe) isimli geri bildirim
   ========================================================================== */
(function () {
  'use strict';

  const PROGRESS_KEY = 'cocuk_oyun_sudoku_saga_v1';
  const TEMA_KEY = 'cocuk_oyun_sudoku_tema_v1';

  /* ========================================================================
     1. 3 Dünya ve 60 İlerlemeli Bölüm (Her Dünyada 20 Bölüm)
     ======================================================================== */
  const DUNYALAR = [
    {
      id: 'dunya-4',
      sinif: 'dunya-cayir',
      btnSinif: 'dunya-4',
      ad: 'Güneşli Çayır',
      kisaAd: 'Çayır',
      boyutEtiket: '4×4',
      size: 4,
      boxRows: 2,
      boxCols: 2,
      ilkBolum: 1,
      sonBolum: 20
    },
    {
      id: 'dunya-6',
      sinif: 'dunya-orman',
      btnSinif: 'dunya-6',
      ad: 'Gökkuşağı Ormanı',
      kisaAd: 'Orman',
      boyutEtiket: '6×6',
      size: 6,
      boxRows: 2,
      boxCols: 3,
      ilkBolum: 21,
      sonBolum: 40
    },
    {
      id: 'dunya-9',
      sinif: 'dunya-yildiz',
      btnSinif: 'dunya-9',
      ad: 'Yıldız Dağı',
      kisaAd: 'Yıldız',
      boyutEtiket: '9×9',
      size: 9,
      boxRows: 3,
      boxCols: 3,
      ilkBolum: 41,
      sonBolum: 60
    }
  ];

  function bolumListesiOlustur() {
    const liste = [];

    // Dünya 1: 4x4 (Bölüm 1-20)
    const bos4 = [4, 4, 5, 5, 5, 6, 6, 6, 7, 7, 7, 8, 8, 8, 9, 9, 9, 10, 10, 11];
    for (let i = 0; i < 20; i++) {
      const h3 = 45 + i * 4;
      liste.push({
        no: 1 + i,
        dunyaId: 'dunya-4',
        size: 4,
        boxRows: 2,
        boxCols: 2,
        empties: bos4[i],
        zorlukAd: i < 10 ? 'Başlangıç' : 'Orta',
        hedef3: h3,
        hedef2: h3 * 2
      });
    }

    // Dünya 2: 6x6 (Bölüm 21-40)
    const bos6 = [10, 10, 11, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 18, 19, 20, 21, 22];
    for (let i = 0; i < 20; i++) {
      const h3 = 120 + i * 8;
      liste.push({
        no: 21 + i,
        dunyaId: 'dunya-6',
        size: 6,
        boxRows: 2,
        boxCols: 3,
        empties: bos6[i],
        zorlukAd: i < 10 ? 'Orta' : 'Usta',
        hedef3: h3,
        hedef2: Math.round(h3 * 1.85)
      });
    }

    // Dünya 3: 9x9 (Bölüm 41-60)
    const bos9 = [20, 22, 24, 25, 27, 28, 30, 31, 33, 34, 36, 37, 39, 40, 41, 43, 44, 45, 46, 48];
    for (let i = 0; i < 20; i++) {
      const h3 = 280 + i * 20;
      liste.push({
        no: 41 + i,
        dunyaId: 'dunya-9',
        size: 9,
        boxRows: 3,
        boxCols: 3,
        empties: bos9[i],
        zorlukAd: i < 10 ? 'İleri' : 'Şampiyon',
        hedef3: h3,
        hedef2: Math.round(h3 * 1.8)
      });
    }
    return liste;
  }

  const BOLUMLER = bolumListesiOlustur();

  /* 20 düğümlü kıvrımlı S-yolu koordinatları (% cinsinden) */
  const SAGA_NOKTALAR = [
    { x: 20, y: 5.5 },  { x: 52, y: 7.0 },  { x: 82, y: 10.5 },
    { x: 64, y: 16.5 }, { x: 24, y: 18.5 },
    { x: 18, y: 26.0 }, { x: 52, y: 27.5 }, { x: 82, y: 31.5 },
    { x: 64, y: 37.5 }, { x: 24, y: 39.5 },
    { x: 18, y: 47.0 }, { x: 52, y: 48.5 }, { x: 82, y: 52.5 },
    { x: 64, y: 58.5 }, { x: 24, y: 60.5 },
    { x: 18, y: 68.0 }, { x: 52, y: 69.5 }, { x: 82, y: 73.5 },
    { x: 56, y: 82.0 }, { x: 24, y: 90.0 }
  ];

  /* ========================================================================
     2. 4 Evrensel Tema × 9 Özel Kod İçi SVG Sembol (4x4, 6x6 ve 9x9 uyumlu)
     ======================================================================== */
  const TEMALAR = {
    hayvanlar: {
      id: 'hayvanlar',
      ad: 'Hayvanlar',
      semboller: [
        /* 1: Aslan */
        {
          ad: 'Aslan',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <g fill="#F28C18">
              <circle cx="32" cy="11" r="8"/><circle cx="46" cy="16" r="8"/>
              <circle cx="53" cy="30" r="8"/><circle cx="48" cy="45" r="8"/>
              <circle cx="32" cy="52" r="8"/><circle cx="16" cy="45" r="8"/>
              <circle cx="11" cy="30" r="8"/><circle cx="18" cy="16" r="8"/>
            </g>
            <circle cx="18" cy="21" r="6" fill="#FFD166"/><circle cx="46" cy="21" r="6" fill="#FFD166"/>
            <circle cx="32" cy="33" r="18" fill="#FFD166"/>
            <circle cx="25" cy="30" r="3" fill="#2B3044"/><circle cx="39" cy="30" r="3" fill="#2B3044"/>
            <circle cx="24" cy="29" r="1.1" fill="#FFFFFF"/><circle cx="38" cy="29" r="1.1" fill="#FFFFFF"/>
            <ellipse cx="32" cy="37.5" rx="7" ry="5" fill="#FFF3C4"/>
            <path d="M29 35.5H35L32 39Z" fill="#C45D18"/>
            <path d="M28 41.5Q32 45 36 41.5" stroke="#2B3044" stroke-width="2.2" stroke-linecap="round"/>
          </svg>`
        },
        /* 2: Panda */
        {
          ad: 'Panda',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <circle cx="15" cy="17" r="9" fill="#2B3044"/><circle cx="49" cy="17" r="9" fill="#2B3044"/>
            <circle cx="32" cy="35" r="22" fill="#FFFFFF" stroke="#2B3044" stroke-width="2.6"/>
            <ellipse cx="22.5" cy="33" rx="6.5" ry="7.8" transform="rotate(-14 22.5 33)" fill="#2B3044"/>
            <ellipse cx="41.5" cy="33" rx="6.5" ry="7.8" transform="rotate(14 41.5 33)" fill="#2B3044"/>
            <circle cx="23.5" cy="32" r="2.5" fill="#FFFFFF"/><circle cx="40.5" cy="32" r="2.5" fill="#FFFFFF"/>
            <circle cx="17" cy="42" r="3.6" fill="#FF9EB5" opacity="0.65"/><circle cx="47" cy="42" r="3.6" fill="#FF9EB5" opacity="0.65"/>
            <ellipse cx="32" cy="40.5" rx="4.2" ry="3" fill="#2B3044"/>
            <path d="M27.5 45.5Q32 49.5 36.5 45.5" stroke="#2B3044" stroke-width="2.4" stroke-linecap="round"/>
          </svg>`
        },
        /* 3: Kurbağa */
        {
          ad: 'Kurbağa',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <circle cx="20" cy="19" r="10.5" fill="#43C65E"/><circle cx="44" cy="19" r="10.5" fill="#43C65E"/>
            <ellipse cx="32" cy="38" rx="24" ry="18" fill="#43C65E"/>
            <ellipse cx="32" cy="44" rx="16" ry="9" fill="#A9F0B2"/>
            <circle cx="20" cy="19" r="6.5" fill="#FFFFFF"/><circle cx="44" cy="19" r="6.5" fill="#FFFFFF"/>
            <circle cx="20.5" cy="19.5" r="3.5" fill="#2B3044"/><circle cx="43.5" cy="19.5" r="3.5" fill="#2B3044"/>
            <circle cx="16" cy="38" r="3.8" fill="#FF8FA3" opacity="0.6"/><circle cx="48" cy="38" r="3.8" fill="#FF8FA3" opacity="0.6"/>
            <path d="M20 39Q32 49 44 39" stroke="#1E5C2E" stroke-width="2.8" stroke-linecap="round"/>
          </svg>`
        },
        /* 4: Tilki */
        {
          ad: 'Tilki',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M12 10L26 22L10 30Z" fill="#F26A2E"/><path d="M52 10L38 22L54 30Z" fill="#F26A2E"/>
            <path d="M14 14L22 22L13 26Z" fill="#FFE0C2"/><path d="M50 14L42 22L51 26Z" fill="#FFE0C2"/>
            <path d="M10 30C10 21 20 17 32 17C44 17 54 21 54 30C54 43 42 54 32 54C22 54 10 43 10 30Z" fill="#F26A2E"/>
            <path d="M11 34C18 33 25 38 32 53C21 53 12 44 11 34Z" fill="#FFF7EB"/>
            <path d="M53 34C46 33 39 38 32 53C43 53 52 44 53 34Z" fill="#FFF7EB"/>
            <circle cx="23.5" cy="32" r="3.1" fill="#2B3044"/><circle cx="40.5" cy="32" r="3.1" fill="#2B3044"/>
            <circle cx="32" cy="44" r="3.6" fill="#2B3044"/>
          </svg>`
        },
        /* 5: Tavşan */
        {
          ad: 'Tavşan',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <ellipse cx="22" cy="18" rx="6.5" ry="15" transform="rotate(-10 22 18)" fill="#E6DEFF" stroke="#8A6CE8" stroke-width="2.2"/>
            <ellipse cx="42" cy="18" rx="6.5" ry="15" transform="rotate(10 42 18)" fill="#E6DEFF" stroke="#8A6CE8" stroke-width="2.2"/>
            <ellipse cx="22.5" cy="19" rx="3.2" ry="9.5" transform="rotate(-10 22.5 19)" fill="#FFB3C6"/>
            <ellipse cx="41.5" cy="19" rx="3.2" ry="9.5" transform="rotate(10 41.5 19)" fill="#FFB3C6"/>
            <circle cx="32" cy="40" r="18.5" fill="#F6F3FF" stroke="#8A6CE8" stroke-width="2.4"/>
            <circle cx="24.5" cy="38" r="3" fill="#2B3044"/><circle cx="39.5" cy="38" r="3" fill="#2B3044"/>
            <ellipse cx="32" cy="43.5" rx="3.6" ry="2.5" fill="#FF7AA2"/>
            <path d="M27.5 47.5Q32 51 36.5 47.5" stroke="#2B3044" stroke-width="2.1" stroke-linecap="round"/>
          </svg>`
        },
        /* 6: Baykuş */
        {
          ad: 'Baykuş',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M13 13L22 18L14 25Z" fill="#3D7BE6"/><path d="M51 13L42 18L50 25Z" fill="#3D7BE6"/>
            <ellipse cx="32" cy="36" rx="22" ry="22" fill="#4C8DFF"/>
            <ellipse cx="32" cy="46" rx="13" ry="10" fill="#D4E6FF"/>
            <circle cx="23" cy="30" r="9" fill="#FFFFFF" stroke="#2A5BB8" stroke-width="2"/>
            <circle cx="41" cy="30" r="9" fill="#FFFFFF" stroke="#2A5BB8" stroke-width="2"/>
            <circle cx="24" cy="30" r="4.2" fill="#2B3044"/><circle cx="40" cy="30" r="4.2" fill="#2B3044"/>
            <path d="M28 36H36L32 43Z" fill="#FFB703" stroke="#D97E00" stroke-width="1.5" stroke-linejoin="round"/>
          </svg>`
        },
        /* 7: Fil */
        {
          ad: 'Fil',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <ellipse cx="13" cy="31" rx="10" ry="15" fill="#8EC5FC" stroke="#5B9AE0" stroke-width="2.2"/>
            <ellipse cx="51" cy="31" rx="10" ry="15" fill="#8EC5FC" stroke="#5B9AE0" stroke-width="2.2"/>
            <ellipse cx="14" cy="32" rx="5.5" ry="9" fill="#FFCAD4"/>
            <ellipse cx="50" cy="32" rx="5.5" ry="9" fill="#FFCAD4"/>
            <circle cx="32" cy="31" r="18" fill="#A6D2FF" stroke="#5B9AE0" stroke-width="2.2"/>
            <circle cx="24.5" cy="27" r="3" fill="#2B3044"/><circle cx="39.5" cy="27" r="3" fill="#2B3044"/>
            <path d="M28 34C28 45 30 54 37 54C40 54 41 51 39 49C36 47 36 42 36 34" fill="#8EC5FC" stroke="#5B9AE0" stroke-width="2.4" stroke-linecap="round"/>
          </svg>`
        },
        /* 8: Arı */
        {
          ad: 'Arı',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <ellipse cx="22" cy="18" rx="10" ry="7" transform="rotate(-25 22 18)" fill="#E0F7FF" stroke="#7CC6E8" stroke-width="2.2"/>
            <ellipse cx="42" cy="18" rx="10" ry="7" transform="rotate(25 42 18)" fill="#E0F7FF" stroke="#7CC6E8" stroke-width="2.2"/>
            <ellipse cx="32" cy="38" rx="20" ry="17" fill="#FFD93D" stroke="#D99B00" stroke-width="2.4"/>
            <path d="M16 32H48M14 40H50M18 47H46" stroke="#2B3044" stroke-width="4.5" stroke-linecap="round"/>
            <circle cx="24" cy="30" r="2.8" fill="#2B3044"/><circle cx="40" cy="30" r="2.8" fill="#2B3044"/>
            <circle cx="19" cy="34" r="3" fill="#FF8FA3" opacity="0.6"/><circle cx="45" cy="34" r="3" fill="#FF8FA3" opacity="0.6"/>
          </svg>`
        },
        /* 9: Penguen */
        {
          ad: 'Penguen',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <ellipse cx="32" cy="35" rx="21" ry="23" fill="#33415C"/>
            <ellipse cx="32" cy="40" rx="14.5" ry="16" fill="#FFFFFF"/>
            <circle cx="24" cy="27" r="3.2" fill="#2B3044"/><circle cx="40" cy="27" r="3.2" fill="#2B3044"/>
            <circle cx="23" cy="26" r="1.2" fill="#FFFFFF"/><circle cx="39" cy="26" r="1.2" fill="#FFFFFF"/>
            <circle cx="18" cy="33" r="3.4" fill="#FF9EB5" opacity="0.7"/><circle cx="46" cy="33" r="3.4" fill="#FF9EB5" opacity="0.7"/>
            <path d="M26 32H38L32 39Z" fill="#FF9F1C" stroke="#D97E00" stroke-width="1.6" stroke-linejoin="round"/>
            <ellipse cx="23" cy="56" rx="5.5" ry="3" fill="#FF9F1C"/><ellipse cx="41" cy="56" rx="5.5" ry="3" fill="#FF9F1C"/>
          </svg>`
        }
      ]
    },

    meyveler: {
      id: 'meyveler',
      ad: 'Meyveler',
      semboller: [
        /* 1: Elma */
        {
          ad: 'Elma',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M32 18C32 11 35 8 38 7" stroke="#7A4B2A" stroke-width="3.6" stroke-linecap="round"/>
            <path d="M33 15C38 8 47 9 49 14C44 19 37 19 33 15Z" fill="#2EC982"/>
            <path d="M32 20C25 16 13 20 13 34C13 48 22 56 32 54C42 56 51 48 51 34C51 20 39 16 32 20Z" fill="#FF595E"/>
            <path d="M21 28C19 32 19 38 21 42" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" opacity="0.5"/>
          </svg>`
        },
        /* 2: Muz */
        {
          ad: 'Muz',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M46 11C49 28 38 46 15 48C12 48.2 10 46 11 43.5C24 38 35 27 39 11.5C39.6 9.5 45.4 9 46 11Z" fill="#FFD13B" stroke="#E09F00" stroke-width="2.4" stroke-linejoin="round"/>
            <path d="M42 12L44 7" stroke="#7A4B2A" stroke-width="3.4" stroke-linecap="round"/>
            <path d="M39 20C36 30 29 38 19 42" stroke="#FFF4B8" stroke-width="3" stroke-linecap="round"/>
          </svg>`
        },
        /* 3: Çilek */
        {
          ad: 'Çilek',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M32 55C21 52 13 40 14 27C15 19 22 16 32 16C42 16 49 19 50 27C51 40 43 52 32 55Z" fill="#FF4D6D"/>
            <path d="M18 19C22 13 28 16 32 10C36 16 42 13 46 19C41 21 36 20 32 23C28 20 23 21 18 19Z" fill="#2EC982" stroke="#1E9B61" stroke-width="1.6" stroke-linejoin="round"/>
            <g fill="#FFE66D">
              <ellipse cx="24" cy="29" rx="1.8" ry="2.6"/><ellipse cx="32" cy="28" rx="1.8" ry="2.6"/>
              <ellipse cx="40" cy="29" rx="1.8" ry="2.6"/><ellipse cx="27" cy="38" rx="1.8" ry="2.6"/>
              <ellipse cx="37" cy="38" rx="1.8" ry="2.6"/><ellipse cx="32" cy="46" rx="1.8" ry="2.6"/>
            </g>
          </svg>`
        },
        /* 4: Üzüm */
        {
          ad: 'Üzüm',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M32 18V9" stroke="#7A4B2A" stroke-width="3.2" stroke-linecap="round"/>
            <path d="M32 12C37 8 44 10 45 15C40 17 35 16 32 12Z" fill="#2EC982"/>
            <g fill="#8A5CF6" stroke="#683BD4" stroke-width="1.6">
              <circle cx="22" cy="25" r="7.2"/><circle cx="32" cy="24" r="7.2"/><circle cx="42" cy="25" r="7.2"/>
              <circle cx="26" cy="35" r="7.2"/><circle cx="38" cy="35" r="7.2"/><circle cx="32" cy="46" r="7.2"/>
            </g>
          </svg>`
        },
        /* 5: Portakal */
        {
          ad: 'Portakal',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M32 15C36 8 45 9 47 14C42 18 36 18 32 15Z" fill="#2EC982"/>
            <circle cx="32" cy="36" r="20" fill="#FF921C"/>
            <circle cx="24" cy="28" r="5" fill="#FFBE6B" opacity="0.55"/>
            <g fill="#D96B00" opacity="0.5">
              <circle cx="40" cy="30" r="1.6"/><circle cx="44" cy="38" r="1.6"/>
              <circle cx="38" cy="45" r="1.6"/><circle cx="26" cy="44" r="1.6"/>
            </g>
          </svg>`
        },
        /* 6: Karpuz */
        {
          ad: 'Karpuz',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M8 22C8 40 19 52 32 52C45 52 56 40 56 22Z" fill="#2BB673"/>
            <path d="M12 22C12 37 21 47 32 47C43 47 52 37 52 22Z" fill="#E9F9EE"/>
            <path d="M15 22C15 34.5 22.5 43.5 32 43.5C41.5 43.5 49 34.5 49 22Z" fill="#FF5C6C"/>
            <g fill="#2B3044">
              <ellipse cx="24" cy="29" rx="1.8" ry="3"/><ellipse cx="32" cy="33" rx="1.8" ry="3"/>
              <ellipse cx="40" cy="29" rx="1.8" ry="3"/>
            </g>
          </svg>`
        },
        /* 7: Kiraz */
        {
          ad: 'Kiraz',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M21 38C22 24 30 16 36 11C38 20 42 29 44 38" stroke="#2BB673" stroke-width="3.4" stroke-linecap="round"/>
            <path d="M36 12C43 9 49 12 49 17C44 19 39 17 36 12Z" fill="#2EC982"/>
            <circle cx="21" cy="44" r="11" fill="#E63946" stroke="#B82532" stroke-width="2"/>
            <circle cx="43" cy="45" r="11" fill="#FF4D6D" stroke="#D1314F" stroke-width="2"/>
            <circle cx="17" cy="40" r="2.6" fill="#FFFFFF" opacity="0.5"/>
            <circle cx="39" cy="41" r="2.6" fill="#FFFFFF" opacity="0.5"/>
          </svg>`
        },
        /* 8: Armut */
        {
          ad: 'Armut',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M32 14V7" stroke="#7A4B2A" stroke-width="3.2" stroke-linecap="round"/>
            <path d="M33 12C39 7 46 9 47 14C42 17 37 16 33 12Z" fill="#2BB673"/>
            <path d="M32 15C26 15 23 22 21 29C17 35 15 41 17 48C19 54 25 57 32 57C39 57 45 54 47 48C49 41 47 35 43 29C41 22 38 15 32 15Z" fill="#A7D948" stroke="#79AB24" stroke-width="2.2"/>
            <path d="M24 39C23 43 24 47 26 49" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.55"/>
          </svg>`
        },
        /* 9: Ananas */
        {
          ad: 'Ananas',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M32 7L27 22H37L32 7Z" fill="#2BB673"/>
            <path d="M21 12L25 23H32L21 12Z" fill="#2EC982"/>
            <path d="M43 12L39 23H32L43 12Z" fill="#2EC982"/>
            <ellipse cx="32" cy="39" rx="16" ry="18" fill="#FFC933" stroke="#D99B00" stroke-width="2.4"/>
            <path d="M21 31L43 47M21 47L43 31M25 25L45 40M19 39L39 53" stroke="#E09B00" stroke-width="2" opacity="0.7"/>
          </svg>`
        }
      ]
    },

    sekiller: {
      id: 'sekiller',
      ad: 'Şekiller',
      semboller: [
        {
          ad: 'Yıldız',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M32 7L39.6 22.6L56.8 25L44.2 37L47.4 54L32 45.8L16.6 54L19.8 37L7.2 25L24.4 22.6L32 7Z" fill="#FFC933" stroke="#E09B00" stroke-width="3" stroke-linejoin="round"/>
          </svg>`
        },
        {
          ad: 'Kalp',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M32 54C32 54 10 40.5 10 24.5C10 16.5 16.2 11 23 11C27.5 11 30.6 13.6 32 16.8C33.4 13.6 36.5 11 41 11C47.8 11 54 16.5 54 24.5C54 40.5 32 54 32 54Z" fill="#FF5C77" stroke="#D93855" stroke-width="3" stroke-linejoin="round"/>
          </svg>`
        },
        {
          ad: 'Üçgen',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M32 10L54 50H10L32 10Z" fill="#2EC982" stroke="#1C9A60" stroke-width="3.2" stroke-linejoin="round"/>
          </svg>`
        },
        {
          ad: 'Kare',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <rect x="11" y="11" width="42" height="42" rx="10" fill="#3D8BFF" stroke="#2266D1" stroke-width="3.2"/>
          </svg>`
        },
        {
          ad: 'Daire',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <circle cx="32" cy="32" r="22" fill="#FF921C" stroke="#D97000" stroke-width="3.2"/>
          </svg>`
        },
        {
          ad: 'Altıgen',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M32 8L53 20V44L32 56L11 44V20L32 8Z" fill="#8A6CE8" stroke="#6645C9" stroke-width="3.2" stroke-linejoin="round"/>
          </svg>`
        },
        {
          ad: 'Elmas',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M32 7L54 32L32 57L10 32L32 7Z" fill="#2EC4B6" stroke="#1B968B" stroke-width="3.2" stroke-linejoin="round"/>
          </svg>`
        },
        {
          ad: 'Ay',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M41 11C28 11 17 21 17 34C17 47 28 55 41 53C46 52 50 49 52 46C41 47 32 40 32 30C32 21 36 14 41 11Z" fill="#F4A261" stroke="#CC7835" stroke-width="3" stroke-linejoin="round"/>
          </svg>`
        },
        {
          ad: 'Çiçek',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <g fill="#F06595" stroke="#C94270" stroke-width="2.2">
              <circle cx="32" cy="17" r="9"/><circle cx="47" cy="27" r="9"/>
              <circle cx="41" cy="45" r="9"/><circle cx="23" cy="45" r="9"/>
              <circle cx="17" cy="27" r="9"/>
            </g>
            <circle cx="32" cy="32" r="9" fill="#FFD166" stroke="#D99B00" stroke-width="2.2"/>
          </svg>`
        }
      ]
    },

    rakamlar: {
      id: 'rakamlar',
      ad: 'Rakamlar',
      semboller: [
        { num: 1, fill: '#FF6B6B', stroke: '#D94A4A' },
        { num: 2, fill: '#3D8BFF', stroke: '#2368D6' },
        { num: 3, fill: '#2EC982', stroke: '#1E9B61' },
        { num: 4, fill: '#FF9F1C', stroke: '#D97E00' },
        { num: 5, fill: '#8A6CE8', stroke: '#6949C9' },
        { num: 6, fill: '#2EC4B6', stroke: '#1E998D' },
        { num: 7, fill: '#F06595', stroke: '#C7406E' },
        { num: 8, fill: '#5C7CFA', stroke: '#3B5BDB' },
        { num: 9, fill: '#94D82D', stroke: '#6EA819' }
      ].map((r) => ({
        ad: String(r.num),
        svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <rect x="6" y="6" width="52" height="52" rx="18" fill="${r.fill}" stroke="${r.stroke}" stroke-width="3"/>
          <text x="32" y="44" text-anchor="middle" font-family="ui-rounded, 'SF Pro Rounded', 'Segoe UI', system-ui, sans-serif" font-size="36" font-weight="900" fill="#FFFFFF">${r.num}</text>
        </svg>`
      }))
    }
  };

  /* ========================================================================
     3. Bitmask MRV Hızlandırmalı Tek Çözümlü Sudoku Üreteci (4x4, 6x6, 9x9)
     ======================================================================== */
  function karistir(dizi) {
    const a = dizi.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function kutuIndex(r, c, boxRows, boxCols, boxesPerRow) {
    return Math.floor(r / boxRows) * boxesPerRow + Math.floor(c / boxCols);
  }

  function cozumSay(grid, size, boxRows, boxCols, limit) {
    const boxesPerRow = size / boxCols;
    const fullMask = ((1 << size) - 1) << 1;
    const rowMask = new Int32Array(size);
    const colMask = new Int32Array(size);
    const boxMask = new Int32Array(size);

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const v = grid[r][c];
        if (v !== 0) {
          const bit = 1 << v;
          const b = kutuIndex(r, c, boxRows, boxCols, boxesPerRow);
          if ((rowMask[r] & bit) || (colMask[c] & bit) || (boxMask[b] & bit)) return 0;
          rowMask[r] |= bit;
          colMask[c] |= bit;
          boxMask[b] |= bit;
        }
      }
    }

    function ara(kalanLimit) {
      let bestR = -1;
      let bestC = -1;
      let bestAvail = 0;
      let bestCount = 99;

      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (grid[r][c] === 0) {
            const b = kutuIndex(r, c, boxRows, boxCols, boxesPerRow);
            const avail = fullMask & ~(rowMask[r] | colMask[c] | boxMask[b]);
            if (avail === 0) return 0;
            let cnt = 0;
            let m = avail;
            while (m) { m &= m - 1; cnt++; }
            if (cnt < bestCount) {
              bestCount = cnt;
              bestR = r;
              bestC = c;
              bestAvail = avail;
              if (cnt === 1) break;
            }
          }
        }
        if (bestCount === 1) break;
      }

      if (bestR === -1) return 1;

      const b = kutuIndex(bestR, bestC, boxRows, boxCols, boxesPerRow);
      let count = 0;
      for (let v = 1; v <= size; v++) {
        const bit = 1 << v;
        if (bestAvail & bit) {
          grid[bestR][bestC] = v;
          rowMask[bestR] |= bit;
          colMask[bestC] |= bit;
          boxMask[b] |= bit;

          count += ara(kalanLimit - count);

          grid[bestR][bestC] = 0;
          rowMask[bestR] &= ~bit;
          colMask[bestC] &= ~bit;
          boxMask[b] &= ~bit;

          if (count >= kalanLimit) return count;
        }
      }
      return count;
    }

    return ara(limit);
  }

  function tamTahtaUret(size, boxRows, boxCols) {
    const boxesPerRow = size / boxCols;
    const fullMask = ((1 << size) - 1) << 1;
    const grid = Array.from({ length: size }, () => Array(size).fill(0));
    const rowMask = new Int32Array(size);
    const colMask = new Int32Array(size);
    const boxMask = new Int32Array(size);
    const sayilar = Array.from({ length: size }, (_, i) => i + 1);

    /* 9x9 için bağımsız çapraz 3x3 kutuları önceden doldurarak hızı maksimize et */
    if (size === 9) {
      for (let k = 0; k < 9; k += 3) {
        const karisik = karistir(sayilar);
        let idx = 0;
        for (let r = k; r < k + 3; r++) {
          for (let c = k; c < k + 3; c++) {
            const v = karisik[idx++];
            const bit = 1 << v;
            const b = kutuIndex(r, c, 3, 3, 3);
            grid[r][c] = v;
            rowMask[r] |= bit;
            colMask[c] |= bit;
            boxMask[b] |= bit;
          }
        }
      }
    }

    function doldur() {
      let bestR = -1;
      let bestC = -1;
      let bestAvail = 0;
      let bestCount = 99;

      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (grid[r][c] === 0) {
            const b = kutuIndex(r, c, boxRows, boxCols, boxesPerRow);
            const avail = fullMask & ~(rowMask[r] | colMask[c] | boxMask[b]);
            if (avail === 0) return false;
            let cnt = 0;
            let m = avail;
            while (m) { m &= m - 1; cnt++; }
            if (cnt < bestCount) {
              bestCount = cnt;
              bestR = r;
              bestC = c;
              bestAvail = avail;
              if (cnt === 1) break;
            }
          }
        }
        if (bestCount === 1) break;
      }

      if (bestR === -1) return true;

      const adaylar = [];
      for (let v = 1; v <= size; v++) {
        if (bestAvail & (1 << v)) adaylar.push(v);
      }
      const sirali = karistir(adaylar);
      const b = kutuIndex(bestR, bestC, boxRows, boxCols, boxesPerRow);

      for (let i = 0; i < sirali.length; i++) {
        const v = sirali[i];
        const bit = 1 << v;
        grid[bestR][bestC] = v;
        rowMask[bestR] |= bit;
        colMask[bestC] |= bit;
        boxMask[b] |= bit;

        if (doldur()) return true;

        grid[bestR][bestC] = 0;
        rowMask[bestR] &= ~bit;
        colMask[bestC] &= ~bit;
        boxMask[b] &= ~bit;
      }
      return false;
    }

    doldur();
    return grid;
  }

  function bulmacaUret(bolum) {
    const { size, boxRows, boxCols, empties } = bolum;
    let enIyi = null;

    for (let deneme = 0; deneme < 4; deneme++) {
      const cozum = tamTahtaUret(size, boxRows, boxCols);
      const bulmaca = cozum.map((row) => row.slice());
      const hucreler = karistir(Array.from({ length: size * size }, (_, i) => i));

      let silinen = 0;
      for (let i = 0; i < hucreler.length && silinen < empties; i++) {
        const idx = hucreler[i];
        const r = Math.floor(idx / size);
        const c = idx % size;
        const yedek = bulmaca[r][c];
        bulmaca[r][c] = 0;

        const kopya = bulmaca.map((row) => row.slice());
        if (cozumSay(kopya, size, boxRows, boxCols, 2) === 1) {
          silinen += 1;
        } else {
          bulmaca[r][c] = yedek;
        }
      }

      enIyi = { cozum, bulmaca };
      if (silinen >= empties - 1) {
        return enIyi;
      }
    }
    return enIyi;
  }

  /* ========================================================================
     4. İlerleme (localStorage) ve Durum Yönetimi
     ======================================================================== */
  function okuIlerleme() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (!raw) return { yildizlar: {}, enIyiSure: {} };
      const p = JSON.parse(raw);
      return {
        yildizlar: p.yildizlar && typeof p.yildizlar === 'object' ? p.yildizlar : {},
        enIyiSure: p.enIyiSure && typeof p.enIyiSure === 'object' ? p.enIyiSure : {}
      };
    } catch (_) {
      return { yildizlar: {}, enIyiSure: {} };
    }
  }

  function yazIlerleme(veri) {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(veri));
    } catch (_) {}
  }

  function okuTema() {
    try {
      const t = localStorage.getItem(TEMA_KEY);
      return t && TEMALAR[t] ? t : 'hayvanlar';
    } catch (_) {
      return 'hayvanlar';
    }
  }

  function kaydetTema(temaId) {
    try {
      localStorage.setItem(TEMA_KEY, temaId);
    } catch (_) {}
  }

  const durum = {
    ekran: 'harita', // 'harita' | 'oyun'
    dunyaId: 'dunya-4',
    temaId: okuTema(),
    ilerleme: okuIlerleme(),
    aktifBolum: BOLUMLER[0],
    cozum: [],
    baslangic: [],
    tahta: [],
    secili: null,
    tamamlandi: false,
    cakismaZamanlayici: null,
    gecenSaniye: 0,
    sureZamanlayici: null,
    dogruSeri: 0
  };

  const dom = {};

  function oyuncuHitap() {
    return window.CocukOyuncu ? window.CocukOyuncu.hitap() : 'Şampiyon';
  }

  function sureBicimle(sn) {
    const toplam = Math.max(0, Math.floor(sn));
    const dk = Math.floor(toplam / 60);
    const s = toplam % 60;
    return `${String(dk).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function sureyeGoreYildiz(bolum, sn) {
    if (sn <= bolum.hedef3) return 3;
    if (sn <= bolum.hedef2) return 2;
    return 1;
  }

  const DUNYA_ACMA_HEDEF = 5;

  function bolumYildizi(bolumNo) {
    return Number(durum.ilerleme.yildizlar[bolumNo]) || 0;
  }

  function dunyaTamamlananSayisi(dunyaId) {
    const dunya = DUNYALAR.find((d) => d.id === dunyaId);
    if (!dunya) return 0;
    let say = 0;
    for (let no = dunya.ilkBolum; no <= dunya.sonBolum; no++) {
      if (bolumYildizi(no) > 0) say += 1;
    }
    return say;
  }

  function oncekiDunyaGetir(dunyaId) {
    const idx = DUNYALAR.findIndex((d) => d.id === dunyaId);
    return idx > 0 ? DUNYALAR[idx - 1] : null;
  }

  function dunyaAcikMi(dunyaId) {
    const onceki = oncekiDunyaGetir(dunyaId);
    if (!onceki) return true;
    return dunyaTamamlananSayisi(onceki.id) >= DUNYA_ACMA_HEDEF || dunyaTamamlananSayisi(dunyaId) > 0;
  }

  function bolumAcikMi(bolumNo) {
    const bolum = BOLUMLER.find((b) => b.no === bolumNo);
    if (!bolum) return false;
    const dunya = DUNYALAR.find((d) => d.id === bolum.dunyaId);
    if (!dunya || !dunyaAcikMi(dunya.id)) return false;
    if (bolumNo === dunya.ilkBolum) return true;
    return bolumYildizi(bolumNo - 1) > 0;
  }

  function dunyadaSiradakiBolum(dunyaId) {
    const dunya = DUNYALAR.find((d) => d.id === dunyaId) || DUNYALAR[0];
    if (!dunyaAcikMi(dunya.id)) return null;
    for (let no = dunya.ilkBolum; no <= dunya.sonBolum; no++) {
      if (bolumAcikMi(no) && bolumYildizi(no) === 0) return no;
    }
    return dunya.sonBolum;
  }

  function dunyaYildizToplami(dunyaId) {
    const dunya = DUNYALAR.find((d) => d.id === dunyaId);
    if (!dunya) return 0;
    let t = 0;
    for (let no = dunya.ilkBolum; no <= dunya.sonBolum; no++) {
      t += bolumYildizi(no);
    }
    return t;
  }

  function aktifTema() {
    return TEMALAR[durum.temaId] || TEMALAR.hayvanlar;
  }

  function sembolVerisi(val) {
    if (!val || val < 1) return null;
    return aktifTema().semboller[val - 1] || null;
  }

  /* ========================================================================
     5. Ekran Geçişleri ve Zamanlayıcı
     ======================================================================== */
  function zamanlayiciDurdur() {
    if (durum.sureZamanlayici) {
      clearInterval(durum.sureZamanlayici);
      durum.sureZamanlayici = null;
    }
  }

  function sureGuncelleGorunum() {
    if (dom.sureMetin) {
      dom.sureMetin.textContent = sureBicimle(durum.gecenSaniye);
    }
    if (dom.canliYildizlar && durum.aktifBolum) {
      const y = sureyeGoreYildiz(durum.aktifBolum, durum.gecenSaniye);
      let html = '';
      for (let i = 1; i <= 3; i++) {
        html += `<span class="${i <= y ? 'cy-aktif' : 'cy-sonuk'}">★</span>`;
      }
      dom.canliYildizlar.innerHTML = html;
    }
  }

  function zamanlayiciBaslat() {
    zamanlayiciDurdur();
    durum.gecenSaniye = 0;
    sureGuncelleGorunum();
    durum.sureZamanlayici = setInterval(() => {
      if (durum.tamamlandi || durum.ekran !== 'oyun') return;
      durum.gecenSaniye += 1;
      sureGuncelleGorunum();
    }, 1000);
  }

  const VARSAYILAN_MASKOT_SVG = `
    <svg viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="18" r="15" fill="#FFC933" stroke="#FF9F1C" stroke-width="2.4"/>
      <circle cx="13" cy="16" r="2.2" fill="#2B3044"/>
      <circle cx="23" cy="16" r="2.2" fill="#2B3044"/>
      <path d="M12.5 21.5Q18 26.5 23.5 21.5" stroke="#2B3044" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`;

  function maskotGuncelle() {
    if (!dom.balonMaskot) return;
    if (window.CocukHalp) {
      dom.balonMaskot.innerHTML = window.CocukHalp.yuzSvg('mutlu');
    } else {
      dom.balonMaskot.innerHTML = VARSAYILAN_MASKOT_SVG;
    }
  }

  function geriBildirimYaz(metin, ton, sesli) {
    if (!dom.geriBildirimBalon || !dom.geriBildirimMetin) return;
    dom.geriBildirimMetin.textContent = metin;
    dom.geriBildirimBalon.classList.remove('ton-olumlu', 'ton-uyari');
    if (ton === 'olumlu') dom.geriBildirimBalon.classList.add('ton-olumlu');
    if (ton === 'uyari') dom.geriBildirimBalon.classList.add('ton-uyari');
    if (sesli && window.CocukSes && typeof window.CocukSes.konus === 'function') {
      window.CocukSes.konus(metin);
    }
  }

  function haritaEkraniniGoster() {
    zamanlayiciDurdur();
    cakismalariTemizle();
    zaferEkraniGizle();
    if (window.CocukSes && typeof window.CocukSes.sustur === 'function') {
      window.CocukSes.sustur();
    }

    durum.ekran = 'harita';
    dom.ekranOyun.classList.add('gizli');
    dom.ekranHarita.classList.remove('gizli');

    dunyaSeciciCiz();
    sagaHaritaCiz();
    selamGuncelle();
  }

  function oyunEkraniniGoster() {
    durum.ekran = 'oyun';
    dom.ekranHarita.classList.add('gizli');
    dom.ekranOyun.classList.remove('gizli');
    oyunSesButonuSenkronizeEt();
    maskotGuncelle();
  }

  /* ========================================================================
     6. Ekran 1: Kurulum ve Candy Crush Saga Haritası Çizimi
     ======================================================================== */
  function selamGuncelle() {
    if (!dom.haritaSelam) return;
    const isim = window.CocukOyuncu ? window.CocukOyuncu.isim() : '';
    dom.haritaSelam.textContent = isim ? `Hoş geldin, ${isim}!` : 'Oyuncu Adın';
  }

  function temaSeciciCiz() {
    if (!dom.temaSecici) return;
    dom.temaSecici.innerHTML = '';

    Object.values(TEMALAR).forEach((tema) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tema-btn' + (tema.id === durum.temaId ? ' aktif' : '');
      btn.dataset.tema = tema.id;
      btn.setAttribute('aria-pressed', String(tema.id === durum.temaId));
      btn.setAttribute('aria-label', `${tema.ad} teması`);
      btn.innerHTML = `
        ${tema.semboller[0].svg}
        <span class="tema-btn-etiket">${tema.ad}</span>
      `;
      btn.addEventListener('click', () => {
        durum.temaId = tema.id;
        kaydetTema(tema.id);
        if (window.CocukSes) window.CocukSes.tikla();
        temaSeciciCiz();
      });
      dom.temaSecici.appendChild(btn);
    });
  }

  function dunyaSeciciCiz() {
    if (!dom.dunyaSecici) return;
    dom.dunyaSecici.innerHTML = '';

    DUNYALAR.forEach((dunya) => {
      const aktif = dunya.id === durum.dunyaId;
      const acik = dunyaAcikMi(dunya.id);
      const onceki = oncekiDunyaGetir(dunya.id);
      const oncekiSay = onceki ? Math.min(DUNYA_ACMA_HEDEF, dunyaTamamlananSayisi(onceki.id)) : DUNYA_ACMA_HEDEF;
      const yildiz = dunyaYildizToplami(dunya.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `dunya-btn ${dunya.btnSinif}${aktif ? ' aktif' : ''}${!acik ? ' kilitli-dunya' : ''}`;
      btn.dataset.dunya = dunya.id;
      btn.setAttribute('aria-pressed', String(aktif));
      btn.setAttribute('aria-label', `${dunya.ad} (${dunya.boyutEtiket})`);
      btn.innerHTML = `
        <span class="dunya-btn-boyut">${dunya.boyutEtiket}</span>
        <span class="dunya-btn-ad">${dunya.kisaAd}</span>
        <span class="dunya-btn-yildiz">${acik ? `★ ${yildiz}/60` : `🔒 ${oncekiSay}/${DUNYA_ACMA_HEDEF}`}</span>
      `;
      btn.addEventListener('click', () => {
        if (durum.dunyaId === dunya.id) return;
        durum.dunyaId = dunya.id;
        if (window.CocukSes) window.CocukSes.tikla();
        haritaUyariGizle();
        dunyaSeciciCiz();
        sagaHaritaCiz();
      });
      dom.dunyaSecici.appendChild(btn);
    });
  }

  function haritaUyariGoster(mesaj) {
    if (!dom.haritaUyari) return;
    dom.haritaUyari.textContent = mesaj;
    dom.haritaUyari.classList.remove('gizli');
  }

  function haritaUyariGizle() {
    if (!dom.haritaUyari) return;
    dom.haritaUyari.classList.add('gizli');
  }

  function sagaHaritaCiz() {
    const dunya = DUNYALAR.find((d) => d.id === durum.dunyaId) || DUNYALAR[0];
    const acikDunya = dunyaAcikMi(dunya.id);
    const oncekiDunya = oncekiDunyaGetir(dunya.id);
    const siradakiNo = dunyadaSiradakiBolum(dunya.id);
    const dunyaYildiz = dunyaYildizToplami(dunya.id);

    dom.haritaSahne.className = `harita-sahne ${dunya.sinif}`;
    dom.haritaDunyaBaslik.textContent = `${dunya.ad} • ${dunya.boyutEtiket}`;
    if (!acikDunya && oncekiDunya) {
      const tamam = dunyaTamamlananSayisi(oncekiDunya.id);
      const kalan = Math.max(1, DUNYA_ACMA_HEDEF - tamam);
      dom.haritaDunyaAlt.textContent = `Açmak için ${oncekiDunya.ad} dünyasında ${kalan} bölüm daha tamamla (${tamam}/${DUNYA_ACMA_HEDEF})`;
      dom.siradakiBolumYazi.textContent = `🔒 ${kalan} Bölüm Sonra Açılır`;
    } else {
      dom.haritaDunyaAlt.textContent = `Bölüm ${dunya.ilkBolum}–${dunya.sonBolum} • Süreye göre 1–3 yıldız kazan!`;
      dom.siradakiBolumYazi.textContent = `Bölüm ${siradakiNo} Oyna`;
    }
    dom.haritaDunyaYildiz.textContent = `★ ${dunyaYildiz} / 60`;

    /* 20 düğümlü kıvrımlı SVG yolunu çiz */
    const W = 360;
    const H = 980;
    const pts = SAGA_NOKTALAR.map((p) => ({ x: (p.x / 100) * W, y: (p.y / 100) * H }));
    let dPath = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length; i++) {
      const prev = pts[i - 1];
      const curr = pts[i];
      const mx = (prev.x + curr.x) / 2;
      const my = (prev.y + curr.y) / 2;
      dPath += ` Q ${prev.x} ${my} ${mx} ${my} T ${curr.x} ${curr.y}`;
    }

    dom.sagaYolSvg.innerHTML = `
      <path d="${dPath}" fill="none" stroke="rgba(255,255,255,0.9)" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${dPath}" fill="none" stroke="#E2B972" stroke-width="10" stroke-linecap="round" stroke-dasharray="14 14"/>
    `;

    /* 20 bölüm düğümünü yerleştir */
    dom.sagaDugumler.innerHTML = '';
    let aktifDugumEl = null;

    for (let i = 0; i < 20; i++) {
      const no = dunya.ilkBolum + i;
      const pt = SAGA_NOKTALAR[i];
      const acik = bolumAcikMi(no);
      const yildiz = bolumYildizi(no);
      const siradakiMi = acik && no === siradakiNo && yildiz === 0;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'saga-dugum ' + (yildiz > 0 ? 'tamamlandi' : (siradakiMi ? 'siradaki' : (acik ? 'siradaki' : 'kilitli')));
      btn.style.left = `${pt.x}%`;
      btn.style.top = `${pt.y}%`;
      btn.dataset.bolum = String(no);
      btn.setAttribute('aria-label', acik ? `Bölüm ${no} (${yildiz} yıldız)` : `Bölüm ${no} kilitli`);

      if (no === siradakiNo) aktifDugumEl = btn;

      if (acik) {
        let yildizHtml = '<span class="saga-dugum-yildiz" aria-hidden="true">';
        for (let s = 1; s <= 3; s++) {
          yildizHtml += `<span class="${s <= yildiz ? 'y-dolu' : 'y-bos'}">★</span>`;
        }
        yildizHtml += '</span>';
        btn.innerHTML = `<span class="saga-dugum-no">${no}</span>${yildizHtml}`;
        btn.addEventListener('click', () => {
          if (window.CocukSes) window.CocukSes.tikla();
          bolumBaslat(no);
        });
      } else {
        btn.innerHTML = `
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="5" y="10" width="14" height="10" rx="3" fill="#8B93A3" stroke="#5E677A" stroke-width="2"/>
            <path d="M8.5 10V7.5C8.5 5.6 10 4 12 4C14 4 15.5 5.6 15.5 7.5V10" stroke="#5E677A" stroke-width="2.2" stroke-linecap="round"/>
          </svg>
        `;
        btn.addEventListener('click', () => {
          let msg = `Önce Bölüm ${no - 1}'i tamamla, ${oyuncuHitap()}!`;
          if (!acikDunya && oncekiDunya) {
            const tamam = dunyaTamamlananSayisi(oncekiDunya.id);
            const kalan = Math.max(1, DUNYA_ACMA_HEDEF - tamam);
            msg = `${dunya.ad} için ${oncekiDunya.ad} dünyasında ${kalan} bölüm daha tamamla (${tamam}/${DUNYA_ACMA_HEDEF}), ${oyuncuHitap()}!`;
          }
          if (window.CocukSes) {
            window.CocukSes.nazikUyari();
            window.CocukSes.halpKonus('kilitli');
          }
          haritaUyariGoster(msg);
        });
      }

      dom.sagaDugumler.appendChild(btn);
    }

    if (dom.sagaYolKaydir && aktifDugumEl) {
      const targetY = Math.max(0, aktifDugumEl.offsetTop - dom.sagaYolKaydir.clientHeight * 0.35);
      dom.sagaYolKaydir.scrollTop = targetY;
    }
  }

  /* ========================================================================
     7. Ekran 2: Oyun Tahtası, Çakışma, İpucu ve Zafer
     ======================================================================== */
  function hucreElementi(r, c) {
    return dom.tahta ? dom.tahta.querySelector(`.hucre[data-row="${r}"][data-col="${c}"]`) : null;
  }

  function cakismalariTemizle() {
    if (durum.cakismaZamanlayici) {
      clearTimeout(durum.cakismaZamanlayici);
      durum.cakismaZamanlayici = null;
    }
    if (!dom.tahta) return;
    dom.tahta.querySelectorAll('.cakisma-kaynak, .cakisma-titreme').forEach((el) => {
      el.classList.remove('cakisma-kaynak', 'cakisma-titreme');
      const r = Number(el.dataset.row);
      const c = Number(el.dataset.col);
      if (Number.isInteger(r) && Number.isInteger(c)) {
        guncelleHucreIcerik(el, r, c);
      }
    });
  }

  function guncelleHucreIcerik(el, r, c) {
    const val = durum.tahta[r][c];
    const sabit = durum.baslangic[r][c] !== 0;
    const sembol = sembolVerisi(val);

    el.innerHTML = sembol ? sembol.svg : '';
    el.classList.toggle('sabit', sabit);
    el.classList.toggle('kullanici', !sabit && val !== 0);
    el.dataset.val = String(val);

    const konum = `Satır ${r + 1}, Sütun ${c + 1}`;
    el.setAttribute('aria-label', sembol ? `${konum}: ${sembol.ad}${sabit ? ' (sabit)' : ''}` : `${konum}: boş`);
  }

  function secimGorunumunuGuncelle() {
    if (!dom.tahta) return;
    const { boxRows, boxCols } = durum.aktifBolum;
    const sel = durum.secili;
    const selBox = sel ? Math.floor(sel.r / boxRows) * 10 + Math.floor(sel.c / boxCols) : -1;

    dom.tahta.querySelectorAll('.hucre').forEach((el) => {
      const r = Number(el.dataset.row);
      const c = Number(el.dataset.col);
      const boxKey = Math.floor(r / boxRows) * 10 + Math.floor(c / boxCols);

      const isSelected = Boolean(sel && sel.r === r && sel.c === c);
      const isRelated = Boolean(sel && !isSelected && (sel.r === r || sel.c === c || boxKey === selBox));

      el.classList.toggle('secili', isSelected);
      el.classList.toggle('ilgili', isRelated);
      el.setAttribute('aria-selected', String(isSelected));
    });
  }

  function tahtayiCiz() {
    const { size, boxRows, boxCols } = durum.aktifBolum;
    dom.tahta.className = `sudoku-tahta mod-${size}`;
    dom.tahta.innerHTML = '';

    const numBoxRows = size / boxRows;
    const numBoxCols = size / boxCols;

    for (let br = 0; br < numBoxRows; br++) {
      for (let bc = 0; bc < numBoxCols; bc++) {
        const kutu = document.createElement('div');
        kutu.className = 'alt-kutu' + ((br + bc) % 2 === 1 ? ' ton-b' : '');

        for (let lr = 0; lr < boxRows; lr++) {
          for (let lc = 0; lc < boxCols; lc++) {
            const r = br * boxRows + lr;
            const c = bc * boxCols + lc;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'hucre';
            btn.dataset.row = String(r);
            btn.dataset.col = String(c);
            btn.dataset.box = String(br * numBoxCols + bc);
            btn.setAttribute('role', 'gridcell');

            guncelleHucreIcerik(btn, r, c);
            btn.addEventListener('click', () => hucreyeTiklandi(r, c));
            kutu.appendChild(btn);
          }
        }
        dom.tahta.appendChild(kutu);
      }
    }
    secimGorunumunuGuncelle();
  }

  function tepsiCiz() {
    const { size } = durum.aktifBolum;
    const tema = aktifTema();
    dom.tepsi.className = `sembol-tepsi adet-${size}`;
    dom.tepsi.innerHTML = '';

    for (let val = 1; val <= size; val++) {
      const sembol = tema.semboller[val - 1];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sembol-btn';
      btn.dataset.val = String(val);
      btn.setAttribute('aria-label', `${sembol.ad} yerleştir`);
      btn.innerHTML = sembol.svg;
      btn.addEventListener('click', () => semboleTiklandi(val));
      dom.tepsi.appendChild(btn);
    }
  }

  function hedefBilgiCiz() {
    const b = durum.aktifBolum;
    if (!dom.hedefBilgi) return;
    dom.hedefBilgi.innerHTML = `
      <span><strong>★★★</strong> ≤ ${sureBicimle(b.hedef3)}</span>
      <span>•</span>
      <span><strong>★★</strong> ≤ ${sureBicimle(b.hedef2)}</span>
      <span>•</span>
      <span><strong>★</strong> Tamamla</span>
    `;
  }

  function cakisanHucreleriBul(r, c, val) {
    const { size, boxRows, boxCols } = durum.aktifBolum;
    const cakisanlar = [];
    const eklendi = new Set();

    function ekle(rr, cc) {
      if (rr === r && cc === c) return;
      if (durum.tahta[rr][cc] === val) {
        const key = `${rr},${cc}`;
        if (!eklendi.has(key)) {
          eklendi.add(key);
          cakisanlar.push({ r: rr, c: cc });
        }
      }
    }

    for (let col = 0; col < size; col++) ekle(r, col);
    for (let row = 0; row < size; row++) ekle(row, c);

    const br = Math.floor(r / boxRows) * boxRows;
    const bc = Math.floor(c / boxCols) * boxCols;
    for (let row = br; row < br + boxRows; row++) {
      for (let col = bc; col < bc + boxCols; col++) {
        ekle(row, col);
      }
    }
    return cakisanlar;
  }

  function kalanBosSayisi() {
    const { size } = durum.aktifBolum;
    let bos = 0;
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (durum.tahta[r][c] === 0) bos++;
      }
    }
    return bos;
  }

  function hucreyeTiklandi(r, c) {
    if (durum.tamamlandi) return;
    cakismalariTemizle();
    if (durum.baslangic[r][c] !== 0) return;

    if (durum.secili && durum.secili.r === r && durum.secili.c === c && durum.tahta[r][c] !== 0) {
      durum.tahta[r][c] = 0;
      const el = hucreElementi(r, c);
      if (el) guncelleHucreIcerik(el, r, c);
      if (window.CocukSes) window.CocukSes.temizle();
      return;
    }

    durum.secili = { r, c };
    if (window.CocukSes) window.CocukSes.tikla();
    secimGorunumunuGuncelle();
  }

  function bosHucreleriDavetEt() {
    const { size } = durum.aktifBolum;
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (durum.tahta[r][c] === 0) {
          const el = hucreElementi(r, c);
          if (el) {
            el.classList.remove('davet');
            void el.offsetWidth;
            el.classList.add('davet');
          }
        }
      }
    }
  }

  const OLUMLU_MESAJLAR = [
    (ad) => `Harika hamle, ${ad}!`,
    (ad) => `Süpersin ${ad}, devam et!`,
    (ad) => `Çok iyi gidiyorsun, ${ad}!`,
    (ad) => `Aferin sana, ${ad}!`
  ];

  function semboleTiklandi(val) {
    if (durum.tamamlandi) return;
    cakismalariTemizle();

    const ad = oyuncuHitap();

    if (!durum.secili) {
      if (window.CocukSes) window.CocukSes.tikla();
      geriBildirimYaz(`Önce boş bir kutuya dokun, ${ad}!`, '', 'bos_sec');
      bosHucreleriDavetEt();
      return;
    }

    const { r, c } = durum.secili;
    if (durum.baslangic[r][c] !== 0) return;

    if (durum.tahta[r][c] === val) {
      durum.tahta[r][c] = 0;
      const el = hucreElementi(r, c);
      if (el) guncelleHucreIcerik(el, r, c);
      if (window.CocukSes) window.CocukSes.temizle();
      return;
    }

    const cakisanlar = cakisanHucreleriBul(r, c, val);
    if (cakisanlar.length > 0) {
      durum.dogruSeri = 0;
      if (window.CocukSes) window.CocukSes.nazikUyari();
      const sembol = sembolVerisi(val);
      geriBildirimYaz(`Dikkat ${ad}, ${sembol ? sembol.ad : 'bu sembol'} burada zaten var!`, 'uyari', 'cakisma');

      const hedefEl = hucreElementi(r, c);
      if (hedefEl && sembol) {
        hedefEl.innerHTML = sembol.svg;
        hedefEl.classList.remove('cakisma-titreme');
        void hedefEl.offsetWidth;
        hedefEl.classList.add('cakisma-titreme');
      }

      cakisanlar.forEach(({ r: cr, c: cc }) => {
        const kaynakEl = hucreElementi(cr, cc);
        if (kaynakEl) {
          kaynakEl.classList.remove('cakisma-kaynak');
          void kaynakEl.offsetWidth;
          kaynakEl.classList.add('cakisma-kaynak');
        }
      });

      durum.cakismaZamanlayici = setTimeout(() => {
        cakismalariTemizle();
      }, 950);
      return;
    }

    durum.tahta[r][c] = val;
    durum.dogruSeri += 1;
    const el = hucreElementi(r, c);
    if (el) {
      guncelleHucreIcerik(el, r, c);
      el.classList.remove('yerles-pop');
      void el.offsetWidth;
      el.classList.add('yerles-pop');
    }

    if (window.CocukSes) window.CocukSes.yerlestir();

    const kalan = kalanBosSayisi();
    if (kalan > 0 && kalan <= 2) {
      geriBildirimYaz(`Az kaldı ${ad}, son ${kalan} kutu!`, 'olumlu', 'az_kaldi');
    } else if (kalan > 0) {
      const msgFn = OLUMLU_MESAJLAR[durum.dogruSeri % OLUMLU_MESAJLAR.length];
      const sesliOlsun = durum.dogruSeri === 1 || durum.dogruSeri % 2 === 0;
      const ovguKlip = sesliOlsun ? `harika_${((durum.dogruSeri - 1) % 3) + 1}` : null;
      geriBildirimYaz(msgFn(ad), 'olumlu', ovguKlip);
    }

    tamamlanmaKontrolEt();
  }

  function silgiyeTiklandi() {
    if (durum.tamamlandi) return;
    cakismalariTemizle();
    if (!durum.secili) {
      if (window.CocukSes) window.CocukSes.tikla();
      return;
    }
    const { r, c } = durum.secili;
    if (durum.baslangic[r][c] !== 0) return;

    if (durum.tahta[r][c] !== 0) {
      durum.tahta[r][c] = 0;
      const el = hucreElementi(r, c);
      if (el) guncelleHucreIcerik(el, r, c);
      if (window.CocukSes) window.CocukSes.temizle();
    }
  }

  function ipucunaTiklandi() {
    if (durum.tamamlandi) return;
    cakismalariTemizle();

    const { size } = durum.aktifBolum;
    let hedef = null;

    if (durum.secili && durum.baslangic[durum.secili.r][durum.secili.c] === 0 && durum.tahta[durum.secili.r][durum.secili.c] === 0) {
      hedef = { r: durum.secili.r, c: durum.secili.c };
    } else {
      const boslar = [];
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (durum.tahta[r][c] === 0) boslar.push({ r, c });
        }
      }
      if (boslar.length > 0) {
        hedef = boslar[Math.floor(Math.random() * boslar.length)];
      } else {
        for (let r = 0; r < size; r++) {
          for (let c = 0; c < size; c++) {
            if (durum.baslangic[r][c] === 0 && durum.tahta[r][c] !== durum.cozum[r][c]) {
              hedef = { r, c };
              break;
            }
          }
          if (hedef) break;
        }
      }
    }

    if (!hedef) return;

    const { r, c } = hedef;
    durum.tahta[r][c] = durum.cozum[r][c];
    durum.secili = { r, c };

    const el = hucreElementi(r, c);
    if (el) {
      guncelleHucreIcerik(el, r, c);
      el.classList.remove('ipucu-parla');
      void el.offsetWidth;
      el.classList.add('ipucu-parla');
      setTimeout(() => el.classList.remove('ipucu-parla'), 1100);
    }

    secimGorunumunuGuncelle();
    geriBildirimYaz(`İşte benden küçük bir ipucu, ${oyuncuHitap()}!`, 'olumlu', 'ipucu');
    if (window.CocukSes) window.CocukSes.ipucu();
    tamamlanmaKontrolEt();
  }

  function tahtaGecerliTamamlandiMi() {
    const { size, boxRows, boxCols } = durum.aktifBolum;
    for (let r = 0; r < size; r++) {
      const s = new Set();
      for (let c = 0; c < size; c++) {
        const v = durum.tahta[r][c];
        if (v < 1 || v > size || s.has(v)) return false;
        s.add(v);
      }
    }
    for (let c = 0; c < size; c++) {
      const s = new Set();
      for (let r = 0; r < size; r++) {
        const v = durum.tahta[r][c];
        if (s.has(v)) return false;
        s.add(v);
      }
    }
    for (let br = 0; br < size; br += boxRows) {
      for (let bc = 0; bc < size; bc += boxCols) {
        const s = new Set();
        for (let r = br; r < br + boxRows; r++) {
          for (let c = bc; c < bc + boxCols; c++) {
            const v = durum.tahta[r][c];
            if (s.has(v)) return false;
            s.add(v);
          }
        }
      }
    }
    return true;
  }

  function tamamlanmaKontrolEt() {
    if (!tahtaGecerliTamamlandiMi()) return;

    durum.tamamlandi = true;
    durum.secili = null;
    zamanlayiciDurdur();
    secimGorunumunuGuncelle();

    const bolum = durum.aktifBolum;
    const oncekiTamam = dunyaTamamlananSayisi(bolum.dunyaId);
    const kazanilan = sureyeGoreYildiz(bolum, durum.gecenSaniye);
    const onceki = bolumYildizi(bolum.no);
    const fark = Math.max(0, kazanilan - onceki);

    if (kazanilan > onceki) {
      durum.ilerleme.yildizlar[bolum.no] = kazanilan;
    }
    const oncekiSure = durum.ilerleme.enIyiSure[bolum.no];
    if (!Number.isFinite(oncekiSure) || durum.gecenSaniye < oncekiSure) {
      durum.ilerleme.enIyiSure[bolum.no] = durum.gecenSaniye;
    }
    yazIlerleme(durum.ilerleme);

    const yeniTamam = dunyaTamamlananSayisi(bolum.dunyaId);
    const dunyaIdx = DUNYALAR.findIndex((d) => d.id === bolum.dunyaId);
    const yeniAcilanDunya =
      oncekiTamam < DUNYA_ACMA_HEDEF && yeniTamam >= DUNYA_ACMA_HEDEF && DUNYALAR[dunyaIdx + 1]
        ? DUNYALAR[dunyaIdx + 1]
        : null;

    if (window.CocukYildiz && fark > 0) {
      window.CocukYildiz.ekle(fark, 'sudoku');
    }
    if (window.CocukSes) window.CocukSes.kazandin();
    if (window.CocukKonfeti) window.CocukKonfeti.patlat(120);

    zaferEkraniGoster(bolum, kazanilan, durum.gecenSaniye, yeniAcilanDunya);
  }

  function zaferEkraniGoster(bolum, kazanilan, gecenSn, yeniAcilanDunya) {
    const ad = oyuncuHitap();
    let yildizHtml = '';
    for (let i = 1; i <= 3; i++) {
      const dolu = i <= kazanilan;
      yildizHtml += `
        <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <path d="M20 3L25.1 13.7L36.8 15.2L28.2 23.3L30.4 35L20 29.3L9.6 35L11.8 23.3L3.2 15.2L14.9 13.7L20 3Z"
            fill="${dolu ? '#FFC933' : '#EFE8DA'}"
            stroke="${dolu ? '#D69B00' : '#D2C7B0'}"
            stroke-width="2.4" stroke-linejoin="round"/>
        </svg>`;
    }
    dom.zaferYildizlar.innerHTML = yildizHtml;

    let kutlamaBaslik = `Aferin, ${ad}!`;
    if (kazanilan === 3) {
      kutlamaBaslik = `Şampiyonsun, ${ad}!`;
    } else if (kazanilan === 2) {
      kutlamaBaslik = `Harikasın, ${ad}!`;
    }
    dom.zaferBaslik.textContent = kutlamaBaslik;

    dom.zaferSureOzet.textContent = `⏱ ${sureBicimle(gecenSn)} • Bölüm ${bolum.no} (${bolum.size}×${bolum.size})`;

    if (yeniAcilanDunya) {
      dom.zaferAlt.textContent = `🎉 Yeni Zorluk Açıldı: ${yeniAcilanDunya.ad} (${yeniAcilanDunya.boyutEtiket})!`;
    } else if (kazanilan === 3) {
      dom.zaferAlt.textContent = `Muhteşem hız! 3 Yıldız kazandın!`;
    } else if (kazanilan === 2) {
      dom.zaferAlt.textContent = `2 Yıldız! ${sureBicimle(bolum.hedef3)} altı 3 Yıldız verir.`;
    } else {
      dom.zaferAlt.textContent = `1 Yıldız! ${sureBicimle(bolum.hedef2)} altı 2 Yıldız verir.`;
    }

    const sonrakiBolum = BOLUMLER.find((b) => b.no === bolum.no + 1 && b.dunyaId === bolum.dunyaId);
    if (sonrakiBolum) {
      dom.btnZaferSonraki.classList.remove('gizli');
      dom.btnZaferSonraki.dataset.sonraki = String(sonrakiBolum.no);
    } else {
      dom.btnZaferSonraki.classList.add('gizli');
    }

    let sonBilgi = null;
    if (window.CocukBilgi && dom.zaferBilgiMetin) {
      const katTercih = (durum.temaId === 'hayvanlar' || durum.temaId === 'meyveler') ? durum.temaId : null;
      sonBilgi = window.CocukBilgi.yeniBilgi(katTercih);
      if (dom.zaferHalpAvatar && window.CocukHalp) {
        dom.zaferHalpAvatar.innerHTML = window.CocukHalp.tamSvg('sevinc');
      }
      if (dom.zaferBilgiBaslik) {
        dom.zaferBilgiBaslik.textContent = `Halp'ten Bilgi: ${sonBilgi.baslik}`;
      }
      dom.zaferBilgiMetin.textContent = sonBilgi.metin;
      durum.sonZaferBilgiKlip = `bilgi_${sonBilgi.id}`;
    }

    dom.zaferKatman.classList.remove('gizli');

    if (window.CocukSes && typeof window.CocukSes.halpSiraliKonus === 'function') {
      const klipler = [`zafer_${kazanilan}`];
      if (sonBilgi) klipler.push(`bilgi_${sonBilgi.id}`);
      setTimeout(() => {
        window.CocukSes.halpSiraliKonus(klipler);
      }, 500);
    }
  }

  function zaferEkraniGizle() {
    if (dom.zaferKatman) dom.zaferKatman.classList.add('gizli');
  }

  function bolumBaslat(bolumNo) {
    const bolum = BOLUMLER.find((b) => b.no === bolumNo) || BOLUMLER[0];
    durum.aktifBolum = bolum;
    durum.dunyaId = bolum.dunyaId;

    cakismalariTemizle();
    zaferEkraniGizle();

    const { cozum, bulmaca } = bulmacaUret(bolum);
    durum.cozum = cozum;
    durum.baslangic = bulmaca.map((r) => r.slice());
    durum.tahta = bulmaca.map((r) => r.slice());
    durum.secili = null;
    durum.tamamlandi = false;
    durum.dogruSeri = 0;

    dom.oyunBolumRozet.innerHTML = `Bölüm ${bolum.no}<span class="bolum-boyut"> • ${bolum.size}×${bolum.size}</span>`;
    hedefBilgiCiz();
    tahtayiCiz();
    tepsiCiz();

    oyunEkraniniGoster();
    geriBildirimYaz(`Hadi ${oyuncuHitap()}, Bölüm ${bolum.no} başladı!`, 'olumlu', 'basla');
    zamanlayiciBaslat();
  }

  /* Oyun ekranındaki ses butonunu ana ses butonuyla senkron tut */
  function oyunSesButonuSenkronizeEt() {
    const anaSes = document.getElementById('btn-ses');
    const oyunSes = dom.btnSesOyun;
    if (!anaSes || !oyunSes) return;
    oyunSes.innerHTML = anaSes.innerHTML;
    oyunSes.classList.toggle('ses-kapali', anaSes.classList.contains('ses-kapali'));
    oyunSes.setAttribute('aria-pressed', anaSes.getAttribute('aria-pressed') || 'true');
  }

  function klavyeDinle(e) {
    if (durum.ekran !== 'oyun' || durum.tamamlandi) return;
    const { size } = durum.aktifBolum;
    if (e.key >= '1' && e.key <= String(size)) {
      semboleTiklandi(Number(e.key));
    } else if (e.key === 'Backspace' || e.key === 'Delete') {
      silgiyeTiklandi();
    }
  }

  /* ========================================================================
     8. Başlangıç Bağlantıları
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    dom.ekranHarita = document.getElementById('ekran-harita');
    dom.ekranOyun = document.getElementById('ekran-oyun');
    dom.haritaSelam = document.getElementById('harita-selam');
    dom.isimInput = document.getElementById('sudoku-isim-input');
    dom.temaSecici = document.getElementById('tema-secici');
    dom.dunyaSecici = document.getElementById('dunya-secici');
    dom.btnSiradaki = document.getElementById('btn-siradaki-bolum');
    dom.siradakiBolumYazi = document.getElementById('siradaki-bolum-yazi');
    dom.haritaSahne = document.getElementById('harita-sahne');
    dom.haritaDunyaBaslik = document.getElementById('harita-dunya-baslik');
    dom.haritaDunyaAlt = document.getElementById('harita-dunya-alt');
    dom.haritaDunyaYildiz = document.getElementById('harita-dunya-yildiz');
    dom.haritaUyari = document.getElementById('harita-uyari');
    dom.sagaYolKaydir = document.getElementById('saga-yol-kaydir');
    dom.sagaYolSvg = document.getElementById('saga-yol-svg');
    dom.sagaDugumler = document.getElementById('saga-dugumler');

    dom.btnHaritayaDon = document.getElementById('btn-haritaya-don');
    dom.oyunBolumRozet = document.getElementById('oyun-bolum-rozet');
    dom.sureMetin = document.getElementById('sure-metin');
    dom.canliYildizlar = document.getElementById('canli-yildizlar');
    dom.btnSesOyun = document.getElementById('btn-ses-oyun');
    dom.geriBildirimBalon = document.getElementById('geri-bildirim-balon');
    dom.balonMaskot = document.getElementById('balon-maskot');
    dom.geriBildirimMetin = document.getElementById('geri-bildirim-metin');
    dom.hedefBilgi = document.getElementById('hedef-bilgi');
    dom.tahta = document.getElementById('sudoku-tahta');
    dom.tepsi = document.getElementById('sembol-tepsi');
    dom.btnSilgi = document.getElementById('btn-silgi');
    dom.btnIpucu = document.getElementById('btn-ipucu');
    dom.btnYeni = document.getElementById('btn-yeni-oyun');

    dom.zaferKatman = document.getElementById('zafer-katman');
    dom.zaferYildizlar = document.getElementById('zafer-yildizlar');
    dom.zaferBaslik = document.getElementById('zafer-baslik');
    dom.zaferSureOzet = document.getElementById('zafer-sure-ozet');
    dom.zaferAlt = document.getElementById('zafer-alt');
    dom.zaferHalpAvatar = document.getElementById('zafer-halp-avatar');
    dom.zaferBilgiBaslik = document.getElementById('zafer-bilgi-baslik');
    dom.zaferBilgiMetin = document.getElementById('zafer-bilgi-metin');
    dom.btnZaferBilgiDinle = document.getElementById('btn-zafer-bilgi-dinle');
    dom.btnZaferSonraki = document.getElementById('btn-zafer-sonraki');
    dom.btnZaferTekrar = document.getElementById('btn-zafer-tekrar');
    dom.btnZaferHarita = document.getElementById('btn-zafer-harita');

    if (dom.btnZaferBilgiDinle) {
      dom.btnZaferBilgiDinle.addEventListener('click', () => {
        if (window.CocukSes && durum.sonZaferBilgiKlip) {
          window.CocukSes.tikla();
          window.CocukSes.halpKonus(durum.sonZaferBilgiKlip);
        }
      });
    }

    if (window.CocukEkran) window.CocukEkran.baslat();
    if (window.CocukPWA) window.CocukPWA.kaydet('../../sw.js');

    /* Oyuncu ismi bağla */
    if (dom.isimInput && window.CocukOyuncu) {
      dom.isimInput.value = window.CocukOyuncu.isim();
      selamGuncelle();
      dom.isimInput.addEventListener('input', () => {
        window.CocukOyuncu.kaydet(dom.isimInput.value);
        selamGuncelle();
      });
    }

    /* Oyun içi ses butonu */
    if (dom.btnSesOyun) {
      oyunSesButonuSenkronizeEt();
      dom.btnSesOyun.addEventListener('click', () => {
        const anaSes = document.getElementById('btn-ses');
        if (anaSes) anaSes.click();
        oyunSesButonuSenkronizeEt();
      });
    }

    dom.btnSiradaki.addEventListener('click', () => {
      const no = dunyadaSiradakiBolum(durum.dunyaId);
      if (no) {
        if (window.CocukSes) window.CocukSes.tikla();
        bolumBaslat(no);
      } else {
        const onceki = oncekiDunyaGetir(durum.dunyaId);
        const tamam = onceki ? dunyaTamamlananSayisi(onceki.id) : 0;
        const kalan = Math.max(1, DUNYA_ACMA_HEDEF - tamam);
        if (window.CocukSes) {
          window.CocukSes.nazikUyari();
          window.CocukSes.halpKonus('kilitli');
        }
        haritaUyariGoster(onceki
          ? `Bu zorluğu açmak için ${onceki.ad} dünyasında ${kalan} bölüm daha tamamla (${tamam}/${DUNYA_ACMA_HEDEF})!`
          : `Önceki bölümleri tamamla!`);
      }
    });

    dom.btnHaritayaDon.addEventListener('click', () => {
      if (window.CocukSes) window.CocukSes.tikla();
      haritaEkraniniGoster();
    });

    dom.btnSilgi.addEventListener('click', silgiyeTiklandi);
    dom.btnIpucu.addEventListener('click', ipucunaTiklandi);
    dom.btnYeni.addEventListener('click', () => {
      if (window.CocukSes) window.CocukSes.tikla();
      bolumBaslat(durum.aktifBolum.no);
    });

    dom.btnZaferSonraki.addEventListener('click', () => {
      if (window.CocukSes) window.CocukSes.tikla();
      const sonraki = Number(dom.btnZaferSonraki.dataset.sonraki);
      if (sonraki) bolumBaslat(sonraki);
    });
    dom.btnZaferTekrar.addEventListener('click', () => {
      if (window.CocukSes) window.CocukSes.tikla();
      bolumBaslat(durum.aktifBolum.no);
    });
    dom.btnZaferHarita.addEventListener('click', () => {
      if (window.CocukSes) window.CocukSes.tikla();
      haritaEkraniniGoster();
    });

    document.addEventListener('keydown', klavyeDinle);

    temaSeciciCiz();
    haritaEkraniniGoster();
  });

  /* Otomatik test için salt okunur yardımcı erişim */
  window.CocukSudoku = {
    durum: () => ({
      ekran: durum.ekran,
      dunyaId: durum.dunyaId,
      temaId: durum.temaId,
      bolumNo: durum.aktifBolum ? durum.aktifBolum.no : 0,
      size: durum.aktifBolum ? durum.aktifBolum.size : 0,
      tamamlandi: durum.tamamlandi,
      gecenSaniye: durum.gecenSaniye,
      tahta: durum.tahta.map((r) => r.slice()),
      cozum: durum.cozum.map((r) => r.slice()),
      baslangic: durum.baslangic.map((r) => r.slice())
    }),
    bolumBaslat,
    cozumSay,
    sureyeGoreYildiz,
    BOLUMLER
  };
})();
