/* ==========================================================================
   Halp — Kodlama Labirenti (oyunlar/kodlama/game.js)
   - 60 bölümlü (3 dünya × 20 bölüm) yön bulma & erken algoritma macerası:
     • Dünya 1 (1–20): İlk Adımlar (4×4 ızgara — doğrudan hedefe ulaş)
     • Dünya 2 (21–40): Anahtar ve Hazine (5×5 ızgara — anahtarı al, sandığı aç)
     • Dünya 3 (41–60): Sihirli Portal (5×5 ve 6×6 — ışınlanma geçitleri + anahtar)
   - Yerleşik BFS en kısa yol çözücü ile akıllı "Halp'e Sor" ipucu
   - 5 bölümde sonraki zorluk dünyasını açma kuralı (DUNYA_ACMA_HEDEF = 5)
   - Ortak yıldız havuzu (CocukYildiz) ve onaylı Halp çocuk sesi klipleri
   ========================================================================== */
(function () {
  'use strict';

  const PROGRESS_KEY = 'cocuk_oyun_kodlama_saga_v1';
  const TEMA_KEY = 'cocuk_oyun_kodlama_tema_v1';
  const DUNYA_ACMA_HEDEF = 5;

  const YONLER = {
    U: { dr: -1, dc: 0, ad: 'Yukarı', ikon: '<path d="M18 6L30 19H22V30H14V19H6L18 6Z" fill="currentColor"/>' },
    D: { dr: 1, dc: 0, ad: 'Aşağı', ikon: '<path d="M18 30L6 17H14V6H22V17H30L18 30Z" fill="currentColor"/>' },
    L: { dr: 0, dc: -1, ad: 'Sol', ikon: '<path d="M6 18L19 6V14H30V22H19V30L6 18Z" fill="currentColor"/>' },
    R: { dr: 0, dc: 1, ad: 'Sağ', ikon: '<path d="M30 18L17 30V22H6V14H17V6L30 18Z" fill="currentColor"/>' }
  };

  /* ========================================================================
     1. 3 Dünya ve 60 El Yapımı Labirent Haritası
     S: Halp (Başlangıç) | G: Hedef | #: Engel | K: Anahtar | A: Sihirli Portal
     ======================================================================== */
  const DUNYALAR = [
    {
      id: 'dunya-1',
      sinif: 'dunya-ilk',
      btnSinif: 'dunya-1',
      ad: 'İlk Adımlar',
      kisaAd: 'İlk Adımlar',
      boyutEtiket: '4×4',
      altAciklama: 'Okları sıraya diz, Halp’i yıldıza ulaştır!',
      ilkBolum: 1,
      sonBolum: 20
    },
    {
      id: 'dunya-2',
      sinif: 'dunya-anahtar',
      btnSinif: 'dunya-2',
      ad: 'Anahtar ve Hazine',
      kisaAd: 'Anahtar',
      boyutEtiket: '5×5',
      altAciklama: 'Önce altın anahtarı al, sonra hazineyi aç!',
      ilkBolum: 21,
      sonBolum: 40
    },
    {
      id: 'dunya-3',
      sinif: 'dunya-portal',
      btnSinif: 'dunya-3',
      ad: 'Işınlanma Kapısı',
      kisaAd: 'Portal',
      boyutEtiket: '5×5 • 6×6',
      altAciklama: 'Işınlanma geçitlerini kullan ve usta kodlayıcı ol!',
      ilkBolum: 41,
      sonBolum: 60
    }
  ];

  const HARITA_TANIMLARI = [
    /* --- DÜNYA 1 (1–20): 4×4 İLK ADIMLAR --- */
    ['....', 'S.G.', '....', '....'], // 1: 2 sağ
    ['....', '.S..', '.#..', '.G..'], // 2: kısa dönüş
    ['S...', '.#..', '....', '..G.'], // 3
    ['...G', '.##.', '....', 'S...'], // 4
    ['S.#.', '..#.', '....', '...G'], // 5
    ['..G.', '.##.', '....', 'S.#.'], // 6
    ['S...', '###.', '....', 'G...'], // 7: U dönüşü
    ['...S', '.###', '....', '...G'], // 8
    ['S.#.', '..#.', '....', '.#.G'], // 9: zikzak
    ['..S.', '.#.#', '.#..', 'G#..'], // 10
    ['S..#', '.#..', '..#.', '#..G'], // 11
    ['G..#', '##..', '....', 'S.##'], // 12
    ['S.#.', '..#G', '.#..', '....'], // 13
    ['.#.G', '....', '.##.', 'S..#'], // 14
    ['S..#', '.#..', '.#.G', '....'], // 15
    ['.#S.', '....', '###.', 'G...'], // 16
    ['S.#.', '...#', '##..', 'G...'], // 17
    ['G.#.', '..#.', '.##.', 'S...'], // 18
    ['S...', '.##.', '..#G', '....'], // 19
    ['S.#G', '..#.', '.#..', '....'], // 20: tam dolanma

    /* --- DÜNYA 2 (21–40): 5×5 ANAHTAR VE HAZİNE --- */
    ['.....', 'S.K.G', '.....', '.....', '.....'], // 21: düz çizgide anahtar + hazine
    ['.....', 'S..K.', '###..', '...G.', '.....'], // 22
    ['S....', '.###.', '..K..', '.###.', '....G'], // 23
    ['..K..', '.#.#.', 'S...G', '.#.#.', '.....'], // 24
    ['S.#.G', '..#..', '.K#..', '..#..', '.....'], // 25
    ['...K.', '.###.', 'S....', '.###.', 'G....'], // 26
    ['S..#.', '.#.#.', '.#K#.', '...#.', '##..G'], // 27
    ['G.#.K', '..#..', '.##..', '.....', 'S.##.'], // 28
    ['S....', '####.', 'K....', '.####', '....G'], // 29: yılan yolu
    ['..G..', '.###.', 'S..K.', '.#.#.', '...#.'], // 30
    ['S.#..', '..#.K', '.##..', '....#', 'G.#..'], // 31
    ['.#..G', '.#.##', 'S....', '##.#.', 'K..#.'], // 32
    ['K..#.', '.#.#.', 'S..#G', '.#...', '....#'], // 33
    ['S..#G', '.#.#.', '..K..', '.###.', '.....'], // 34
    ['...#K', '.#.#.', 'S..#.', '.#...', 'G..##'], // 35
    ['S.#..', '..#..', 'K.#.G', '.##..', '.....'], // 36
    ['G.##.', '..#K.', '.##..', '....#', 'S.#..'], // 37
    ['S..#.', '##.#.', 'K..#G', '.#.#.', '.....'], // 38
    ['.#.K.', '.#.#.', 'S..#.', '##.#.', 'G....'], // 39
    ['S.#.K', '..#..', '.##..', '....#', 'G.#..'], // 40

    /* --- DÜNYA 3 (41–60): SİHİRLİ PORTAL (5×5 & 6×6) --- */
    ['..#..', 'SA#AG', '..#..', '..#..', '..#..'], // 41: portal ile duvardan geç!
    ['S.#.G', '.A#..', '..#A.', '..#..', '..#..'], // 42
    ['S.#..', '..#A.', 'A.#..', '..#.G', '..#..'], // 43
    ['S.A.#', '###.#', '....#', '###A#', 'G...#'], // 44
    ['S.#.K', '.A#..', '..#..', '..#A.', 'G.#..'], // 45: portal + anahtar + geri dönüş
    ['..#G.', 'SA#..', '..#.K', '..#A.', '..#..'], // 46
    ['S.#.A', '.##..', 'K.#..', '..#..', 'A.#.G'], // 47
    ['K.#.G', '.A#..', '..#..', 'S.#A.', '..#..'], // 48
    ['S.#.G', '..#..', 'A.#K.', '###..', '....A'], // 49
    ['S..#G', '.#A#.', '.###.', 'A..K.', '###..'], // 50
    // 6×6 Usta Labirentler (51–60)
    ['S..#..', '..A#..', '####..', '...#.A', '...#..', '...#.G'], // 51
    ['S..#.K', '.#.#..', '.#A#..', '.###..', '...#A.', 'G..#..'], // 52
    ['..#..G', 'SA#...', '..#.##', '..#K..', '..##A.', '......'], // 53
    ['S.#..A', '..#.##', 'AK#...', '###.#.', '....#.', '###..G'], // 54
    ['S..#..', '##.#.K', 'A..#..', '####A#', '.....#', 'G.##.#'], // 55
    ['.#...G', 'S#.###', '.#A..K', '.####.', 'A....#', '###..#'], // 56
    ['S..#A.', '.#.#..', '.#K#.#', '.###.#', 'A....#', '####.G'], // 57
    ['K..#.G', '.#.#..', 'S#.#A.', '.###..', '...#..', 'A..#..'], // 58
    ['S.#..K', '..#.##', 'A.#...', '###.#.', '..#A#.', 'G...#.'], // 59
    ['S..#A.', '##.#.#', 'K..#.#', '.###.#', 'A....#', '##.#.G']  // 60: final
  ];

  /* ========================================================================
     2. Harita Ayrıştırıcı ve BFS En Kısa Yol Çözücü
     ======================================================================== */
  function haritaAyr(gridStrs) {
    const rows = gridStrs.length;
    const cols = gridStrs[0].length;
    let start = null;
    let goal = null;
    let key = null;
    const portals = [];
    const walls = new Set();

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const ch = gridStrs[r][c];
        if (ch === 'S') start = { r, c };
        else if (ch === 'G') goal = { r, c };
        else if (ch === 'K') key = { r, c };
        else if (ch === 'A') portals.push({ r, c });
        else if (ch === '#') walls.add(`${r},${c}`);
      }
    }

    return { rows, cols, start, goal, key, portals, walls };
  }

  function digerPortal(harita, r, c) {
    if (harita.portals.length !== 2) return null;
    const [p0, p1] = harita.portals;
    if (p0.r === r && p0.c === c) return p1;
    if (p1.r === r && p1.c === c) return p0;
    return null;
  }

  function enKisaYolBul(harita, basR, basC, basAnahtar) {
    const startR = typeof basR === 'number' ? basR : harita.start.r;
    const startC = typeof basC === 'number' ? basC : harita.start.c;
    const startKey = typeof basAnahtar === 'boolean' ? basAnahtar : !harita.key;

    const queue = [{ r: startR, c: startC, hasKey: startKey, path: [] }];
    const visited = new Set([`${startR},${startC},${startKey ? 1 : 0}`]);
    const dirs = ['U', 'R', 'D', 'L'];

    while (queue.length > 0) {
      const cur = queue.shift();
      if (cur.r === harita.goal.r && cur.c === harita.goal.c && cur.hasKey) {
        return cur.path;
      }

      for (let i = 0; i < dirs.length; i++) {
        const d = dirs[i];
        let nr = cur.r + YONLER[d].dr;
        let nc = cur.c + YONLER[d].dc;

        if (nr < 0 || nr >= harita.rows || nc < 0 || nc >= harita.cols) continue;
        if (harita.walls.has(`${nr},${nc}`)) continue;

        let nKey = cur.hasKey;
        if (harita.key && nr === harita.key.r && nc === harita.key.c) {
          nKey = true;
        }

        // Portal kontrolü
        const tele = digerPortal(harita, nr, nc);
        if (tele) {
          nr = tele.r;
          nc = tele.c;
          if (harita.key && nr === harita.key.r && nc === harita.key.c) {
            nKey = true;
          }
        }

        const stateKey = `${nr},${nc},${nKey ? 1 : 0}`;
        if (!visited.has(stateKey)) {
          visited.add(stateKey);
          queue.push({ r: nr, c: nc, hasKey: nKey, path: cur.path.concat(d) });
        }
      }
    }
    return null;
  }

  const BOLUMLER = HARITA_TANIMLARI.map((gridStrs, idx) => {
    const no = idx + 1;
    const harita = haritaAyr(gridStrs);
    const optimal = enKisaYolBul(harita) || [];
    const dunyaId = no <= 20 ? 'dunya-1' : no <= 40 ? 'dunya-2' : 'dunya-3';
    const konuKisa = no <= 20 ? '4×4' : no <= 40 ? 'Anahtar' : 'Portal';
    return {
      no,
      dunyaId,
      konuKisa,
      harita,
      optimal,
      optimalAdim: optimal.length,
      maksKomut: Math.max(12, optimal.length + 8)
    };
  });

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
     3. 4 Sevimli Macera Teması (Kod İçi SVG Varlıkları)
     ======================================================================== */
  const TEMALAR = {
    bahce: {
      id: 'bahce',
      ad: 'Bahçe',
      cerceveSinif: 'tema-bahce',
      ikonSvg: `<svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="16" fill="#32C478" stroke="#18874E" stroke-width="2.5"/><circle cx="17" cy="20" r="6" fill="#5EE09B"/><circle cx="31" cy="21" r="5.5" fill="#5EE09B"/><rect x="21" y="34" width="6" height="9" rx="2" fill="#8C5932"/></svg>`,
      engelSvg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <ellipse cx="32" cy="52" rx="20" ry="6" fill="#A6DFB8"/>
        <circle cx="22" cy="36" r="14" fill="#2BB673" stroke="#187D4C" stroke-width="2.6"/>
        <circle cx="42" cy="36" r="14" fill="#2BB673" stroke="#187D4C" stroke-width="2.6"/>
        <circle cx="32" cy="26" r="16" fill="#3ED187" stroke="#187D4C" stroke-width="2.6"/>
        <circle cx="24" cy="24" r="3" fill="#FF7B9C"/>
        <circle cx="40" cy="29" r="3" fill="#FFD166"/>
        <circle cx="31" cy="37" r="2.6" fill="#FF7B9C"/>
      </svg>`,
      hedefAcikSvg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M32 6L39.5 21.5L56.5 24L44 36L47 53L32 45L17 53L20 36L7.5 24L24.5 21.5L32 6Z" fill="#FFD133" stroke="#C98A00" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="27" cy="29" r="2.5" fill="#2B3044"/><circle cx="37" cy="29" r="2.5" fill="#2B3044"/>
        <path d="M28 35Q32 39 36 35" stroke="#2B3044" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`
    },
    uzay: {
      id: 'uzay',
      ad: 'Uzay',
      cerceveSinif: 'tema-uzay',
      ikonSvg: `<svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="14" fill="#8A6CE8" stroke="#5337B5" stroke-width="2.4"/><ellipse cx="24" cy="25" rx="22" ry="6" transform="rotate(-18 24 25)" stroke="#FFD166" stroke-width="3.2"/></svg>`,
      engelSvg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M18 16L36 10L52 22L48 46L28 54L12 40L18 16Z" fill="#7D88A8" stroke="#454E6B" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="26" cy="26" r="5" fill="#5A6482"/>
        <circle cx="40" cy="36" r="6" fill="#5A6482"/>
        <circle cx="24" cy="41" r="3" fill="#9AA5C4"/>
      </svg>`,
      hedefAcikSvg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <ellipse cx="32" cy="34" rx="26" ry="9" transform="rotate(-18 32 34)" stroke="#FFD166" stroke-width="4.5"/>
        <circle cx="32" cy="32" r="16" fill="#5CE1E6" stroke="#1E96A8" stroke-width="2.6"/>
        <circle cx="27" cy="27" r="4" fill="#A6F6F8"/>
      </svg>`
    },
    okyanus: {
      id: 'okyanus',
      ad: 'Deniz',
      cerceveSinif: 'tema-okyanus',
      ikonSvg: `<svg viewBox="0 0 48 48" fill="none"><path d="M14 38V24C14 19 18 16 18 12M24 38V14M34 38V22C34 18 30 15 30 11" stroke="#FF6B8B" stroke-width="5.5" stroke-linecap="round"/></svg>`,
      engelSvg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M18 52V32C18 25 13 22 14 16M32 52V16M46 52V30C46 23 51 20 50 15M32 34L22 24M32 28L43 20" stroke="#FF6B8B" stroke-width="6.5" stroke-linecap="round"/>
        <circle cx="14" cy="15" r="4" fill="#FF92AA"/><circle cx="32" cy="14" r="4.5" fill="#FF92AA"/><circle cx="50" cy="14" r="4" fill="#FF92AA"/>
      </svg>`,
      hedefAcikSvg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M12 34C12 18 22 12 32 12C42 12 52 18 52 34C48 44 40 50 32 50C24 50 16 44 12 34Z" fill="#FFB3C6" stroke="#D95D7D" stroke-width="2.6"/>
        <circle cx="32" cy="34" r="10" fill="#FFFDF7" stroke="#E5D8B8" stroke-width="2.4"/>
        <circle cx="29" cy="31" r="3" fill="#FFFFFF"/>
      </svg>`
    },
    kis: {
      id: 'kis',
      ad: 'Kış',
      cerceveSinif: 'tema-kis',
      ikonSvg: `<svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="31" r="11" fill="#FFFFFF" stroke="#6FA8DC" stroke-width="2.4"/><circle cx="24" cy="16" r="8" fill="#FFFFFF" stroke="#6FA8DC" stroke-width="2.4"/><path d="M24 16L31 18L24 20Z" fill="#FF9F1C"/></svg>`,
      engelSvg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="43" r="14" fill="#FFFFFF" stroke="#6CA6D9" stroke-width="2.6"/>
        <circle cx="32" cy="23" r="10" fill="#FFFFFF" stroke="#6CA6D9" stroke-width="2.6"/>
        <rect x="22" y="10" width="20" height="5" rx="2.5" fill="#FF6B6B"/>
        <circle cx="28.5" cy="21" r="1.9" fill="#2B3044"/><circle cx="35.5" cy="21" r="1.9" fill="#2B3044"/>
        <path d="M32 23L40 25L32 27Z" fill="#FF9F1C"/>
        <path d="M24 31H40" stroke="#FF6B6B" stroke-width="4" stroke-linecap="round"/>
      </svg>`,
      hedefAcikSvg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M32 8L46 28L32 56L18 28L32 8Z" fill="#6CD4FF" stroke="#1E88C7" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M18 28H46M32 8V56" stroke="#FFFFFF" stroke-width="2" opacity="0.7"/>
      </svg>`
    }
  };

  function anahtarSvg() {
    return `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="22" cy="32" r="12" fill="#FFD133" stroke="#B87A00" stroke-width="3"/>
      <circle cx="22" cy="32" r="5" fill="#FFF9E6"/>
      <path d="M33 32H54M45 32V41M52 32V39" stroke="#D99400" stroke-width="5.5" stroke-linecap="round"/>
    </svg>`;
  }

  function sandikKilitliSvg() {
    return `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect x="10" y="22" width="44" height="30" rx="8" fill="#D98A3C" stroke="#7A4414" stroke-width="2.8"/>
      <path d="M10 31H54" stroke="#7A4414" stroke-width="3"/>
      <rect x="26" y="27" width="12" height="13" rx="3" fill="#FFD166" stroke="#7A4414" stroke-width="2.4"/>
      <circle cx="32" cy="33" r="2.2" fill="#7A4414"/>
      <path d="M24 22V17C24 12.6 27.6 9 32 9C36.4 9 40 12.6 40 17V22" stroke="#7A4414" stroke-width="3.2" stroke-linecap="round"/>
    </svg>`;
  }

  function sandikAcikSvg() {
    return `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect x="10" y="26" width="44" height="26" rx="8" fill="#F09D43" stroke="#7A4414" stroke-width="2.6"/>
      <path d="M14 26L20 12H44L50 26Z" fill="#FFD166" stroke="#C98200" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M32 10L34.5 16L41 17L36 21L37.5 27L32 24L26.5 27L28 21L23 17L29.5 16L32 10Z" fill="#FFF7B8"/>
      <rect x="27" y="34" width="10" height="9" rx="2.5" fill="#FFD166" stroke="#7A4414" stroke-width="2"/>
    </svg>`;
  }

  function portalSvg() {
    return `<svg class="portal-spin" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="22" fill="#8A6CE8" opacity="0.22"/>
      <path d="M32 10C44 10 54 20 54 32C54 44 44 54 32 54" stroke="#7B61FF" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M32 54C20 54 10 44 10 32C10 20 20 10 32 10" stroke="#3D8BFF" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="10 8"/>
      <circle cx="32" cy="32" r="11" fill="#A991FF" stroke="#FFFFFF" stroke-width="2.5"/>
      <circle cx="32" cy="32" r="4.5" fill="#FFFFFF"/>
    </svg>`;
  }

  function yildizSvg(dolu, ekstraSinif) {
    return `<svg class="${ekstraSinif || ''}" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 3L19.8 11.1L28.7 12.2L22.1 18.4L23.8 27.2L16 22.8L8.2 27.2L9.9 18.4L3.3 12.2L12.2 11.1L16 3Z"
        fill="${dolu ? '#FFC933' : '#E6E0D4'}"
        stroke="${dolu ? '#D69B00' : '#C8C0B2'}"
        stroke-width="2" stroke-linejoin="round"/>
    </svg>`;
  }

  function kilitSvg() {
    return `<svg class="saga-dugum-kilit" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect x="6" y="12" width="16" height="12" rx="4" fill="#B2B7C8" stroke="#7C8296" stroke-width="2"/>
      <path d="M9.5 12V9C9.5 6.5 11.5 4.5 14 4.5C16.5 4.5 18.5 6.5 18.5 9V12" stroke="#7C8296" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="14" cy="18" r="1.8" fill="#FFFFFF"/>
    </svg>`;
  }

  function sesIkonu(acik) {
    return acik
      ? `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M6 12.5V19.5H11.5L18.5 25V7L11.5 12.5H6Z" fill="#2EC4B6" stroke="#2B3044" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M22.5 11.5C24.4 13.4 24.4 18.6 22.5 20.5" stroke="#2B3044" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M25.8 8.5C29.2 12 29.2 20 25.8 23.5" stroke="#2B3044" stroke-width="2.4" stroke-linecap="round"/>
        </svg>`
      : `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M6 12.5V19.5H11.5L18.5 25V7L11.5 12.5H6Z" fill="#D4DBE6" stroke="#2B3044" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M22 12L28 20M28 12L22 20" stroke="#E05252" stroke-width="2.6" stroke-linecap="round"/>
        </svg>`;
  }

  /* ========================================================================
     4. Hafif Web Audio Oyun Efektleri (Adım, Anahtar, Portal)
     ======================================================================== */
  let fxCtx = null;
  function fxNota(freq, sure, tip, ses, gecikme) {
    if (window.CocukSes && !window.CocukSes.acikMi()) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!fxCtx) fxCtx = new AC();
      if (fxCtx.state === 'suspended') fxCtx.resume().catch(() => {});
      const t0 = fxCtx.currentTime + (gecikme || 0);
      const osc = fxCtx.createOscillator();
      const g = fxCtx.createGain();
      osc.type = tip || 'sine';
      osc.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(ses || 0.13, t0 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + sure);
      osc.connect(g);
      g.connect(fxCtx.destination);
      osc.start(t0);
      osc.stop(t0 + sure + 0.02);
    } catch (_) {}
  }

  function adimSesi(adimNo) {
    const skala = [392, 440, 493.88, 523.25, 587.33, 659.25, 783.99];
    fxNota(skala[adimNo % skala.length], 0.11, 'triangle', 0.14, 0);
  }

  function anahtarSesi() {
    fxNota(659.25, 0.12, 'triangle', 0.15, 0);
    fxNota(880.0, 0.14, 'triangle', 0.15, 0.08);
    fxNota(1174.66, 0.24, 'sine', 0.16, 0.16);
  }

  function portalSesi() {
    fxNota(420, 0.16, 'sine', 0.14, 0);
    fxNota(680, 0.16, 'sine', 0.14, 0.06);
    fxNota(980, 0.22, 'triangle', 0.14, 0.12);
  }

  /* ========================================================================
     5. Kalıcı İlerleme Yönetimi ve Durum
     ======================================================================== */
  function okuIlerleme() {
    try {
      const ham = localStorage.getItem(PROGRESS_KEY);
      if (ham) {
        const parsed = JSON.parse(ham);
        if (parsed && typeof parsed === 'object') {
          return {
            enYuksekAcik: Math.max(1, Number(parsed.enYuksekAcik) || 1),
            yildizlar: parsed.yildizlar && typeof parsed.yildizlar === 'object' ? parsed.yildizlar : {}
          };
        }
      }
    } catch (_) {}
    return { enYuksekAcik: 1, yildizlar: {} };
  }

  function yazIlerleme(veri) {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(veri));
    } catch (_) {}
  }

  function okuTema() {
    try {
      const t = localStorage.getItem(TEMA_KEY);
      if (t && TEMALAR[t]) return t;
    } catch (_) {}
    return 'bahce';
  }

  function yazTema(t) {
    try { localStorage.setItem(TEMA_KEY, t); } catch (_) {}
  }

  function oyuncuAd() {
    const ad = window.CocukOyuncu ? window.CocukOyuncu.isim() : '';
    return (ad && ad.trim()) || 'Kahraman';
  }

  let ilerleme = okuIlerleme();
  let seciliTemaId = okuTema();
  let seciliDunyaId = 'dunya-1';

  let aktifBolum = BOLUMLER[0];
  let komutlar = [];
  let halpPos = { r: 0, c: 0 };
  let anahtarAlindi = false;
  let gezilenler = new Set();
  let ipucuHucre = null;
  let calisiyor = false;
  let bitti = false;
  let denemeSayisi = 0;
  let aktifKomutIdx = -1;
  let hataKomutIdx = -1;
  let adimTimerId = null;
  let zaferBilgiKlip = null;

  /* ========================================================================
     6. DOM Referansları
     ======================================================================== */
  const $ = (id) => document.getElementById(id);

  const ekranHarita = $('ekran-harita');
  const ekranOyun = $('ekran-oyun');
  const haritaSelam = $('harita-selam');
  const isimInput = $('kod-isim-input');
  const temaSecici = $('tema-secici');
  const dunyaSecici = $('dunya-secici');
  const btnSiradaki = $('btn-siradaki-bolum');
  const siradakiYazi = $('siradaki-bolum-yazi');
  const haritaSahne = $('harita-sahne');
  const haritaDunyaBaslik = $('harita-dunya-baslik');
  const haritaDunyaAlt = $('harita-dunya-alt');
  const haritaDunyaYildiz = $('harita-dunya-yildiz');
  const haritaUyari = $('harita-uyari');
  const sagaYolSvg = $('saga-yol-svg');
  const sagaDugumler = $('saga-dugumler');
  const sagaYolKaydir = $('saga-yol-kaydir');

  const btnHaritayaDon = $('btn-haritaya-don');
  const oyunBolumRozet = $('oyun-bolum-rozet');
  const adimOzet = $('adim-ozet');
  const canliYildizlar = $('canli-yildizlar');
  const geriBildirimBalon = $('geri-bildirim-balon');
  const balonMaskot = $('balon-maskot');
  const geriBildirimMetin = $('geri-bildirim-metin');
  const gorevRozet = $('gorev-rozet');
  const anahtarRozet = $('anahtar-rozet');
  const tahtaCerceve = document.querySelector('.tahta-cerceve');
  const labirentIzgara = $('labirent-izgara');
  const kodKapasite = $('kod-kapasite');
  const kodSerit = $('kod-serit');
  const btnCalistir = $('btn-calistir');
  const calistirYazi = $('calistir-yazi');
  const btnGeriAl = $('btn-geri-al');
  const btnTemizle = $('btn-temizle');
  const btnIpucu = $('btn-ipucu');
  const btnYeniOyun = $('btn-yeni-oyun');
  const yonButonlari = Array.from(document.querySelectorAll('.yon-btn'));

  const zaferKatman = $('zafer-katman');
  const zaferYildizlar = $('zafer-yildizlar');
  const zaferBaslik = $('zafer-baslik');
  const zaferOzet = $('zafer-ozet');
  const zaferAlt = $('zafer-alt');
  const zaferHalpAvatar = $('zafer-halp-avatar');
  const zaferBilgiBaslik = $('zafer-bilgi-baslik');
  const zaferBilgiMetin = $('zafer-bilgi-metin');
  const btnZaferBilgiDinle = $('btn-zafer-bilgi-dinle');
  const btnZaferSonraki = $('btn-zafer-sonraki');
  const btnZaferTekrar = $('btn-zafer-tekrar');
  const btnZaferHarita = $('btn-zafer-harita');

  const btnSes = $('btn-ses');
  const btnSesOyun = $('btn-ses-oyun');

  function halpMaskotGuncelle(ifade) {
    if (balonMaskot && window.CocukHalp) {
      balonMaskot.innerHTML = window.CocukHalp.yuzSvg(ifade || 'mutlu');
    }
  }

  function balonGoster(metin, ifade, klipId) {
    halpMaskotGuncelle(ifade || 'mutlu');
    geriBildirimMetin.textContent = metin;
    geriBildirimBalon.classList.remove('balon-zipla');
    void geriBildirimBalon.offsetWidth;
    geriBildirimBalon.classList.add('balon-zipla');
    if (klipId && window.CocukSes) {
      window.CocukSes.halpKonus(klipId);
    }
  }

  function zamanlayiciTemizle() {
    if (adimTimerId) {
      clearTimeout(adimTimerId);
      adimTimerId = null;
    }
  }

  function sesButonGuncelle() {
    const acik = window.CocukSes ? window.CocukSes.acikMi() : true;
    const html = sesIkonu(acik);
    if (btnSes) btnSes.innerHTML = html;
    if (btnSesOyun) btnSesOyun.innerHTML = html;
  }

  function selamGuncelle() {
    const ad = oyuncuAd();
    haritaSelam.textContent = ad === 'Kahraman' ? 'Hoş geldin! Adını yaz:' : `Merhaba ${ad}! Hazır mısın?`;
  }

  /* ========================================================================
     7. Dünya ve Bölüm Kilit Kuralları (5 Bölümde Sonraki Dünya Açılır)
     ======================================================================== */
  function bolumYildizi(bolumNo) {
    return Number(ilerleme.yildizlar[bolumNo]) || 0;
  }

  function dunyaYildizSay(dunya) {
    let t = 0;
    for (let no = dunya.ilkBolum; no <= dunya.sonBolum; no++) {
      t += bolumYildizi(no);
    }
    return t;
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
    const dunya = DUNYALAR.find((d) => d.id === dunyaId);
    if (!dunya) return false;
    const onceki = oncekiDunyaGetir(dunyaId);
    if (!onceki) return true;
    return (
      dunyaTamamlananSayisi(onceki.id) >= DUNYA_ACMA_HEDEF ||
      dunyaTamamlananSayisi(dunyaId) > 0 ||
      ilerleme.enYuksekAcik >= dunya.ilkBolum
    );
  }

  function bolumAcikMi(bolumNo) {
    const bolum = BOLUMLER[bolumNo - 1];
    if (!bolum) return false;
    const dunya = DUNYALAR.find((d) => d.id === bolum.dunyaId);
    if (!dunya || !dunyaAcikMi(dunya.id)) return false;
    if (bolumNo === dunya.ilkBolum) return true;
    return bolumYildizi(bolumNo - 1) > 0 || bolumNo <= ilerleme.enYuksekAcik;
  }

  function dunyadaSiradakiBolum(dunyaId) {
    const dunya = DUNYALAR.find((d) => d.id === dunyaId) || DUNYALAR[0];
    if (!dunyaAcikMi(dunya.id)) return null;
    for (let no = dunya.ilkBolum; no <= dunya.sonBolum; no++) {
      if (bolumAcikMi(no) && bolumYildizi(no) === 0) return no;
    }
    return dunya.sonBolum;
  }

  function enSonAcikDunyaId() {
    for (let i = DUNYALAR.length - 1; i >= 0; i--) {
      if (dunyaAcikMi(DUNYALAR[i].id)) return DUNYALAR[i].id;
    }
    return DUNYALAR[0].id;
  }

  /* ========================================================================
     8. Ekran 1: Kurulum ve 60 Bölümlü Saga Haritası
     ======================================================================== */
  function temaSeciciCiz() {
    temaSecici.innerHTML = '';
    Object.values(TEMALAR).forEach((tema) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tema-btn' + (tema.id === seciliTemaId ? ' aktif' : '');
      btn.innerHTML = `${tema.ikonSvg}<span class="tema-btn-etiket">${tema.ad}</span>`;
      btn.addEventListener('click', () => {
        if (window.CocukSes) window.CocukSes.tikla();
        seciliTemaId = tema.id;
        yazTema(tema.id);
        temaSeciciCiz();
      });
      temaSecici.appendChild(btn);
    });
  }

  function dunyaSeciciCiz() {
    dunyaSecici.innerHTML = '';
    DUNYALAR.forEach((dunya) => {
      const acik = dunyaAcikMi(dunya.id);
      const onceki = oncekiDunyaGetir(dunya.id);
      const oncekiSay = onceki ? Math.min(DUNYA_ACMA_HEDEF, dunyaTamamlananSayisi(onceki.id)) : DUNYA_ACMA_HEDEF;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `dunya-btn ${dunya.btnSinif}` + (dunya.id === seciliDunyaId ? ' aktif' : '') + (!acik ? ' kilitli-dunya' : '');
      btn.innerHTML = `
        <span class="dunya-btn-boyut">${dunya.boyutEtiket}</span>
        <span class="dunya-btn-ad">${dunya.kisaAd}</span>
        <span class="dunya-btn-yildiz">${acik ? `★ ${dunyaYildizSay(dunya)}/60` : `🔒 ${oncekiSay}/${DUNYA_ACMA_HEDEF}`}</span>
      `;
      btn.addEventListener('click', () => {
        if (window.CocukSes) window.CocukSes.tikla();
        seciliDunyaId = dunya.id;
        dunyaSeciciCiz();
        siradakiButonGuncelle();
        haritaCiz();
      });
      dunyaSecici.appendChild(btn);
    });
  }

  function siradakiButonGuncelle() {
    const dunya = DUNYALAR.find((d) => d.id === seciliDunyaId) || DUNYALAR[0];
    if (dunyaAcikMi(dunya.id)) {
      const no = dunyadaSiradakiBolum(dunya.id);
      siradakiYazi.textContent = `Bölüm ${no} Oyna`;
    } else {
      const onceki = oncekiDunyaGetir(dunya.id);
      const kalan = Math.max(1, DUNYA_ACMA_HEDEF - (onceki ? dunyaTamamlananSayisi(onceki.id) : 0));
      siradakiYazi.textContent = `🔒 ${kalan} Bölüm Sonra Açılır`;
    }
  }

  function haritaUyariGoster(metin) {
    haritaUyari.textContent = metin;
    haritaUyari.classList.remove('gizli');
    setTimeout(() => haritaUyari.classList.add('gizli'), 3400);
  }

  function haritaCiz() {
    const dunya = DUNYALAR.find((d) => d.id === seciliDunyaId) || DUNYALAR[0];
    const acikDunya = dunyaAcikMi(dunya.id);
    const oncekiDunya = oncekiDunyaGetir(dunya.id);
    const siradakiNo = dunyadaSiradakiBolum(dunya.id);

    haritaSahne.className = `harita-sahne ${dunya.sinif}`;
    haritaDunyaBaslik.textContent = `${dunya.ad} • ${dunya.boyutEtiket}`;
    if (!acikDunya && oncekiDunya) {
      const tamam = dunyaTamamlananSayisi(oncekiDunya.id);
      const kalan = Math.max(1, DUNYA_ACMA_HEDEF - tamam);
      haritaDunyaAlt.textContent = `Açmak için ${oncekiDunya.ad} dünyasında ${kalan} bölüm daha tamamla (${tamam}/${DUNYA_ACMA_HEDEF})`;
    } else {
      haritaDunyaAlt.textContent = `Bölüm ${dunya.ilkBolum}–${dunya.sonBolum} • ${dunya.altAciklama}`;
    }
    haritaDunyaYildiz.textContent = `★ ${dunyaYildizSay(dunya)} / 60`;

    let dPath = '';
    SAGA_NOKTALAR.forEach((pt, idx) => {
      const px = (pt.x / 100) * 360;
      const py = (pt.y / 100) * 980;
      if (idx === 0) {
        dPath += `M ${px} ${py}`;
      } else {
        const prev = SAGA_NOKTALAR[idx - 1];
        const prevX = (prev.x / 100) * 360;
        const prevY = (prev.y / 100) * 980;
        const midY = (prevY + py) / 2;
        dPath += ` C ${prevX} ${midY}, ${px} ${midY}, ${px} ${py}`;
      }
    });
    const yolRenk = dunya.id === 'dunya-1' ? '#6ADBA7' : dunya.id === 'dunya-2' ? '#FFBE6B' : '#B59EFF';
    sagaYolSvg.innerHTML = `
      <path d="${dPath}" stroke="#FFFFFF" stroke-width="20" stroke-linecap="round" fill="none" opacity="0.78"/>
      <path d="${dPath}" stroke="${yolRenk}" stroke-width="10" stroke-dasharray="12 12" stroke-linecap="round" fill="none"/>
    `;

    sagaDugumler.innerHTML = '';
    let siradakiEl = null;

    for (let i = 0; i < 20; i++) {
      const no = dunya.ilkBolum + i;
      const bolum = BOLUMLER[no - 1];
      const pt = SAGA_NOKTALAR[i];
      const kazanilan = bolumYildizi(no);
      const acik = bolumAcikMi(no);
      const siradaki = acik && no === siradakiNo && kazanilan === 0;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'saga-dugum ' + (
        siradaki ? 'siradaki' : kazanilan > 0 ? 'tamam' : acik ? 'acik' : 'kilitli'
      );
      btn.style.left = `${pt.x}%`;
      btn.style.top = `${pt.y}%`;
      btn.setAttribute('aria-label', acik ? `Bölüm ${no} (${bolum.konuKisa})` : `Bölüm ${no} kilitli`);

      if (acik) {
        btn.innerHTML = `
          <span class="saga-dugum-no">${no}</span>
          <span class="saga-dugum-etiket">${bolum.konuKisa}</span>
          <span class="saga-dugum-yildiz">
            ${yildizSvg(kazanilan >= 1)}
            ${yildizSvg(kazanilan >= 2)}
            ${yildizSvg(kazanilan >= 3)}
          </span>
        `;
        btn.addEventListener('click', () => {
          if (window.CocukSes) window.CocukSes.tikla();
          bolumBaslat(no);
        });
      } else {
        btn.innerHTML = kilitSvg();
        btn.addEventListener('click', () => {
          if (window.CocukSes) {
            window.CocukSes.nazikUyari();
            window.CocukSes.halpKonus('kilitli');
          }
          if (!acikDunya && oncekiDunya) {
            const tamam = dunyaTamamlananSayisi(oncekiDunya.id);
            const kalan = Math.max(1, DUNYA_ACMA_HEDEF - tamam);
            haritaUyariGoster(`${dunya.ad} için ${oncekiDunya.ad} dünyasında ${kalan} bölüm daha tamamla (${tamam}/${DUNYA_ACMA_HEDEF}), ${oyuncuAd()}!`);
          } else {
            haritaUyariGoster(`Önce Bölüm ${no - 1} tamamlanmalı, ${oyuncuAd()}!`);
          }
        });
      }

      if (siradaki) siradakiEl = btn;
      sagaDugumler.appendChild(btn);
    }

    if (siradakiEl && sagaYolKaydir) {
      const topPx = siradakiEl.offsetTop;
      sagaYolKaydir.scrollTop = Math.max(0, topPx - 180);
    }
  }

  function haritayiGoster() {
    zamanlayiciTemizle();
    calisiyor = false;
    if (window.CocukSes) window.CocukSes.sustur();
    zaferKatman.classList.add('gizli');
    ekranOyun.classList.add('gizli');
    ekranHarita.classList.remove('gizli');
    dunyaSeciciCiz();
    siradakiButonGuncelle();
    haritaCiz();
  }

  /* ========================================================================
     9. Ekran 2: Tahta, Komut Şeridi ve Adım Adım Çalıştırma Motoru
     ======================================================================== */
  function anlikYildizHesapla() {
    const ekstraAdim = Math.max(0, komutlar.length - aktifBolum.optimalAdim);
    if (denemeSayisi <= 1 && ekstraAdim <= 2) return 3;
    if (denemeSayisi <= 3 && ekstraAdim <= 5) return 2;
    return 1;
  }

  function durumPanelGuncelle() {
    adimOzet.textContent = `${komutlar.length} adım`;
    const y = anlikYildizHesapla();
    canliYildizlar.innerHTML = yildizSvg(y >= 1) + yildizSvg(y >= 2) + yildizSvg(y >= 3);
    kodKapasite.textContent = `${komutlar.length} / ${aktifBolum.maksKomut}`;
  }

  function gorevSeritGuncelle() {
    const h = aktifBolum.harita;
    if (h.portals.length === 2 && h.key) {
      gorevRozet.textContent = '🌀 Portal & Anahtarla Hazineye Ulaş!';
    } else if (h.portals.length === 2) {
      gorevRozet.textContent = '🌀 Işınlanma Kapısından Geç ve Hedefe Ulaş!';
    } else if (h.key) {
      gorevRozet.textContent = '🔑 Önce Anahtarı Al, Sonra Hazineyi Aç!';
    } else {
      gorevRozet.textContent = '🎯 Halp’i Hedefe Ulaştır!';
    }

    if (h.key) {
      anahtarRozet.classList.remove('gizli');
      if (anahtarAlindi) {
        anahtarRozet.textContent = '🔑 Anahtar Alındı!';
        anahtarRozet.classList.add('alindi');
      } else {
        anahtarRozet.textContent = '🔑 Anahtar Bekleniyor';
        anahtarRozet.classList.remove('alindi');
      }
    } else {
      anahtarRozet.classList.add('gizli');
    }
  }

  function tahtayiCiz(halpIfade, animSinif) {
    const h = aktifBolum.harita;
    const tema = TEMALAR[seciliTemaId] || TEMALAR.bahce;

    tahtaCerceve.className = `tahta-cerceve ${tema.cerceveSinif}`;
    labirentIzgara.style.gridTemplateColumns = `repeat(${h.cols}, 1fr)`;
    labirentIzgara.style.gridTemplateRows = `repeat(${h.rows}, 1fr)`;
    labirentIzgara.innerHTML = '';

    for (let r = 0; r < h.rows; r++) {
      for (let c = 0; c < h.cols; c++) {
        const keyStr = `${r},${c}`;
        const cell = document.createElement('div');
        cell.className = 'hucre';
        cell.setAttribute('role', 'gridcell');

        const isWall = h.walls.has(keyStr);
        const isGoal = h.goal.r === r && h.goal.c === c;
        const isKey = h.key && h.key.r === r && h.key.c === c && !anahtarAlindi;
        const isPortal = h.portals.some((p) => p.r === r && p.c === c);
        const isHalp = halpPos.r === r && halpPos.c === c;

        if (isWall) {
          cell.classList.add('engel');
          cell.innerHTML = `<span class="hucre-ikon">${tema.engelSvg}</span>`;
        } else {
          if (gezilenler.has(keyStr) && !isHalp) {
            cell.classList.add('gezildi');
          }
          if (ipucuHucre && ipucuHucre.r === r && ipucuHucre.c === c) {
            cell.classList.add('ipucu-hucre');
          }
          if (isPortal) {
            cell.classList.add('portal-hucre');
            cell.innerHTML += `<span class="hucre-ikon">${portalSvg()}</span>`;
          }
          if (isKey) {
            cell.innerHTML += `<span class="hucre-ikon">${anahtarSvg()}</span>`;
          }
          if (isGoal) {
            const acikMi = !h.key || anahtarAlindi;
            cell.classList.add(acikMi ? 'hedef-acik' : 'hedef-kilitli');
            const hedefSvg = h.key
              ? (acikMi ? sandikAcikSvg() : sandikKilitliSvg())
              : tema.hedefAcikSvg;
            cell.innerHTML += `<span class="hucre-ikon">${hedefSvg}</span>`;
          }
          if (isHalp) {
            const halpSvg = window.CocukHalp ? window.CocukHalp.yuzSvg(halpIfade || 'mutlu') : '';
            cell.innerHTML += `<span class="hucre-halp ${animSinif || ''}">${halpSvg}</span>`;
          }
        }

        labirentIzgara.appendChild(cell);
      }
    }
  }

  function kodSeridiCiz() {
    kodSerit.innerHTML = '';
    if (komutlar.length === 0) {
      const bos = document.createElement('span');
      bos.className = 'kod-bos-metin';
      bos.textContent = 'Aşağıdaki yön oklarına basarak adımlarını buraya diz!';
      kodSerit.appendChild(bos);
    } else {
      komutlar.forEach((yon, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `kod-blok yon-${yon}` +
          (idx === aktifKomutIdx ? ' aktif-adim' : '') +
          (idx === hataKomutIdx ? ' hata-adim' : '') +
          (calisiyor && idx < aktifKomutIdx ? ' tamam-adim' : '');
        btn.setAttribute('aria-label', `${idx + 1}. adım ${YONLER[yon].ad} (silmek için dokun)`);
        btn.innerHTML = `
          <span class="kod-blok-no">${idx + 1}</span>
          <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">${YONLER[yon].ikon}</svg>
        `;
        btn.addEventListener('click', () => {
          if (calisiyor || bitti) return;
          if (window.CocukSes) window.CocukSes.temizle();
          komutlar.splice(idx, 1);
          hataKomutIdx = -1;
          ipucuHucre = null;
          halpBaslangicaAl();
          kodSeridiCiz();
          durumPanelGuncelle();
        });
        kodSerit.appendChild(btn);
      });
    }

    durumPanelGuncelle();
    butonDurumlariniGuncelle();
  }

  function butonDurumlariniGuncelle() {
    yonButonlari.forEach((b) => { b.disabled = calisiyor || bitti; });
    btnGeriAl.disabled = calisiyor || bitti || komutlar.length === 0;
    btnTemizle.disabled = calisiyor || bitti || komutlar.length === 0;
    btnIpucu.disabled = calisiyor || bitti;

    if (calisiyor) {
      btnCalistir.classList.add('calisiyor');
      calistirYazi.textContent = 'Durdur';
    } else {
      btnCalistir.classList.remove('calisiyor');
      calistirYazi.textContent = 'Başlat!';
    }
  }

  function halpBaslangicaAl() {
    const h = aktifBolum.harita;
    halpPos = { r: h.start.r, c: h.start.c };
    anahtarAlindi = !h.key;
    gezilenler = new Set([`${halpPos.r},${halpPos.c}`]);
    gorevSeritGuncelle();
    tahtayiCiz('mutlu');
  }

  function komutEkle(yon) {
    if (calisiyor || bitti) return;
    if (komutlar.length >= aktifBolum.maksKomut) {
      if (window.CocukSes) window.CocukSes.nazikUyari();
      balonGoster(`Şerit doldu ${oyuncuAd()}! Başlat’a bas veya bazı adımları düzenle.`, 'merakli');
      return;
    }
    if (window.CocukSes) window.CocukSes.tikla();
    hataKomutIdx = -1;
    ipucuHucre = null;
    komutlar.push(yon);
    kodSeridiCiz();
    tahtayiCiz('mutlu');
  }

  function koduDurdurVeSifirla() {
    zamanlayiciTemizle();
    calisiyor = false;
    aktifKomutIdx = -1;
    halpBaslangicaAl();
    kodSeridiCiz();
  }

  function koduCalistir() {
    if (bitti) return;
    if (calisiyor) {
      if (window.CocukSes) window.CocukSes.temizle();
      koduDurdurVeSifirla();
      balonGoster('Durdurdum! Adımlarını istediğin gibi değiştirebilirsin.', 'mutlu');
      return;
    }

    if (komutlar.length === 0) {
      if (window.CocukSes) window.CocukSes.nazikUyari();
      balonGoster(`Önce birkaç yön oku ekle ${oyuncuAd()}, sonra Başlat’a bas!`, 'merakli', 'bos_sec');
      return;
    }

    calisiyor = true;
    denemeSayisi += 1;
    aktifKomutIdx = -1;
    hataKomutIdx = -1;
    ipucuHucre = null;
    halpBaslangicaAl();
    butonDurumlariniGuncelle();
    durumPanelGuncelle();

    balonGoster(`İşte gidiyorum ${oyuncuAd()}! Adımları izle!`, 'mutlu');

    let step = 0;

    function siradakiAdim() {
      if (!calisiyor || bitti) return;

      if (step >= komutlar.length) {
        // Tüm komutlar bitti ama hedefe ulaşılamadı
        calisiyor = false;
        aktifKomutIdx = -1;
        kodSeridiCiz();
        if (window.CocukSes) window.CocukSes.nazikUyari();

        const h = aktifBolum.harita;
        if (halpPos.r === h.goal.r && halpPos.c === h.goal.c && h.key && !anahtarAlindi) {
          balonGoster(`Sandık kilitli ${oyuncuAd()}! Önce parlayan altın anahtarı almalıyız!`, 'merakli', 'quiz_tekrar');
        } else {
          balonGoster(`Az kaldı ${oyuncuAd()}! Birkaç yön oku daha ekleyip tekrar Başlat’a bas!`, 'merakli', 'az_kaldi');
        }
        return;
      }

      const yon = komutlar[step];
      aktifKomutIdx = step;
      kodSeridiCiz();

      const h = aktifBolum.harita;
      let nr = halpPos.r + YONLER[yon].dr;
      let nc = halpPos.c + YONLER[yon].dc;

      // Sınır veya engel kontrolü
      if (nr < 0 || nr >= h.rows || nc < 0 || nc >= h.cols || h.walls.has(`${nr},${nc}`)) {
        hataKomutIdx = step;
        calisiyor = false;
        aktifKomutIdx = -1;
        tahtayiCiz('merakli', 'carpma');
        kodSeridiCiz();
        if (window.CocukSes) window.CocukSes.nazikUyari();
        balonGoster(`Oops! ${step + 1}. adımda (${YONLER[yon].ad}) engel var! O bloğa dokunup değiştirebilirsin.`, 'merakli', 'cakisma');
        adimTimerId = setTimeout(() => {
          if (!calisiyor && !bitti) {
            halpBaslangicaAl();
          }
        }, 900);
        return;
      }

      // Geçerli adım: Halp ilerler
      halpPos = { r: nr, c: nc };
      gezilenler.add(`${nr},${nc}`);
      adimSesi(step);

      let animSinif = '';
      if (h.key && !anahtarAlindi && nr === h.key.r && nc === h.key.c) {
        anahtarAlindi = true;
        anahtarSesi();
        gorevSeritGuncelle();
        balonGoster(`Harika ${oyuncuAd()}! Altın anahtarı aldın, hazine açıldı!`, 'sevinc', 'harika_1');
      }

      // Sihirli portal kontrolü
      const tele = digerPortal(h, nr, nc);
      if (tele) {
        tahtayiCiz('sevinc');
        adimTimerId = setTimeout(() => {
          if (!calisiyor || bitti) return;
          halpPos = { r: tele.r, c: tele.c };
          gezilenler.add(`${tele.r},${tele.c}`);
          portalSesi();
          if (h.key && !anahtarAlindi && tele.r === h.key.r && tele.c === h.key.c) {
            anahtarAlindi = true;
            anahtarSesi();
            gorevSeritGuncelle();
          }
          tahtayiCiz('sevinc', 'isinlan');
          hedefKontrolVeDevam();
        }, 280);
        return;
      }

      tahtayiCiz('mutlu', animSinif);
      hedefKontrolVeDevam();
    }

    function hedefKontrolVeDevam() {
      const h = aktifBolum.harita;
      if (halpPos.r === h.goal.r && halpPos.c === h.goal.c && (!h.key || anahtarAlindi)) {
        calisiyor = false;
        aktifKomutIdx = -1;
        tahtayiCiz('sevinc');
        kodSeridiCiz();
        adimTimerId = setTimeout(() => bolumuTamamla(), 480);
        return;
      }

      step += 1;
      adimTimerId = setTimeout(siradakiAdim, 390);
    }

    adimTimerId = setTimeout(siradakiAdim, 180);
  }

  /* Mevcut komut şeridini simüle ederek Halp'in nereye kadar doğru gittiğini bul */
  function ipucuVer() {
    if (calisiyor || bitti) return;
    const h = aktifBolum.harita;
    const opt = aktifBolum.optimal;
    if (!opt || opt.length === 0) return;

    // Çocuk mevcut komutlarla nereye ulaşıyor? Geçerli prefix'i simüle et
    let r = h.start.r;
    let c = h.start.c;
    let hasKey = !h.key;
    let gecerliUzunluk = 0;

    for (let i = 0; i < komutlar.length; i++) {
      const d = komutlar[i];
      let nr = r + YONLER[d].dr;
      let nc = c + YONLER[d].dc;
      if (nr < 0 || nr >= h.rows || nc < 0 || nc >= h.cols || h.walls.has(`${nr},${nc}`)) {
        break;
      }
      if (h.key && nr === h.key.r && nc === h.key.c) hasKey = true;
      const tele = digerPortal(h, nr, nc);
      if (tele) {
        nr = tele.r;
        nc = tele.c;
        if (h.key && nr === h.key.r && nc === h.key.c) hasKey = true;
      }
      r = nr;
      c = nc;
      gecerliUzunluk = i + 1;
      if (r === h.goal.r && c === h.goal.c && hasKey) {
        // Mevcut kod zaten çözüyor!
        if (window.CocukSes) window.CocukSes.ipucu();
        balonGoster(`Kodun zaten hazır görünüyor ${oyuncuAd()}! Hadi Başlat’a bas!`, 'sevinc', 'ipucu');
        return;
      }
    }

    // Hatalı bir adım varsa temizle ve kalan en kısa yolu bul
    if (gecerliUzunluk < komutlar.length) {
      komutlar = komutlar.slice(0, gecerliUzunluk);
    }

    const kalanYol = enKisaYolBul(h, r, c, hasKey);
    if (!kalanYol || kalanYol.length === 0) {
      // Başa dönüp ilk optimal adımı ekle
      komutlar = [opt[0]];
      ipucuHucre = {
        r: h.start.r + YONLER[opt[0]].dr,
        c: h.start.c + YONLER[opt[0]].dc
      };
      halpBaslangicaAl();
      kodSeridiCiz();
      if (window.CocukSes) window.CocukSes.ipucu();
      balonGoster(`İlk adımı senin için ekledim: ${YONLER[opt[0]].ad}!`, 'merakli', 'ipucu');
      return;
    }

    const sonrakiYon = kalanYol[0];
    if (komutlar.length < aktifBolum.maksKomut) {
      komutlar.push(sonrakiYon);
    }
    ipucuHucre = {
      r: r + YONLER[sonrakiYon].dr,
      c: c + YONLER[sonrakiYon].dc
    };
    hataKomutIdx = -1;
    halpBaslangicaAl();
    kodSeridiCiz();
    if (window.CocukSes) window.CocukSes.ipucu();
    balonGoster(`İpucu eklendi ${oyuncuAd()}: Sıradaki adım ${YONLER[sonrakiYon].ad}!`, 'merakli', 'ipucu');
  }

  function bolumBaslat(bolumNo) {
    zamanlayiciTemizle();
    if (window.CocukSes) window.CocukSes.sustur();

    aktifBolum = BOLUMLER[Math.max(0, Math.min(BOLUMLER.length - 1, bolumNo - 1))];
    komutlar = [];
    calisiyor = false;
    bitti = false;
    denemeSayisi = 0;
    aktifKomutIdx = -1;
    hataKomutIdx = -1;
    ipucuHucre = null;

    zaferKatman.classList.add('gizli');
    ekranHarita.classList.add('gizli');
    ekranOyun.classList.remove('gizli');

    oyunBolumRozet.innerHTML = `Bölüm ${aktifBolum.no}<span class="bolum-konu"> • ${aktifBolum.konuKisa}</span>`;
    halpBaslangicaAl();
    kodSeridiCiz();

    const h = aktifBolum.harita;
    const acilisMesaj = h.portals.length === 2
      ? `Bölüm ${aktifBolum.no}! Işınlanma kapısından geçip hedefe ulaşalım, ${oyuncuAd()}!`
      : h.key
        ? `Bölüm ${aktifBolum.no}! Önce altın anahtarı al, sonra hazineyi açalım, ${oyuncuAd()}!`
        : `Bölüm ${aktifBolum.no}! Okları sıraya diz ve Başlat’a bas, ${oyuncuAd()}!`;
    balonGoster(acilisMesaj, 'mutlu', 'basla');
  }

  function bolumuTamamla() {
    bitti = true;
    zamanlayiciTemizle();

    const oncekiTamam = dunyaTamamlananSayisi(aktifBolum.dunyaId);
    const kazanilan = anlikYildizHesapla();
    const onceki = bolumYildizi(aktifBolum.no);
    const fark = Math.max(0, kazanilan - onceki);

    if (kazanilan > onceki) {
      ilerleme.yildizlar[aktifBolum.no] = kazanilan;
    }
    if (aktifBolum.no + 1 > ilerleme.enYuksekAcik && aktifBolum.no < BOLUMLER.length) {
      ilerleme.enYuksekAcik = aktifBolum.no + 1;
    }
    yazIlerleme(ilerleme);

    const yeniTamam = dunyaTamamlananSayisi(aktifBolum.dunyaId);
    const dunyaIdx = DUNYALAR.findIndex((d) => d.id === aktifBolum.dunyaId);
    const yeniAcilanDunya =
      oncekiTamam < DUNYA_ACMA_HEDEF && yeniTamam >= DUNYA_ACMA_HEDEF && DUNYALAR[dunyaIdx + 1]
        ? DUNYALAR[dunyaIdx + 1]
        : null;

    if (fark > 0 && window.CocukYildiz) {
      window.CocukYildiz.ekle(fark, 'kodlama');
    }

    if (window.CocukKonfeti) window.CocukKonfeti.patlat(95);
    if (window.CocukSes) window.CocukSes.kazandin();

    const ad = oyuncuAd();
    zaferYildizlar.innerHTML =
      yildizSvg(kazanilan >= 1) +
      yildizSvg(kazanilan >= 2, 'orta-yildiz') +
      yildizSvg(kazanilan >= 3);

    zaferBaslik.textContent = kazanilan === 3
      ? `Kodlama Şampiyonu ${ad}!`
      : kazanilan === 2
        ? `Harikasın ${ad}!`
        : `Aferin ${ad}!`;

    zaferOzet.textContent = `🧭 ${komutlar.length} adımda hedefe ulaştın!`;
    if (yeniAcilanDunya) {
      zaferAlt.textContent = `🎉 Yeni Zorluk Açıldı: ${yeniAcilanDunya.ad} (${yeniAcilanDunya.boyutEtiket})!`;
    } else {
      zaferAlt.textContent = fark > 0
        ? `${kazanilan} Yıldız Kazandın! (+${fark} ortak yıldız)`
        : `${kazanilan} Yıldızla Tamamladın!`;
    }

    if (zaferHalpAvatar && window.CocukHalp) {
      zaferHalpAvatar.innerHTML = window.CocukHalp.yuzSvg('sevinc');
    }

    const bilgi = window.CocukBilgi && typeof window.CocukBilgi.yeniBilgi === 'function'
      ? window.CocukBilgi.yeniBilgi()
      : null;

    if (bilgi) {
      zaferBilgiBaslik.textContent = `Halp'in Bilgisi: ${bilgi.baslik} 💡`;
      zaferBilgiMetin.textContent = bilgi.metin;
      zaferBilgiKlip = `bilgi_${bilgi.id}`;
    } else {
      zaferBilgiKlip = null;
    }

    const dunyaObj = DUNYALAR[dunyaIdx] || DUNYALAR[0];
    const sonrakiNo = aktifBolum.no < dunyaObj.sonBolum
      ? aktifBolum.no + 1
      : (DUNYALAR[dunyaIdx + 1] && dunyaAcikMi(DUNYALAR[dunyaIdx + 1].id) ? DUNYALAR[dunyaIdx + 1].ilkBolum : null);
    btnZaferSonraki.style.display = sonrakiNo ? '' : 'none';
    if (sonrakiNo) {
      btnZaferSonraki.dataset.sonraki = String(sonrakiNo);
      btnZaferSonraki.querySelector('span').textContent = `Bölüm ${sonrakiNo} ▶`;
    }

    zaferKatman.classList.remove('gizli');
    const zaferSes = kazanilan === 3 ? 'zafer_3' : kazanilan === 2 ? 'zafer_2' : 'zafer_1';
    if (window.CocukSes) {
      if (zaferBilgiKlip && typeof window.CocukSes.halpSiraliKonus === 'function') {
        window.CocukSes.halpSiraliKonus([zaferSes, zaferBilgiKlip]);
      } else {
        window.CocukSes.halpKonus(zaferSes);
      }
    }
  }

  /* ========================================================================
     10. Başlatma ve Etkileşim Bağlantıları
     ======================================================================== */
  function baslat() {
    if (window.CocukEkran && typeof window.CocukEkran.baslat === 'function') {
      window.CocukEkran.baslat();
    }

    if (window.CocukOyuncu && isimInput) {
      isimInput.value = window.CocukOyuncu.isim();
      isimInput.addEventListener('input', () => {
        window.CocukOyuncu.kaydet(isimInput.value);
        selamGuncelle();
      });
    }

    if (btnSes) btnSes.addEventListener('click', () => setTimeout(sesButonGuncelle, 0));
    if (btnSesOyun) {
      btnSesOyun.addEventListener('click', () => {
        if (!window.CocukSes) return;
        window.CocukSes.degistir();
        sesButonGuncelle();
      });
    }

    btnSiradaki.addEventListener('click', () => {
      const no = dunyadaSiradakiBolum(seciliDunyaId);
      if (no) {
        if (window.CocukSes) window.CocukSes.tikla();
        bolumBaslat(no);
      } else {
        const onceki = oncekiDunyaGetir(seciliDunyaId);
        const tamam = onceki ? dunyaTamamlananSayisi(onceki.id) : 0;
        const kalan = Math.max(1, DUNYA_ACMA_HEDEF - tamam);
        if (window.CocukSes) {
          window.CocukSes.nazikUyari();
          window.CocukSes.halpKonus('kilitli');
        }
        haritaUyariGoster(onceki
          ? `Bu zorluğu açmak için ${onceki.ad} dünyasında ${kalan} bölüm daha tamamla (${tamam}/${DUNYA_ACMA_HEDEF})!`
          : 'Önceki bölümleri tamamla!');
      }
    });

    btnHaritayaDon.addEventListener('click', () => {
      if (window.CocukSes) window.CocukSes.tikla();
      haritayiGoster();
    });

    yonButonlari.forEach((btn) => {
      btn.addEventListener('click', () => {
        komutEkle(btn.dataset.yon);
      });
    });

    btnCalistir.addEventListener('click', koduCalistir);

    btnGeriAl.addEventListener('click', () => {
      if (calisiyor || bitti || komutlar.length === 0) return;
      if (window.CocukSes) window.CocukSes.temizle();
      komutlar.pop();
      hataKomutIdx = -1;
      ipucuHucre = null;
      halpBaslangicaAl();
      kodSeridiCiz();
    });

    btnTemizle.addEventListener('click', () => {
      if (calisiyor || bitti || komutlar.length === 0) return;
      if (window.CocukSes) window.CocukSes.temizle();
      komutlar = [];
      hataKomutIdx = -1;
      ipucuHucre = null;
      halpBaslangicaAl();
      kodSeridiCiz();
      balonGoster(`Şerit temizlendi ${oyuncuAd()}! Yeni adımlarını dizebilirsin!`, 'mutlu');
    });

    btnIpucu.addEventListener('click', ipucuVer);
    btnYeniOyun.addEventListener('click', () => {
      if (window.CocukSes) window.CocukSes.tikla();
      bolumBaslat(aktifBolum.no);
    });

    btnZaferBilgiDinle.addEventListener('click', () => {
      if (zaferBilgiKlip && window.CocukSes) window.CocukSes.halpKonus(zaferBilgiKlip);
    });

    btnZaferSonraki.addEventListener('click', () => {
      if (window.CocukSes) window.CocukSes.tikla();
      const sonraki = Number(btnZaferSonraki.dataset.sonraki) || Math.min(BOLUMLER.length, aktifBolum.no + 1);
      bolumBaslat(sonraki);
    });

    btnZaferTekrar.addEventListener('click', () => {
      if (window.CocukSes) window.CocukSes.tikla();
      bolumBaslat(aktifBolum.no);
    });

    btnZaferHarita.addEventListener('click', () => {
      if (window.CocukSes) window.CocukSes.tikla();
      haritayiGoster();
    });

    // Klavye kısayolları (masaüstü / tablet klavye)
    document.addEventListener('keydown', (e) => {
      if (ekranOyun.classList.contains('gizli') || !zaferKatman.classList.contains('gizli')) return;
      if (e.key === 'ArrowUp') { e.preventDefault(); komutEkle('U'); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); komutEkle('D'); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); komutEkle('L'); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); komutEkle('R'); }
      else if (e.key === 'Backspace') { e.preventDefault(); btnGeriAl.click(); }
      else if (e.key === 'Enter') { e.preventDefault(); koduCalistir(); }
    });

    sesButonGuncelle();
    selamGuncelle();
    halpMaskotGuncelle('mutlu');
    temaSeciciCiz();

    seciliDunyaId = enSonAcikDunyaId();
    siradakiButonGuncelle();
    dunyaSeciciCiz();
    haritaCiz();
  }

  // Test ve doğrulama için salt-okunur yardımcı
  window.CocukKodlama = {
    bolumler: BOLUMLER
  };

  document.addEventListener('DOMContentLoaded', baslat);
})();
