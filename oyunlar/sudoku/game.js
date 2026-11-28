/* ==========================================================================
   Çocuk Oyun — Çocuk Sudokusu Oyun Motoru (oyunlar/sudoku/game.js)
   - Algoritmik tek çözümlü (unique-solution) 4x4 ve 6x6 Sudoku üreteci
   - 4 Evrensel Tema (Hayvanlar, Meyveler, Şekiller, Rakamlar) — %100 kod içi SVG
   - Anlık çakışma görsel rehberi, Ampul ipucu, Konfeti ve Yıldız ödülü
   ========================================================================== */
(function () {
  'use strict';

  /* ========================================================================
     1. Zorluk Tanımları
     ======================================================================== */
  const ZORLUKLAR = {
    baslangic: { id: 'baslangic', size: 4, boxRows: 2, boxCols: 2, empties: 5, stars: 1, ad: '4×4 Başlangıç' },
    orta:      { id: 'orta',      size: 4, boxRows: 2, boxCols: 2, empties: 8, stars: 2, ad: '4×4 Orta' },
    usta:      { id: 'usta',      size: 6, boxRows: 2, boxCols: 3, empties: 14, stars: 3, ad: '6×6 Usta' }
  };

  /* ========================================================================
     2. 4 Evrensel Tema ve 24 Özel SVG Sembol (Sıfır harici dosya)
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
              <circle cx="32" cy="11" r="8"/>
              <circle cx="46" cy="16" r="8"/>
              <circle cx="53" cy="30" r="8"/>
              <circle cx="48" cy="45" r="8"/>
              <circle cx="32" cy="52" r="8"/>
              <circle cx="16" cy="45" r="8"/>
              <circle cx="11" cy="30" r="8"/>
              <circle cx="18" cy="16" r="8"/>
            </g>
            <circle cx="18" cy="21" r="6" fill="#FFD166"/>
            <circle cx="46" cy="21" r="6" fill="#FFD166"/>
            <circle cx="18" cy="21" r="3" fill="#F4A261"/>
            <circle cx="46" cy="21" r="3" fill="#F4A261"/>
            <circle cx="32" cy="33" r="18" fill="#FFD166"/>
            <circle cx="25" cy="30" r="3" fill="#2B3044"/>
            <circle cx="39" cy="30" r="3" fill="#2B3044"/>
            <circle cx="24" cy="29" r="1.1" fill="#FFFFFF"/>
            <circle cx="38" cy="29" r="1.1" fill="#FFFFFF"/>
            <ellipse cx="32" cy="37.5" rx="7" ry="5" fill="#FFF3C4"/>
            <path d="M29 35.5H35L32 39Z" fill="#C45D18"/>
            <path d="M28 41.5Q32 45 36 41.5" stroke="#2B3044" stroke-width="2.2" stroke-linecap="round"/>
          </svg>`
        },
        /* 2: Panda */
        {
          ad: 'Panda',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <circle cx="15" cy="17" r="9" fill="#2B3044"/>
            <circle cx="49" cy="17" r="9" fill="#2B3044"/>
            <circle cx="32" cy="35" r="22" fill="#FFFFFF" stroke="#2B3044" stroke-width="2.6"/>
            <ellipse cx="22.5" cy="33" rx="6.5" ry="7.8" transform="rotate(-14 22.5 33)" fill="#2B3044"/>
            <ellipse cx="41.5" cy="33" rx="6.5" ry="7.8" transform="rotate(14 41.5 33)" fill="#2B3044"/>
            <circle cx="23.5" cy="32" r="2.5" fill="#FFFFFF"/>
            <circle cx="40.5" cy="32" r="2.5" fill="#FFFFFF"/>
            <circle cx="17" cy="42" r="3.6" fill="#FF9EB5" opacity="0.65"/>
            <circle cx="47" cy="42" r="3.6" fill="#FF9EB5" opacity="0.65"/>
            <ellipse cx="32" cy="40.5" rx="4.2" ry="3" fill="#2B3044"/>
            <path d="M27.5 45.5Q32 49.5 36.5 45.5" stroke="#2B3044" stroke-width="2.4" stroke-linecap="round"/>
          </svg>`
        },
        /* 3: Kurbağa */
        {
          ad: 'Kurbağa',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <circle cx="20" cy="19" r="10.5" fill="#43C65E"/>
            <circle cx="44" cy="19" r="10.5" fill="#43C65E"/>
            <ellipse cx="32" cy="38" rx="24" ry="18" fill="#43C65E"/>
            <ellipse cx="32" cy="44" rx="16" ry="9" fill="#A9F0B2"/>
            <circle cx="20" cy="19" r="6.5" fill="#FFFFFF"/>
            <circle cx="44" cy="19" r="6.5" fill="#FFFFFF"/>
            <circle cx="20.5" cy="19.5" r="3.5" fill="#2B3044"/>
            <circle cx="43.5" cy="19.5" r="3.5" fill="#2B3044"/>
            <circle cx="19.3" cy="18.2" r="1.2" fill="#FFFFFF"/>
            <circle cx="42.3" cy="18.2" r="1.2" fill="#FFFFFF"/>
            <circle cx="16" cy="38" r="3.8" fill="#FF8FA3" opacity="0.6"/>
            <circle cx="48" cy="38" r="3.8" fill="#FF8FA3" opacity="0.6"/>
            <path d="M20 39Q32 49 44 39" stroke="#1E5C2E" stroke-width="2.8" stroke-linecap="round"/>
          </svg>`
        },
        /* 4: Tilki */
        {
          ad: 'Tilki',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M12 10L26 22L10 30Z" fill="#F26A2E"/>
            <path d="M52 10L38 22L54 30Z" fill="#F26A2E"/>
            <path d="M14 14L22 22L13 26Z" fill="#FFE0C2"/>
            <path d="M50 14L42 22L51 26Z" fill="#FFE0C2"/>
            <path d="M10 30C10 21 20 17 32 17C44 17 54 21 54 30C54 43 42 54 32 54C22 54 10 43 10 30Z" fill="#F26A2E"/>
            <path d="M11 34C18 33 25 38 32 53C21 53 12 44 11 34Z" fill="#FFF7EB"/>
            <path d="M53 34C46 33 39 38 32 53C43 53 52 44 53 34Z" fill="#FFF7EB"/>
            <circle cx="23.5" cy="32" r="3.1" fill="#2B3044"/>
            <circle cx="40.5" cy="32" r="3.1" fill="#2B3044"/>
            <circle cx="22.5" cy="30.8" r="1.1" fill="#FFFFFF"/>
            <circle cx="39.5" cy="30.8" r="1.1" fill="#FFFFFF"/>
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
            <circle cx="24.5" cy="38" r="3" fill="#2B3044"/>
            <circle cx="39.5" cy="38" r="3" fill="#2B3044"/>
            <circle cx="23.5" cy="37" r="1" fill="#FFFFFF"/>
            <circle cx="38.5" cy="37" r="1" fill="#FFFFFF"/>
            <ellipse cx="32" cy="43.5" rx="3.6" ry="2.5" fill="#FF7AA2"/>
            <path d="M27.5 47.5Q32 51 36.5 47.5" stroke="#2B3044" stroke-width="2.1" stroke-linecap="round"/>
          </svg>`
        },
        /* 6: Baykuş */
        {
          ad: 'Baykuş',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M13 13L22 18L14 25Z" fill="#3D7BE6"/>
            <path d="M51 13L42 18L50 25Z" fill="#3D7BE6"/>
            <ellipse cx="32" cy="36" rx="22" ry="22" fill="#4C8DFF"/>
            <ellipse cx="32" cy="46" rx="13" ry="10" fill="#D4E6FF"/>
            <circle cx="23" cy="30" r="9" fill="#FFFFFF" stroke="#2A5BB8" stroke-width="2"/>
            <circle cx="41" cy="30" r="9" fill="#FFFFFF" stroke="#2A5BB8" stroke-width="2"/>
            <circle cx="24" cy="30" r="4.2" fill="#2B3044"/>
            <circle cx="40" cy="30" r="4.2" fill="#2B3044"/>
            <circle cx="22.8" cy="28.6" r="1.4" fill="#FFFFFF"/>
            <circle cx="38.8" cy="28.6" r="1.4" fill="#FFFFFF"/>
            <path d="M28 36H36L32 43Z" fill="#FFB703" stroke="#D97E00" stroke-width="1.5" stroke-linejoin="round"/>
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
            <path d="M12 45L10 47" stroke="#7A4B2A" stroke-width="3" stroke-linecap="round"/>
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
              <ellipse cx="24" cy="29" rx="1.8" ry="2.6"/>
              <ellipse cx="32" cy="28" rx="1.8" ry="2.6"/>
              <ellipse cx="40" cy="29" rx="1.8" ry="2.6"/>
              <ellipse cx="27" cy="38" rx="1.8" ry="2.6"/>
              <ellipse cx="37" cy="38" rx="1.8" ry="2.6"/>
              <ellipse cx="32" cy="46" rx="1.8" ry="2.6"/>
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
              <circle cx="22" cy="25" r="7.2"/>
              <circle cx="32" cy="24" r="7.2"/>
              <circle cx="42" cy="25" r="7.2"/>
              <circle cx="26" cy="35" r="7.2"/>
              <circle cx="38" cy="35" r="7.2"/>
              <circle cx="32" cy="46" r="7.2"/>
            </g>
            <g fill="#FFFFFF" opacity="0.35">
              <circle cx="20" cy="23" r="2"/>
              <circle cx="30" cy="22" r="2"/>
              <circle cx="40" cy="23" r="2"/>
              <circle cx="24" cy="33" r="2"/>
              <circle cx="36" cy="33" r="2"/>
              <circle cx="30" cy="44" r="2"/>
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
              <circle cx="40" cy="30" r="1.6"/>
              <circle cx="44" cy="38" r="1.6"/>
              <circle cx="38" cy="45" r="1.6"/>
              <circle cx="26" cy="44" r="1.6"/>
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
              <ellipse cx="24" cy="29" rx="1.8" ry="3"/>
              <ellipse cx="32" cy="33" rx="1.8" ry="3"/>
              <ellipse cx="40" cy="29" rx="1.8" ry="3"/>
              <ellipse cx="28" cy="38" rx="1.6" ry="2.6"/>
              <ellipse cx="36" cy="38" rx="1.6" ry="2.6"/>
            </g>
          </svg>`
        }
      ]
    },

    sekiller: {
      id: 'sekiller',
      ad: 'Şekiller',
      semboller: [
        /* 1: Yıldız */
        {
          ad: 'Yıldız',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M32 7L39.6 22.6L56.8 25L44.2 37L47.4 54L32 45.8L16.6 54L19.8 37L7.2 25L24.4 22.6L32 7Z" fill="#FFC933" stroke="#E09B00" stroke-width="3" stroke-linejoin="round"/>
            <path d="M32 14L36.5 23.5" stroke="#FFF6C4" stroke-width="3" stroke-linecap="round"/>
          </svg>`
        },
        /* 2: Kalp */
        {
          ad: 'Kalp',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M32 54C32 54 10 40.5 10 24.5C10 16.5 16.2 11 23 11C27.5 11 30.6 13.6 32 16.8C33.4 13.6 36.5 11 41 11C47.8 11 54 16.5 54 24.5C54 40.5 32 54 32 54Z" fill="#FF5C77" stroke="#D93855" stroke-width="3" stroke-linejoin="round"/>
            <path d="M18 22C18 18.5 21 16.5 24 16.5" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" opacity="0.55"/>
          </svg>`
        },
        /* 3: Üçgen */
        {
          ad: 'Üçgen',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M32 10L54 50H10L32 10Z" fill="#2EC982" stroke="#1C9A60" stroke-width="3.2" stroke-linejoin="round"/>
            <path d="M32 20L42 39" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" opacity="0.35"/>
          </svg>`
        },
        /* 4: Kare */
        {
          ad: 'Kare',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <rect x="11" y="11" width="42" height="42" rx="10" fill="#3D8BFF" stroke="#2266D1" stroke-width="3.2"/>
            <path d="M19 20H32" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" opacity="0.45"/>
          </svg>`
        },
        /* 5: Daire */
        {
          ad: 'Daire',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <circle cx="32" cy="32" r="22" fill="#FF921C" stroke="#D97000" stroke-width="3.2"/>
            <path d="M21 21C24 17.5 29 16 34 16.5" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" opacity="0.5"/>
          </svg>`
        },
        /* 6: Altıgen */
        {
          ad: 'Altıgen',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M32 8L53 20V44L32 56L11 44V20L32 8Z" fill="#8A6CE8" stroke="#6645C9" stroke-width="3.2" stroke-linejoin="round"/>
            <path d="M22 19L32 13.5L42 19" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.4"/>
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
        { num: 6, fill: '#2EC4B6', stroke: '#1E998D' }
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
     3. Tek Çözümlü Sudoku Bulmaca Üreteci (Backtracking + MRV)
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

  function gecerliMi(grid, size, boxRows, boxCols, row, col, val) {
    for (let c = 0; c < size; c++) {
      if (grid[row][c] === val) return false;
    }
    for (let r = 0; r < size; r++) {
      if (grid[r][col] === val) return false;
    }
    const br = Math.floor(row / boxRows) * boxRows;
    const bc = Math.floor(col / boxCols) * boxCols;
    for (let r = br; r < br + boxRows; r++) {
      for (let c = bc; c < bc + boxCols; c++) {
        if (grid[r][c] === val) return false;
      }
    }
    return true;
  }

  function tamTahtaUret(size, boxRows, boxCols) {
    const grid = Array.from({ length: size }, () => Array(size).fill(0));
    const sayilar = Array.from({ length: size }, (_, i) => i + 1);

    function doldur(idx) {
      if (idx === size * size) return true;
      const r = Math.floor(idx / size);
      const c = idx % size;
      const adaylar = karistir(sayilar);
      for (let i = 0; i < adaylar.length; i++) {
        const val = adaylar[i];
        if (gecerliMi(grid, size, boxRows, boxCols, r, c, val)) {
          grid[r][c] = val;
          if (doldur(idx + 1)) return true;
          grid[r][c] = 0;
        }
      }
      return false;
    }

    doldur(0);
    return grid;
  }

  /* En az adaylı (MRV) hücre seçimiyle en fazla 'limit' adet çözüm sayar */
  function cozumSay(grid, size, boxRows, boxCols, limit) {
    let bestR = -1;
    let bestC = -1;
    let bestCandidates = null;

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (grid[r][c] === 0) {
          const candidates = [];
          for (let val = 1; val <= size; val++) {
            if (gecerliMi(grid, size, boxRows, boxCols, r, c, val)) {
              candidates.push(val);
            }
          }
          if (candidates.length === 0) return 0;
          if (!bestCandidates || candidates.length < bestCandidates.length) {
            bestR = r;
            bestC = c;
            bestCandidates = candidates;
            if (candidates.length === 1) break;
          }
        }
      }
      if (bestCandidates && bestCandidates.length === 1) break;
    }

    if (bestR === -1) return 1;

    let count = 0;
    for (let i = 0; i < bestCandidates.length; i++) {
      grid[bestR][bestC] = bestCandidates[i];
      count += cozumSay(grid, size, boxRows, boxCols, limit - count);
      grid[bestR][bestC] = 0;
      if (count >= limit) return count;
    }
    return count;
  }

  function bulmacaUret(zorluk) {
    const { size, boxRows, boxCols, empties } = zorluk;

    for (let deneme = 0; deneme < 8; deneme++) {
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

      if (silinen >= empties - 1) {
        return { cozum, bulmaca };
      }
    }

    /* Güvenli yedek (son denemeyi döndür) */
    const cozum = tamTahtaUret(size, boxRows, boxCols);
    const bulmaca = cozum.map((row) => row.slice());
    const hucreler = karistir(Array.from({ length: size * size }, (_, i) => i));
    let silinen = 0;
    for (let i = 0; i < hucreler.length && silinen < empties; i++) {
      const r = Math.floor(hucreler[i] / size);
      const c = hucreler[i] % size;
      const yedek = bulmaca[r][c];
      bulmaca[r][c] = 0;
      const kopya = bulmaca.map((row) => row.slice());
      if (cozumSay(kopya, size, boxRows, boxCols, 2) === 1) {
        silinen += 1;
      } else {
        bulmaca[r][c] = yedek;
      }
    }
    return { cozum, bulmaca };
  }

  /* ========================================================================
     4. Oyun Durumu ve DOM Referansları
     ======================================================================== */
  const durum = {
    zorlukId: 'baslangic',
    temaId: 'hayvanlar',
    cozum: [],
    baslangic: [],
    tahta: [],
    secili: null, // { r, c } veya null
    tamamlandi: false,
    cakismaZamanlayici: null
  };

  const dom = {
    tahta: null,
    tepsi: null,
    temaSecici: null,
    zorlukSecici: null,
    btnSilgi: null,
    btnIpucu: null,
    btnYeni: null,
    zaferKatman: null,
    zaferYildizlar: null,
    zaferAlt: null,
    btnZaferYeni: null
  };

  function aktifZorluk() {
    return ZORLUKLAR[durum.zorlukId] || ZORLUKLAR.baslangic;
  }

  function aktifTema() {
    return TEMALAR[durum.temaId] || TEMALAR.hayvanlar;
  }

  function sembolVerisi(val) {
    if (!val || val < 1) return null;
    const tema = aktifTema();
    return tema.semboller[val - 1] || null;
  }

  function hucreElementi(r, c) {
    if (!dom.tahta) return null;
    return dom.tahta.querySelector(`.hucre[data-row="${r}"][data-col="${c}"]`);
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

  /* ========================================================================
     5. Arayüz Çizim Fonksiyonları
     ======================================================================== */
  function temaButonlariniCiz() {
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
        if (durum.temaId === tema.id) return;
        durum.temaId = tema.id;
        if (window.CocukSes) window.CocukSes.tikla();
        temaButonlariniGuncelle();
        tahtaSembolleriniGuncelle();
        tepsiCiz();
      });
      dom.temaSecici.appendChild(btn);
    });
  }

  function temaButonlariniGuncelle() {
    if (!dom.temaSecici) return;
    dom.temaSecici.querySelectorAll('.tema-btn').forEach((btn) => {
      const seciliMi = btn.dataset.tema === durum.temaId;
      btn.classList.toggle('aktif', seciliMi);
      btn.setAttribute('aria-pressed', String(seciliMi));
    });
  }

  function zorlukButonlariniGuncelle() {
    if (!dom.zorlukSecici) return;
    dom.zorlukSecici.querySelectorAll('.zorluk-btn').forEach((btn) => {
      const seciliMi = btn.dataset.zorluk === durum.zorlukId;
      btn.classList.toggle('aktif', seciliMi);
      btn.setAttribute('aria-pressed', String(seciliMi));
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

    const konumEtiketi = `Satır ${r + 1}, Sütun ${c + 1}`;
    if (sembol) {
      el.setAttribute('aria-label', `${konumEtiketi}: ${sembol.ad}${sabit ? ' (sabit)' : ''}`);
    } else {
      el.setAttribute('aria-label', `${konumEtiketi}: boş`);
    }
  }

  function secimGorunumunuGuncelle() {
    if (!dom.tahta) return;
    const { boxRows, boxCols } = aktifZorluk();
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
    if (!dom.tahta) return;
    const { size, boxRows, boxCols } = aktifZorluk();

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

  function tahtaSembolleriniGuncelle() {
    if (!dom.tahta) return;
    dom.tahta.querySelectorAll('.hucre').forEach((el) => {
      const r = Number(el.dataset.row);
      const c = Number(el.dataset.col);
      guncelleHucreIcerik(el, r, c);
    });
  }

  function tepsiCiz() {
    if (!dom.tepsi) return;
    const { size } = aktifZorluk();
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

  /* ========================================================================
     6. Oynanış, Çakışma Rehberi, İpucu ve Oyun Sonu
     ======================================================================== */
  function cakisanHucreleriBul(r, c, val) {
    const { size, boxRows, boxCols } = aktifZorluk();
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

  function hucreyeTiklandi(r, c) {
    if (durum.tamamlandi) return;
    cakismalariTemizle();

    /* Sabit hücreler kilitlidir */
    if (durum.baslangic[r][c] !== 0) {
      return;
    }

    /* Kullanıcının koyduğu ve zaten seçili olan hücreye tekrar dokununca temizle */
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
    if (!dom.tahta) return;
    const { size } = aktifZorluk();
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

  function semboleTiklandi(val) {
    if (durum.tamamlandi) return;
    cakismalariTemizle();

    if (!durum.secili) {
      if (window.CocukSes) window.CocukSes.tikla();
      bosHucreleriDavetEt();
      return;
    }

    const { r, c } = durum.secili;
    if (durum.baslangic[r][c] !== 0) return;

    /* Aynı sembole tekrar basılırsa temizle */
    if (durum.tahta[r][c] === val) {
      durum.tahta[r][c] = 0;
      const el = hucreElementi(r, c);
      if (el) guncelleHucreIcerik(el, r, c);
      if (window.CocukSes) window.CocukSes.temizle();
      return;
    }

    /* Anlık çakışma kontrolü */
    const cakisanlar = cakisanHucreleriBul(r, c, val);
    if (cakisanlar.length > 0) {
      if (window.CocukSes) window.CocukSes.nazikUyari();

      const hedefEl = hucreElementi(r, c);
      const sembol = sembolVerisi(val);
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

    /* Geçerli yerleştirme */
    durum.tahta[r][c] = val;
    const el = hucreElementi(r, c);
    if (el) {
      guncelleHucreIcerik(el, r, c);
      el.classList.remove('yerles-pop');
      void el.offsetWidth;
      el.classList.add('yerles-pop');
    }

    if (window.CocukSes) window.CocukSes.yerlestir();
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

    const { size } = aktifZorluk();
    let hedef = null;

    /* Önce seçili boş hücreyi tercih et */
    if (durum.secili && durum.baslangic[durum.secili.r][durum.secili.c] === 0 && durum.tahta[durum.secili.r][durum.secili.c] === 0) {
      hedef = { r: durum.secili.r, c: durum.secili.c };
    } else {
      /* Yoksa rastgele bir boş (veya çözümden farklı) hücre seç */
      const boslar = [];
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (durum.tahta[r][c] === 0) {
            boslar.push({ r, c });
          }
        }
      }
      if (boslar.length > 0) {
        hedef = boslar[Math.floor(Math.random() * boslar.length)];
      } else {
        /* Tüm hücreler dolu ama henüz tamamlanmadıysa hatalı bir kullanıcı hücresini düzelt */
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
    const dogruDeger = durum.cozum[r][c];
    durum.tahta[r][c] = dogruDeger;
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
    if (window.CocukSes) window.CocukSes.ipucu();
    tamamlanmaKontrolEt();
  }

  function tahtaGecerliTamamlandiMi() {
    const { size, boxRows, boxCols } = aktifZorluk();
    for (let r = 0; r < size; r++) {
      const satirSet = new Set();
      for (let c = 0; c < size; c++) {
        const v = durum.tahta[r][c];
        if (v < 1 || v > size || satirSet.has(v)) return false;
        satirSet.add(v);
      }
    }
    for (let c = 0; c < size; c++) {
      const sutunSet = new Set();
      for (let r = 0; r < size; r++) {
        const v = durum.tahta[r][c];
        if (sutunSet.has(v)) return false;
        sutunSet.add(v);
      }
    }
    for (let br = 0; br < size; br += boxRows) {
      for (let bc = 0; bc < size; bc += boxCols) {
        const kutuSet = new Set();
        for (let r = br; r < br + boxRows; r++) {
          for (let c = bc; c < bc + boxCols; c++) {
            const v = durum.tahta[r][c];
            if (kutuSet.has(v)) return false;
            kutuSet.add(v);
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
    secimGorunumunuGuncelle();

    const zorluk = aktifZorluk();
    const kazanilan = zorluk.stars;

    if (window.CocukYildiz) {
      window.CocukYildiz.ekle(kazanilan, 'sudoku');
    }
    if (window.CocukSes) {
      window.CocukSes.kazandin();
    }
    if (window.CocukKonfeti) {
      window.CocukKonfeti.patlat(110);
    }

    zaferEkraniGoster(kazanilan);
  }

  function zaferEkraniGoster(yildizAdet) {
    if (!dom.zaferKatman) return;

    if (dom.zaferYildizlar) {
      let yildizHtml = '';
      for (let i = 0; i < yildizAdet; i++) {
        yildizHtml += `
          <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <path d="M20 3L25.1 13.7L36.8 15.2L28.2 23.3L30.4 35L20 29.3L9.6 35L11.8 23.3L3.2 15.2L14.9 13.7L20 3Z" fill="#FFC933" stroke="#D69B00" stroke-width="2.4" stroke-linejoin="round"/>
          </svg>`;
      }
      dom.zaferYildizlar.innerHTML = yildizHtml;
    }

    if (dom.zaferAlt) {
      dom.zaferAlt.textContent = `+${yildizAdet} Yıldız Kazandın!`;
    }

    dom.zaferKatman.classList.remove('gizli');
  }

  function zaferEkraniGizle() {
    if (dom.zaferKatman) {
      dom.zaferKatman.classList.add('gizli');
    }
  }

  /* ========================================================================
     7. Yeni Oyun Başlatma ve Başlangıç Bağlantıları
     ======================================================================== */
  function yeniOyunBaslat(zorlukId) {
    cakismalariTemizle();
    zaferEkraniGizle();

    if (zorlukId && ZORLUKLAR[zorlukId]) {
      durum.zorlukId = zorlukId;
    }

    const zorluk = aktifZorluk();
    const { cozum, bulmaca } = bulmacaUret(zorluk);

    durum.cozum = cozum;
    durum.baslangic = bulmaca.map((row) => row.slice());
    durum.tahta = bulmaca.map((row) => row.slice());
    durum.secili = null;
    durum.tamamlandi = false;

    zorlukButonlariniGuncelle();
    tahtayiCiz();
    tepsiCiz();
  }

  function klavyeDinle(e) {
    if (durum.tamamlandi) return;
    const { size } = aktifZorluk();

    if (e.key >= '1' && e.key <= String(size)) {
      semboleTiklandi(Number(e.key));
    } else if (e.key === 'Backspace' || e.key === 'Delete') {
      silgiyeTiklandi();
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    dom.tahta = document.getElementById('sudoku-tahta');
    dom.tepsi = document.getElementById('sembol-tepsi');
    dom.temaSecici = document.getElementById('tema-secici');
    dom.zorlukSecici = document.getElementById('zorluk-secici');
    dom.btnSilgi = document.getElementById('btn-silgi');
    dom.btnIpucu = document.getElementById('btn-ipucu');
    dom.btnYeni = document.getElementById('btn-yeni-oyun');
    dom.zaferKatman = document.getElementById('zafer-katman');
    dom.zaferYildizlar = document.getElementById('zafer-yildizlar');
    dom.zaferAlt = document.getElementById('zafer-alt');
    dom.btnZaferYeni = document.getElementById('btn-zafer-yeni');

    if (window.CocukEkran) window.CocukEkran.baslat();
    if (window.CocukPWA) window.CocukPWA.kaydet('../../sw.js');

    temaButonlariniCiz();

    if (dom.zorlukSecici) {
      dom.zorlukSecici.querySelectorAll('.zorluk-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (window.CocukSes) window.CocukSes.tikla();
          yeniOyunBaslat(btn.dataset.zorluk);
        });
      });
    }

    if (dom.btnSilgi) dom.btnSilgi.addEventListener('click', silgiyeTiklandi);
    if (dom.btnIpucu) dom.btnIpucu.addEventListener('click', ipucunaTiklandi);
    if (dom.btnYeni) {
      dom.btnYeni.addEventListener('click', () => {
        if (window.CocukSes) window.CocukSes.tikla();
        yeniOyunBaslat();
      });
    }
    if (dom.btnZaferYeni) {
      dom.btnZaferYeni.addEventListener('click', () => {
        if (window.CocukSes) window.CocukSes.tikla();
        yeniOyunBaslat();
      });
    }

    document.addEventListener('keydown', klavyeDinle);

    yeniOyunBaslat('baslangic');
  });

  /* Otomatik test ve hata ayıklama için salt okunur yardımcı erişim */
  window.CocukSudoku = {
    durum: () => ({
      zorlukId: durum.zorlukId,
      temaId: durum.temaId,
      tamamlandi: durum.tamamlandi,
      tahta: durum.tahta.map((r) => r.slice()),
      cozum: durum.cozum.map((r) => r.slice()),
      baslangic: durum.baslangic.map((r) => r.slice())
    }),
    cozumSay
  };
})();
