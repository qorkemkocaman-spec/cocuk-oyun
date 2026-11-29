/* ==========================================================================
   Çocuk Oyun — Hafıza ve Bilgi Eşleştirme (oyunlar/hafiza/game.js)
   - Oyun öncesi isim, bilgi teması ve dünya seçimi
   - 60 bölümlü (3 dünya × 20 bölüm) Candy Crush Saga tarzı macera haritası
   - 4 eğitici tema × 10–12 kart (her eşleşmede Halp'in onaylı 6 yaş erkek çocuk
     sesiyle gerçek dünya bilgisi veya Türk mitolojisi hikâyesi!)
   - Başlangıçta "Halp Göz Atışı", "Halp'e Sor" ipucu, kombo seri, süreli 1–3 yıldız
   ========================================================================== */
(function () {
  'use strict';

  const PROGRESS_KEY = 'cocuk_oyun_hafiza_saga_v1';
  const TEMA_KEY = 'cocuk_oyun_hafiza_tema_v1';

  /* ========================================================================
     1. 3 Dünya ve 60 İlerlemeli Bölüm (Her Dünyada 20 Bölüm)
     ======================================================================== */
  const DUNYALAR = [
    {
      id: 'dunya-1',
      sinif: 'dunya-kasif',
      btnSinif: 'dunya-1',
      ad: 'Minik Kaşifler',
      kisaAd: 'Kaşifler',
      boyutEtiket: '2–4 Çift',
      ilkBolum: 1,
      sonBolum: 20
    },
    {
      id: 'dunya-2',
      sinif: 'dunya-orman',
      btnSinif: 'dunya-2',
      ad: 'Bilgi Ormanı',
      kisaAd: 'Orman',
      boyutEtiket: '6–8 Çift',
      ilkBolum: 21,
      sonBolum: 40
    },
    {
      id: 'dunya-3',
      sinif: 'dunya-galaksi',
      btnSinif: 'dunya-3',
      ad: 'Süper Galaksi',
      kisaAd: 'Galaksi',
      boyutEtiket: '8–10 Çift',
      ilkBolum: 41,
      sonBolum: 60
    }
  ];

  function bolumListesiOlustur() {
    const liste = [];

    // Dünya 1: 1–4 (2x2: 2 çift), 5–10 (3x2: 3 çift), 11–20 (4x2: 4 çift)
    for (let i = 0; i < 20; i++) {
      const no = 1 + i;
      let cift = 2;
      let grid = 'grid-2x2';
      let bakisMs = 2400;
      let h3 = 18;
      if (no >= 5 && no <= 10) {
        cift = 3;
        grid = 'grid-3x2';
        bakisMs = 2800;
        h3 = 28;
      } else if (no >= 11) {
        cift = 4;
        grid = 'grid-4x2';
        bakisMs = 3200;
        h3 = 38;
      }
      liste.push({
        no,
        dunyaId: 'dunya-1',
        cift,
        grid,
        bakisMs,
        zorlukAd: cift === 2 ? 'Başlangıç' : cift === 3 ? 'Kolay' : 'Orta',
        hedef3: h3,
        hedef2: Math.round(h3 * 1.75)
      });
    }

    // Dünya 2: 21–30 (4x3: 6 çift), 31–40 (4x4: 8 çift)
    for (let i = 0; i < 20; i++) {
      const no = 21 + i;
      const altiCift = no <= 30;
      const cift = altiCift ? 6 : 8;
      const grid = altiCift ? 'grid-4x3' : 'grid-4x4';
      const bakisMs = altiCift ? 3500 : 4000;
      const h3 = altiCift ? 56 : 78;
      liste.push({
        no,
        dunyaId: 'dunya-2',
        cift,
        grid,
        bakisMs,
        zorlukAd: altiCift ? 'Orta' : 'Usta',
        hedef3: h3,
        hedef2: Math.round(h3 * 1.7)
      });
    }

    // Dünya 3: 41–50 (4x4: 8 çift, daha hızlı), 51–60 (5x4: 10 çift)
    for (let i = 0; i < 20; i++) {
      const no = 41 + i;
      const sekizCift = no <= 50;
      const cift = sekizCift ? 8 : 10;
      const grid = sekizCift ? 'grid-4x4' : 'grid-5x4';
      const bakisMs = sekizCift ? 3000 : 4200;
      const h3 = sekizCift ? 64 : 96;
      liste.push({
        no,
        dunyaId: 'dunya-3',
        cift,
        grid,
        bakisMs,
        zorlukAd: sekizCift ? 'İleri' : 'Şampiyon',
        hedef3: h3,
        hedef2: Math.round(h3 * 1.65)
      });
    }

    return liste;
  }

  const BOLUMLER = bolumListesiOlustur();

  /* 20 düğümlü kıvrımlı S-yolu koordinatları (%) */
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
     2. 30 Özel Kod İçi Eğitici Kart SVG'si (Her Biri Halp Sesli Bilgisine Bağlı!)
     ======================================================================== */
  const KART_SVG = {
    /* Hayvanlar & Doğa (10) */
    h1: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <rect width="80" height="80" rx="18" fill="#F2ECFF"/>
      <path d="M18 58C16 48 24 46 26 52M27 63C27 52 33 50 34 57M46 57C47 50 53 52 53 63M54 52C56 46 64 48 62 58" stroke="#9B6BFF" stroke-width="6.5" stroke-linecap="round"/>
      <circle cx="40" cy="34" r="20" fill="#B185FF" stroke="#683CC9" stroke-width="2.6"/>
      <circle cx="33" cy="33" r="3.4" fill="#2B3044"/><circle cx="47" cy="33" r="3.4" fill="#2B3044"/>
      <circle cx="32" cy="31.8" r="1.2" fill="#FFFFFF"/><circle cx="46" cy="31.8" r="1.2" fill="#FFFFFF"/>
      <circle cx="27" cy="39" r="3.2" fill="#FF9EB5" opacity="0.65"/><circle cx="53" cy="39" r="3.2" fill="#FF9EB5" opacity="0.65"/>
      <path d="M35 41Q40 46 45 41" stroke="#2B3044" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`,
    h2: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <rect width="80" height="80" rx="18" fill="#FFF9E0"/>
      <ellipse cx="32" cy="24" rx="11" ry="7" transform="rotate(-22 32 24)" fill="#DFF4FF" stroke="#74B9FF" stroke-width="2.2"/>
      <ellipse cx="48" cy="24" rx="11" ry="7" transform="rotate(22 48 24)" fill="#DFF4FF" stroke="#74B9FF" stroke-width="2.2"/>
      <ellipse cx="40" cy="46" rx="22" ry="17" fill="#FFD133" stroke="#2B3044" stroke-width="2.6"/>
      <path d="M33 30V62M45 30V62" stroke="#2B3044" stroke-width="5.5"/>
      <circle cx="26" cy="43" r="3" fill="#2B3044"/><circle cx="25" cy="42" r="1" fill="#FFFFFF"/>
      <path d="M23 50Q27 54 31 50" stroke="#2B3044" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M62 46L68 46" stroke="#2B3044" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
    h3: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <rect width="80" height="80" rx="18" fill="#F3EFE6"/>
      <path d="M22 22L30 14L34 24Z" fill="#9E734E"/><path d="M58 22L50 14L46 24Z" fill="#9E734E"/>
      <ellipse cx="40" cy="44" rx="22" ry="24" fill="#B5845A" stroke="#6E4B2E" stroke-width="2.6"/>
      <ellipse cx="40" cy="54" rx="13" ry="11" fill="#FFF4DC"/>
      <circle cx="31" cy="36" r="8.5" fill="#FFFFFF" stroke="#6E4B2E" stroke-width="2.2"/>
      <circle cx="49" cy="36" r="8.5" fill="#FFFFFF" stroke="#6E4B2E" stroke-width="2.2"/>
      <circle cx="31" cy="36" r="3.8" fill="#2B3044"/><circle cx="49" cy="36" r="3.8" fill="#2B3044"/>
      <circle cx="30" cy="34.5" r="1.3" fill="#FFFFFF"/><circle cx="48" cy="34.5" r="1.3" fill="#FFFFFF"/>
      <path d="M36 42H44L40 49Z" fill="#FF9F1C" stroke="#C96D00" stroke-width="1.8" stroke-linejoin="round"/>
    </svg>`,
    h4: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <rect width="80" height="80" rx="18" fill="#E8F4FF"/>
      <ellipse cx="18" cy="40" rx="12" ry="18" fill="#93B7D8" stroke="#537696" stroke-width="2.4"/>
      <ellipse cx="62" cy="40" rx="12" ry="18" fill="#93B7D8" stroke="#537696" stroke-width="2.4"/>
      <ellipse cx="18" cy="42" rx="7" ry="12" fill="#FFCAD4"/>
      <ellipse cx="62" cy="42" rx="7" ry="12" fill="#FFCAD4"/>
      <circle cx="40" cy="38" r="19" fill="#A6C8E6" stroke="#537696" stroke-width="2.6"/>
      <path d="M36 45C36 58 43 65 50 61" stroke="#A6C8E6" stroke-width="9" stroke-linecap="round"/>
      <path d="M36 45C36 58 43 65 50 61" stroke="#537696" stroke-width="2.4" stroke-linecap="round" fill="none"/>
      <circle cx="32" cy="35" r="3" fill="#2B3044"/><circle cx="48" cy="35" r="3" fill="#2B3044"/>
      <circle cx="31" cy="34" r="1.1" fill="#FFFFFF"/><circle cx="47" cy="34" r="1.1" fill="#FFFFFF"/>
    </svg>`,
    h5: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <rect width="80" height="80" rx="18" fill="#E6FAFF"/>
      <ellipse cx="40" cy="44" rx="20" ry="25" fill="#2F3B52" stroke="#1E2738" stroke-width="2.4"/>
      <ellipse cx="40" cy="49" rx="13" ry="18" fill="#FFFFFF"/>
      <circle cx="33" cy="34" r="3" fill="#2B3044"/><circle cx="47" cy="34" r="3" fill="#2B3044"/>
      <circle cx="32" cy="33" r="1" fill="#FFFFFF"/><circle cx="46" cy="33" r="1" fill="#FFFFFF"/>
      <path d="M35 39H45L40 46Z" fill="#FF9F1C"/>
      <ellipse cx="32" cy="68" rx="6" ry="3.2" fill="#FF9F1C"/><ellipse cx="48" cy="68" rx="6" ry="3.2" fill="#FF9F1C"/>
    </svg>`,
    h6: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <rect width="80" height="80" rx="18" fill="#E9FCEB"/>
      <circle cx="27" cy="24" r="9" fill="#52D17A" stroke="#238C47" stroke-width="2.4"/>
      <circle cx="53" cy="24" r="9" fill="#52D17A" stroke="#238C47" stroke-width="2.4"/>
      <circle cx="27" cy="24" r="5" fill="#FFFFFF"/><circle cx="53" cy="24" r="5" fill="#FFFFFF"/>
      <circle cx="27" cy="24" r="2.6" fill="#2B3044"/><circle cx="53" cy="24" r="2.6" fill="#2B3044"/>
      <ellipse cx="40" cy="45" rx="24" ry="18" fill="#52D17A" stroke="#238C47" stroke-width="2.6"/>
      <ellipse cx="40" cy="52" rx="15" ry="9" fill="#C9F7D5"/>
      <circle cx="24" cy="46" r="3.5" fill="#FF9EB5" opacity="0.65"/><circle cx="56" cy="46" r="3.5" fill="#FF9EB5" opacity="0.65"/>
      <path d="M30 46Q40 55 50 46" stroke="#238C47" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`,
    h7: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <rect width="80" height="80" rx="18" fill="#FFF7DF"/>
      <path d="M32 14V25M48 14V25" stroke="#B56C1D" stroke-width="3.2" stroke-linecap="round"/>
      <circle cx="32" cy="13" r="3.5" fill="#B56C1D"/><circle cx="48" cy="13" r="3.5" fill="#B56C1D"/>
      <ellipse cx="22" cy="27" rx="7" ry="4" transform="rotate(-20 22 27)" fill="#FFD166" stroke="#B56C1D" stroke-width="2"/>
      <ellipse cx="58" cy="27" rx="7" ry="4" transform="rotate(20 58 27)" fill="#FFD166" stroke="#B56C1D" stroke-width="2"/>
      <rect x="24" y="22" width="32" height="44" rx="16" fill="#FFD166" stroke="#B56C1D" stroke-width="2.6"/>
      <circle cx="31" cy="30" r="3.5" fill="#D98324" opacity="0.55"/><circle cx="49" cy="32" r="3" fill="#D98324" opacity="0.55"/>
      <circle cx="33" cy="38" r="3" fill="#2B3044"/><circle cx="47" cy="38" r="3" fill="#2B3044"/>
      <ellipse cx="40" cy="52" rx="13" ry="9" fill="#FFECC2"/>
      <path d="M36 55Q40 61 44 55Z" fill="#8E44AD"/>
      <path d="M34 52Q40 57 46 52" stroke="#2B3044" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,
    h8: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <rect width="80" height="80" rx="18" fill="#FFF0FA"/>
      <ellipse cx="24" cy="34" rx="14" ry="13" fill="#FF79B0" stroke="#C73873" stroke-width="2.4"/>
      <ellipse cx="56" cy="34" rx="14" ry="13" fill="#FF79B0" stroke="#C73873" stroke-width="2.4"/>
      <ellipse cx="26" cy="52" rx="11" ry="10" fill="#FFD166" stroke="#D18F00" stroke-width="2.4"/>
      <ellipse cx="54" cy="52" rx="11" ry="10" fill="#FFD166" stroke="#D18F00" stroke-width="2.4"/>
      <circle cx="24" cy="34" r="4.5" fill="#FFF5C0"/><circle cx="56" cy="34" r="4.5" fill="#FFF5C0"/>
      <rect x="36" y="24" width="8" height="36" rx="4" fill="#4A3F5C"/>
      <path d="M38 25C35 17 31 15 29 16M42 25C45 17 49 15 51 16" stroke="#4A3F5C" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,
    d1: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <rect width="80" height="80" rx="18" fill="#E8FAF0"/>
      <rect x="34" y="46" width="12" height="22" rx="4" fill="#A66B43" stroke="#6E4428" stroke-width="2.4"/>
      <circle cx="28" cy="38" r="14" fill="#3CC977"/><circle cx="52" cy="38" r="14" fill="#2EB86A"/>
      <circle cx="40" cy="26" r="16" fill="#52DB88" stroke="#239652" stroke-width="2.4"/>
      <circle cx="34" cy="27" r="2.2" fill="#2B3044"/><circle cx="46" cy="27" r="2.2" fill="#2B3044"/>
      <path d="M36 33Q40 36 44 33" stroke="#2B3044" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
    d3: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <rect width="80" height="80" rx="18" fill="#E8F6FF"/>
      <g stroke="#3D9BFF" stroke-width="4" stroke-linecap="round">
        <line x1="40" y1="14" x2="40" y2="66"/>
        <line x1="17" y1="27" x2="63" y2="53"/>
        <line x1="63" y1="27" x2="17" y2="53"/>
        <path d="M34 20L40 25L46 20M34 60L40 55L46 60"/>
        <path d="M21 34L27 33L24 27M59 46L53 47L56 53"/>
        <path d="M56 27L53 33L59 34M24 53L27 47L21 46"/>
      </g>
      <circle cx="40" cy="40" r="6" fill="#FFFFFF" stroke="#3D9BFF" stroke-width="3"/>
    </svg>`,

    /* Meyveler & Sağlık (10) */
    m1: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <rect width="80" height="80" rx="18" fill="#FFF0F2"/>
      <path d="M40 22V14" stroke="#7A4B2A" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M41 18C47 11 55 13 56 18C51 22 45 22 41 18Z" fill="#2EC982" stroke="#1C915B" stroke-width="2"/>
      <path d="M40 24C27 21 17 31 18 45C19 59 30 67 40 64C50 67 61 59 62 45C63 31 53 21 40 24Z" fill="#FF595E" stroke="#C92A33" stroke-width="2.6"/>
      <circle cx="29" cy="36" r="4" fill="#FFFFFF" opacity="0.4"/>
      <circle cx="33" cy="44" r="2.6" fill="#2B3044"/><circle cx="47" cy="44" r="2.6" fill="#2B3044"/>
      <path d="M35 51Q40 55 45 51" stroke="#2B3044" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,
    m2: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <rect width="80" height="80" rx="18" fill="#FFEBF0"/>
      <path d="M26 24C34 15 46 15 54 24L45 26L40 21L35 26Z" fill="#2EC982" stroke="#1C915B" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M22 31C22 22 58 22 58 31C58 49 46 66 40 66C34 66 22 49 22 31Z" fill="#FF4D6D" stroke="#C42544" stroke-width="2.6"/>
      <g fill="#FFE066">
        <circle cx="31" cy="36" r="2"/><circle cx="40" cy="33" r="2"/><circle cx="49" cy="36" r="2"/>
        <circle cx="33" cy="47" r="2"/><circle cx="47" cy="47" r="2"/><circle cx="40" cy="56" r="2"/>
      </g>
    </svg>`,
    m3: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <rect width="80" height="80" rx="18" fill="#FFF4E0"/>
      <path d="M40 18C47 11 55 13 56 18C50 22 44 21 40 18Z" fill="#2EC982"/>
      <circle cx="40" cy="44" r="23" fill="#FF9F1C" stroke="#D17400" stroke-width="2.6"/>
      <circle cx="29" cy="34" r="4.5" fill="#FFE099" opacity="0.65"/>
      <circle cx="33" cy="43" r="2.8" fill="#2B3044"/><circle cx="47" cy="43" r="2.8" fill="#2B3044"/>
      <path d="M35 51Q40 56 45 51" stroke="#2B3044" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`,
    m4: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <rect width="80" height="80" rx="18" fill="#EAFBF0"/>
      <path d="M12 36A28 28 0 0 0 68 36Z" fill="#2EC982" stroke="#198F58" stroke-width="2.6"/>
      <path d="M17 36A23 23 0 0 0 63 36Z" fill="#FFFFFF"/>
      <path d="M20 36A20 20 0 0 0 60 36Z" fill="#FF595E"/>
      <circle cx="31" cy="43" r="2.3" fill="#2B3044"/><circle cx="40" cy="47" r="2.3" fill="#2B3044"/><circle cx="49" cy="43" r="2.3" fill="#2B3044"/>
    </svg>`,
    m5: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <rect width="80" height="80" rx="18" fill="#FFFBE0"/>
      <path d="M20 52C32 62 56 54 62 24C58 20 54 20 52 24C48 41 33 49 22 45C18 44 17 49 20 52Z" fill="#FFD93D" stroke="#C99700" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M59 18L63 23" stroke="#7A4B2A" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,
    m6: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <rect width="80" height="80" rx="18" fill="#FFF3E5"/>
      <path d="M40 24C34 14 29 15 32 23M40 24C40 12 45 12 43 23M40 24C48 15 52 18 46 25" stroke="#2EC982" stroke-width="4" stroke-linecap="round"/>
      <path d="M27 28C27 22 53 22 53 28L43 65C41.5 68 38.5 68 37 65L27 28Z" fill="#FF7B29" stroke="#C95200" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M33 36H42M36 46H44" stroke="#FFD1A8" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
    d2: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <rect width="80" height="80" rx="18" fill="#E6F6FF"/>
      <path d="M40 14C40 14 19 37 19 49C19 60.5 28.5 68 40 68C51.5 68 61 60.5 61 49C61 37 40 14 40 14Z" fill="#4DB8FF" stroke="#1E7FC7" stroke-width="2.6"/>
      <circle cx="31" cy="46" r="4" fill="#FFFFFF" opacity="0.5"/>
      <circle cx="34" cy="51" r="2.6" fill="#2B3044"/><circle cx="46" cy="51" r="2.6" fill="#2B3044"/>
      <path d="M36 57Q40 61 44 57" stroke="#2B3044" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,
    d4: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <rect width="80" height="80" rx="18" fill="#EAF4FF"/>
      <path d="M24 56H57C64 56 68 51 68 45C68 39 63 35 57 35C56 26 48 20 39 20C30 20 23 27 22 36C16 37 12 41 12 47C12 52 17 56 24 56Z" fill="#FFFFFF" stroke="#69A7E8" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="33" cy="43" r="2.6" fill="#2B3044"/><circle cx="47" cy="43" r="2.6" fill="#2B3044"/>
      <path d="M36 49Q40 53 44 49" stroke="#2B3044" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,
    v1: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <rect width="80" height="80" rx="18" fill="#FFEBF0"/>
      <path d="M40 64C40 64 16 49 16 33C16 24 23 18 31 18C35.5 18 38.5 20.5 40 24C41.5 20.5 44.5 18 49 18C57 18 64 24 64 33C64 49 40 64 40 64Z" fill="#FF5C77" stroke="#C92A47" stroke-width="2.6" stroke-linejoin="round"/>
      <circle cx="33" cy="37" r="2.6" fill="#2B3044"/><circle cx="47" cy="37" r="2.6" fill="#2B3044"/>
      <path d="M36 44Q40 48 44 44" stroke="#2B3044" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,
    v3: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <rect width="80" height="80" rx="18" fill="#FFF8DC"/>
      <circle cx="40" cy="40" r="24" fill="#FFD133" stroke="#D49200" stroke-width="2.6"/>
      <circle cx="31" cy="36" r="3.2" fill="#2B3044"/><circle cx="49" cy="36" r="3.2" fill="#2B3044"/>
      <circle cx="24" cy="44" r="4" fill="#FF8FA3" opacity="0.65"/><circle cx="56" cy="44" r="4" fill="#FF8FA3" opacity="0.65"/>
      <path d="M29 46Q40 57 51 46" stroke="#2B3044" stroke-width="3" stroke-linecap="round"/>
    </svg>`,

    /* Uzay & Türkiye (10) */
    u1: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <rect width="80" height="80" rx="18" fill="#FFF7D6"/>
      <g stroke="#FF9F1C" stroke-width="4" stroke-linecap="round">
        <line x1="40" y1="8" x2="40" y2="16"/><line x1="40" y1="64" x2="40" y2="72"/>
        <line x1="8" y1="40" x2="16" y2="40"/><line x1="64" y1="40" x2="72" y2="40"/>
        <line x1="17" y1="17" x2="23" y2="23"/><line x1="57" y1="57" x2="63" y2="63"/>
        <line x1="63" y1="17" x2="57" y2="23"/><line x1="23" y1="57" x2="17" y2="63"/>
      </g>
      <circle cx="40" cy="40" r="18" fill="#FFC933" stroke="#E08B00" stroke-width="2.6"/>
      <circle cx="34" cy="38" r="2.6" fill="#2B3044"/><circle cx="46" cy="38" r="2.6" fill="#2B3044"/>
      <path d="M35 45Q40 49 45 45" stroke="#2B3044" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,
    u2: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <rect width="80" height="80" rx="18" fill="#E8F4FF"/>
      <circle cx="40" cy="40" r="24" fill="#3FA9F5" stroke="#1E74B8" stroke-width="2.6"/>
      <path d="M24 30C30 25 38 26 36 35C34 42 25 43 22 38Z" fill="#4CD47B"/>
      <path d="M46 24C54 25 60 32 56 41C51 46 44 42 45 34Z" fill="#4CD47B"/>
      <path d="M34 50C40 48 48 52 46 59C41 62 34 60 33 55Z" fill="#4CD47B"/>
    </svg>`,
    u3: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <rect width="80" height="80" rx="18" fill="#EAE6FF"/>
      <path d="M47 16C33 17 22 28 22 42C22 55 33 65 46 65C52 65 57 62 61 58C50 58 41 49 41 38C41 29 46 21 53 17C51 16.3 49 16 47 16Z" fill="#FFE066" stroke="#D9A300" stroke-width="2.6" stroke-linejoin="round"/>
      <circle cx="57" cy="27" r="3" fill="#FFC933"/><circle cx="62" cy="38" r="2" fill="#FFC933"/>
    </svg>`,
    u4: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <rect width="80" height="80" rx="18" fill="#ECF7FF"/>
      <path d="M14 54A26 26 0 0 1 66 54" stroke="#FF595E" stroke-width="5" fill="none"/>
      <path d="M19 54A21 21 0 0 1 61 54" stroke="#FFCA3A" stroke-width="5" fill="none"/>
      <path d="M24 54A16 16 0 0 1 56 54" stroke="#52D17A" stroke-width="5" fill="none"/>
      <path d="M29 54A11 11 0 0 1 51 54" stroke="#3D9BFF" stroke-width="5" fill="none"/>
      <circle cx="18" cy="56" r="8" fill="#FFFFFF"/><circle cx="62" cy="56" r="8" fill="#FFFFFF"/>
    </svg>`,
    u5: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <rect width="80" height="80" rx="18" fill="#FFF0EB"/>
      <circle cx="40" cy="40" r="23" fill="#E86A4A" stroke="#B54126" stroke-width="2.6"/>
      <circle cx="31" cy="31" r="5" fill="#C94F32" opacity="0.6"/>
      <circle cx="51" cy="46" r="6" fill="#C94F32" opacity="0.55"/>
      <circle cx="46" cy="27" r="3" fill="#FF9E80" opacity="0.7"/>
    </svg>`,
    v2: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <rect width="80" height="80" rx="18" fill="#F2ECFF"/>
      <g stroke="#7B61FF" stroke-width="3.2" stroke-linecap="round" fill="none">
        <path d="M22 44C22 29 30 20 40 20C50 20 58 29 58 44"/>
        <path d="M28 52C28 35 33 27 40 27C47 27 52 35 52 52"/>
        <path d="M34 58C34 40 36 34 40 34C44 34 46 40 46 58"/>
        <path d="M40 42V60"/>
      </g>
    </svg>`,
    t1: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <rect width="80" height="80" rx="18" fill="#FFEBEB"/>
      <circle cx="40" cy="40" r="24" fill="#E63946"/>
      <circle cx="35" cy="40" r="11.5" fill="#FFFFFF"/>
      <circle cx="38.2" cy="40" r="9.2" fill="#E63946"/>
      <path d="M49 34L51 38.5L56 39L52.2 42.2L53.4 47L49 44.4L44.6 47L45.8 42.2L42 39L47 38.5Z" fill="#FFFFFF"/>
    </svg>`,
    t2: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <rect width="80" height="80" rx="18" fill="#E6F8FF"/>
      <path d="M12 46L28 24L44 46Z" fill="#88B0D3"/><path d="M34 46L52 20L68 46Z" fill="#6B98C4"/>
      <rect x="10" y="45" width="60" height="23" rx="10" fill="#2EC4B6"/>
      <path d="M18 54Q26 50 34 54T50 54T64 54" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" fill="none"/>
    </svg>`,
    t3: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <rect width="80" height="80" rx="18" fill="#EDF4FF"/>
      <path d="M12 62L40 16L68 62Z" fill="#6F8FAF" stroke="#445F7D" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M31 31L40 16L49 31L44 35L40 31L36 35Z" fill="#FFFFFF"/>
    </svg>`,
    t4: `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <rect width="80" height="80" rx="18" fill="#FFF3E8"/>
      <rect x="10" y="54" width="60" height="14" rx="6" fill="#3FA9F5"/>
      <path d="M12 52C26 30 54 30 68 52" stroke="#E63946" stroke-width="3.2" fill="none"/>
      <rect x="23" y="24" width="5" height="30" rx="2" fill="#D94848"/>
      <rect x="52" y="24" width="5" height="30" rx="2" fill="#D94848"/>
      <line x1="12" y1="48" x2="68" y2="48" stroke="#2B3044" stroke-width="3"/>
    </svg>`
  };

  /* 4 Bilgi Teması (Her kart gerçek bir Halp sesli bilgi/mitoloji klibine bağlı!) */
  function bilgiBul(id) {
    const liste = window.CocukBilgi && Array.isArray(window.CocukBilgi.BILGILER)
      ? window.CocukBilgi.BILGILER
      : [];
    return liste.find((b) => b.id === id) || null;
  }

  function bilgiKartYap(id, ad) {
    const b = bilgiBul(id);
    return {
      id,
      ad,
      baslik: b ? b.baslik : ad,
      metin: b ? b.metin : `${ad} harika bir keşif!`,
      klipId: `bilgi_${id}`,
      svg: KART_SVG[id] || KART_SVG.h1
    };
  }

  function mitolojiKartlariGetir() {
    const kListe = window.CocukOdul && Array.isArray(window.CocukOdul.KARTLAR)
      ? window.CocukOdul.KARTLAR
      : [];
    return kListe.map((k) => ({
      id: k.id,
      ad: k.ad,
      baslik: `${k.ad} — ${k.altBaslik}`,
      metin: k.hikaye,
      klipId: `kart_${k.id}`,
      svg: k.svg
    }));
  }

  function temalariOlustur() {
    const mitolojiKartlar = mitolojiKartlariGetir();
    return {
      hayvanlar: {
        id: 'hayvanlar',
        ad: 'Hayvanlar',
        ikon: KART_SVG.h1,
        kartlar: [
          bilgiKartYap('h1', 'Ahtapot'),
          bilgiKartYap('h2', 'Arı'),
          bilgiKartYap('h3', 'Baykuş'),
          bilgiKartYap('h4', 'Fil'),
          bilgiKartYap('h5', 'Penguen'),
          bilgiKartYap('h6', 'Kurbağa'),
          bilgiKartYap('h7', 'Zürafa'),
          bilgiKartYap('h8', 'Kelebek'),
          bilgiKartYap('d1', 'Ağaç'),
          bilgiKartYap('d3', 'Kar Tanesi')
        ]
      },
      meyveler: {
        id: 'meyveler',
        ad: 'Meyveler',
        ikon: KART_SVG.m1,
        kartlar: [
          bilgiKartYap('m1', 'Elma'),
          bilgiKartYap('m2', 'Çilek'),
          bilgiKartYap('m3', 'Portakal'),
          bilgiKartYap('m4', 'Karpuz'),
          bilgiKartYap('m5', 'Muz'),
          bilgiKartYap('m6', 'Havuç'),
          bilgiKartYap('d2', 'Su Damlası'),
          bilgiKartYap('d4', 'Bulut'),
          bilgiKartYap('v1', 'Kalp'),
          bilgiKartYap('v3', 'Gülümse')
        ]
      },
      uzay: {
        id: 'uzay',
        ad: 'Uzay',
        ikon: KART_SVG.u1,
        kartlar: [
          bilgiKartYap('u1', 'Güneş'),
          bilgiKartYap('u2', 'Dünya'),
          bilgiKartYap('u3', 'Ay'),
          bilgiKartYap('u4', 'Gökkuşağı'),
          bilgiKartYap('u5', 'Mars'),
          bilgiKartYap('v2', 'Parmak İzi'),
          bilgiKartYap('t1', 'Ankara'),
          bilgiKartYap('t2', 'Van Gölü'),
          bilgiKartYap('t3', 'Ağrı Dağı'),
          bilgiKartYap('t4', 'İstanbul')
        ]
      },
      mitoloji: {
        id: 'mitoloji',
        ad: 'Mitoloji',
        ikon: mitolojiKartlar[0] ? mitolojiKartlar[0].svg : KART_SVG.u1,
        kartlar: mitolojiKartlar.length >= 10 ? mitolojiKartlar : [
          bilgiKartYap('h1', 'Ahtapot'),
          bilgiKartYap('h2', 'Arı'),
          bilgiKartYap('h3', 'Baykuş'),
          bilgiKartYap('h4', 'Fil'),
          bilgiKartYap('h5', 'Penguen'),
          bilgiKartYap('h6', 'Kurbağa'),
          bilgiKartYap('h7', 'Zürafa'),
          bilgiKartYap('h8', 'Kelebek'),
          bilgiKartYap('u1', 'Güneş'),
          bilgiKartYap('u4', 'Gökkuşağı')
        ]
      }
    };
  }

  const TEMALAR = temalariOlustur();

  /* ========================================================================
     3. Yardımcı Fonksiyonlar ve İlerleme Yönetimi
     ======================================================================== */
  function karistir(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function sureFormatla(sn) {
    const s = Math.max(0, Math.floor(sn));
    const dk = Math.floor(s / 60);
    const kal = s % 60;
    return `${String(dk).padStart(2, '0')}:${String(kal).padStart(2, '0')}`;
  }

  function yildizSvg(dolu, ekstraSinif) {
    return `<svg class="${ekstraSinif || ''}" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 3L19.8 11.1L28.7 12.2L22.1 18.4L23.8 27.2L16 22.8L8.2 27.2L9.9 18.4L3.3 12.2L12.2 11.1L16 3Z"
        fill="${dolu ? '#FFC933' : '#E6E0D4'}"
        stroke="${dolu ? '#D69B00' : '#C8C0B0'}"
        stroke-width="2" stroke-linejoin="round"/>
    </svg>`;
  }

  function kilitSvg() {
    return `<svg class="saga-dugum-kilit" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="5" y="10" width="14" height="10" rx="3" fill="#B5B0A4"/>
      <path d="M8 10V7.5A4 4 0 0 1 16 7.5V10" stroke="#8E897D" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="12" cy="15" r="1.6" fill="#FFFFFF"/>
    </svg>`;
  }

  function kartArkaSvg() {
    return `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M24 6L28.6 16.2L39.6 17.5L31.4 25L33.6 35.8L24 30.4L14.4 35.8L16.6 25L8.4 17.5L19.4 16.2L24 6Z" fill="#FFD95E" stroke="#FFFFFF" stroke-width="2.4" stroke-linejoin="round"/>
      <circle cx="24" cy="22" r="3" fill="#FFF8DC"/>
    </svg>`;
  }

  function okuIlerleme() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (!raw) return { enYuksekAcik: 1, yildizlar: {} };
      const parsed = JSON.parse(raw);
      return {
        enYuksekAcik: Math.max(1, Math.min(BOLUMLER.length, Number(parsed.enYuksekAcik) || 1)),
        yildizlar: parsed.yildizlar && typeof parsed.yildizlar === 'object' ? parsed.yildizlar : {}
      };
    } catch (_) {
      return { enYuksekAcik: 1, yildizlar: {} };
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
      if (t && TEMALAR[t]) return t;
    } catch (_) {}
    return 'hayvanlar';
  }

  function yazTema(id) {
    try {
      localStorage.setItem(TEMA_KEY, id);
    } catch (_) {}
  }

  function oyuncuAd() {
    return window.CocukOyuncu ? window.CocukOyuncu.hitap() : 'Kahraman';
  }

  function sesIkonu(acik) {
    if (acik) {
      return `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M6 12.5H11.5L18.5 7V25L11.5 19.5H6C5.2 19.5 4.5 18.8 4.5 18V14C4.5 13.2 5.2 12.5 6 12.5Z" fill="#2EC4B6" stroke="#2B3044" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M22.5 11.5C24.5 13.5 24.5 18.5 22.5 20.5" stroke="#2B3044" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M26 8.5C29.3 12.2 29.3 19.8 26 23.5" stroke="#FF9F1C" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M6 12.5H11.5L18.5 7V25L11.5 19.5H6C5.2 19.5 4.5 18.8 4.5 18V14C4.5 13.2 5.2 12.5 6 12.5Z" fill="#D8D2C5" stroke="#2B3044" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M22 12L28 20M28 12L22 20" stroke="#FF6B6B" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`;
  }

  /* ========================================================================
     4. Uygulama Durumu ve DOM Referansları
     ======================================================================== */
  let ilerleme = okuIlerleme();
  let seciliTemaId = okuTema();
  let seciliDunyaId = DUNYALAR[0].id;
  let aktifBolum = BOLUMLER[0];

  let kartlar = [];
  let acikIndeksler = [];
  let eslesenCift = 0;
  let hamleSayisi = 0;
  let seriSayisi = 0;
  let kilitli = false;
  let bitti = false;
  let gozAtKullandi = false;
  let gecenSaniye = 0;
  let zamanlayiciId = null;
  let bakisTimerId = null;
  let uyusmaTimerId = null;
  let ipucuTimerId = null;
  let sonKlipId = null;
  let ogrenilenKartlar = [];
  let zaferKlipId = null;

  const $ = (id) => document.getElementById(id);
  const ekranHarita = $('ekran-harita');
  const ekranOyun = $('ekran-oyun');
  const isimInput = $('hafiza-isim-input');
  const haritaSelam = $('harita-selam');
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
  const sureMetin = $('sure-metin');
  const canliYildizlar = $('canli-yildizlar');
  const geriBildirimBalon = $('geri-bildirim-balon');
  const balonMaskot = $('balon-maskot');
  const geriBildirimBaslik = $('geri-bildirim-baslik');
  const geriBildirimMetin = $('geri-bildirim-metin');
  const btnBilgiTekrar = $('btn-bilgi-tekrar');
  const eslesmeMetin = $('eslesme-metin');
  const seriRozet = $('seri-rozet');
  const bakisCubukSarici = $('bakis-cubuk-sarici');
  const bakisCubuk = $('bakis-cubuk');
  const hedefBilgi = $('hedef-bilgi');
  const tahtaEl = $('hafiza-tahta');
  const btnIpucu = $('btn-ipucu');
  const btnGozAt = $('btn-goz-at');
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
  const btnTamEkran = $('btn-tam-ekran');

  /* ========================================================================
     5. Halp İfade ve Geri Bildirim Yardımcıları
     ======================================================================== */
  function halpMaskotGuncelle(ifade) {
    if (!balonMaskot) return;
    if (window.CocukHalp) {
      balonMaskot.innerHTML = window.CocukHalp.yuzSvg(ifade || 'mutlu');
    }
  }

  function balonGoster(metin, secenekler) {
    const opts = secenekler || {};
    halpMaskotGuncelle(opts.ifade || 'mutlu');
    if (opts.baslik) {
      geriBildirimBaslik.textContent = opts.baslik;
      geriBildirimBaslik.classList.remove('gizli');
    } else {
      geriBildirimBaslik.classList.add('gizli');
    }
    geriBildirimMetin.textContent = metin;
    geriBildirimBalon.classList.toggle('bilgi-aktif', Boolean(opts.bilgiKart));

    sonKlipId = opts.klipId || null;
    btnBilgiTekrar.classList.toggle('gizli', !sonKlipId);

    geriBildirimBalon.classList.remove('balon-zipla');
    void geriBildirimBalon.offsetWidth;
    geriBildirimBalon.classList.add('balon-zipla');

    if (opts.klipId && window.CocukSes) {
      window.CocukSes.halpKonus(opts.klipId);
    }
  }

  function tumZamanlayicilariTemizle() {
    if (zamanlayiciId) {
      clearInterval(zamanlayiciId);
      zamanlayiciId = null;
    }
    if (bakisTimerId) {
      clearTimeout(bakisTimerId);
      bakisTimerId = null;
    }
    if (uyusmaTimerId) {
      clearTimeout(uyusmaTimerId);
      uyusmaTimerId = null;
    }
    if (ipucuTimerId) {
      clearTimeout(ipucuTimerId);
      ipucuTimerId = null;
    }
  }

  /* ========================================================================
     6. Ekran 1: Kurulum ve 60 Bölümlü Macera Haritası
     ======================================================================== */
  function yildizRozetGuncelle() {
    const bakiye = window.CocukYildiz ? window.CocukYildiz.bakiye() : 0;
    document.querySelectorAll('[data-yildiz-sayi]').forEach((el) => {
      el.textContent = String(bakiye);
    });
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

  const DUNYA_ACMA_HEDEF = 5;

  function bolumYildizi(bolumNo) {
    return Number(ilerleme.yildizlar[bolumNo]) || 0;
  }

  function dunyaYildizSay(dunya) {
    let toplam = 0;
    for (let no = dunya.ilkBolum; no <= dunya.sonBolum; no++) {
      toplam += bolumYildizi(no);
    }
    return toplam;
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

  function temaSeciciCiz() {
    temaSecici.innerHTML = '';
    Object.values(TEMALAR).forEach((tema) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tema-btn' + (tema.id === seciliTemaId ? ' aktif' : '');
      btn.innerHTML = `${tema.ikon}<span class="tema-btn-etiket">${tema.ad}</span>`;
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
      const yildiz = dunyaYildizSay(dunya);
      btn.innerHTML = `
        <span class="dunya-btn-boyut">${dunya.boyutEtiket}</span>
        <span class="dunya-btn-ad">${dunya.kisaAd}</span>
        <span class="dunya-btn-yildiz">${acik ? `★ ${yildiz}/60` : `🔒 ${oncekiSay}/${DUNYA_ACMA_HEDEF}`}</span>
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
    setTimeout(() => {
      haritaUyari.classList.add('gizli');
    }, 3400);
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
      haritaDunyaAlt.textContent = `Bölüm ${dunya.ilkBolum}–${dunya.sonBolum} • Kartları eşleştir, Halp'ten bilgi öğren!`;
    }
    haritaDunyaYildiz.textContent = `★ ${dunyaYildizSay(dunya)} / 60`;

    // S-yolu SVG çizgisi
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
    sagaYolSvg.innerHTML = `
      <path d="${dPath}" stroke="#FFFFFF" stroke-width="20" stroke-linecap="round" fill="none" opacity="0.72"/>
      <path d="${dPath}" stroke="#C9B8FF" stroke-width="10" stroke-dasharray="12 12" stroke-linecap="round" fill="none"/>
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
      btn.setAttribute('aria-label', acik ? `Bölüm ${no} (${bolum.cift} çift)` : `Bölüm ${no} kilitli`);

      if (acik) {
        btn.innerHTML = `
          <span class="saga-dugum-no">${no}</span>
          <span class="saga-dugum-etiket">${bolum.cift} çift</span>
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
      setTimeout(() => {
        const hedefTop = Math.max(0, siradakiEl.offsetTop - 220);
        sagaYolKaydir.scrollTo({ top: hedefTop, behavior: 'smooth' });
      }, 60);
    }
  }

  function haritayiGoster() {
    tumZamanlayicilariTemizle();
    if (window.CocukSes) window.CocukSes.sustur();
    zaferKatman.classList.add('gizli');
    ekranOyun.classList.add('gizli');
    ekranHarita.classList.remove('gizli');
    if (aktifBolum && dunyaAcikMi(aktifBolum.dunyaId)) {
      seciliDunyaId = aktifBolum.dunyaId;
    } else {
      seciliDunyaId = enSonAcikDunyaId();
    }
    siradakiButonGuncelle();
    dunyaSeciciCiz();
    haritaCiz();
  }

  /* ========================================================================
     7. Ekran 2: Hafıza ve Bilgi Oyun Mantığı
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

  function zamanlayiciBaslat() {
    if (zamanlayiciId) clearInterval(zamanlayiciId);
    zamanlayiciId = setInterval(() => {
      if (bitti) return;
      gecenSaniye += 1;
      sureMetin.textContent = sureFormatla(gecenSaniye);
      canliYildizGuncelle();
    }, 1000);
  }

  function eslesmeGuncelle() {
    eslesmeMetin.textContent = `${eslesenCift} / ${aktifBolum.cift} Çift`;
    if (seriSayisi >= 2) {
      seriRozet.textContent = `🔥 ${seriSayisi}x Seri!`;
      seriRozet.classList.remove('gizli');
    } else {
      seriRozet.classList.add('gizli');
    }
  }

  function tahtayiCiz() {
    tahtaEl.className = `hafiza-tahta ${aktifBolum.grid}`;
    tahtaEl.innerHTML = '';

    kartlar.forEach((kart, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hafiza-kart acik';
      btn.dataset.idx = String(idx);
      btn.setAttribute('aria-label', 'Hafıza kartı');
      btn.innerHTML = `
        <div class="hafiza-kart-ic">
          <div class="kart-yuz kart-arka">${kartArkaSvg()}</div>
          <div class="kart-yuz kart-on">
            <span class="kart-onay-rozet" aria-hidden="true">✓</span>
            <div class="kart-on-gorsel">${kart.svg}</div>
            <span class="kart-on-ad">${kart.ad}</span>
          </div>
        </div>
      `;
      btn.addEventListener('click', () => kartaTiklandi(idx));
      tahtaEl.appendChild(btn);
    });
  }

  function bolumBaslat(bolumNo) {
    tumZamanlayicilariTemizle();
    if (window.CocukSes) window.CocukSes.sustur();

    aktifBolum = BOLUMLER[Math.max(0, Math.min(BOLUMLER.length - 1, bolumNo - 1))];
    const tema = TEMALAR[seciliTemaId] || TEMALAR.hayvanlar;

    // Bölüm için rastgele benzersiz bilgi kartları seç, her birinden 2'şer adet oluştur ve karıştır
    const havuz = karistir(tema.kartlar).slice(0, aktifBolum.cift);
    const deste = [];
    havuz.forEach((k) => {
      deste.push({ ...k, eslesti: false });
      deste.push({ ...k, eslesti: false });
    });
    kartlar = karistir(deste);

    acikIndeksler = [];
    eslesenCift = 0;
    hamleSayisi = 0;
    seriSayisi = 0;
    kilitli = true; // İlk bakış sırasında kilitli
    bitti = false;
    gozAtKullandi = false;
    gecenSaniye = 0;
    ogrenilenKartlar = [];

    zaferKatman.classList.add('gizli');
    ekranHarita.classList.add('gizli');
    ekranOyun.classList.remove('gizli');

    oyunBolumRozet.innerHTML = `Bölüm ${aktifBolum.no}<span class="bolum-cift"> • ${aktifBolum.cift} Çift</span>`;
    sureMetin.textContent = '00:00';
    hedefBilgi.textContent = `★★★ ≤ ${sureFormatla(aktifBolum.hedef3)} • ★★ ≤ ${sureFormatla(aktifBolum.hedef2)}`;
    btnGozAt.disabled = false;
    canliYildizGuncelle();
    eslesmeGuncelle();
    tahtayiCiz();

    balonGoster(`${oyuncuAd()}, kartların yerini aklında tut! Başlıyoruz!`, {
      ifade: 'merakli',
      klipId: 'basla'
    });

    // İlk bakış animasyon çubuğu
    bakisCubukSarici.classList.remove('gizli');
    bakisCubuk.style.transition = 'none';
    bakisCubuk.style.transform = 'scaleX(1)';
    void bakisCubuk.offsetWidth;
    bakisCubuk.style.transition = `transform ${aktifBolum.bakisMs}ms linear`;
    bakisCubuk.style.transform = 'scaleX(0)';

    bakisTimerId = setTimeout(() => {
      tahtaEl.querySelectorAll('.hafiza-kart').forEach((el) => {
        el.classList.remove('acik');
      });
      bakisCubukSarici.classList.add('gizli');
      kilitli = false;
      balonGoster(`Hadi ${oyuncuAd()}, eşleşen iki kartı bul ve Halp'ten bilgi öğren!`, {
        ifade: 'mutlu'
      });
      zamanlayiciBaslat();
    }, aktifBolum.bakisMs);
  }

  function kartaTiklandi(idx) {
    if (kilitli || bitti) return;
    const kart = kartlar[idx];
    if (!kart || kart.eslesti) return;
    if (acikIndeksler.includes(idx)) return;

    const kartEl = tahtaEl.children[idx];
    if (!kartEl) return;

    if (window.CocukSes) window.CocukSes.tikla();
    kartEl.classList.add('acik');
    kartEl.classList.remove('ipucu-parla');
    acikIndeksler.push(idx);

    if (acikIndeksler.length < 2) return;

    hamleSayisi += 1;
    const [i1, i2] = acikIndeksler;
    const k1 = kartlar[i1];
    const k2 = kartlar[i2];
    const el1 = tahtaEl.children[i1];
    const el2 = tahtaEl.children[i2];

    if (k1.id === k2.id) {
      // EŞLEŞME!
      k1.eslesti = true;
      k2.eslesti = true;
      eslesenCift += 1;
      seriSayisi += 1;
      acikIndeksler = [];
      ogrenilenKartlar.push(k1);

      el1.classList.add('eslesti', 'eslesti-ani');
      el2.classList.add('eslesti', 'eslesti-ani');
      el1.classList.remove('ipucu-parla');
      el2.classList.remove('ipucu-parla');
      eslesmeGuncelle();

      if (window.CocukSes) window.CocukSes.yerlestir();

      const sonCiftMi = eslesenCift >= aktifBolum.cift;
      if (sonCiftMi) {
        balonGoster(k1.metin, {
          baslik: `💡 ${k1.baslik}`,
          ifade: 'sevinc',
          bilgiKart: true
        });
        bolumuTamamla(k1);
      } else {
        balonGoster(k1.metin, {
          baslik: `💡 ${k1.baslik}`,
          ifade: 'sevinc',
          bilgiKart: true,
          klipId: k1.klipId
        });
      }
    } else {
      // EŞLEŞMEDİ — nazikçe gösterip geri kapat
      seriSayisi = 0;
      eslesmeGuncelle();
      kilitli = true;
      if (window.CocukSes) window.CocukSes.nazikUyari();

      uyusmaTimerId = setTimeout(() => {
        el1.classList.add('uyusmadi');
        el2.classList.add('uyusmadi');
        setTimeout(() => {
          el1.classList.remove('acik', 'uyusmadi');
          el2.classList.remove('acik', 'uyusmadi');
          acikIndeksler = [];
          kilitli = false;
        }, 380);
      }, 520);
    }
  }

  function ipucuVer() {
    if (kilitli || bitti) return;

    // Eğer 1 kart zaten açıksa onun eşini bul; değilse ilk eşleşmemiş çifti bul
    let hedef1 = -1;
    let hedef2 = -1;

    if (acikIndeksler.length === 1) {
      hedef1 = acikIndeksler[0];
      const arananId = kartlar[hedef1].id;
      hedef2 = kartlar.findIndex((k, i) => i !== hedef1 && !k.eslesti && k.id === arananId);
    } else {
      for (let i = 0; i < kartlar.length; i++) {
        if (kartlar[i].eslesti) continue;
        const j = kartlar.findIndex((k, idx) => idx > i && !k.eslesti && k.id === kartlar[i].id);
        if (j !== -1) {
          hedef1 = i;
          hedef2 = j;
          break;
        }
      }
    }

    if (hedef1 === -1 || hedef2 === -1) return;

    kilitli = true;
    const el1 = tahtaEl.children[hedef1];
    const el2 = tahtaEl.children[hedef2];
    const el1Acikti = el1.classList.contains('acik');

    el1.classList.add('acik', 'ipucu-parla');
    el2.classList.add('acik', 'ipucu-parla');

    balonGoster(`İşte benden sana küçük bir ipucu, ${oyuncuAd()}! Bu iki karta dikkatlice bak!`, {
      ifade: 'merakli',
      klipId: 'ipucu'
    });

    ipucuTimerId = setTimeout(() => {
      if (!el1Acikti) el1.classList.remove('acik');
      el2.classList.remove('acik');
      kilitli = false;
      setTimeout(() => {
        el1.classList.remove('ipucu-parla');
        el2.classList.remove('ipucu-parla');
      }, 1400);
    }, 1400);
  }

  function hizliGozAt() {
    if (kilitli || bitti || gozAtKullandi) return;
    gozAtKullandi = true;
    btnGozAt.disabled = true;
    kilitli = true;

    if (window.CocukSes) window.CocukSes.tikla();
    const acikOlanlar = new Set(acikIndeksler);

    kartlar.forEach((k, i) => {
      if (!k.eslesti) tahtaEl.children[i].classList.add('acik');
    });

    balonGoster(`Hızlıca bak ${oyuncuAd()}, yerlerini hatırla!`, { ifade: 'merakli' });

    bakisTimerId = setTimeout(() => {
      kartlar.forEach((k, i) => {
        if (!k.eslesti && !acikOlanlar.has(i)) {
          tahtaEl.children[i].classList.remove('acik');
        }
      });
      kilitli = false;
    }, 1500);
  }

  function bolumuTamamla(sonKart) {
    bitti = true;
    tumZamanlayicilariTemizle();

    const oncekiTamam = dunyaTamamlananSayisi(aktifBolum.dunyaId);
    const kazanilan = anlikYildizHesapla();
    const onceki = bolumYildizi(aktifBolum.no);
    const fark = Math.max(0, kazanilan - onceki);

    if (kazanilan > onceki) {
      ilerleme.yildizlar[aktifBolum.no] = kazanilan;
    }
    yazIlerleme(ilerleme);

    const yeniTamam = dunyaTamamlananSayisi(aktifBolum.dunyaId);
    const dunyaIdx = DUNYALAR.findIndex((d) => d.id === aktifBolum.dunyaId);
    const yeniAcilanDunya =
      oncekiTamam < DUNYA_ACMA_HEDEF && yeniTamam >= DUNYA_ACMA_HEDEF && DUNYALAR[dunyaIdx + 1]
        ? DUNYALAR[dunyaIdx + 1]
        : null;

    if (fark > 0 && window.CocukYildiz) {
      window.CocukYildiz.ekle(fark, 'hafiza');
    }
    yildizRozetGuncelle();

    if (window.CocukKonfeti) window.CocukKonfeti.patlat(95);
    if (window.CocukSes) window.CocukSes.kazandin();

    const ad = oyuncuAd();
    zaferYildizlar.innerHTML =
      yildizSvg(kazanilan >= 1) +
      yildizSvg(kazanilan >= 2, 'orta-yildiz') +
      yildizSvg(kazanilan >= 3);

    zaferBaslik.textContent = kazanilan === 3
      ? `Şampiyonsun ${ad}!`
      : kazanilan === 2
        ? `Harikasın ${ad}!`
        : `Aferin ${ad}!`;

    zaferSureOzet.textContent = `⏱ ${sureFormatla(gecenSaniye)} • ${hamleSayisi} Hamle`;
    if (yeniAcilanDunya) {
      zaferAlt.textContent = `🎉 Yeni Zorluk Açıldı: ${yeniAcilanDunya.ad} (${yeniAcilanDunya.boyutEtiket})!`;
    } else {
      zaferAlt.textContent = fark > 0
        ? `${kazanilan} Yıldız Kazandın! (+${fark} ortak yıldız)`
        : `${kazanilan} Yıldızla Tamamladın!`;
    }

    const oneCikan = sonKart || ogrenilenKartlar[ogrenilenKartlar.length - 1];
    if (zaferHalpAvatar && window.CocukHalp) {
      zaferHalpAvatar.innerHTML = window.CocukHalp.yuzSvg('sevinc');
    }
    if (oneCikan) {
      zaferBilgiBaslik.textContent = `Halp'in Bilgisi: ${oneCikan.baslik} 💡`;
      zaferBilgiMetin.textContent = oneCikan.metin;
      zaferKlipId = oneCikan.klipId;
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

    setTimeout(() => {
      zaferKatman.classList.remove('gizli');
      const zaferSes = kazanilan === 3 ? 'zafer_3' : kazanilan === 2 ? 'zafer_2' : 'zafer_1';
      if (window.CocukSes) {
        if (zaferKlipId && typeof window.CocukSes.halpSiraliKonus === 'function') {
          window.CocukSes.halpSiraliKonus([zaferSes, zaferKlipId]);
        } else {
          window.CocukSes.halpKonus(zaferSes);
        }
      }
    }, 520);
  }

  /* ========================================================================
     8. Olay Bağlantıları ve Başlatma
     ======================================================================== */
  function baslat() {
    if (window.CocukOyuncu && isimInput) {
      isimInput.value = window.CocukOyuncu.isim();
      isimInput.addEventListener('input', () => {
        window.CocukOyuncu.kaydet(isimInput.value);
        selamGuncelle();
      });
    }

    if (window.CocukEkran && typeof window.CocukEkran.baslat === 'function') {
      window.CocukEkran.baslat();
    }

    if (btnSes) {
      btnSes.addEventListener('click', () => setTimeout(sesButonGuncelle, 0));
    }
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
          : `Önceki bölümleri tamamla!`);
      }
    });

    btnHaritayaDon.addEventListener('click', () => {
      if (window.CocukSes) window.CocukSes.tikla();
      haritayiGoster();
    });

    btnIpucu.addEventListener('click', ipucuVer);
    btnGozAt.addEventListener('click', hizliGozAt);
    btnYeniOyun.addEventListener('click', () => {
      if (window.CocukSes) window.CocukSes.tikla();
      bolumBaslat(aktifBolum.no);
    });

    btnBilgiTekrar.addEventListener('click', () => {
      if (sonKlipId && window.CocukSes) {
        window.CocukSes.halpKonus(sonKlipId);
      }
    });

    btnZaferBilgiDinle.addEventListener('click', () => {
      if (zaferKlipId && window.CocukSes) {
        window.CocukSes.halpKonus(zaferKlipId);
      }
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
    yildizRozetGuncelle();
    selamGuncelle();
    halpMaskotGuncelle('mutlu');
    temaSeciciCiz();

    seciliDunyaId = enSonAcikDunyaId();

    siradakiButonGuncelle();
    dunyaSeciciCiz();
    haritaCiz();
  }

  document.addEventListener('DOMContentLoaded', baslat);
})();
