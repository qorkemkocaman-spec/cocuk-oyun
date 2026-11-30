/* ==========================================================================
   Halp — Şekil, Gölge ve Renk Atölyesi (oyunlar/atolye/game.js)
   - 60 bölümlü (3 dünya × 20 bölüm) görsel algı ve sanat atölyesi:
     • Dünya 1 (1–20): Gölge Bahçesi (20 özgün SVG siluet eşleştirme)
     • Dünya 2 (21–40): Renk Laboratuvarı (boya karıştırma & eksik rengi bulma)
     • Dünya 3 (41–60): Şekil ve Tangram Ustası (eksik geometrik parçayı yerleştirme)
   - 5 bölümde sonraki dünyayı açma kuralı (DUNYA_ACMA_HEDEF = 5)
   - Ortak yıldız havuzu (CocukYildiz) ve Halp'in onaylı çocuk sesi
   ========================================================================== */
(function () {
  'use strict';

  const PROGRESS_KEY = 'cocuk_oyun_atolye_saga_v1';
  const DUNYA_ACMA_HEDEF = 5;
  const TUR_SAYISI = 5;

  /* ========================================================================
     1. 3 Dünya ve 60 Bölüm Tanımı
     ======================================================================== */
  const DUNYALAR = [
    {
      id: 'dunya-1',
      sinif: 'dunya-golge',
      btnSinif: 'dunya-1',
      ad: 'Gölge Bahçesi',
      kisaAd: 'Gölge',
      boyutEtiket: 'Eşleştir',
      altAciklama: 'Gölgenin hangi resme ait olduğunu bul!',
      ilkBolum: 1,
      sonBolum: 20
    },
    {
      id: 'dunya-2',
      sinif: 'dunya-renk',
      btnSinif: 'dunya-2',
      ad: 'Renk Laboratuvarı',
      kisaAd: 'Renkler',
      boyutEtiket: 'Karıştır',
      altAciklama: 'Boyaları karıştır ve ortaya çıkan rengi keşfet!',
      ilkBolum: 21,
      sonBolum: 40
    },
    {
      id: 'dunya-3',
      sinif: 'dunya-sekil',
      btnSinif: 'dunya-3',
      ad: 'Şekil & Tangram',
      kisaAd: 'Tangram',
      boyutEtiket: 'Tamamla',
      altAciklama: 'Eksik geometrik parçayı bul ve resmi tamamla!',
      ilkBolum: 41,
      sonBolum: 60
    }
  ];

  function bolumleriOlustur() {
    const liste = [];
    for (let i = 0; i < 20; i++) {
      const no = 1 + i;
      const h3 = 32 + Math.floor(i / 2) * 3;
      liste.push({
        no,
        dunyaId: 'dunya-1',
        tip: 'golge',
        konuKisa: 'Gölge',
        secenekAdet: i < 8 ? 3 : 4,
        egikGolge: i >= 14,
        hedef3: h3,
        hedef2: Math.round(h3 * 1.75)
      });
    }
    for (let i = 0; i < 20; i++) {
      const no = 21 + i;
      const h3 = 36 + Math.floor(i / 2) * 3;
      liste.push({
        no,
        dunyaId: 'dunya-2',
        tip: 'renk',
        konuKisa: i < 10 ? 'Karıştır' : 'Eksik Renk',
        renkMod: i < 10 ? 'sonuc' : 'eksik',
        havuzBoyut: i < 5 ? 4 : i < 10 ? 7 : 10,
        hedef3: h3,
        hedef2: Math.round(h3 * 1.75)
      });
    }
    for (let i = 0; i < 20; i++) {
      const no = 41 + i;
      const h3 = 40 + Math.floor(i / 2) * 3;
      liste.push({
        no,
        dunyaId: 'dunya-3',
        tip: 'tangram',
        konuKisa: 'Tangram',
        secenekAdet: i < 6 ? 3 : 4,
        hedef3: h3,
        hedef2: Math.round(h3 * 1.75)
      });
    }
    return liste;
  }

  const BOLUMLER = bolumleriOlustur();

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
     2. Dünya 1: 20 Özgün Gölge Eşleştirme SVG Figürü (Net Dış Hatlı)
     ======================================================================== */
  const GOLGE_FIGURLER = [
    {
      id: 'kedi', ad: 'Kedi',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M18 32L14 12L31 23C34 22 46 22 49 23L66 12L62 32C66 38 66 49 60 56C54 63 46 66 40 66C34 66 26 63 20 56C14 49 14 38 18 32Z" fill="#FFB347" stroke="#8C4F00" stroke-width="2.6"/><circle cx="31" cy="42" r="3.6" fill="#2B3044"/><circle cx="49" cy="42" r="3.6" fill="#2B3044"/><path d="M36 49H44L40 53Z" fill="#FF6B8B"/><path d="M12 45H24M12 51H24M56 45H68M56 51H68" stroke="#8C4F00" stroke-width="2.2" stroke-linecap="round"/></svg>`
    },
    {
      id: 'kelebek', ad: 'Kelebek',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M38 38C28 16 8 14 10 32C11 42 22 44 36 42C20 46 14 58 24 64C32 69 38 56 38 46Z" fill="#FF6FA5" stroke="#992052" stroke-width="2.4"/><path d="M42 38C52 16 72 14 70 32C69 42 58 44 44 42C60 46 66 58 56 64C48 69 42 56 42 46Z" fill="#FF6FA5" stroke="#992052" stroke-width="2.4"/><circle cx="22" cy="30" r="5" fill="#FFE066"/><circle cx="58" cy="30" r="5" fill="#FFE066"/><rect x="37" y="24" width="6" height="36" rx="3" fill="#4A3B5C"/><path d="M38 25L31 15M42 25L49 15" stroke="#4A3B5C" stroke-width="2.6" stroke-linecap="round"/></svg>`
    },
    {
      id: 'roket', ad: 'Roket',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M40 8C51 18 55 32 53 50H27C25 32 29 18 40 8Z" fill="#F7F9FC" stroke="#2B3044" stroke-width="2.6"/><path d="M40 8C46 14 50 20 52 26H28C30 20 34 14 40 8Z" fill="#FF595E"/><path d="M27 42L14 56H28Z" fill="#FF595E" stroke="#2B3044" stroke-width="2.2"/><path d="M53 42L66 56H52Z" fill="#FF595E" stroke="#2B3044" stroke-width="2.2"/><circle cx="40" cy="37" r="7" fill="#5CC8FF" stroke="#2B3044" stroke-width="2.4"/><path d="M33 52L40 70L47 52Z" fill="#FFB833"/></svg>`
    },
    {
      id: 'balik', ad: 'Balık',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M56 40L72 24V56L56 40Z" fill="#FF8C42" stroke="#9C4500" stroke-width="2.4" stroke-linejoin="round"/><ellipse cx="36" cy="40" rx="25" ry="18" fill="#3CC7F4" stroke="#116B8A" stroke-width="2.6"/><path d="M30 22L42 12L44 23Z" fill="#FF8C42" stroke="#9C4500" stroke-width="2"/><circle cx="22" cy="36" r="3.8" fill="#2B3044"/><circle cx="21" cy="35" r="1.2" fill="#FFFFFF"/><path d="M34 26C38 34 38 46 34 54" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.7"/></svg>`
    },
    {
      id: 'fil', ad: 'Fil',
      svg: `<svg viewBox="0 0 80 80" fill="none"><ellipse cx="22" cy="34" rx="13" ry="18" fill="#8EA6C9" stroke="#455A7A" stroke-width="2.4"/><ellipse cx="58" cy="34" rx="13" ry="18" fill="#8EA6C9" stroke="#455A7A" stroke-width="2.4"/><circle cx="40" cy="36" r="19" fill="#A7BCE0" stroke="#455A7A" stroke-width="2.6"/><path d="M35 44V62C35 67 43 68 46 64C48 61 45 58 43 60V44" fill="#A7BCE0" stroke="#455A7A" stroke-width="2.6" stroke-linecap="round"/><circle cx="33" cy="33" r="3" fill="#2B3044"/><circle cx="47" cy="33" r="3" fill="#2B3044"/></svg>`
    },
    {
      id: 'araba', ad: 'Araba',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M14 44L22 26H56L66 44H72V58H8V44H14Z" fill="#FF595E" stroke="#9E1E24" stroke-width="2.6" stroke-linejoin="round"/><path d="M25 30H53L60 43H19L25 30Z" fill="#BEE9FF"/><circle cx="24" cy="58" r="9" fill="#2B3044"/><circle cx="24" cy="58" r="4" fill="#E8EDF5"/><circle cx="56" cy="58" r="9" fill="#2B3044"/><circle cx="56" cy="58" r="4" fill="#E8EDF5"/></svg>`
    },
    {
      id: 'semsiye', ad: 'Şemsiye',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M10 42C12 20 26 12 40 12C54 12 68 20 70 42C63 38 56 38 50 42C44 38 36 38 30 42C24 38 17 38 10 42Z" fill="#7B61FF" stroke="#4830B8" stroke-width="2.6" stroke-linejoin="round"/><path d="M40 10V60C40 66 32 68 29 63" stroke="#7A4B2A" stroke-width="4" stroke-linecap="round"/></svg>`
    },
    {
      id: 'ev', ad: 'Ev',
      svg: `<svg viewBox="0 0 80 80" fill="none"><rect x="52" y="14" width="9" height="18" rx="2" fill="#D96B43" stroke="#7A3118" stroke-width="2.2"/><path d="M10 40L40 14L70 40H10Z" fill="#FF6B6B" stroke="#A62B2B" stroke-width="2.6" stroke-linejoin="round"/><rect x="18" y="40" width="44" height="28" rx="4" fill="#FFE6B3" stroke="#B5822E" stroke-width="2.6"/><rect x="33" y="48" width="14" height="20" rx="3" fill="#8C5932"/><rect x="23" y="46" width="7" height="7" rx="1.5" fill="#74C7FF"/><rect x="50" y="46" width="7" height="7" rx="1.5" fill="#74C7FF"/></svg>`
    },
    {
      id: 'agac', ad: 'Ağaç',
      svg: `<svg viewBox="0 0 80 80" fill="none"><rect x="34" y="48" width="12" height="22" rx="3" fill="#8C5932" stroke="#5A3619" stroke-width="2.4"/><path d="M40 10L62 34H50L66 52H14L30 34H18L40 10Z" fill="#2EC982" stroke="#147D4B" stroke-width="2.6" stroke-linejoin="round"/></svg>`
    },
    {
      id: 'cicek', ad: 'Çiçek',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M40 46V72" stroke="#2EC982" stroke-width="5" stroke-linecap="round"/><path d="M40 60C48 56 54 58 56 62C49 65 44 65 40 60Z" fill="#2EC982"/><circle cx="40" cy="19" r="10" fill="#FF6FA5"/><circle cx="56" cy="30" r="10" fill="#FF6FA5"/><circle cx="50" cy="47" r="10" fill="#FF6FA5"/><circle cx="30" cy="47" r="10" fill="#FF6FA5"/><circle cx="24" cy="30" r="10" fill="#FF6FA5"/><circle cx="40" cy="34" r="11" fill="#FFD133" stroke="#C98A00" stroke-width="2.2"/></svg>`
    },
    {
      id: 'yildiz', ad: 'Yıldız',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M40 8L49.5 27.5L71 30.5L55.5 45.5L59 67L40 57L21 67L24.5 45.5L9 30.5L30.5 27.5L40 8Z" fill="#FFD133" stroke="#C98A00" stroke-width="2.8" stroke-linejoin="round"/><circle cx="34" cy="39" r="3" fill="#2B3044"/><circle cx="46" cy="39" r="3" fill="#2B3044"/><path d="M36 46Q40 50 44 46" stroke="#2B3044" stroke-width="2.2" stroke-linecap="round"/></svg>`
    },
    {
      id: 'ay', ad: 'Ay',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M52 14C34 15 20 29 21 47C22 61 35 71 50 69C57 68 63 64 67 59C55 62 43 54 41 42C39 30 44 19 52 14Z" fill="#FFE066" stroke="#C99200" stroke-width="2.8" stroke-linejoin="round"/></svg>`
    },
    {
      id: 'tac', ad: 'Taç',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M12 58L16 24L30 40L40 18L50 40L64 24L68 58H12Z" fill="#FFD133" stroke="#B87E00" stroke-width="2.8" stroke-linejoin="round"/><rect x="12" y="54" width="56" height="10" rx="4" fill="#FF9F1C" stroke="#B87E00" stroke-width="2.4"/><circle cx="40" cy="44" r="4.5" fill="#FF595E"/><circle cx="25" cy="47" r="3.5" fill="#3D8BFF"/><circle cx="55" cy="47" r="3.5" fill="#2EC982"/></svg>`
    },
    {
      id: 'tavsan', ad: 'Tavşan',
      svg: `<svg viewBox="0 0 80 80" fill="none"><ellipse cx="30" cy="22" rx="7" ry="16" fill="#FFFFFF" stroke="#6E758A" stroke-width="2.6"/><ellipse cx="50" cy="22" rx="7" ry="16" fill="#FFFFFF" stroke="#6E758A" stroke-width="2.6"/><ellipse cx="30" cy="23" rx="3" ry="10" fill="#FFB3C6"/><ellipse cx="50" cy="23" rx="3" ry="10" fill="#FFB3C6"/><circle cx="40" cy="49" r="20" fill="#FFFFFF" stroke="#6E758A" stroke-width="2.6"/><circle cx="33" cy="47" r="3" fill="#2B3044"/><circle cx="47" cy="47" r="3" fill="#2B3044"/><circle cx="40" cy="53" r="3" fill="#FF7B9C"/></svg>`
    },
    {
      id: 'ucak', ad: 'Uçak',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M40 10L47 32L70 42V50L47 45L45 60L54 66V71L40 67L26 71V66L35 60L33 45L10 50V42L33 32L40 10Z" fill="#4D96FF" stroke="#1E52A8" stroke-width="2.6" stroke-linejoin="round"/></svg>`
    },
    {
      id: 'gemi', ad: 'Yelkenli',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M38 14L62 46H38V14Z" fill="#FF6B6B" stroke="#A62B2B" stroke-width="2.4" stroke-linejoin="round"/><path d="M34 22L18 46H34V22Z" fill="#FFD166" stroke="#B87E00" stroke-width="2.4" stroke-linejoin="round"/><path d="M12 52H68L60 66H20L12 52Z" fill="#3D8BFF" stroke="#1D55B3" stroke-width="2.6" stroke-linejoin="round"/></svg>`
    },
    {
      id: 'kaplumbaga', ad: 'Kaplumbağa',
      svg: `<svg viewBox="0 0 80 80" fill="none"><circle cx="64" cy="44" r="9" fill="#52D17A" stroke="#1D8240" stroke-width="2.4"/><rect x="18" y="54" width="10" height="10" rx="4" fill="#52D17A" stroke="#1D8240" stroke-width="2.2"/><rect x="44" y="54" width="10" height="10" rx="4" fill="#52D17A" stroke="#1D8240" stroke-width="2.2"/><path d="M12 54C12 32 24 24 38 24C52 24 60 34 60 54H12Z" fill="#2BA863" stroke="#146338" stroke-width="2.8"/><circle cx="67" cy="42" r="2" fill="#2B3044"/></svg>`
    },
    {
      id: 'elma', ad: 'Elma',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M40 22V12" stroke="#7A4B2A" stroke-width="4" stroke-linecap="round"/><path d="M42 16C48 10 56 11 58 17C52 21 46 21 42 16Z" fill="#2EC982" stroke="#147D4B" stroke-width="2"/><path d="M40 24C25 21 15 32 16 47C17 62 29 70 40 66C51 70 63 62 64 47C65 32 55 21 40 24Z" fill="#FF595E" stroke="#B02229" stroke-width="2.6"/></svg>`
    },
    {
      id: 'kus', ad: 'Kuş',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M12 48L24 42C24 28 34 20 46 22C56 23 62 30 62 40L72 44L62 49C59 58 50 64 38 64C26 64 16 58 12 48Z" fill="#4DC9F6" stroke="#187BA0" stroke-width="2.6" stroke-linejoin="round"/><path d="M32 42C40 36 48 38 52 46C44 52 34 50 32 42Z" fill="#82DDFB"/><circle cx="53" cy="34" r="3" fill="#2B3044"/></svg>`
    },
    {
      id: 'cilek', ad: 'Çilek',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M24 24C33 14 47 14 56 24L45 27L40 20L35 27Z" fill="#2EC982" stroke="#147D4B" stroke-width="2.2"/><path d="M20 30C20 21 60 21 60 30C60 49 47 68 40 68C33 68 20 49 20 30Z" fill="#FF4D6D" stroke="#B51E3C" stroke-width="2.6"/><circle cx="32" cy="38" r="2.2" fill="#FFE066"/><circle cx="40" cy="35" r="2.2" fill="#FFE066"/><circle cx="48" cy="38" r="2.2" fill="#FFE066"/><circle cx="36" cy="49" r="2.2" fill="#FFE066"/><circle cx="44" cy="49" r="2.2" fill="#FFE066"/></svg>`
    }
  ];

  /* ========================================================================
     3. Dünya 2: Renk Laboratuvarı (Gerçek Boya Karışımları)
     ======================================================================== */
  const RENKLER = {
    kirmizi: { id: 'kirmizi', ad: 'Kırmızı', hex: '#FF4B5C' },
    sari: { id: 'sari', ad: 'Sarı', hex: '#FFD43B' },
    mavi: { id: 'mavi', ad: 'Mavi', hex: '#3B82F6' },
    beyaz: { id: 'beyaz', ad: 'Beyaz', hex: '#F8FAFC' },
    siyah: { id: 'siyah', ad: 'Siyah', hex: '#2B3044' },
    turuncu: { id: 'turuncu', ad: 'Turuncu', hex: '#FF8C24' },
    yesil: { id: 'yesil', ad: 'Yeşil', hex: '#2EC971' },
    mor: { id: 'mor', ad: 'Mor', hex: '#8A5CF6' },
    pembe: { id: 'pembe', ad: 'Pembe', hex: '#FF85B3' },
    acikMavi: { id: 'acikMavi', ad: 'Açık Mavi', hex: '#7DD3FC' },
    gri: { id: 'gri', ad: 'Gri', hex: '#94A3B8' },
    nane: { id: 'nane', ad: 'Açık Yeşil', hex: '#86EFAC' },
    kahverengi: { id: 'kahverengi', ad: 'Kahverengi', hex: '#9C6644' },
    lavanta: { id: 'lavanta', ad: 'Lila', hex: '#C4B5FD' },
    seftali: { id: 'seftali', ad: 'Şeftali', hex: '#FDBA74' }
  };

  const KARISIMLAR = [
    { a: 'kirmizi', b: 'sari', c: 'turuncu' },
    { a: 'sari', b: 'mavi', c: 'yesil' },
    { a: 'kirmizi', b: 'mavi', c: 'mor' },
    { a: 'kirmizi', b: 'beyaz', c: 'pembe' },
    { a: 'mavi', b: 'beyaz', c: 'acikMavi' },
    { a: 'siyah', b: 'beyaz', c: 'gri' },
    { a: 'yesil', b: 'beyaz', c: 'nane' },
    { a: 'kirmizi', b: 'yesil', c: 'kahverengi' },
    { a: 'mor', b: 'beyaz', c: 'lavanta' },
    { a: 'turuncu', b: 'beyaz', c: 'seftali' }
  ];

  /* ========================================================================
     4. Dünya 3: Şekil & Tangram Ustası (12 Geometrik Sanat Yapbozu)
     ======================================================================== */
  function parcaSvgTek(parca) {
    const renk = parca.renk;
    const kenar = parca.kenar || '#2B3044';
    if (parca.sekil === 'ucgen') {
      return `<svg viewBox="0 0 80 80" fill="none"><polygon points="40,12 70,66 10,66" fill="${renk}" stroke="${kenar}" stroke-width="3" stroke-linejoin="round"/></svg>`;
    }
    if (parca.sekil === 'tersUcgen') {
      return `<svg viewBox="0 0 80 80" fill="none"><polygon points="10,16 70,16 40,68" fill="${renk}" stroke="${kenar}" stroke-width="3" stroke-linejoin="round"/></svg>`;
    }
    if (parca.sekil === 'kare') {
      return `<svg viewBox="0 0 80 80" fill="none"><rect x="16" y="16" width="48" height="48" rx="8" fill="${renk}" stroke="${kenar}" stroke-width="3"/></svg>`;
    }
    if (parca.sekil === 'dikdortgen') {
      return `<svg viewBox="0 0 80 80" fill="none"><rect x="10" y="24" width="60" height="32" rx="7" fill="${renk}" stroke="${kenar}" stroke-width="3"/></svg>`;
    }
    if (parca.sekil === 'daire') {
      return `<svg viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="25" fill="${renk}" stroke="${kenar}" stroke-width="3"/></svg>`;
    }
    if (parca.sekil === 'yarimDaire') {
      return `<svg viewBox="0 0 80 80" fill="none"><path d="M12 52A28 28 0 0 1 68 52Z" fill="${renk}" stroke="${kenar}" stroke-width="3" stroke-linejoin="round"/></svg>`;
    }
    if (parca.sekil === 'eskenar') {
      return `<svg viewBox="0 0 80 80" fill="none"><polygon points="40,10 68,40 40,70 12,40" fill="${renk}" stroke="${kenar}" stroke-width="3" stroke-linejoin="round"/></svg>`;
    }
    // yıldız
    return `<svg viewBox="0 0 80 80" fill="none"><path d="M40 10L48 28L68 30L53 43L57 63L40 53L23 63L27 43L12 30L32 28Z" fill="${renk}" stroke="${kenar}" stroke-width="3" stroke-linejoin="round"/></svg>`;
  }

  const TANGRAM_RESIMLER = [
    {
      id: 'ev_cati',
      ad: 'Sevimli Ev',
      hedef: { sekil: 'ucgen', ad: 'Kırmızı Üçgen', renk: '#FF595E' },
      sahneSvg: (doldu) => `
        <svg viewBox="0 0 200 170" fill="none">
          <rect x="46" y="78" width="108" height="74" rx="8" fill="#FFE6B3" stroke="#9C6B24" stroke-width="3"/>
          <rect x="84" y="108" width="32" height="44" rx="5" fill="#8C5932" stroke="#5A3619" stroke-width="2.5"/>
          <rect x="56" y="94" width="20" height="20" rx="4" fill="#74C7FF" stroke="#2B3044" stroke-width="2.2"/>
          <rect x="124" y="94" width="20" height="20" rx="4" fill="#74C7FF" stroke="#2B3044" stroke-width="2.2"/>
          ${doldu
            ? `<polygon points="100,16 168,80 32,80" fill="#FF595E" stroke="#9E1E24" stroke-width="3" stroke-linejoin="round"/>`
            : `<polygon class="tangram-eksik" points="100,16 168,80 32,80" fill="#FFF2D6" stroke="#FF7B54" stroke-width="4" stroke-dasharray="9 6" stroke-linejoin="round"/>
               <text x="100" y="64" text-anchor="middle" font-size="26" font-weight="900" fill="#D96B27">?</text>`}
        </svg>`
    },
    {
      id: 'dondurma',
      ad: 'Dondurma',
      hedef: { sekil: 'daire', ad: 'Pembe Daire', renk: '#FF78B3' },
      sahneSvg: (doldu) => `
        <svg viewBox="0 0 200 170" fill="none">
          <polygon points="68,84 132,84 100,158" fill="#F4B860" stroke="#9C6418" stroke-width="3" stroke-linejoin="round"/>
          <path d="M80 100H120M87 118H113" stroke="#C98932" stroke-width="2.5" stroke-linecap="round"/>
          ${doldu
            ? `<circle cx="100" cy="60" r="36" fill="#FF78B3" stroke="#B52B6B" stroke-width="3"/>`
            : `<circle class="tangram-eksik" cx="100" cy="60" r="36" fill="#FFF0F7" stroke="#E85D9E" stroke-width="4" stroke-dasharray="9 6"/>
               <text x="100" y="69" text-anchor="middle" font-size="26" font-weight="900" fill="#C13A7A">?</text>`}
        </svg>`
    },
    {
      id: 'cam_yildiz',
      ad: 'Çam Ağacı',
      hedef: { sekil: 'yildiz', ad: 'Sarı Yıldız', renk: '#FFD133' },
      sahneSvg: (doldu) => `
        <svg viewBox="0 0 200 170" fill="none">
          <rect x="86" y="130" width="28" height="28" rx="4" fill="#8C5932" stroke="#5A3619" stroke-width="2.6"/>
          <polygon points="100,52 152,132 48,132" fill="#2EC982" stroke="#147D4B" stroke-width="3" stroke-linejoin="round"/>
          ${doldu
            ? `<path d="M100,12 L108,28 L126,30 L113,42 L116,60 L100,51 L84,60 L87,42 L74,30 L92,28 Z" fill="#FFD133" stroke="#C98A00" stroke-width="2.8" stroke-linejoin="round"/>`
            : `<path class="tangram-eksik" d="M100,12 L108,28 L126,30 L113,42 L116,60 L100,51 L84,60 L87,42 L74,30 L92,28 Z" fill="#FFF9DB" stroke="#FF9F1C" stroke-width="3.5" stroke-dasharray="7 5" stroke-linejoin="round"/>`}
        </svg>`
    },
    {
      id: 'kamyon_kasa',
      ad: 'Kamyon',
      hedef: { sekil: 'dikdortgen', ad: 'Mavi Dikdörtgen', renk: '#3D8BFF' },
      sahneSvg: (doldu) => `
        <svg viewBox="0 0 200 170" fill="none">
          <rect x="128" y="76" width="44" height="50" rx="8" fill="#FF9F1C" stroke="#B86B00" stroke-width="3"/>
          <rect x="142" y="84" width="22" height="18" rx="4" fill="#D4F0FF"/>
          <circle cx="58" cy="134" r="18" fill="#2B3044"/><circle cx="58" cy="134" r="7" fill="#E8EDF5"/>
          <circle cx="146" cy="134" r="18" fill="#2B3044"/><circle cx="146" cy="134" r="7" fill="#E8EDF5"/>
          ${doldu
            ? `<rect x="24" y="64" width="102" height="62" rx="10" fill="#3D8BFF" stroke="#1D55B3" stroke-width="3"/>`
            : `<rect class="tangram-eksik" x="24" y="64" width="102" height="62" rx="10" fill="#EBF4FF" stroke="#3D8BFF" stroke-width="4" stroke-dasharray="9 6"/>
               <text x="75" y="104" text-anchor="middle" font-size="26" font-weight="900" fill="#2364C7">?</text>`}
        </svg>`
    },
    {
      id: 'robot_kafa',
      ad: 'Robot',
      hedef: { sekil: 'kare', ad: 'Mor Kare', renk: '#8A6CE8' },
      sahneSvg: (doldu) => `
        <svg viewBox="0 0 200 170" fill="none">
          <line x1="100" y1="14" x2="100" y2="28" stroke="#5B647A" stroke-width="4" stroke-linecap="round"/>
          <circle cx="100" cy="12" r="6" fill="#FF6B6B"/>
          <rect x="64" y="92" width="72" height="54" rx="12" fill="#4DC9F6" stroke="#187BA0" stroke-width="3"/>
          <rect x="38" y="98" width="22" height="14" rx="6" fill="#FFD166" stroke="#B87E00" stroke-width="2.4"/>
          <rect x="140" y="98" width="22" height="14" rx="6" fill="#FFD166" stroke="#B87E00" stroke-width="2.4"/>
          <rect x="76" y="146" width="16" height="16" rx="4" fill="#5B647A"/>
          <rect x="108" y="146" width="16" height="16" rx="4" fill="#5B647A"/>
          ${doldu
            ? `<rect x="70" y="28" width="60" height="60" rx="10" fill="#8A6CE8" stroke="#5337B5" stroke-width="3"/>
               <circle cx="88" cy="54" r="6" fill="#FFFDF5"/><circle cx="112" cy="54" r="6" fill="#FFFDF5"/>`
            : `<rect class="tangram-eksik" x="70" y="28" width="60" height="60" rx="10" fill="#F3EEFF" stroke="#8A6CE8" stroke-width="4" stroke-dasharray="9 6"/>
               <text x="100" y="66" text-anchor="middle" font-size="26" font-weight="900" fill="#6842C9">?</text>`}
        </svg>`
    },
    {
      id: 'mantar_sapka',
      ad: 'Mantar',
      hedef: { sekil: 'yarimDaire', ad: 'Kırmızı Yarım Daire', renk: '#FF595E' },
      sahneSvg: (doldu) => `
        <svg viewBox="0 0 200 170" fill="none">
          <rect x="78" y="94" width="44" height="58" rx="12" fill="#FFF3D6" stroke="#C49E5A" stroke-width="3"/>
          ${doldu
            ? `<path d="M36 96A64 64 0 0 1 164 96Z" fill="#FF595E" stroke="#A62129" stroke-width="3" stroke-linejoin="round"/>
               <circle cx="76" cy="68" r="9" fill="#FFFFFF"/><circle cx="118" cy="58" r="11" fill="#FFFFFF"/><circle cx="132" cy="82" r="7" fill="#FFFFFF"/>`
            : `<path class="tangram-eksik" d="M36 96A64 64 0 0 1 164 96Z" fill="#FFF0F0" stroke="#FF595E" stroke-width="4" stroke-dasharray="9 6" stroke-linejoin="round"/>
               <text x="100" y="80" text-anchor="middle" font-size="26" font-weight="900" fill="#C92A33">?</text>`}
        </svg>`
    },
    {
      id: 'ucurtma',
      ad: 'Uçurtma',
      hedef: { sekil: 'eskenar', ad: 'Turuncu Baklava', renk: '#FF9F1C' },
      sahneSvg: (doldu) => `
        <svg viewBox="0 0 200 170" fill="none">
          <path d="M100 112C100 132 122 138 118 158" stroke="#7B61FF" stroke-width="3.5" stroke-linecap="round"/>
          <polygon points="104,132 118,126 116,140" fill="#FF6FA5"/>
          <polygon points="112,148 126,144 124,156" fill="#2EC982"/>
          ${doldu
            ? `<polygon points="100,18 148,66 100,114 52,66" fill="#FF9F1C" stroke="#B86B00" stroke-width="3" stroke-linejoin="round"/>`
            : `<polygon class="tangram-eksik" points="100,18 148,66 100,114 52,66" fill="#FFF5E0" stroke="#FF9F1C" stroke-width="4" stroke-dasharray="9 6" stroke-linejoin="round"/>
               <text x="100" y="75" text-anchor="middle" font-size="26" font-weight="900" fill="#C97600">?</text>`}
        </svg>`
    },
    {
      id: 'havuc',
      ad: 'Havuç',
      hedef: { sekil: 'tersUcgen', ad: 'Turuncu Ters Üçgen', renk: '#FF8C24' },
      sahneSvg: (doldu) => `
        <svg viewBox="0 0 200 170" fill="none">
          <path d="M100 48C92 26 78 20 74 28C82 36 90 42 100 48Z" fill="#2EC982" stroke="#147D4B" stroke-width="2.4"/>
          <path d="M100 48C100 22 108 16 112 22C110 32 106 40 100 48Z" fill="#2EC982" stroke="#147D4B" stroke-width="2.4"/>
          <path d="M100 48C112 28 124 24 126 32C118 38 110 44 100 48Z" fill="#2EC982" stroke="#147D4B" stroke-width="2.4"/>
          ${doldu
            ? `<polygon points="60,50 140,50 100,154" fill="#FF8C24" stroke="#B85A00" stroke-width="3" stroke-linejoin="round"/>`
            : `<polygon class="tangram-eksik" points="60,50 140,50 100,154" fill="#FFF4E5" stroke="#FF8C24" stroke-width="4" stroke-dasharray="9 6" stroke-linejoin="round"/>
               <text x="100" y="96" text-anchor="middle" font-size="26" font-weight="900" fill="#C96400">?</text>`}
        </svg>`
    },
    {
      id: 'gunes',
      ad: 'Güneş',
      hedef: { sekil: 'daire', ad: 'Sarı Daire', renk: '#FFD43B' },
      sahneSvg: (doldu) => `
        <svg viewBox="0 0 200 170" fill="none">
          <g stroke="#FF9F1C" stroke-width="6" stroke-linecap="round">
            <line x1="100" y1="14" x2="100" y2="30"/><line x1="100" y1="140" x2="100" y2="156"/>
            <line x1="28" y1="85" x2="44" y2="85"/><line x1="156" y1="85" x2="172" y2="85"/>
            <line x1="48" y1="34" x2="60" y2="46"/><line x1="140" y1="124" x2="152" y2="136"/>
            <line x1="152" y1="34" x2="140" y2="46"/><line x1="60" y1="124" x2="48" y2="136"/>
          </g>
          ${doldu
            ? `<circle cx="100" cy="85" r="42" fill="#FFD43B" stroke="#C98A00" stroke-width="3"/>`
            : `<circle class="tangram-eksik" cx="100" cy="85" r="42" fill="#FFF9DB" stroke="#FF9F1C" stroke-width="4" stroke-dasharray="9 6"/>
               <text x="100" y="94" text-anchor="middle" font-size="26" font-weight="900" fill="#C97600">?</text>`}
        </svg>`
    },
    {
      id: 'roket_ucu',
      ad: 'Roket',
      hedef: { sekil: 'ucgen', ad: 'Mavi Üçgen', renk: '#3D8BFF' },
      sahneSvg: (doldu) => `
        <svg viewBox="0 0 200 170" fill="none">
          <rect x="74" y="66" width="52" height="68" rx="6" fill="#F8FAFC" stroke="#45506B" stroke-width="3"/>
          <circle cx="100" cy="96" r="13" fill="#7DD3FC" stroke="#2B3044" stroke-width="2.5"/>
          <polygon points="74,106 48,134 74,134" fill="#FF6B6B" stroke="#A62B2B" stroke-width="2.5"/>
          <polygon points="126,106 152,134 126,134" fill="#FF6B6B" stroke="#A62B2B" stroke-width="2.5"/>
          <polygon points="84,136 100,160 116,136" fill="#FFB833"/>
          ${doldu
            ? `<polygon points="100,16 130,66 70,66" fill="#3D8BFF" stroke="#1D55B3" stroke-width="3" stroke-linejoin="round"/>`
            : `<polygon class="tangram-eksik" points="100,16 130,66 70,66" fill="#EAF4FF" stroke="#3D8BFF" stroke-width="4" stroke-dasharray="8 5" stroke-linejoin="round"/>
               <text x="100" y="56" text-anchor="middle" font-size="22" font-weight="900" fill="#2364C7">?</text>`}
        </svg>`
    },
    {
      id: 'vagon',
      ad: 'Tren Vagonu',
      hedef: { sekil: 'kare', ad: 'Yeşil Kare', renk: '#2EC982' },
      sahneSvg: (doldu) => `
        <svg viewBox="0 0 200 170" fill="none">
          <line x1="20" y1="146" x2="180" y2="146" stroke="#A69680" stroke-width="6" stroke-linecap="round"/>
          <circle cx="72" cy="130" r="16" fill="#2B3044"/><circle cx="72" cy="130" r="6" fill="#FFD166"/>
          <circle cx="128" cy="130" r="16" fill="#2B3044"/><circle cx="128" cy="130" r="6" fill="#FFD166"/>
          <rect x="46" y="42" width="108" height="14" rx="6" fill="#FF7B54" stroke="#B54624" stroke-width="2.6"/>
          ${doldu
            ? `<rect x="64" y="56" width="72" height="64" rx="8" fill="#2EC982" stroke="#147D4B" stroke-width="3"/>
               <rect x="82" y="70" width="36" height="24" rx="5" fill="#E8F8FF" stroke="#147D4B" stroke-width="2"/>`
            : `<rect class="tangram-eksik" x="64" y="56" width="72" height="64" rx="8" fill="#E9FBF2" stroke="#2EC982" stroke-width="4" stroke-dasharray="9 6"/>
               <text x="100" y="97" text-anchor="middle" font-size="26" font-weight="900" fill="#147D4B">?</text>`}
        </svg>`
    },
    {
      id: 'gokkusagi_tepe',
      ad: 'İglo',
      hedef: { sekil: 'yarimDaire', ad: 'Açık Mavi Yarım Daire', renk: '#6CD4FF' },
      sahneSvg: (doldu) => `
        <svg viewBox="0 0 200 170" fill="none">
          <rect x="20" y="128" width="160" height="24" rx="12" fill="#E4F3FF" stroke="#9AC8EB" stroke-width="2.6"/>
          ${doldu
            ? `<path d="M40 130A60 60 0 0 1 160 130Z" fill="#6CD4FF" stroke="#1E88C7" stroke-width="3"/>
               <path d="M84 130A16 20 0 0 1 116 130Z" fill="#274C77"/>`
            : `<path class="tangram-eksik" d="M40 130A60 60 0 0 1 160 130Z" fill="#F0F9FF" stroke="#3D8BFF" stroke-width="4" stroke-dasharray="9 6"/>
               <text x="100" y="108" text-anchor="middle" font-size="26" font-weight="900" fill="#1E88C7">?</text>`}
        </svg>`
    }
  ];

  const TUM_SEKIL_HAVUZU = [
    { sekil: 'ucgen', ad: 'Üçgen' },
    { sekil: 'tersUcgen', ad: 'Ters Üçgen' },
    { sekil: 'kare', ad: 'Kare' },
    { sekil: 'dikdortgen', ad: 'Dikdörtgen' },
    { sekil: 'daire', ad: 'Daire' },
    { sekil: 'yarimDaire', ad: 'Yarım Daire' },
    { sekil: 'eskenar', ad: 'Baklava' },
    { sekil: 'yildiz', ad: 'Yıldız' }
  ];

  /* ========================================================================
     5. Yardımcılar ve İlerleme Yönetimi
     ======================================================================== */
  function karistir(arr) {
    const kopya = arr.slice();
    for (let i = kopya.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = kopya[i];
      kopya[i] = kopya[j];
      kopya[j] = tmp;
    }
    return kopya;
  }

  function sureFormatla(sn) {
    const d = Math.floor(sn / 60);
    const s = sn % 60;
    return `${String(d).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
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
    try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(veri)); } catch (_) {}
  }

  function oyuncuAd() {
    const ad = window.CocukOyuncu ? window.CocukOyuncu.isim() : '';
    return (ad && ad.trim()) || 'Kahraman';
  }

  let ilerleme = okuIlerleme();
  let seciliDunyaId = 'dunya-1';
  let aktifBolum = BOLUMLER[0];
  let aktifTur = 0;
  let seriSayisi = 0;
  let aktifSoru = null;
  let kullanilanSorular = new Set();
  let ipucuKullandi = false;
  let kilitli = false;
  let bitti = false;
  let gecenSaniye = 0;
  let zamanlayiciId = null;
  let gecisTimerId = null;
  let zaferBilgiKlip = null;

  /* ========================================================================
     6. DOM Referansları
     ======================================================================== */
  const $ = (id) => document.getElementById(id);

  const ekranHarita = $('ekran-harita');
  const ekranOyun = $('ekran-oyun');
  const haritaSelam = $('harita-selam');
  const isimInput = $('ato-isim-input');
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
  const sureMetin = $('sure-metin');
  const canliYildizlar = $('canli-yildizlar');
  const geriBildirimBalon = $('geri-bildirim-balon');
  const balonMaskot = $('balon-maskot');
  const geriBildirimMetin = $('geri-bildirim-metin');
  const turNoktalar = $('tur-noktalar');
  const seriRozet = $('seri-rozet');
  const hedefBilgi = $('hedef-bilgi');
  const soruBaslik = $('soru-baslik');
  const soruGorsel = $('soru-gorsel');
  const secenekIzgara = $('secenek-izgara');
  const btnIpucu = $('btn-ipucu');
  const btnYeniOyun = $('btn-yeni-oyun');

  const zaferKatman = $('zafer-katman');
  const zaferYildizlar = $('zafer-yildizlar');
  const zaferBaslik = $('zafer-baslik');
  const zaferSureOzet = $('zafer-sure-ozet');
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

  function zamanlayicilariTemizle() {
    if (zamanlayiciId) { clearInterval(zamanlayiciId); zamanlayiciId = null; }
    if (gecisTimerId) { clearTimeout(gecisTimerId); gecisTimerId = null; }
  }

  function sesButonGuncelle() {
    const acik = window.CocukSes ? window.CocukSes.acikMi() : true;
    const html = sesIkonu(acik);
    if (btnSes) btnSes.innerHTML = html;
    if (btnSesOyun) btnSesOyun.innerHTML = html;
  }

  function selamGuncelle() {
    const ad = oyuncuAd();
    haritaSelam.textContent = ad === 'Kahraman' ? 'Hoş geldin! Adını yaz:' : `Merhaba ${ad}! Atölyeye hazır mısın?`;
  }

  /* ========================================================================
     7. Dünya ve Bölüm Kilit Kuralları (5 Bölümde Sonraki Dünya Açılır)
     ======================================================================== */
  function bolumYildizi(bolumNo) {
    return Number(ilerleme.yildizlar[bolumNo]) || 0;
  }

  function dunyaYildizSay(dunya) {
    let t = 0;
    for (let no = dunya.ilkBolum; no <= dunya.sonBolum; no++) t += bolumYildizi(no);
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
     8. Ekran 1: 60 Bölümlü Saga Haritası
     ======================================================================== */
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
      if (idx === 0) dPath += `M ${px} ${py}`;
      else {
        const prev = SAGA_NOKTALAR[idx - 1];
        const prevX = (prev.x / 100) * 360;
        const prevY = (prev.y / 100) * 980;
        const midY = (prevY + py) / 2;
        dPath += ` C ${prevX} ${midY}, ${px} ${midY}, ${px} ${py}`;
      }
    });
    const yolRenk = dunya.id === 'dunya-1' ? '#F39BC4' : dunya.id === 'dunya-2' ? '#FFBE6B' : '#85BCFF';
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
      sagaYolKaydir.scrollTop = Math.max(0, siradakiEl.offsetTop - 180);
    }
  }

  function haritayiGoster() {
    zamanlayicilariTemizle();
    if (window.CocukSes) window.CocukSes.sustur();
    zaferKatman.classList.add('gizli');
    ekranOyun.classList.add('gizli');
    ekranHarita.classList.remove('gizli');
    dunyaSeciciCiz();
    siradakiButonGuncelle();
    haritaCiz();
  }

  /* ========================================================================
     9. Soru Üretici (Gölge, Renk Karıştırma ve Tangram)
     ======================================================================== */
  function soruUret(bolum) {
    if (bolum.tip === 'golge') {
      let adaylar = GOLGE_FIGURLER.filter((f) => !kullanilanSorular.has(f.id));
      if (adaylar.length === 0) {
        kullanilanSorular.clear();
        adaylar = GOLGE_FIGURLER.slice();
      }
      const hedef = adaylar[Math.floor(Math.random() * adaylar.length)];
      kullanilanSorular.add(hedef.id);

      const yanlislar = karistir(GOLGE_FIGURLER.filter((f) => f.id !== hedef.id)).slice(0, bolum.secenekAdet - 1);
      const secenekler = karistir([hedef].concat(yanlislar));
      const aci = bolum.egikGolge ? (Math.random() < 0.5 ? -14 : 14) : 0;

      return {
        tip: 'golge',
        hedef,
        aci,
        dogru: hedef.id,
        secenekler
      };
    }

    if (bolum.tip === 'renk') {
      const altHavuz = KARISIMLAR.slice(0, bolum.havuzBoyut);
      let adaylar = altHavuz.filter((k) => !kullanilanSorular.has(`${k.a}_${k.b}`));
      if (adaylar.length === 0) {
        kullanilanSorular.clear();
        adaylar = altHavuz.slice();
      }
      const k = adaylar[Math.floor(Math.random() * adaylar.length)];
      kullanilanSorular.add(`${k.a}_${k.b}`);

      const mod = bolum.renkMod;
      const dogruId = mod === 'sonuc' ? k.c : k.b;
      const tumRenkler = Object.values(RENKLER);
      const yanlisHavuz = tumRenkler.filter((r) => r.id !== dogruId && r.id !== k.a && r.id !== k.c);
      const secenekler = karistir([RENKLER[dogruId]].concat(karistir(yanlisHavuz).slice(0, 3)));

      return {
        tip: 'renk',
        mod,
        a: RENKLER[k.a],
        b: RENKLER[k.b],
        c: RENKLER[k.c],
        dogru: dogruId,
        secenekler
      };
    }

    // Tangram / Eksik Şekil Tamamlama
    let adaylar = TANGRAM_RESIMLER.filter((t) => !kullanilanSorular.has(t.id));
    if (adaylar.length === 0) {
      kullanilanSorular.clear();
      adaylar = TANGRAM_RESIMLER.slice();
    }
    const resim = adaylar[Math.floor(Math.random() * adaylar.length)];
    kullanilanSorular.add(resim.id);

    const dogruParca = {
      id: `${resim.hedef.sekil}_${resim.hedef.renk}`,
      sekil: resim.hedef.sekil,
      renk: resim.hedef.renk,
      ad: resim.hedef.ad
    };

    const digerSekiller = karistir(TUM_SEKIL_HAVUZU.filter((s) => s.sekil !== resim.hedef.sekil));
    const yedekRenkler = karistir(['#FF595E', '#3D8BFF', '#2EC982', '#FFD43B', '#8A6CE8', '#FF9F1C', '#FF78B3']);
    const yanlislar = [];

    // 1. Aynı renk ama farklı şekil (gerçek şekil algısı geliştirir!)
    yanlislar.push({
      id: `${digerSekiller[0].sekil}_${resim.hedef.renk}`,
      sekil: digerSekiller[0].sekil,
      renk: resim.hedef.renk,
      ad: digerSekiller[0].ad
    });

    // Diğer farklı şekiller
    for (let i = 1; i < bolum.secenekAdet - 1; i++) {
      const s = digerSekiller[i];
      const r = yedekRenkler[i % yedekRenkler.length];
      yanlislar.push({
        id: `${s.sekil}_${r}_${i}`,
        sekil: s.sekil,
        renk: r,
        ad: s.ad
      });
    }

    return {
      tip: 'tangram',
      resim,
      dogru: dogruParca.id,
      secenekler: karistir([dogruParca].concat(yanlislar))
    };
  }

  /* ========================================================================
     10. Ekran 2: Oyun Akışı ve Çizim
     ======================================================================== */
  function anlikYildizHesapla() {
    if (gecenSaniye <= aktifBolum.hedef3) return 3;
    if (gecenSaniye <= aktifBolum.hedef2) return 2;
    return 1;
  }

  function canliYildizGuncelle() {
    const y = anlikYildizHesapla();
    canliYildizlar.innerHTML = yildizSvg(y >= 1) + yildizSvg(y >= 2) + yildizSvg(y >= 3);
  }

  function turNoktalariCiz() {
    turNoktalar.innerHTML = '';
    for (let i = 0; i < TUR_SAYISI; i++) {
      const span = document.createElement('span');
      span.className = 'tur-nokta' + (i < aktifTur ? ' tamam' : i === aktifTur ? ' aktif' : '');
      span.textContent = i < aktifTur ? '✓' : String(i + 1);
      turNoktalar.appendChild(span);
    }
    if (seriSayisi >= 2) {
      seriRozet.textContent = `🔥 ${seriSayisi}x Seri!`;
      seriRozet.classList.remove('gizli');
    } else {
      seriRozet.classList.add('gizli');
    }
  }

  function kavanozHtml(renkObj, bosMu, kutuId) {
    if (bosMu) {
      return `<div ${kutuId ? `id="${kutuId}"` : ''} class="boya-kavanoz bos-kavanoz">
        <span class="boya-leke" style="background:#FFFDF5">?</span>
        <span class="boya-etiket">Hangisi?</span>
      </div>`;
    }
    return `<div ${kutuId ? `id="${kutuId}"` : ''} class="boya-kavanoz">
      <span class="boya-leke" style="background:${renkObj.hex}"></span>
      <span class="boya-etiket">${renkObj.ad}</span>
    </div>`;
  }

  function soruyuCiz() {
    aktifSoru = soruUret(aktifBolum);
    ipucuKullandi = false;
    kilitli = false;

    turNoktalariCiz();
    soruGorsel.innerHTML = '';
    secenekIzgara.innerHTML = '';
    secenekIzgara.className = 'secenek-izgara' + (aktifSoru.secenekler.length === 3 ? ' uc-kolon' : '');

    if (aktifSoru.tip === 'golge') {
      soruBaslik.textContent = 'Bu gölge hangi resme ait?';
      const kutu = document.createElement('div');
      kutu.id = 'golge-sahne-kutu';
      kutu.className = 'golge-sahne-kutu siluet';
      kutu.innerHTML = aktifSoru.hedef.svg;
      if (aktifSoru.aci !== 0) {
        const svgEl = kutu.querySelector('svg');
        if (svgEl) svgEl.style.transform = `rotate(${aktifSoru.aci}deg)`;
      }
      soruGorsel.appendChild(kutu);

      aktifSoru.secenekler.forEach((sec) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'secenek-btn';
        btn.dataset.val = sec.id;
        btn.setAttribute('aria-label', sec.ad);
        btn.innerHTML = `${sec.svg}<span class="secenek-etiket">${sec.ad}</span>`;
        btn.addEventListener('click', () => secenekTiklandi(btn, sec.id));
        secenekIzgara.appendChild(btn);
      });
    } else if (aktifSoru.tip === 'renk') {
      soruBaslik.textContent = aktifSoru.mod === 'sonuc'
        ? 'Bu iki rengi karıştırırsak hangi renk olur?'
        : 'Hangi boyayı eklersek bu renk olur?';

      const denklem = document.createElement('div');
      denklem.className = 'renk-denklem';
      if (aktifSoru.mod === 'sonuc') {
        denklem.innerHTML = `
          ${kavanozHtml(aktifSoru.a, false)}
          <span class="renk-isaret">+</span>
          ${kavanozHtml(aktifSoru.b, false)}
          <span class="renk-isaret">=</span>
          ${kavanozHtml(null, true, 'renk-bos-kutu')}
        `;
      } else {
        denklem.innerHTML = `
          ${kavanozHtml(aktifSoru.a, false)}
          <span class="renk-isaret">+</span>
          ${kavanozHtml(null, true, 'renk-bos-kutu')}
          <span class="renk-isaret">=</span>
          ${kavanozHtml(aktifSoru.c, false)}
        `;
      }
      soruGorsel.appendChild(denklem);

      aktifSoru.secenekler.forEach((sec) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'secenek-btn';
        btn.dataset.val = sec.id;
        btn.setAttribute('aria-label', sec.ad);
        btn.innerHTML = `
          <span class="boya-leke" style="background:${sec.hex}"></span>
          <span class="secenek-etiket">${sec.ad}</span>
        `;
        btn.addEventListener('click', () => secenekTiklandi(btn, sec.id));
        secenekIzgara.appendChild(btn);
      });
    } else {
      soruBaslik.textContent = `${aktifSoru.resim.ad} resminin eksik parçası hangisi?`;
      const cerceve = document.createElement('div');
      cerceve.id = 'tangram-cerceve';
      cerceve.className = 'tangram-cerceve';
      cerceve.innerHTML = aktifSoru.resim.sahneSvg(false);
      soruGorsel.appendChild(cerceve);

      aktifSoru.secenekler.forEach((sec) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'secenek-btn';
        btn.dataset.val = sec.id;
        btn.setAttribute('aria-label', sec.ad);
        btn.innerHTML = `${parcaSvgTek(sec)}<span class="secenek-etiket">${sec.ad}</span>`;
        btn.addEventListener('click', () => secenekTiklandi(btn, sec.id));
        secenekIzgara.appendChild(btn);
      });
    }
  }

  function secenekTiklandi(btn, secId) {
    if (kilitli || bitti || btn.classList.contains('yanlis') || btn.classList.contains('ipucu-elendi')) return;

    if (secId === aktifSoru.dogru) {
      kilitli = true;
      seriSayisi += 1;
      btn.classList.add('dogru');

      if (aktifSoru.tip === 'golge') {
        const gKutu = $('golge-sahne-kutu');
        if (gKutu) {
          gKutu.classList.remove('siluet');
          gKutu.classList.add('cozuldu');
        }
      } else if (aktifSoru.tip === 'renk') {
        const bos = $('renk-bos-kutu');
        const dogruRenk = RENKLER[aktifSoru.dogru];
        if (bos && dogruRenk) {
          bos.className = 'boya-kavanoz sonuc-doldu';
          bos.innerHTML = `<span class="boya-leke" style="background:${dogruRenk.hex}"></span><span class="boya-etiket">${dogruRenk.ad}</span>`;
        }
      } else if (aktifSoru.tip === 'tangram') {
        const cerceve = $('tangram-cerceve');
        if (cerceve) cerceve.innerHTML = aktifSoru.resim.sahneSvg(true);
      }

      if (window.CocukSes) window.CocukSes.yerlestir();
      aktifTur += 1;
      turNoktalariCiz();

      if (aktifTur >= TUR_SAYISI) {
        balonGoster(`Müthiş sanatçısın ${oyuncuAd()}! Bölümü tamamladın!`, 'sevinc');
        gecisTimerId = setTimeout(() => bolumuTamamla(), 720);
      } else {
        const ovguler = ['harika_1', 'harika_2', 'harika_3', 'quiz_dogru'];
        const klip = aktifTur === TUR_SAYISI - 1 ? 'az_kaldi' : ovguler[aktifTur % ovguler.length];
        balonGoster(
          aktifTur === TUR_SAYISI - 1
            ? `Az kaldı ${oyuncuAd()}, son bir soru!`
            : `Harikasın ${oyuncuAd()}, tam isabet!`,
          'sevinc',
          klip
        );
        gecisTimerId = setTimeout(() => soruyuCiz(), 1020);
      }
    } else {
      seriSayisi = 0;
      turNoktalariCiz();
      btn.classList.add('yanlis');
      if (window.CocukSes) window.CocukSes.nazikUyari();
      balonGoster(`Çok yaklaştın ${oyuncuAd()}! Bir daha bakalım!`, 'merakli', 'quiz_tekrar');
    }
  }

  function ipucuVer() {
    if (kilitli || bitti || ipucuKullandi || !aktifSoru) return;
    ipucuKullandi = true;

    const yanlisButonlar = Array.from(secenekIzgara.querySelectorAll('.secenek-btn')).filter((b) => {
      return b.dataset.val !== String(aktifSoru.dogru) && !b.classList.contains('yanlis');
    });
    const elemeSayisi = Math.min(2, Math.max(1, yanlisButonlar.length - 1));
    karistir(yanlisButonlar).slice(0, elemeSayisi).forEach((b) => b.classList.add('ipucu-elendi'));

    if (window.CocukSes) window.CocukSes.ipucu();
    balonGoster(`İşte benden küçük bir ipucu ${oyuncuAd()}! Yanlış şıkları eledim!`, 'merakli', 'ipucu');
  }

  function bolumBaslat(bolumNo) {
    zamanlayicilariTemizle();
    if (window.CocukSes) window.CocukSes.sustur();

    aktifBolum = BOLUMLER[Math.max(0, Math.min(BOLUMLER.length - 1, bolumNo - 1))];
    aktifTur = 0;
    seriSayisi = 0;
    kullanilanSorular.clear();
    kilitli = false;
    bitti = false;
    gecenSaniye = 0;

    zaferKatman.classList.add('gizli');
    ekranHarita.classList.add('gizli');
    ekranOyun.classList.remove('gizli');

    oyunBolumRozet.innerHTML = `Bölüm ${aktifBolum.no}<span class="bolum-konu"> • ${aktifBolum.konuKisa}</span>`;
    sureMetin.textContent = '00:00';
    hedefBilgi.textContent = `★★★ ≤ ${sureFormatla(aktifBolum.hedef3)} • ★★ ≤ ${sureFormatla(aktifBolum.hedef2)}`;
    canliYildizGuncelle();

    balonGoster(`Bölüm ${aktifBolum.no} başlıyor ${oyuncuAd()}! Gözlerini dört aç, harika iş çıkaracaksın!`, 'mutlu', 'basla');
    soruyuCiz();

    zamanlayiciId = setInterval(() => {
      if (bitti) return;
      gecenSaniye += 1;
      sureMetin.textContent = sureFormatla(gecenSaniye);
      canliYildizGuncelle();
    }, 1000);
  }

  function bolumuTamamla() {
    bitti = true;
    zamanlayicilariTemizle();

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
      window.CocukYildiz.ekle(fark, 'atolye');
    }

    if (window.CocukKonfeti) window.CocukKonfeti.patlat(95);
    if (window.CocukSes) window.CocukSes.kazandin();

    const ad = oyuncuAd();
    zaferYildizlar.innerHTML =
      yildizSvg(kazanilan >= 1) +
      yildizSvg(kazanilan >= 2, 'orta-yildiz') +
      yildizSvg(kazanilan >= 3);

    zaferBaslik.textContent = kazanilan === 3
      ? `Sanat Şampiyonu ${ad}!`
      : kazanilan === 2
        ? `Harikasın ${ad}!`
        : `Aferin ${ad}!`;

    zaferSureOzet.textContent = `⏱ ${sureFormatla(gecenSaniye)}`;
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
     11. Başlatma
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

    sesButonGuncelle();
    selamGuncelle();
    halpMaskotGuncelle('mutlu');

    seciliDunyaId = enSonAcikDunyaId();
    siradakiButonGuncelle();
    dunyaSeciciCiz();
    haritaCiz();
  }

  // Test yardımcısı
  window.CocukAtolye = {
    get aktifSoru() { return aktifSoru; }
  };

  document.addEventListener('DOMContentLoaded', baslat);
})();
