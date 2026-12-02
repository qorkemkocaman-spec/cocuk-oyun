/* ==========================================================================
   Halp — 60 Bölümlü Türkiye & Dünya Haritası Kaşifi (oyunlar/harita/game.js)
   3 Dünya: 🇹🇷 Güzel Türkiyem • 🌍 Kıtalar & Hayvanlar • 🚩 Dünya Bayrakları
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'cocuk_oyun_harita_ilerleme_v1';
  const TOPLAM_BOLUM = 60;
  const DUNYA_ACMA_HEDEF = 5;

  const DUNYALAR = [
    { id: 'tr', etiket: '🇹🇷 Türkiye', baslik: '🇹🇷 Güzel Türkiyem', alt: 'Bölüm 1–20 • Şehirler, ünlü simgeler ve yöresel lezzetler!', baslangic: 1, bitis: 20, sinif: 'dunya-tr' },
    { id: 'kita', etiket: '🌍 Kıtalar', baslik: '🌍 Kıtalar & Hayvanlar', alt: 'Bölüm 21–40 • Hangi sevimli hayvan hangi kıtada yaşar?', baslangic: 21, bitis: 40, sinif: 'dunya-kita' },
    { id: 'bayrak', etiket: '🚩 Bayraklar', baslik: '🚩 Dünya Bayrakları', alt: 'Bölüm 41–60 • Dünya ülkelerini, bayraklarını ve simgelerini tanı!', baslangic: 41, bitis: 60, sinif: 'dunya-bayrak' }
  ];

  const TR_SEHIRLER = [
    { id: 'istanbul', ad: 'İstanbul', ikon: '🌉', x: 100, y: 50, soru: 'İki kıtayı birleştiren büyük Boğaz Köprüsü hangi şehrimizdedir?', bilgi: 'İstanbul hem Asya hem Avrupa kıtasında toprağı olan eşsiz bir şehrimizdir!' },
    { id: 'ankara', ad: 'Ankara', ikon: '🏛️', x: 178, y: 79, soru: 'Türkiye’nin başkenti ve Anıtkabir’in bulunduğu şehir hangisidir?', bilgi: 'Ankara, Türkiye Cumhuriyetimizin başkentidir ve Anıtkabir burada yer alır!' },
    { id: 'izmir', ad: 'İzmir', ikon: '🕰️', x: 66, y: 112, soru: 'Ege kıyısında güzel Saat Kulesi ile ünlü şehrimiz hangisidir?', bilgi: 'İzmir, Ege Denizi kıyısında güneşi ve tarihi Saat Kulesi ile tanınır!' },
    { id: 'antalya', ad: 'Antalya', ikon: '🏖️', x: 148, y: 148, soru: 'Turkuaz denizleri ve güneşli plajlarıyla ünlü güney şehrimiz hangisidir?', bilgi: 'Antalya, Akdeniz’in masmavi denizi ve şelaleleriyle ünlüdür!' },
    { id: 'nevsehir', ad: 'Kapadokya', ikon: '🎈', x: 222, y: 108, soru: 'Gökyüzünde rengârenk balonların uçtuğu Peri Bacaları nerededir?', bilgi: 'Kapadokya’daki Peri Bacaları rüzgar ve yağmurun milyonlarca yılda şekillendirdiği harikalardır!' },
    { id: 'trabzon', ad: 'Trabzon', ikon: '🌲', x: 326, y: 55, soru: 'Karadeniz’in yemyeşil yaylaları ve fındığıyla ünlü şehrimiz hangisidir?', bilgi: 'Trabzon, Karadeniz kıyısında yemyeşil dağları ve Sümela Manastırı ile tanınır!' },
    { id: 'erzurum', ad: 'Erzurum', ikon: '⛷️', x: 364, y: 78, soru: 'Karlı Palandöken dağları ve kayak merkezleriyle ünlü şehrimiz hangisidir?', bilgi: 'Erzurum, Doğu Anadolu’da yüksek dağları ve temiz kar havasıyla bilinir!' },
    { id: 'gaziantep', ad: 'Gaziantep', ikon: '🥧', x: 286, y: 139, soru: 'Meşhur yeşil fıstıklı baklavasıyla dünyaca ünlü şehrimiz hangisidir?', bilgi: 'Gaziantep mutfağı ve Zeugma mozaikleri tüm dünyada çok ünlüdür!' },
    { id: 'van', ad: 'Van', ikon: '🐱', x: 404, y: 104, soru: 'Biri mavi biri kehribar gözlü bembeyaz kedisiyle ünlü şehrimiz hangisidir?', bilgi: 'Van Gölü Türkiye’nin en büyük gölüdür ve Van kedileri yüzmeyi çok sever!' },
    { id: 'canakkale', ad: 'Çanakkale', ikon: '🐴', x: 52, y: 72, soru: 'Tarihi Truva Atı heykelinin bulunduğu boğaz şehrimiz hangisidir?', bilgi: 'Çanakkale, Marmara ve Ege denizlerini bağlayan çok önemli tarihi bir şehrimizdir!' }
  ];

  const KITALAR = [
    { id: 'asya', ad: 'Asya', ikon: '🐼', x: 332, y: 72, soru: 'Sevimli Pandaların bambu yiyerek yaşadığı en büyük kıta hangisidir?', bilgi: 'Asya dünyanın en büyük kıtasıdır; pandalar ve kar leoparları burada yaşar!' },
    { id: 'afrika', ad: 'Afrika', ikon: '🦁', x: 232, y: 122, soru: 'Aslanların, zürafaların ve fillerin savanlarda yaşadığı kıta hangisidir?', bilgi: 'Afrika sıcak savanları, Nil Nehri ve görkemli canlılarıyla ünlüdür!' },
    { id: 'avrupa', ad: 'Avrupa', ikon: '🦊', x: 230, y: 58, soru: 'Kızıl tilkilerin ve yemyeşil ormanların bulunduğu kuzeybatı kıtası hangisidir?', bilgi: 'Avrupa kıtası birçok tarihi şehri ve güzel ormanları barındırır!' },
    { id: 'avustralya', ad: 'Avustralya', ikon: '🦘', x: 382, y: 152, soru: 'Zıplayan kanguruların ve okaliptüs yiyen koalaların kıtası hangisidir?', bilgi: 'Avustralya hem bir ülke hem bir kıtadır; kangurular yavrularını kesesinde taşır!' },
    { id: 'antarktika', ad: 'Antarktika', ikon: '🐧', x: 230, y: 196, soru: 'Buzulların üstünde penguenlerin yaşadığı en soğuk güney kıtası hangisidir?', bilgi: 'Antarktika tamamen buzlarla kaplıdır ve sevimli penguenlerin evidir!' },
    { id: 'k_amerika', ad: 'Kuzey Amerika', ikon: '🐻', x: 98, y: 66, soru: 'Boz ayıların ve dev sekoya ağaçlarının yaşadığı kıta hangisidir?', bilgi: 'Kuzey Amerika’da gökyüzüne uzanan dev sekoya ormanları bulunur!' },
    { id: 'g_amerika', ad: 'Güney Amerika', ikon: '🦙', x: 140, y: 144, soru: 'Amazon Ormanı ve sevimli lamaların yaşadığı kıta hangisidir?', bilgi: 'Güney Amerika’daki Amazon Ormanı Dünya’mızın en büyük yağmur ormanıdır!' }
  ];

  const ULKELER = [
    { id: 'turkiye', ad: 'Türkiye', ikon: '🏛️', soru: 'Kırmızı zemin üstünde beyaz ay ve yıldız hangi güzel ülkemizin bayrağıdır?', bilgi: 'Ay-yıldızlı al bayrağımız Türkiye Cumhuriyetimizin gurur simgesidir!' },
    { id: 'azerbaycan', ad: 'Azerbaycan', ikon: '🔥', soru: 'Mavi, kırmızı ve yeşil şeritli ay-yıldızlı bayrak hangi kardeş ülkenindir?', bilgi: 'Azerbaycan kardeş ülkemizdir; başkenti Hazar kıyısındaki Bakü’dür!' },
    { id: 'japonya', ad: 'Japonya', ikon: '🗻', soru: 'Beyaz zemin ortasında kırmızı güneş dairesi hangi ülkenin bayrağıdır?', bilgi: 'Japonya "Doğan Güneşin Ülkesi" olarak bilinir ve kiraz çiçekleriyle ünlüdür!' },
    { id: 'italya', ad: 'İtalya', ikon: '🍕', soru: 'Yeşil, beyaz ve kırmızı bayraklı, pizza ve makarnasıyla ünlü ülke hangisidir?', bilgi: 'İtalya haritada çizmeye benzer; ünlü Pisa Kulesi ve Roma buradadır!' },
    { id: 'misir', ad: 'Mısır', ikon: '🐪', soru: 'Büyük piramitlerin ve Nil Nehri’nin bulunduğu ülke hangisidir?', bilgi: 'Mısır’daki dev piramitler binlerce yıl önce yapılmış dünya harikalarıdır!' },
    { id: 'fransa', ad: 'Fransa', ikon: '🗼', soru: 'Mavi, beyaz, kırmızı bayraklı ve Eyfel Kulesi’yle ünlü ülke hangisidir?', bilgi: 'Fransa’nın başkenti Paris’teki demir Eyfel Kulesi çok yüksek ve meşhurdur!' },
    { id: 'brezilya', ad: 'Brezilya', ikon: '⚽', soru: 'Yeşil-sarı bayraklı, futbolu ve Amazon ormanıyla ünlü ülke hangisidir?', bilgi: 'Brezilya Güney Amerika’nın en büyük ülkesidir ve rengârenk papağanlarıyla bilinir!' },
    { id: 'ingiltere', ad: 'Birleşik Krallık', ikon: '🚌', soru: 'Kırmızı iki katlı otobüsleri ve Big Ben saat kulesiyle ünlü ülke hangisidir?', bilgi: 'Londra’daki dev Big Ben saat kulesi tüm dünyada çok tanınır!' },
    { id: 'kore', ad: 'Güney Kore', ikon: '🤖', soru: 'Beyaz zeminde kırmızı-mavi daireli bayrak hangi Asya ülkesinindir?', bilgi: 'Güney Kore teknolojisi, robotları ve geleneksel hanbok kıyafetleriyle ünlüdür!' },
    { id: 'almanya', ad: 'Almanya', ikon: '🏰', soru: 'Siyah, kırmızı ve sarı yatay şeritli bayrak hangi Avrupa ülkesinindir?', bilgi: 'Almanya masalsı şatoları ve büyük müzeleriyle tanınır!' }
  ];

  const dom = {
    ekranHarita: document.getElementById('ekran-harita'),
    ekranOyun: document.getElementById('ekran-oyun'),
    haritaSelam: document.getElementById('harita-selam'),
    dunyaSecici: document.getElementById('dunya-secici'),
    btnSiradaki: document.getElementById('btn-siradaki-bolum'),
    siradakiYazi: document.getElementById('siradaki-bolum-yazi'),
    haritaSahne: document.getElementById('harita-sahne'),
    haritaBaslik: document.getElementById('harita-dunya-baslik'),
    haritaAlt: document.getElementById('harita-dunya-alt'),
    haritaYildiz: document.getElementById('harita-dunya-yildiz'),
    haritaUyari: document.getElementById('harita-uyari'),
    bolumIzgara: document.getElementById('bolum-izgara'),
    btnHaritayaDon: document.getElementById('btn-haritaya-don'),
    btnSesOyun: document.getElementById('btn-ses-oyun'),
    bolumRozet: document.getElementById('oyun-bolum-rozet'),
    soruSayac: document.getElementById('soru-sayac'),
    balonMaskot: document.getElementById('balon-maskot'),
    balonMetin: document.getElementById('balon-metin'),
    soruGorsel: document.getElementById('soru-gorsel'),
    soruBaslik: document.getElementById('soru-baslik'),
    secenekIzgara: document.getElementById('secenek-izgara'),
    btnIpucu: document.getElementById('btn-ipucu'),
    zaferKatman: document.getElementById('zafer-katman'),
    zaferIkon: document.getElementById('zafer-ikon'),
    zaferYildizlar: document.getElementById('zafer-yildizlar'),
    zaferBaslik: document.getElementById('zafer-baslik'),
    zaferAlt: document.getElementById('zafer-alt'),
    zaferBilgiBaslik: document.getElementById('zafer-bilgi-baslik'),
    zaferBilgiMetin: document.getElementById('zafer-bilgi-metin'),
    btnZaferSonraki: document.getElementById('btn-zafer-sonraki'),
    btnZaferTekrar: document.getElementById('btn-zafer-tekrar'),
    btnZaferHarita: document.getElementById('btn-zafer-harita')
  };

  let ilerleme = ilerlemeYukle();
  let seciliDunyaId = 'tr';
  let aktifBolumNo = 1;
  let sorular = [];
  let soruIdx = 0;
  let hataSayisi = 0;
  let kilitli = false;

  function oyuncuAd() {
    const ad = window.CocukOyuncu ? window.CocukOyuncu.isim() : '';
    return (ad && ad.trim()) ? ad.trim() : 'Kaşif';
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

  /* 10 Ülkenin Gerçek, Keskin, Çevrimdışı Vektör Bayrakları (Emoji yerine tüm cihazlarda gerçek bayrak!) */
  function bayrakSvg(id, buyuk) {
    const cls = buyuk ? 'harita-bayrak-svg buyuk' : 'harita-bayrak-svg kucuk';
    const icerik = {
      turkiye: `
        <rect width="180" height="120" fill="#E30A17"/>
        <circle cx="66" cy="60" r="30" fill="#FFFFFF"/>
        <circle cx="74" cy="60" r="24" fill="#E30A17"/>
        <polygon points="95,60 105,63.5 105,74 111.5,65.5 121.5,68.8 115.5,60 121.5,51.2 111.5,54.5 105,46 105,56.5" fill="#FFFFFF"/>
      `,
      azerbaycan: `
        <rect width="180" height="40" y="0" fill="#00B5E2"/>
        <rect width="180" height="40" y="40" fill="#EF3340"/>
        <rect width="180" height="40" y="80" fill="#509E2F"/>
        <circle cx="85" cy="60" r="14" fill="#FFFFFF"/>
        <circle cx="89" cy="60" r="11" fill="#EF3340"/>
        <polygon points="103,52 105,57 110,55 106,59 111,60 106,61 110,65 105,63 103,68 101,63 96,65 100,61 95,60 100,59 96,55 101,57" fill="#FFFFFF"/>
      `,
      japonya: `
        <rect width="180" height="120" fill="#FFFFFF"/>
        <circle cx="90" cy="60" r="34" fill="#BC002D"/>
      `,
      italya: `
        <rect width="60" height="120" x="0" fill="#009246"/>
        <rect width="60" height="120" x="60" fill="#FFFFFF"/>
        <rect width="60" height="120" x="120" fill="#CE2B37"/>
      `,
      misir: `
        <rect width="180" height="40" y="0" fill="#CE1126"/>
        <rect width="180" height="40" y="40" fill="#FFFFFF"/>
        <rect width="180" height="40" y="80" fill="#111111"/>
        <path d="M90 46L96 52L103 51L100 62L95 66L97 73L90 70L83 73L85 66L80 62L77 51L84 52Z" fill="#C09300"/>
        <rect x="87" y="54" width="6" height="10" rx="1" fill="#FFFFFF"/>
      `,
      fransa: `
        <rect width="60" height="120" x="0" fill="#0055A4"/>
        <rect width="60" height="120" x="60" fill="#FFFFFF"/>
        <rect width="60" height="120" x="120" fill="#EF4135"/>
      `,
      brezilya: `
        <rect width="180" height="120" fill="#009C3B"/>
        <polygon points="90,14 164,60 90,106 16,60" fill="#FFDF00"/>
        <circle cx="90" cy="60" r="25" fill="#002776"/>
        <path d="M66 56Q90 48 114 63" stroke="#FFFFFF" stroke-width="5" fill="none"/>
      `,
      ingiltere: `
        <rect width="180" height="120" fill="#012169"/>
        <path d="M0 0L180 120M180 0L0 120" stroke="#FFFFFF" stroke-width="22"/>
        <path d="M0 0L180 120M180 0L0 120" stroke="#C8102E" stroke-width="10"/>
        <path d="M90 0V120M0 60H180" stroke="#FFFFFF" stroke-width="32"/>
        <path d="M90 0V120M0 60H180" stroke="#C8102E" stroke-width="18"/>
      `,
      kore: `
        <rect width="180" height="120" fill="#FFFFFF"/>
        <circle cx="90" cy="60" r="26" fill="#CD2E3A"/>
        <path d="M64 60A26 26 0 0 0 116 60A13 13 0 0 1 90 60A13 13 0 0 0 64 60Z" fill="#0047A0"/>
        <g stroke="#111111" stroke-width="4" stroke-linecap="square">
          <line x1="28" y1="30" x2="46" y2="18"/><line x1="33" y1="37" x2="51" y2="25"/><line x1="38" y1="44" x2="56" y2="32"/>
          <line x1="134" y1="18" x2="152" y2="30"/><line x1="129" y1="25" x2="147" y2="37"/><line x1="124" y1="32" x2="142" y2="44"/>
          <line x1="28" y1="90" x2="46" y2="102"/><line x1="33" y1="83" x2="51" y2="95"/><line x1="38" y1="76" x2="56" y2="88"/>
          <line x1="134" y1="102" x2="152" y2="90"/><line x1="129" y1="95" x2="147" y2="83"/><line x1="124" y1="88" x2="142" y2="76"/>
        </g>
      `,
      almanya: `
        <rect width="180" height="40" y="0" fill="#111111"/>
        <rect width="180" height="40" y="40" fill="#DD0000"/>
        <rect width="180" height="40" y="80" fill="#FFCE00"/>
      `
    };
    const svgIc = icerik[id] || `<rect width="180" height="120" fill="#E2E8F0"/>`;
    return `<svg viewBox="0 0 180 120" class="${cls}" role="img" aria-label="${id} bayrağı"><defs><clipPath id="fl-${id}-${buyuk ? 'b' : 'k'}"><rect width="180" height="120" rx="12"/></clipPath></defs><g clip-path="url(#fl-${id}-${buyuk ? 'b' : 'k'})">${svgIc}</g><rect x="1.5" y="1.5" width="177" height="117" rx="11" fill="none" stroke="rgba(15,23,42,0.18)" stroke-width="3"/></svg>`;
  }

  function haritaSvgCiz(tip, hedef) {
    if (tip === 'tr') {
      /* Gerçek Türkiye Haritası Silüeti: Trakya + Marmara + Anadolu + Tuz Gölü + Van Gölü + Kıbrıs */
      return `<svg viewBox="0 0 460 220" class="harita-tr-svg" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="tr-deniz" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#BAE6FD"/>
            <stop offset="100%" stop-color="#7DD3FC"/>
          </linearGradient>
          <linearGradient id="tr-kara" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FEF08A"/>
            <stop offset="60%" stop-color="#FDE68A"/>
            <stop offset="100%" stop-color="#FCD34D"/>
          </linearGradient>
        </defs>
        <rect width="460" height="220" rx="22" fill="url(#tr-deniz)"/>
        <!-- Deniz etiketleri -->
        <text x="235" y="22" text-anchor="middle" font-size="10.5" font-weight="900" fill="#0369A1" opacity="0.72" letter-spacing="2">KARADENİZ</text>
        <text x="25" y="128" text-anchor="middle" font-size="9.5" font-weight="900" fill="#0369A1" opacity="0.72" transform="rotate(-90 25 128)">EGE</text>
        <text x="195" y="208" text-anchor="middle" font-size="10.5" font-weight="900" fill="#0369A1" opacity="0.72" letter-spacing="2">AKDENİZ</text>

        <!-- Trakya (Avrupa Yakası) -->
        <path d="M36 30 L64 26 L88 38 L95 49 L81 56 L62 56 L47 68 L41 64 L44 52 L34 45 Z"
              fill="url(#tr-kara)" stroke="#B45309" stroke-width="2.6" stroke-linejoin="round"/>

        <!-- Anadolu (Asya Yakası — gerçek kıyı girinti ve çıkıntılarıyla) -->
        <path d="M101 49
                 L126 48 L154 38 L184 36 L208 28 L224 36 L246 46 L278 49 L314 54 L348 48 L374 38
                 L396 42 L412 56 L428 74 L424 94 L432 114 L428 134 L404 136 L376 132 L348 134
                 L316 140 L292 142 L272 146 L266 168 L256 164 L252 144 L236 144 L216 150
                 L192 167 L176 162 L158 148 L142 152 L126 164 L104 160 L82 152 L68 144 L76 134
                 L64 126 L68 114 L54 108 L58 96 L50 88 L56 76 L50 70 L66 64 L84 68 L100 60 Z"
              fill="url(#tr-kara)" stroke="#B45309" stroke-width="2.8" stroke-linejoin="round"/>

        <!-- Tuz Gölü ve Van Gölü -->
        <ellipse cx="195" cy="100" rx="8" ry="11" fill="#BAE6FD" stroke="#38BDF8" stroke-width="1.2"/>
        <path d="M374 100 Q384 92 396 98 Q398 108 386 112 Q374 110 374 100 Z" fill="#7DD3FC" stroke="#0284C7" stroke-width="1.4"/>

        <!-- Kıbrıs Adası -->
        <path d="M196 188 L216 184 L228 180 L220 192 L200 194 Z" fill="#FDE68A" stroke="#D97706" stroke-width="1.8" stroke-linejoin="round" opacity="0.88"/>

        <!-- Şehir işaret noktası ve simgesi -->
        <circle cx="${hedef.x}" cy="${hedef.y}" r="22" fill="rgba(239,68,68,0.24)"/>
        <circle cx="${hedef.x}" cy="${hedef.y}" r="13" fill="rgba(239,68,68,0.38)"/>
        <circle cx="${hedef.x}" cy="${hedef.y}" r="7.5" fill="#EF4444" stroke="#FFFFFF" stroke-width="2.5"/>
        <text x="${hedef.x}" y="${Math.max(32, hedef.y - 14)}" text-anchor="middle" font-size="24" fill="#1E293B">${hedef.ikon}</text>
      </svg>`;
    }
    if (tip === 'kita') {
      /* Gerçek Dünya Kıtaları Silüeti */
      return `<svg viewBox="0 0 460 220" class="harita-dunya-svg" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="dunya-okyanus" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#BAE6FD"/>
            <stop offset="100%" stop-color="#7DD3FC"/>
          </linearGradient>
        </defs>
        <rect width="460" height="220" rx="22" fill="url(#dunya-okyanus)"/>
        <!-- Kuzey Amerika -->
        <path d="M38 42 L68 30 L118 32 L144 46 L132 68 L118 82 L106 98 L94 94 L82 78 L58 68 L42 54 Z" fill="#86EFAC" stroke="#15803D" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Güney Amerika -->
        <path d="M112 104 L138 106 L160 124 L156 150 L140 176 L126 184 L118 164 L114 134 Z" fill="#4ADE80" stroke="#15803D" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Avrupa -->
        <path d="M196 42 L222 32 L252 38 L260 56 L248 72 L224 76 L204 70 L194 58 Z" fill="#86EFAC" stroke="#15803D" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Afrika -->
        <path d="M196 84 L232 82 L260 98 L266 122 L250 156 L232 172 L214 156 L204 126 L192 104 Z" fill="#FDE68A" stroke="#D97706" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Asya -->
        <path d="M258 38 L316 30 L386 38 L406 58 L394 86 L368 102 L344 114 L322 100 L300 108 L280 94 L264 76 L256 58 Z" fill="#86EFAC" stroke="#15803D" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Avustralya -->
        <path d="M352 136 L388 132 L410 148 L404 170 L376 174 L352 162 Z" fill="#FDBA74" stroke="#C2410C" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Antarktika -->
        <path d="M118 198 Q230 184 342 198 L330 212 L130 212 Z" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2" stroke-linejoin="round"/>
        <!-- Kıta işareti -->
        <circle cx="${hedef.x}" cy="${hedef.y}" r="22" fill="rgba(14,165,233,0.32)"/>
        <circle cx="${hedef.x}" cy="${hedef.y}" r="16" fill="rgba(255,255,255,0.82)"/>
        <text x="${hedef.x}" y="${hedef.y + 8}" text-anchor="middle" font-size="25" fill="#1E293B">${hedef.ikon}</text>
      </svg>`;
    }
    return `<div class="soru-bayrak-kutu">${bayrakSvg(hedef.id, true)}</div>`;
  }

  function balonGuncelle(metin, ifade) {
    dom.balonMetin.textContent = metin;
    if (window.CocukHalp) dom.balonMaskot.innerHTML = window.CocukHalp.yuzSvg(ifade || 'mutlu');
  }

  function haritaCiz() {
    dom.haritaSelam.textContent = `Hoş geldin, ${oyuncuAd()}!`;
    dom.dunyaSecici.innerHTML = '';
    DUNYALAR.forEach((d, idx) => {
      const acik = dunyaAcikMi(d);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dunya-btn' + (d.id === seciliDunyaId ? ' secili' : '') + (acik ? '' : ' kilitli-dunya');
      btn.innerHTML = `<span class="dunya-btn-etiket">${d.etiket}</span><span class="dunya-btn-yildiz">${acik ? `★ ${dunyaYildiz(d)}/60` : `🔒 ${dunyaTamam(DUNYALAR[idx - 1])}/${DUNYA_ACMA_HEDEF}`}</span>`;
      btn.addEventListener('click', () => {
        if (!acik) {
          dom.haritaUyari.textContent = `🔒 ${d.baslik} için önceki rotadan ${Math.max(1, DUNYA_ACMA_HEDEF - dunyaTamam(DUNYALAR[idx - 1]))} bölüm daha tamamla!`;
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

    const d = DUNYALAR.find((x) => x.id === seciliDunyaId) || DUNYALAR[0];
    dom.haritaSahne.className = `harita-sahne ${d.sinif}`;
    dom.haritaBaslik.textContent = d.baslik;
    dom.haritaAlt.textContent = d.alt;
    dom.haritaYildiz.textContent = `★ ${dunyaYildiz(d)} / 60`;
    const siradaki = siradakiBolumBul(d);
    dom.siradakiYazi.textContent = `🌍 Bölüm ${siradaki} Başla`;

    dom.bolumIzgara.innerHTML = '';
    for (let i = d.baslangic; i <= d.bitis; i++) {
      const y = bolumYildiz(i);
      const acik = bolumAcikMi(i);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bolum-dugum ' + (y > 0 ? 'tamam' : (acik && i === siradaki ? 'siradaki' : (acik ? 'tamam' : 'kilitli')));
      btn.innerHTML = acik
        ? `<span class="bolum-no">${i}</span><span class="bolum-yildiz">${'★'.repeat(y) + '☆'.repeat(3 - y)}</span>`
        : `<span class="bolum-no">${i}</span><span>🔒</span>`;
      if (acik) btn.addEventListener('click', () => bolumBaslat(i));
      dom.bolumIzgara.appendChild(btn);
    }
  }

  function soruCiz() {
    kilitli = false;
    const s = sorular[soruIdx];
    const d = bolumDunyasi(aktifBolumNo);
    const havuz = d.id === 'tr' ? TR_SEHIRLER : (d.id === 'kita' ? KITALAR : ULKELER);

    dom.soruSayac.textContent = `Soru ${soruIdx + 1}/${sorular.length}`;
    dom.soruGorsel.innerHTML = haritaSvgCiz(d.id, s);
    dom.soruBaslik.textContent = s.soru;
    dom.soruBaslik.dataset.sesKlip = `hsoru_${s.id}`;
    dom.soruBaslik.dataset.sesMetin = s.soru;

    const yanlislar = karistir(havuz.filter((x) => x.id !== s.id)).slice(0, 3);
    const secenekler = karistir([s].concat(yanlislar));
    dom.secenekIzgara.innerHTML = '';

    secenekler.forEach((sec) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'secenek-btn secenek-sesli-kart';
      btn.dataset.secId = sec.id;
      btn.innerHTML = `
        <span class="secenek-ikon">${sec.ikon}</span>
        <span class="secenek-ad">${sec.ad}</span>
        <span class="secenek-ses-btn" role="button" tabindex="0" aria-label="${sec.ad} seçeneğini Halp'ten dinle">🔊</span>
      `;
      const sesBtn = btn.querySelector('.secenek-ses-btn');
      const secOku = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (window.CocukSes) window.CocukSes.soruOku(sec.ad, `had_${sec.id}`, true);
      };
      sesBtn.addEventListener('click', secOku);
      sesBtn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') secOku(e);
      });

      btn.addEventListener('click', () => {
        if (kilitli) return;
        if (sec.id === s.id) {
          kilitli = true;
          btn.classList.add('dogru');
          if (window.CocukSes) window.CocukSes.yerlestir();
          balonGuncelle(`Süpersin ${oyuncuAd()}! ${s.ad}: ${s.bilgi}`, 'sevinc');
          setTimeout(() => {
            soruIdx += 1;
            if (soruIdx >= sorular.length) bolumuTamamla(s);
            else soruCiz();
          }, 850);
        } else {
          hataSayisi += 1;
          btn.classList.add('yanlis');
          btn.disabled = true;
          if (window.CocukSes) window.CocukSes.nazikUyari();
          balonGuncelle('Bir daha bakalım! Haritadaki işarete dikkat et.');
        }
      });
      dom.secenekIzgara.appendChild(btn);
    });

    /* Okuma-yazma bilmeyen çocuklar için soruyu Halp sesiyle otomatik oku (rehber açıksa kapanınca okur) */
    if (window.CocukSes && typeof window.CocukSes.soruOku === 'function') {
      window.CocukSes.soruOku(s.soru, `hsoru_${s.id}`, false);
    }
  }

  let zaferSesTimer = null;

  function bolumuTamamla(sonSoru) {
    if (zaferSesTimer) { clearTimeout(zaferSesTimer); zaferSesTimer = null; }
    const kazanilan = hataSayisi === 0 ? 3 : (hataSayisi <= 2 ? 2 : 1);
    const eski = bolumYildiz(aktifBolumNo);
    const fark = Math.max(0, kazanilan - eski);
    if (kazanilan > eski) {
      ilerleme.yildizlar[String(aktifBolumNo)] = kazanilan;
      ilerlemeKaydet();
    }
    if (fark > 0 && window.CocukYildiz) window.CocukYildiz.ekle(fark, 'harita');

    const haritaKlip = `harita_${sonSoru.id}`;
    const zKlip = kazanilan === 3 ? 'zafer_3' : (kazanilan === 2 ? 'zafer_2' : 'zafer_1');

    const dSon = bolumDunyasi(aktifBolumNo);
    if (dSon.id === 'bayrak') dom.zaferIkon.innerHTML = bayrakSvg(sonSoru.id, false);
    else dom.zaferIkon.textContent = sonSoru.ikon;
    dom.zaferYildizlar.innerHTML = yildizSvg(kazanilan >= 1) + yildizSvg(kazanilan >= 2) + yildizSvg(kazanilan >= 3);
    dom.zaferBaslik.textContent = `Bölüm ${aktifBolumNo} Keşfedildi!`;
    dom.zaferAlt.textContent = `🌍 ${kazanilan} Yıldız Kazandın!`;
    dom.zaferBilgiBaslik.textContent = `${sonSoru.ikon} ${sonSoru.ad}`;
    dom.zaferBilgiMetin.textContent = sonSoru.bilgi;
    dom.btnZaferSonraki.classList.toggle('gizli', aktifBolumNo >= TOPLAM_BOLUM);
    dom.zaferKatman.classList.remove('gizli');

    const dinleBtn = document.getElementById('btn-zafer-bilgi-dinle');
    if (dinleBtn) {
      dinleBtn.onclick = () => {
        if (zaferSesTimer) { clearTimeout(zaferSesTimer); zaferSesTimer = null; }
        if (window.CocukSes) window.CocukSes.halpKonus(haritaKlip, sonSoru.bilgi);
      };
    }

    if (window.CocukKonfeti) window.CocukKonfeti.patlat(95);
    if (window.CocukSes) {
      window.CocukSes.kazandin();
      zaferSesTimer = setTimeout(() => {
        zaferSesTimer = null;
        if (dom.zaferKatman.classList.contains('gizli')) return;
        if (typeof window.CocukSes.halpSiraliKonus === 'function') {
          window.CocukSes.halpSiraliKonus([zKlip, { klip: haritaKlip, metin: sonSoru.bilgi }]);
        } else {
          window.CocukSes.halpKonus(zKlip);
        }
      }, 450);
    }
  }

  function bolumBaslat(no) {
    if (zaferSesTimer) { clearTimeout(zaferSesTimer); zaferSesTimer = null; }
    aktifBolumNo = Math.max(1, Math.min(TOPLAM_BOLUM, no));
    const d = bolumDunyasi(aktifBolumNo);
    const havuz = d.id === 'tr' ? TR_SEHIRLER : (d.id === 'kita' ? KITALAR : ULKELER);
    const bas = (aktifBolumNo - 1) % havuz.length;
    sorular = [
      havuz[bas % havuz.length],
      havuz[(bas + 3) % havuz.length],
      havuz[(bas + 6) % havuz.length]
    ];
    soruIdx = 0;
    hataSayisi = 0;

    dom.ekranHarita.classList.add('gizli');
    dom.ekranOyun.classList.remove('gizli');
    dom.zaferKatman.classList.add('gizli');
    dom.bolumRozet.textContent = `Bölüm ${aktifBolumNo}`;
    balonGuncelle(`Haydi ${oyuncuAd()}, ${d.baslik} rotasında doğru yerleri bulalım!`);
    soruCiz();
  }

  function haritayaDon() {
    if (zaferSesTimer) { clearTimeout(zaferSesTimer); zaferSesTimer = null; }
    if (window.CocukSes) window.CocukSes.sustur();
    dom.zaferKatman.classList.add('gizli');
    dom.ekranOyun.classList.add('gizli');
    dom.ekranHarita.classList.remove('gizli');
    seciliDunyaId = bolumDunyasi(aktifBolumNo).id;
    haritaCiz();
  }

  function ipucuKullan() {
    if (kilitli) return;
    const s = sorular[soruIdx];
    const btn = dom.secenekIzgara.querySelector(`[data-sec-id="${s.id}"]`);
    if (btn) btn.classList.add('ipucu-parla');
    balonGuncelle(`💡 Halp İpucu: Parlayan kartı seçebilirsin — ${s.ad}!`, 'sevinc');
    if (window.CocukSes) window.CocukSes.halpKonus('ipucu');
  }

  function baslat() {
    if (window.CocukEkran && typeof window.CocukEkran.baslat === 'function') window.CocukEkran.baslat();
    dom.btnSiradaki.addEventListener('click', () => {
      const d = DUNYALAR.find((x) => x.id === seciliDunyaId) || DUNYALAR[0];
      bolumBaslat(siradakiBolumBul(d));
    });
    dom.btnHaritayaDon.addEventListener('click', haritayaDon);
    dom.btnIpucu.addEventListener('click', ipucuKullan);
    dom.btnZaferSonraki.addEventListener('click', () => bolumBaslat(Math.min(TOPLAM_BOLUM, aktifBolumNo + 1)));
    dom.btnZaferTekrar.addEventListener('click', () => bolumBaslat(aktifBolumNo));
    dom.btnZaferHarita.addEventListener('click', haritayaDon);
    dom.btnSesOyun.addEventListener('click', () => {
      if (window.CocukSes) window.CocukSes.degistir();
      dom.btnSesOyun.textContent = (window.CocukSes && !window.CocukSes.acikMi()) ? '🔇' : '🔊';
    });
    dom.btnSesOyun.textContent = '🔊';
    haritaCiz();
  }

  document.addEventListener('DOMContentLoaded', baslat);
})();
