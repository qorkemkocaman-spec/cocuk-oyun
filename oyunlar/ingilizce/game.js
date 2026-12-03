/* ==========================================================================
   Halp — Halp ile İlk İngilizce Kelimeler (oyunlar/ingilizce/game.js)
   60 Bölümlü, 3 Dünyalı, 24 Sesli İngilizce Kelime Macerası (4-8 Yaş)
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'cocuk_oyun_ingilizce_ilerleme_v1';
  const TOPLAM_BOLUM = 60;
  const DUNYA_ACMA_HEDEF = 5;
  const TUR_SAYISI = 5;

  const DUNYALAR = [
    {
      id: 'renk',
      ad: 'Renkler & Sayılar',
      etiket: '🎨 Colors • 1-2',
      baslik: 'Renkler ve Sayılar (Colors & Numbers)',
      alt: 'Bölüm 1–20 • Red, Blue, Yellow, Green, Orange, Purple, One, Two!',
      baslangic: 1,
      bitis: 20,
      sinif: 'dunya-renk'
    },
    {
      id: 'hayvan',
      ad: 'Sevimli Hayvanlar',
      etiket: '🐱 Animals',
      baslik: 'Sevimli Hayvanlar (Cute Animals)',
      alt: 'Bölüm 21–40 • Cat, Dog, Bird, Fish, Lion, Duck, Frog, Bear!',
      baslangic: 21,
      bitis: 40,
      sinif: 'dunya-hayvan'
    },
    {
      id: 'meyve',
      ad: 'Meyveler & Dünya',
      etiket: '🍎 Fruits & Sun',
      baslik: 'Meyveler ve Dünya (Fruits & World)',
      alt: 'Bölüm 41–60 • Apple, Banana, Sun, Star, Moon, Tree, Car, Book!',
      baslangic: 41,
      bitis: 60,
      sinif: 'dunya-meyve'
    }
  ];

  /* 24 Kelime + Çevrimdışı Özel Çocuk SVG İllüstrasyonları */
  const KELIMELER = [
    /* Dünya 1: Renkler & Sayılar */
    {
      id: 'red', dunya: 'renk', en: 'Red', tr: 'Kırmızı',
      svg: `<svg viewBox="0 0 100 100" fill="none"><path d="M50 14C50 14 22 46 22 64C22 79.5 34.5 90 50 90C65.5 90 78 79.5 78 64C78 46 50 14 50 14Z" fill="#EF4444" stroke="#991B1B" stroke-width="4"/><ellipse cx="39" cy="58" rx="6" ry="11" transform="rotate(-18 39 58)" fill="#FCA5A5" opacity="0.8"/><circle cx="43" cy="68" r="3" fill="#2B3044"/><circle cx="57" cy="68" r="3" fill="#2B3044"/><path d="M44 75Q50 80 56 75" stroke="#2B3044" stroke-width="3" stroke-linecap="round"/></svg>`
    },
    {
      id: 'blue', dunya: 'renk', en: 'Blue', tr: 'Mavi',
      svg: `<svg viewBox="0 0 100 100" fill="none"><path d="M50 14C50 14 22 46 22 64C22 79.5 34.5 90 50 90C65.5 90 78 79.5 78 64C78 46 50 14 50 14Z" fill="#3B82F6" stroke="#1E40AF" stroke-width="4"/><ellipse cx="39" cy="58" rx="6" ry="11" transform="rotate(-18 39 58)" fill="#BFDBFE" opacity="0.85"/><circle cx="43" cy="68" r="3" fill="#2B3044"/><circle cx="57" cy="68" r="3" fill="#2B3044"/><path d="M44 75Q50 80 56 75" stroke="#2B3044" stroke-width="3" stroke-linecap="round"/></svg>`
    },
    {
      id: 'yellow', dunya: 'renk', en: 'Yellow', tr: 'Sarı',
      svg: `<svg viewBox="0 0 100 100" fill="none"><path d="M50 14C50 14 22 46 22 64C22 79.5 34.5 90 50 90C65.5 90 78 79.5 78 64C78 46 50 14 50 14Z" fill="#FACC15" stroke="#B45309" stroke-width="4"/><ellipse cx="39" cy="58" rx="6" ry="11" transform="rotate(-18 39 58)" fill="#FEF08A" opacity="0.9"/><circle cx="43" cy="68" r="3" fill="#2B3044"/><circle cx="57" cy="68" r="3" fill="#2B3044"/><path d="M44 75Q50 80 56 75" stroke="#2B3044" stroke-width="3" stroke-linecap="round"/></svg>`
    },
    {
      id: 'green', dunya: 'renk', en: 'Green', tr: 'Yeşil',
      svg: `<svg viewBox="0 0 100 100" fill="none"><path d="M50 14C50 14 22 46 22 64C22 79.5 34.5 90 50 90C65.5 90 78 79.5 78 64C78 46 50 14 50 14Z" fill="#22C55E" stroke="#166534" stroke-width="4"/><ellipse cx="39" cy="58" rx="6" ry="11" transform="rotate(-18 39 58)" fill="#BBF7D0" opacity="0.85"/><circle cx="43" cy="68" r="3" fill="#2B3044"/><circle cx="57" cy="68" r="3" fill="#2B3044"/><path d="M44 75Q50 80 56 75" stroke="#2B3044" stroke-width="3" stroke-linecap="round"/></svg>`
    },
    {
      id: 'orange', dunya: 'renk', en: 'Orange', tr: 'Turuncu',
      svg: `<svg viewBox="0 0 100 100" fill="none"><path d="M50 14C50 14 22 46 22 64C22 79.5 34.5 90 50 90C65.5 90 78 79.5 78 64C78 46 50 14 50 14Z" fill="#FB923C" stroke="#C2410C" stroke-width="4"/><ellipse cx="39" cy="58" rx="6" ry="11" transform="rotate(-18 39 58)" fill="#FED7AA" opacity="0.85"/><circle cx="43" cy="68" r="3" fill="#2B3044"/><circle cx="57" cy="68" r="3" fill="#2B3044"/><path d="M44 75Q50 80 56 75" stroke="#2B3044" stroke-width="3" stroke-linecap="round"/></svg>`
    },
    {
      id: 'purple', dunya: 'renk', en: 'Purple', tr: 'Mor',
      svg: `<svg viewBox="0 0 100 100" fill="none"><path d="M50 14C50 14 22 46 22 64C22 79.5 34.5 90 50 90C65.5 90 78 79.5 78 64C78 46 50 14 50 14Z" fill="#A855F7" stroke="#6B21A8" stroke-width="4"/><ellipse cx="39" cy="58" rx="6" ry="11" transform="rotate(-18 39 58)" fill="#E9D5FF" opacity="0.85"/><circle cx="43" cy="68" r="3" fill="#2B3044"/><circle cx="57" cy="68" r="3" fill="#2B3044"/><path d="M44 75Q50 80 56 75" stroke="#2B3044" stroke-width="3" stroke-linecap="round"/></svg>`
    },
    {
      id: 'one', dunya: 'renk', en: 'One', tr: 'Bir (1)',
      svg: `<svg viewBox="0 0 100 100" fill="none"><rect x="14" y="14" width="72" height="72" rx="22" fill="#E0F2FE" stroke="#0284C7" stroke-width="4"/><text x="50" y="64" text-anchor="middle" font-family="ui-rounded, system-ui, sans-serif" font-size="48" font-weight="900" fill="#0369A1">1</text><path d="M74 20L76.5 25.5L82.5 26.2L78 30.2L79.2 36L74 33L68.8 36L70 30.2L65.5 26.2L71.5 25.5Z" fill="#FACC15" stroke="#B45309" stroke-width="1.6"/></svg>`
    },
    {
      id: 'two', dunya: 'renk', en: 'Two', tr: 'İki (2)',
      svg: `<svg viewBox="0 0 100 100" fill="none"><rect x="14" y="14" width="72" height="72" rx="22" fill="#FEF3C7" stroke="#D97706" stroke-width="4"/><text x="50" y="64" text-anchor="middle" font-family="ui-rounded, system-ui, sans-serif" font-size="48" font-weight="900" fill="#B45309">2</text><circle cx="28" cy="28" r="6" fill="#F97316"/><circle cx="72" cy="28" r="6" fill="#F97316"/></svg>`
    },

    /* Dünya 2: Sevimli Hayvanlar */
    {
      id: 'cat', dunya: 'hayvan', en: 'Cat', tr: 'Kedi',
      svg: `<svg viewBox="0 0 100 100" fill="none"><polygon points="22,42 28,16 46,32" fill="#FB923C" stroke="#7C2D12" stroke-width="3.5" stroke-linejoin="round"/><polygon points="78,42 72,16 54,32" fill="#FB923C" stroke="#7C2D12" stroke-width="3.5" stroke-linejoin="round"/><circle cx="50" cy="56" r="30" fill="#FDBA74" stroke="#7C2D12" stroke-width="3.5"/><circle cx="39" cy="52" r="4" fill="#2B3044"/><circle cx="61" cy="52" r="4" fill="#2B3044"/><polygon points="46,60 54,60 50,65" fill="#F43F5E"/><path d="M43 68Q50 74 57 68" stroke="#7C2D12" stroke-width="3" stroke-linecap="round"/><path d="M16 58H30M16 65H30M70 58H84M70 65H84" stroke="#7C2D12" stroke-width="2.6" stroke-linecap="round"/></svg>`
    },
    {
      id: 'dog', dunya: 'hayvan', en: 'Dog', tr: 'Köpek',
      svg: `<svg viewBox="0 0 100 100" fill="none"><ellipse cx="22" cy="54" rx="11" ry="22" transform="rotate(14 22 54)" fill="#92400E" stroke="#451A03" stroke-width="3.5"/><ellipse cx="78" cy="54" rx="11" ry="22" transform="rotate(-14 78 54)" fill="#92400E" stroke="#451A03" stroke-width="3.5"/><circle cx="50" cy="54" r="28" fill="#D97706" stroke="#451A03" stroke-width="3.5"/><ellipse cx="50" cy="64" rx="14" ry="10" fill="#FEF3C7"/><circle cx="39" cy="48" r="4" fill="#2B3044"/><circle cx="61" cy="48" r="4" fill="#2B3044"/><ellipse cx="50" cy="60" rx="6" ry="4.5" fill="#2B3044"/><path d="M46 68Q50 75 54 68" fill="#FB7185" stroke="#451A03" stroke-width="2"/></svg>`
    },
    {
      id: 'bird', dunya: 'hayvan', en: 'Bird', tr: 'Kuş',
      svg: `<svg viewBox="0 0 100 100" fill="none"><ellipse cx="48" cy="56" rx="28" ry="22" fill="#38BDF8" stroke="#0369A1" stroke-width="3.5"/><path d="M22 54L10 44L14 60Z" fill="#0284C7" stroke="#0369A1" stroke-width="2.5"/><path d="M74 52L90 56L74 62Z" fill="#FACC15" stroke="#B45309" stroke-width="2.5"/><ellipse cx="46" cy="58" rx="14" ry="9" fill="#0EA5E9" stroke="#0369A1" stroke-width="2.5"/><circle cx="62" cy="48" r="4" fill="#2B3044"/><circle cx="63.5" cy="46.5" r="1.4" fill="#FFFFFF"/><path d="M42 78V88M56 78V88" stroke="#D97706" stroke-width="3.5" stroke-linecap="round"/></svg>`
    },
    {
      id: 'fish', dunya: 'hayvan', en: 'Fish', tr: 'Balık',
      svg: `<svg viewBox="0 0 100 100" fill="none"><polygon points="28,50 10,32 10,68" fill="#FB923C" stroke="#9A3412" stroke-width="3.5" stroke-linejoin="round"/><ellipse cx="56" cy="50" rx="30" ry="22" fill="#FDBA74" stroke="#9A3412" stroke-width="3.5"/><path d="M48 30C54 42 54 58 48 70" stroke="#EA580C" stroke-width="5" stroke-linecap="round"/><circle cx="70" cy="45" r="4.5" fill="#2B3044"/><circle cx="71.5" cy="43.5" r="1.6" fill="#FFFFFF"/><path d="M76 56Q81 58 84 54" stroke="#9A3412" stroke-width="2.8" stroke-linecap="round"/><circle cx="88" cy="26" r="4" fill="#BAE6FD" stroke="#0284C7" stroke-width="2"/><circle cx="80" cy="18" r="2.8" fill="#BAE6FD" stroke="#0284C7" stroke-width="1.8"/></svg>`
    },
    {
      id: 'lion', dunya: 'hayvan', en: 'Lion', tr: 'Aslan',
      svg: `<svg viewBox="0 0 100 100" fill="none"><circle cx="50" cy="52" r="36" fill="#EA580C" stroke="#7C2D12" stroke-width="3.5" stroke-dasharray="10 5"/><circle cx="50" cy="52" r="33" fill="#EA580C"/><circle cx="28" cy="28" r="9" fill="#FACC15" stroke="#7C2D12" stroke-width="3"/><circle cx="72" cy="28" r="9" fill="#FACC15" stroke="#7C2D12" stroke-width="3"/><circle cx="50" cy="53" r="24" fill="#FDE047" stroke="#7C2D12" stroke-width="3"/><circle cx="41" cy="48" r="3.8" fill="#2B3044"/><circle cx="59" cy="48" r="3.8" fill="#2B3044"/><polygon points="45,56 55,56 50,62" fill="#7C2D12"/><path d="M43 65Q50 71 57 65" stroke="#7C2D12" stroke-width="2.8" stroke-linecap="round"/></svg>`
    },
    {
      id: 'duck', dunya: 'hayvan', en: 'Duck', tr: 'Ördek',
      svg: `<svg viewBox="0 0 100 100" fill="none"><ellipse cx="46" cy="66" rx="28" ry="18" fill="#FDE047" stroke="#A16207" stroke-width="3.5"/><circle cx="60" cy="38" r="18" fill="#FDE047" stroke="#A16207" stroke-width="3.5"/><path d="M74 37L92 41L74 46Z" fill="#FB923C" stroke="#9A3412" stroke-width="2.8" stroke-linejoin="round"/><circle cx="65" cy="34" r="3.6" fill="#2B3044"/><path d="M32 64Q46 72 58 64" stroke="#EAB308" stroke-width="4" stroke-linecap="round"/></svg>`
    },
    {
      id: 'frog', dunya: 'hayvan', en: 'Frog', tr: 'Kurbağa',
      svg: `<svg viewBox="0 0 100 100" fill="none"><circle cx="32" cy="32" r="13" fill="#4ADE80" stroke="#166534" stroke-width="3.5"/><circle cx="68" cy="32" r="13" fill="#4ADE80" stroke="#166534" stroke-width="3.5"/><ellipse cx="50" cy="58" rx="34" ry="25" fill="#4ADE80" stroke="#166534" stroke-width="3.5"/><circle cx="32" cy="32" r="6" fill="#FFFFFF"/><circle cx="68" cy="32" r="6" fill="#FFFFFF"/><circle cx="32" cy="32" r="3" fill="#2B3044"/><circle cx="68" cy="32" r="3" fill="#2B3044"/><circle cx="28" cy="58" r="5" fill="#FDA4AF" opacity="0.8"/><circle cx="72" cy="58" r="5" fill="#FDA4AF" opacity="0.8"/><path d="M36 62Q50 74 64 62" stroke="#166534" stroke-width="3.5" stroke-linecap="round"/></svg>`
    },
    {
      id: 'bear', dunya: 'hayvan', en: 'Bear', tr: 'Ayı',
      svg: `<svg viewBox="0 0 100 100" fill="none"><circle cx="26" cy="28" r="12" fill="#A16207" stroke="#451A03" stroke-width="3.5"/><circle cx="74" cy="28" r="12" fill="#A16207" stroke="#451A03" stroke-width="3.5"/><circle cx="26" cy="28" r="6" fill="#FDE68A"/><circle cx="74" cy="28" r="6" fill="#FDE68A"/><circle cx="50" cy="55" r="30" fill="#B45309" stroke="#451A03" stroke-width="3.5"/><ellipse cx="50" cy="64" rx="15" ry="11" fill="#FDE68A"/><circle cx="39" cy="49" r="3.8" fill="#2B3044"/><circle cx="61" cy="49" r="3.8" fill="#2B3044"/><ellipse cx="50" cy="60" rx="6" ry="4" fill="#2B3044"/><path d="M44 68Q50 73 56 68" stroke="#451A03" stroke-width="2.8" stroke-linecap="round"/></svg>`
    },

    /* Dünya 3: Meyveler & Dünya */
    {
      id: 'apple', dunya: 'meyve', en: 'Apple', tr: 'Elma',
      svg: `<svg viewBox="0 0 100 100" fill="none"><path d="M50 30C34 26 20 38 20 56C20 75 34 88 50 86C66 88 80 75 80 56C80 38 66 26 50 30Z" fill="#EF4444" stroke="#991B1B" stroke-width="3.5"/><path d="M50 30C50 20 54 14 60 12" stroke="#78350F" stroke-width="4.5" stroke-linecap="round"/><path d="M54 22C62 12 74 14 76 24C66 28 58 27 54 22Z" fill="#22C55E" stroke="#166534" stroke-width="2.5"/><ellipse cx="35" cy="50" rx="5" ry="10" transform="rotate(-16 35 50)" fill="#FCA5A5" opacity="0.75"/></svg>`
    },
    {
      id: 'banana', dunya: 'meyve', en: 'Banana', tr: 'Muz',
      svg: `<svg viewBox="0 0 100 100" fill="none"><path d="M22 68C32 82 64 82 78 54C84 40 82 26 76 18C72 34 62 56 26 60C20 61 19 64 22 68Z" fill="#FACC15" stroke="#A16207" stroke-width="3.5" stroke-linejoin="round"/><path d="M74 18L80 12" stroke="#78350F" stroke-width="4.5" stroke-linecap="round"/><path d="M36 69C50 72 64 64 72 48" stroke="#FEF08A" stroke-width="4" stroke-linecap="round"/></svg>`
    },
    {
      id: 'sun', dunya: 'meyve', en: 'Sun', tr: 'Güneş',
      svg: `<svg viewBox="0 0 100 100" fill="none"><g stroke="#F59E0B" stroke-width="5" stroke-linecap="round"><line x1="50" y1="8" x2="50" y2="18"/><line x1="50" y1="82" x2="50" y2="92"/><line x1="8" y1="50" x2="18" y2="50"/><line x1="82" y1="50" x2="92" y2="50"/><line x1="20" y1="20" x2="27" y2="27"/><line x1="73" y1="73" x2="80" y2="80"/><line x1="80" y1="20" x2="73" y2="27"/><line x1="27" y1="73" x2="20" y2="80"/></g><circle cx="50" cy="50" r="24" fill="#FACC15" stroke="#D97706" stroke-width="3.5"/><circle cx="42" cy="47" r="3.2" fill="#2B3044"/><circle cx="58" cy="47" r="3.2" fill="#2B3044"/><path d="M43 56Q50 62 57 56" stroke="#2B3044" stroke-width="2.8" stroke-linecap="round"/></svg>`
    },
    {
      id: 'star', dunya: 'meyve', en: 'Star', tr: 'Yıldız',
      svg: `<svg viewBox="0 0 100 100" fill="none"><path d="M50 12L61 35L87 38L68 56L73 82L50 69L27 82L32 56L13 38L39 35Z" fill="#FACC15" stroke="#B45309" stroke-width="3.5" stroke-linejoin="round"/><circle cx="43" cy="50" r="3.2" fill="#2B3044"/><circle cx="57" cy="50" r="3.2" fill="#2B3044"/><path d="M45 58Q50 63 55 58" stroke="#2B3044" stroke-width="2.6" stroke-linecap="round"/></svg>`
    },
    {
      id: 'moon', dunya: 'meyve', en: 'Moon', tr: 'Ay',
      svg: `<svg viewBox="0 0 100 100" fill="none"><circle cx="50" cy="50" r="40" fill="#1E293B"/><path d="M62 22C42 24 28 38 28 54C28 70 42 82 60 80C46 72 44 46 62 22Z" fill="#FEF08A" stroke="#CA8A04" stroke-width="3" stroke-linejoin="round"/><circle cx="68" cy="36" r="3" fill="#FFFFFF"/><circle cx="74" cy="54" r="2.2" fill="#FDE047"/></svg>`
    },
    {
      id: 'tree', dunya: 'meyve', en: 'Tree', tr: 'Ağaç',
      svg: `<svg viewBox="0 0 100 100" fill="none"><rect x="42" y="56" width="16" height="32" rx="4" fill="#92400E" stroke="#451A03" stroke-width="3"/><circle cx="34" cy="48" r="18" fill="#22C55E" stroke="#166534" stroke-width="3"/><circle cx="66" cy="48" r="18" fill="#22C55E" stroke="#166534" stroke-width="3"/><circle cx="50" cy="32" r="21" fill="#4ADE80" stroke="#166534" stroke-width="3"/><circle cx="40" cy="36" r="4" fill="#EF4444"/><circle cx="60" cy="46" r="4" fill="#EF4444"/></svg>`
    },
    {
      id: 'car', dunya: 'meyve', en: 'Car', tr: 'Araba',
      svg: `<svg viewBox="0 0 100 100" fill="none"><path d="M24 52L34 32H66L76 52Z" fill="#7DD3FC" stroke="#0369A1" stroke-width="3.2" stroke-linejoin="round"/><rect x="12" y="50" width="76" height="24" rx="10" fill="#EF4444" stroke="#991B1B" stroke-width="3.5"/><circle cx="30" cy="76" r="10" fill="#334155" stroke="#0F172A" stroke-width="3"/><circle cx="30" cy="76" r="4" fill="#E2E8F0"/><circle cx="70" cy="76" r="10" fill="#334155" stroke="#0F172A" stroke-width="3"/><circle cx="70" cy="76" r="4" fill="#E2E8F0"/><circle cx="82" cy="60" r="4" fill="#FEF08A"/></svg>`
    },
    {
      id: 'book', dunya: 'meyve', en: 'Book', tr: 'Kitap',
      svg: `<svg viewBox="0 0 100 100" fill="none"><path d="M14 26C28 22 42 24 50 32C58 24 72 22 86 26V78C72 74 58 76 50 82C42 76 28 74 14 78V26Z" fill="#FFFFFF" stroke="#0369A1" stroke-width="4" stroke-linejoin="round"/><line x1="50" y1="32" x2="50" y2="82" stroke="#0369A1" stroke-width="3.5"/><path d="M22 42H42M22 54H42M22 66H38" stroke="#38BDF8" stroke-width="3.5" stroke-linecap="round"/><path d="M58 42H78M58 54H78M58 66H74" stroke="#FB923C" stroke-width="3.5" stroke-linecap="round"/></svg>`
    }
  ];

  const SAGA_NOKTALAR = [
    [180, 945], [262, 902], [295, 852], [235, 804], [126, 760],
    [76, 712], [116, 662], [220, 616], [292, 568], [265, 516],
    [164, 470], [80, 422], [96, 372], [198, 326], [290, 278],
    [270, 228], [170, 180], [88, 134], [136, 86], [236, 46]
  ];

  const dom = {
    ekranHarita: document.getElementById('ekran-harita'),
    ekranOyun: document.getElementById('ekran-oyun'),
    btnSes: document.getElementById('btn-ses'),
    btnSesOyun: document.getElementById('btn-ses-oyun'),
    haritaSelam: document.getElementById('harita-selam'),
    isimInput: document.getElementById('ing-isim-input'),
    dunyaSecici: document.getElementById('dunya-secici'),
    btnSiradaki: document.getElementById('btn-siradaki-bolum'),
    siradakiYazi: document.getElementById('siradaki-bolum-yazi'),
    haritaSahne: document.getElementById('harita-sahne'),
    haritaBaslik: document.getElementById('harita-dunya-baslik'),
    haritaAlt: document.getElementById('harita-dunya-alt'),
    haritaYildiz: document.getElementById('harita-dunya-yildiz'),
    haritaUyari: document.getElementById('harita-uyari'),
    sagaSvg: document.getElementById('saga-yol-svg'),
    sagaDugumler: document.getElementById('saga-dugumler'),
    btnHaritayaDon: document.getElementById('btn-haritaya-don'),
    bolumRozet: document.getElementById('oyun-bolum-rozet'),
    turSayac: document.getElementById('tur-sayac'),
    balonMaskot: document.getElementById('balon-maskot'),
    balonMetin: document.getElementById('geri-bildirim-metin'),
    turNoktalar: document.getElementById('tur-noktalar'),
    soruGorselKutu: document.getElementById('soru-gorsel-kutu'),
    soruKelime: document.getElementById('soru-kelime'),
    soruTrIpucu: document.getElementById('soru-tr-ipucu'),
    btnDinle: document.getElementById('btn-dinle'),
    seceneklerIzgara: document.getElementById('secenekler-izgara'),
    btnIpucu: document.getElementById('btn-ipucu'),
    btnYeniOyun: document.getElementById('btn-yeni-oyun'),
    zaferKatman: document.getElementById('zafer-katman'),
    zaferYildizlar: document.getElementById('zafer-yildizlar'),
    zaferBaslik: document.getElementById('zafer-baslik'),
    zaferAlt: document.getElementById('zafer-alt'),
    zaferHalpAvatar: document.getElementById('zafer-halp-avatar'),
    zaferKelimeListesi: document.getElementById('zafer-kelime-listesi'),
    btnZaferSonraki: document.getElementById('btn-zafer-sonraki'),
    btnZaferTekrar: document.getElementById('btn-zafer-tekrar'),
    btnZaferHarita: document.getElementById('btn-zafer-harita')
  };

  let ilerleme = ilerlemeYukle();
  let seciliDunyaId = 'renk';
  let aktifBolumNo = 1;
  let sorular = [];
  let turIdx = 0;
  let hataSayisi = 0;
  let kilitli = false;

  function oyuncuAd() {
    const ad = window.CocukOyuncu ? window.CocukOyuncu.isim() : '';
    return (ad && ad.trim()) ? ad.trim() : 'Arkadaşım';
  }

  function ilerlemeYukle() {
    try { const h = localStorage.getItem(STORAGE_KEY); if (h) { const p = JSON.parse(h); if (p && p.yildizlar) return p; } } catch (_) {}
    return { yildizlar: {} };
  }
  function ilerlemeKaydet() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(ilerleme)); } catch (_) {} }
  function bolumDunyasi(no) { return DUNYALAR.find((d) => no >= d.baslangic && no <= d.bitis) || DUNYALAR[0]; }
  function bolumYildiz(no) { return Number(ilerleme.yildizlar[String(no)] || 0); }
  function dunyaTamam(d) { let s = 0; for (let i = d.baslangic; i <= d.bitis; i++) if (bolumYildiz(i) > 0) s++; return s; }
  function dunyaYildiz(d) { let t = 0; for (let i = d.baslangic; i <= d.bitis; i++) t += bolumYildiz(i); return t; }
  function dunyaAcikMi(d) { const idx = DUNYALAR.indexOf(d); return idx <= 0 ? true : dunyaTamam(DUNYALAR[idx - 1]) >= DUNYA_ACMA_HEDEF; }
  function bolumAcikMi(no) { const d = bolumDunyasi(no); return dunyaAcikMi(d) && (no === d.baslangic || bolumYildiz(no - 1) > 0); }
  function siradakiBolumBul(d) { for (let i = d.baslangic; i <= d.bitis; i++) if (bolumYildiz(i) === 0 && bolumAcikMi(i)) return i; return d.bitis; }

  function karistir(dizi) {
    const a = dizi.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function yildizSvg(dolu) {
    return `<svg viewBox="0 0 24 24" fill="none" class="${dolu ? '' : 'sonuk'}" aria-hidden="true"><path d="M12 2.5L14.9 8.6L21.6 9.5L16.7 14.2L17.9 20.9L12 17.7L6.1 20.9L7.3 14.2L2.4 9.5L9.1 8.6L12 2.5Z" fill="#FFC933" stroke="#D69B00" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
  }

  function sesButonGuncelle() {
    const acik = window.CocukSes ? window.CocukSes.acikMi() : true;
    const html = acik
      ? `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M6 12.5H11.5L18.5 7V25L11.5 19.5H6V12.5Z" fill="#2EC4B6" stroke="#2B3044" stroke-width="2.4" stroke-linejoin="round"/><path d="M22.5 11.5C24.5 13.5 24.5 18.5 22.5 20.5" stroke="#2B3044" stroke-width="2.5" stroke-linecap="round"/></svg>`
      : `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M6 12.5H11.5L18.5 7V25L11.5 19.5H6V12.5Z" fill="#CBD2E0" stroke="#2B3044" stroke-width="2.4" stroke-linejoin="round"/><path d="M22 12L28 20M28 12L22 20" stroke="#E63946" stroke-width="2.6" stroke-linecap="round"/></svg>`;
    if (dom.btnSes) dom.btnSes.innerHTML = html;
    if (dom.btnSesOyun) dom.btnSesOyun.innerHTML = html;
  }

  function balonGuncelle(metin, ifade) {
    dom.balonMetin.textContent = metin;
    if (window.CocukHalp) dom.balonMaskot.innerHTML = window.CocukHalp.yuzSvg(ifade || 'mutlu');
  }

  function rehberAcikMi() {
    const el = document.getElementById('halp-rehber-katman');
    return !!(el && !el.classList.contains('gizli'));
  }

  function kelimeSeslendir(kelime) {
    if (!kelime || !window.CocukSes) return;
    window.CocukSes.halpKonus(`en_${kelime.id}`);
  }

  function haritaCiz() {
    dom.haritaSelam.textContent = `Hello, ${oyuncuAd()}!`;
    dom.dunyaSecici.innerHTML = '';
    DUNYALAR.forEach((d, idx) => {
      const acik = dunyaAcikMi(d);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dunya-btn' + (d.id === seciliDunyaId ? ' secili' : '') + (acik ? '' : ' kilitli-dunya');
      btn.dataset.dunya = d.id;
      const alt = acik ? `★ ${dunyaYildiz(d)}/60` : `🔒 ${dunyaTamam(DUNYALAR[idx - 1])}/${DUNYA_ACMA_HEDEF}`;
      btn.innerHTML = `<span class="dunya-btn-boyut">${d.etiket}</span><span class="dunya-btn-ad">${d.ad}</span><span class="dunya-btn-yildiz">${alt}</span>`;
      btn.addEventListener('click', () => {
        if (!acik) {
          const kalan = Math.max(1, DUNYA_ACMA_HEDEF - dunyaTamam(DUNYALAR[idx - 1]));
          dom.haritaUyari.textContent = `🔒 ${d.ad} için önceki dünyadan ${kalan} bölüm daha tamamla!`;
          dom.haritaUyari.classList.remove('gizli');
          if (window.CocukSes) window.CocukSes.halpKonus('kilitli');
          return;
        }
        dom.haritaUyari.classList.add('gizli');
        seciliDunyaId = d.id;
        haritaCiz();
      });
      dom.dunyaSecici.appendChild(btn);
    });

    const dunya = DUNYALAR.find((d) => d.id === seciliDunyaId) || DUNYALAR[0];
    dom.haritaSahne.className = `harita-sahne ${dunya.sinif}`;
    dom.haritaBaslik.textContent = dunya.baslik;
    dom.haritaAlt.textContent = dunya.alt;
    dom.haritaYildiz.textContent = `★ ${dunyaYildiz(dunya)} / 60`;
    const siradaki = siradakiBolumBul(dunya);
    dom.siradakiYazi.textContent = `Bölüm ${siradaki} Oyna`;

    let yolD = '';
    SAGA_NOKTALAR.forEach(([px, py], i) => { yolD += (i === 0 ? `M ${px} ${py}` : ` L ${px} ${py}`); });
    dom.sagaSvg.innerHTML = `<path d="${yolD}" fill="none" stroke="rgba(255,255,255,0.65)" stroke-width="18" stroke-linecap="round"/><path d="${yolD}" fill="none" stroke="#0284C7" stroke-width="6" stroke-dasharray="10 12" stroke-linecap="round"/>`;

    dom.sagaDugumler.innerHTML = '';
    for (let i = 0; i < 20; i++) {
      const bNo = dunya.baslangic + i;
      const [px, py] = SAGA_NOKTALAR[i];
      const y = bolumYildiz(bNo);
      const acik = bolumAcikMi(bNo);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.style.left = `${(px / 360) * 100}%`;
      btn.style.top = `${(py / 980) * 100}%`;
      btn.className = 'saga-dugum ' + (y > 0 ? 'tamam' : (acik && bNo === siradaki ? 'siradaki' : (acik ? 'tamam' : 'kilitli')));
      if (acik) {
        const rozet = bNo === siradaki ? '<span class="dugum-rozet">Oyna!</span>' : '';
        btn.innerHTML = `${rozet}<span class="dugum-no">${bNo}</span><span class="dugum-yildiz">${'★'.repeat(y) + '☆'.repeat(3 - y)}</span>`;
        btn.addEventListener('click', () => bolumBaslat(bNo));
      } else {
        btn.innerHTML = `<span class="dugum-no">${bNo}</span><span>🔒</span>`;
      }
      dom.sagaDugumler.appendChild(btn);
    }
  }

  function bolumSorulariniHazirla(no) {
    const dunya = bolumDunyasi(no);
    const dunyaHavuz = KELIMELER.filter((k) => k.dunya === dunya.id);
    const karmaHavuz = no >= 51 ? KELIMELER : dunyaHavuz;

    /* Seçenek sayısı kademeli büyür: B1-B6 -> 2, B7-B30 -> 3, B31-B60 -> 4 */
    const secenekSayisi = no <= 6 ? 2 : (no <= 30 ? 3 : 4);
    const hedefler = karistir(karmaHavuz).slice(0, TUR_SAYISI);

    return hedefler.map((hedef, idx) => {
      const digerleri = karistir(karmaHavuz.filter((k) => k.id !== hedef.id)).slice(0, secenekSayisi - 1);
      /* B48+ bölümlerde bazı turlar "Resme Bak, İngilizce Kelimeyi Seç" modu olur */
      const mod = (no >= 48 && idx % 2 === 1) ? 'resimden-kelime' : 'sesten-resim';
      return {
        hedef,
        mod,
        secenekler: karistir([hedef, ...digerleri])
      };
    });
  }

  function bolumBaslat(no) {
    aktifBolumNo = Math.max(1, Math.min(TOPLAM_BOLUM, no));
    sorular = bolumSorulariniHazirla(aktifBolumNo);
    turIdx = 0;
    hataSayisi = 0;
    kilitli = false;

    dom.ekranHarita.classList.add('gizli');
    dom.ekranOyun.classList.remove('gizli');
    dom.zaferKatman.classList.add('gizli');
    dom.bolumRozet.textContent = `Bölüm ${aktifBolumNo}`;

    turCiz(true);
  }

  function turCiz(seslendir) {
    const soru = sorular[turIdx];
    if (!soru) return;
    kilitli = false;

    dom.turSayac.textContent = `Soru ${turIdx + 1} / ${TUR_SAYISI}`;
    dom.turNoktalar.innerHTML = '';
    for (let i = 0; i < TUR_SAYISI; i++) {
      const n = document.createElement('span');
      n.className = 'tur-nokta' + (i < turIdx ? ' dogru' : (i === turIdx ? ' aktif' : ''));
      dom.turNoktalar.appendChild(n);
    }

    dom.soruTrIpucu.classList.add('gizli');
    dom.soruTrIpucu.textContent = '';

    if (soru.mod === 'resimden-kelime') {
      dom.soruGorselKutu.innerHTML = soru.hedef.svg;
      dom.soruGorselKutu.classList.remove('gizli');
      dom.soruKelime.classList.add('gizli');
      balonGuncelle(`Bu resmin İngilizcesi hangisi ${oyuncuAd()}? Dinle ve seç!`);
    } else {
      dom.soruGorselKutu.classList.add('gizli');
      dom.soruKelime.textContent = soru.hedef.en;
      dom.soruKelime.classList.remove('gizli');
      balonGuncelle(`“${soru.hedef.en}” hangi resim ${oyuncuAd()}? Dinle ve dokun!`);
    }

    dom.seceneklerIzgara.className = 'secenekler-izgara' + (soru.secenekler.length === 3 ? ' uc-kart' : '');
    dom.seceneklerIzgara.innerHTML = '';

    soru.secenekler.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'secenek-kart' + (soru.mod === 'resimden-kelime' ? ' secenek-sesli-kart' : '');
      btn.dataset.kelimeId = item.id;
      btn.setAttribute('aria-label', soru.mod === 'resimden-kelime' ? item.en : `${item.tr} (${item.en})`);
      if (soru.mod === 'resimden-kelime') {
        btn.innerHTML = `
          <span class="secenek-kelime-etiket">${item.en}</span>
          <span class="secenek-ses-btn" role="button" tabindex="0" aria-label="${item.en} kelimesini dinle">🔊</span>
        `;
        const sesBtn = btn.querySelector('.secenek-ses-btn');
        const oku = (e) => {
          e.preventDefault();
          e.stopPropagation();
          kelimeSeslendir(item);
        };
        sesBtn.addEventListener('click', oku);
        sesBtn.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') oku(e); });
      } else {
        btn.innerHTML = `<div class="secenek-svg">${item.svg}</div>`;
      }
      btn.addEventListener('click', () => secimYap(btn, item, soru));
      dom.seceneklerIzgara.appendChild(btn);
    });

    if (seslendir && soru.mod !== 'resimden-kelime') {
      if (window.CocukSes && typeof window.CocukSes.soruOku === 'function') {
        window.CocukSes.soruOku(soru.hedef.en, `en_${soru.hedef.id}`, false);
      } else if (!rehberAcikMi()) {
        setTimeout(() => kelimeSeslendir(soru.hedef), 200);
      }
    }
  }

  function secimYap(btn, item, soru) {
    if (kilitli) return;
    if (item.id === soru.hedef.id) {
      kilitli = true;
      btn.classList.add('dogru-secim');
      dom.soruTrIpucu.textContent = `✨ ${soru.hedef.en} = ${soru.hedef.tr}`;
      dom.soruTrIpucu.classList.remove('gizli');
      balonGuncelle(`Great! Süpersin! ${soru.hedef.en} = ${soru.hedef.tr}!`, 'sevinc');
      if (window.CocukSes) window.CocukSes.yerlestir();
      setTimeout(() => kelimeSeslendir(soru.hedef), 140);

      setTimeout(() => {
        turIdx++;
        if (turIdx >= TUR_SAYISI) {
          bolumuTamamla();
        } else {
          turCiz(true);
        }
      }, 1050);
    } else {
      hataSayisi++;
      btn.classList.add('yanlis-secim');
      balonGuncelle(`Neredeyse! “${soru.hedef.en}” kelimesini tekrar dinleyelim!`);
      if (window.CocukSes) window.CocukSes.nazikUyari();
      setTimeout(() => {
        btn.classList.remove('yanlis-secim');
        kelimeSeslendir(soru.hedef);
      }, 360);
    }
  }

  function ipucuVer() {
    if (kilitli) return;
    const soru = sorular[turIdx];
    if (!soru) return;

    dom.soruTrIpucu.textContent = `💡 İpucu: ${soru.hedef.tr}`;
    dom.soruTrIpucu.classList.remove('gizli');
    balonGuncelle(`Halp’ten ipucu: “${soru.hedef.en}” Türkçe “${soru.hedef.tr}” demek!`, 'mutlu');

    /* Bir yanlış seçeneği nazikçe ele */
    const yanlislar = Array.from(dom.seceneklerIzgara.querySelectorAll('.secenek-kart:not(.elendi)'))
      .filter((el) => el.dataset.kelimeId !== soru.hedef.id);
    if (yanlislar.length > 0) {
      yanlislar[0].classList.add('elendi');
    }
    if (window.CocukSes) window.CocukSes.ipucu();
    setTimeout(() => kelimeSeslendir(soru.hedef), 220);
  }

  function bolumuTamamla() {
    const kazanilan = hataSayisi === 0 ? 3 : (hataSayisi <= 2 ? 2 : 1);
    const eski = bolumYildiz(aktifBolumNo);
    const fark = Math.max(0, kazanilan - eski);
    const oncekiAcik = DUNYALAR.map((d) => dunyaAcikMi(d));

    if (kazanilan > eski) { ilerleme.yildizlar[String(aktifBolumNo)] = kazanilan; ilerlemeKaydet(); }
    if (fark > 0 && window.CocukYildiz) window.CocukYildiz.ekle(fark, 'ingilizce');

    let yeniAcilan = null;
    DUNYALAR.forEach((d, idx) => { if (!oncekiAcik[idx] && dunyaAcikMi(d)) yeniAcilan = d; });

    dom.zaferYildizlar.innerHTML = yildizSvg(kazanilan >= 1) + yildizSvg(kazanilan >= 2) + yildizSvg(kazanilan >= 3);
    dom.zaferBaslik.textContent = `Great Job, ${oyuncuAd()}!`;
    dom.zaferAlt.textContent = yeniAcilan
      ? `🎉 Yeni Dünya Açıldı: ${yeniAcilan.ad}! (+${kazanilan} Yıldız)`
      : `Bölüm ${aktifBolumNo} Tamamlandı • ${kazanilan} Yıldız Kazandın!`;

    dom.zaferKelimeListesi.innerHTML = sorular
      .map((s) => `<span class="zafer-kelime-hap">${s.hedef.en} = ${s.hedef.tr}</span>`)
      .join('');
    if (window.CocukHalp) dom.zaferHalpAvatar.innerHTML = window.CocukHalp.yuzSvg('sevinc');

    dom.btnZaferSonraki.classList.toggle('gizli', aktifBolumNo >= TOPLAM_BOLUM);
    dom.zaferKatman.classList.remove('gizli');
    if (window.CocukKonfeti) window.CocukKonfeti.patlat(95);
    const zKlip = kazanilan === 3 ? 'zafer_3' : (kazanilan === 2 ? 'zafer_2' : 'zafer_1');
    if (window.CocukSes) { window.CocukSes.kazandin(); window.CocukSes.halpKonus(zKlip); }
  }

  function haritayaDon() {
    if (window.CocukSes) window.CocukSes.sustur();
    dom.zaferKatman.classList.add('gizli');
    dom.ekranOyun.classList.add('gizli');
    dom.ekranHarita.classList.remove('gizli');
    seciliDunyaId = bolumDunyasi(aktifBolumNo).id;
    haritaCiz();
  }

  function baslat() {
    if (window.CocukEkran && typeof window.CocukEkran.baslat === 'function') window.CocukEkran.baslat();
    sesButonGuncelle();

    dom.btnSiradaki.addEventListener('click', () => {
      const d = DUNYALAR.find((x) => x.id === seciliDunyaId) || DUNYALAR[0];
      bolumBaslat(siradakiBolumBul(d));
    });
    dom.btnDinle.addEventListener('click', () => {
      const soru = sorular[turIdx];
      if (soru) kelimeSeslendir(soru.hedef);
    });
    dom.btnIpucu.addEventListener('click', ipucuVer);
    dom.btnYeniOyun.addEventListener('click', () => bolumBaslat(aktifBolumNo));
    dom.btnHaritayaDon.addEventListener('click', haritayaDon);
    dom.btnZaferSonraki.addEventListener('click', () => bolumBaslat(Math.min(TOPLAM_BOLUM, aktifBolumNo + 1)));
    dom.btnZaferTekrar.addEventListener('click', () => bolumBaslat(aktifBolumNo));
    dom.btnZaferHarita.addEventListener('click', haritayaDon);

    dom.btnSes.addEventListener('click', () => setTimeout(sesButonGuncelle, 0));
    dom.btnSesOyun.addEventListener('click', () => {
      if (window.CocukSes) window.CocukSes.degistir();
      sesButonGuncelle();
    });

    /* Rehber kapanınca ilk sorunun İngilizce kelimesini otomatik seslendir */
    document.addEventListener('click', (e) => {
      if (e.target && e.target.closest && e.target.closest('#btn-rehber-basla')) {
        const soru = sorular[turIdx];
        if (soru && !dom.ekranOyun.classList.contains('gizli')) {
          setTimeout(() => kelimeSeslendir(soru.hedef), 260);
        }
      }
    });

    if (window.CocukOyuncu) {
      dom.isimInput.value = window.CocukOyuncu.isim() || '';
      dom.isimInput.addEventListener('input', () => {
        window.CocukOyuncu.kaydet(dom.isimInput.value);
        dom.haritaSelam.textContent = `Hello, ${oyuncuAd()}!`;
      });
    }

    haritaCiz();
  }

  window.__HALP_ING_DEBUG__ = {
    dogruId: () => (sorular[turIdx] ? sorular[turIdx].hedef.id : null)
  };

  document.addEventListener('DOMContentLoaded', baslat);
})();
