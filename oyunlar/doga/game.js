/* ==========================================================================
   Halp — Doğa ve Bilim Kaşifi (oyunlar/doga/game.js)
   - 60 bölümlü (3 dünya × 20 bölüm) doğa, mevsimler ve çevre bilinci macerası:
     • Dünya 1 (1–20): Yaşam Alanları (Kara • Su • Hava) ve Canlı/Cansız
     • Dünya 2 (21–40): Dört Mevsim (İlkbahar • Yaz • Sonbahar • Kış)
     • Dünya 3 (41–60): Geri Dönüşüm Kutuları (Kağıt/Plastik/Cam/Organik) ve Sağlıklı Besinler
   - 5 bölümde sonraki dünyayı açma kuralı (DUNYA_ACMA_HEDEF = 5)
   - Ortak yıldız havuzu (CocukYildiz) ve Halp'in onaylı çocuk sesi
   ========================================================================== */
(function () {
  'use strict';

  const PROGRESS_KEY = 'cocuk_oyun_doga_saga_v1';
  const DUNYA_ACMA_HEDEF = 5;
  const TUR_SAYISI = 5;

  /* ========================================================================
     1. 3 Dünya ve 60 Bölüm Tanımı
     ======================================================================== */
  const DUNYALAR = [
    {
      id: 'dunya-1',
      sinif: 'dunya-yasam',
      btnSinif: 'dunya-1',
      ad: 'Yaşam Alanları',
      kisaAd: 'Yaşam',
      boyutEtiket: 'Kara•Su•Hava',
      altAciklama: 'Hayvanların yaşadığı yeri bul, canlı ve cansızları ayır!',
      ilkBolum: 1,
      sonBolum: 20
    },
    {
      id: 'dunya-2',
      sinif: 'dunya-mevsim',
      btnSinif: 'dunya-2',
      ad: 'Dört Mevsim',
      kisaAd: 'Mevsimler',
      boyutEtiket: '4 Mevsim',
      altAciklama: 'İlkbahar, yaz, sonbahar ve kış mevsimlerini keşfet!',
      ilkBolum: 21,
      sonBolum: 40
    },
    {
      id: 'dunya-3',
      sinif: 'dunya-eko',
      btnSinif: 'dunya-3',
      ad: 'Eko Kahraman',
      kisaAd: 'Doğa Dostu',
      boyutEtiket: '♻️ • 🥗',
      altAciklama: 'Geri dönüşüm kutularını ve sağlıklı besinleri ayır!',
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
        tip: i < 15 ? 'yasam' : 'canli',
        konuKisa: i < 15 ? 'Yaşam' : 'Canlı',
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
        tip: 'mevsim',
        konuKisa: 'Mevsim',
        secenekAdet: i < 8 ? 3 : 4,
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
        tip: i < 12 ? 'geridonusum' : 'besin',
        konuKisa: i < 12 ? '♻️ Kutu' : '🥗 Besin',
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
     2. Kategori Tanımları (Renkli Kod İçi SVG İkonlu)
     ======================================================================== */
  const KATEGORILER = {
    yasam: [
      {
        id: 'kara', ad: 'Kara', alt: 'Orman & Toprak', zemin: '#E9FBF0', kenar: '#2EC982',
        svg: `<svg viewBox="0 0 64 64" fill="none"><rect x="6" y="42" width="52" height="14" rx="7" fill="#52C478"/><rect x="28" y="34" width="8" height="14" rx="2" fill="#8C5932"/><path d="M32 10L48 34H16L32 10Z" fill="#22A559" stroke="#14733C" stroke-width="2.2" stroke-linejoin="round"/></svg>`
      },
      {
        id: 'su', ad: 'Su', alt: 'Deniz & Okyanus', zemin: '#E8F6FF', kenar: '#3D8BFF',
        svg: `<svg viewBox="0 0 64 64" fill="none"><path d="M8 38C14 32 22 32 28 38C34 44 42 44 48 38C51 35 54 34 56 34V52H8V38Z" fill="#3D8BFF"/><path d="M8 28C14 22 22 22 28 28C34 34 42 34 48 28C51 25 54 24 56 24" stroke="#60B6FF" stroke-width="4" stroke-linecap="round"/><circle cx="22" cy="18" r="4" fill="#93D5FF"/><circle cx="44" cy="16" r="3" fill="#93D5FF"/></svg>`
      },
      {
        id: 'hava', ad: 'Hava', alt: 'Gökyüzü', zemin: '#F3EEFF', kenar: '#8A6CE8',
        svg: `<svg viewBox="0 0 64 64" fill="none"><circle cx="44" cy="20" r="9" fill="#FFD133"/><path d="M16 44H46C51 44 55 40 55 35C55 30 51 26 46 26C45 20 39 16 33 16C26 16 20 21 19 28C14 29 10 33 10 38C10 41.5 12.8 44 16 44Z" fill="#DCEBFF" stroke="#74A8F0" stroke-width="2.4"/></svg>`
      }
    ],
    canli: [
      {
        id: 'canli', ad: 'Canlı', alt: 'Büyür & Nefes Alır', zemin: '#E9FBF0', kenar: '#2EC982',
        svg: `<svg viewBox="0 0 64 64" fill="none"><path d="M32 52V26" stroke="#22A559" stroke-width="4.5" stroke-linecap="round"/><path d="M32 34C22 32 16 24 18 16C26 16 32 22 32 34Z" fill="#3BD47E" stroke="#167A40" stroke-width="2.2"/><path d="M32 28C42 26 48 18 46 10C38 10 32 16 32 28Z" fill="#22A559" stroke="#167A40" stroke-width="2.2"/></svg>`
      },
      {
        id: 'cansiz', ad: 'Cansız', alt: 'Eşya & Madde', zemin: '#F5F2EB', kenar: '#94A3B8',
        svg: `<svg viewBox="0 0 64 64" fill="none"><path d="M14 48L20 24L38 18L52 32L46 50H14Z" fill="#94A3B8" stroke="#475569" stroke-width="2.6" stroke-linejoin="round"/><circle cx="28" cy="34" r="3" fill="#CBD5E1"/></svg>`
      }
    ],
    mevsim: [
      {
        id: 'ilkbahar', ad: 'İlkbahar', alt: 'Çiçekler Açar', zemin: '#FFF0F7', kenar: '#EC4899',
        svg: `<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="18" r="8" fill="#FF78B3"/><circle cx="44" cy="27" r="8" fill="#FF78B3"/><circle cx="39" cy="40" r="8" fill="#FF78B3"/><circle cx="25" cy="40" r="8" fill="#FF78B3"/><circle cx="20" cy="27" r="8" fill="#FF78B3"/><circle cx="32" cy="30" r="9" fill="#FFD133"/></svg>`
      },
      {
        id: 'yaz', ad: 'Yaz', alt: 'Sıcak & Güneşli', zemin: '#FFF9DF', kenar: '#F59E0B',
        svg: `<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="14" fill="#FFD133" stroke="#D98A00" stroke-width="2.4"/><g stroke="#FF9F1C" stroke-width="3.6" stroke-linecap="round"><line x1="32" y1="8" x2="32" y2="14"/><line x1="32" y1="50" x2="32" y2="56"/><line x1="8" y1="32" x2="14" y2="32"/><line x1="50" y1="32" x2="56" y2="32"/><line x1="15" y1="15" x2="19" y2="19"/><line x1="45" y1="45" x2="49" y2="49"/><line x1="49" y1="15" x2="45" y2="19"/><line x1="19" y1="45" x2="15" y2="49"/></g></svg>`
      },
      {
        id: 'sonbahar', ad: 'Sonbahar', alt: 'Yapraklar Dökülür', zemin: '#FFF2E5', kenar: '#EA7317',
        svg: `<svg viewBox="0 0 64 64" fill="none"><path d="M32 10C44 18 50 32 42 46C38 50 34 52 32 52C30 52 26 50 22 46C14 32 20 18 32 10Z" fill="#FF8C24" stroke="#B85200" stroke-width="2.4"/><path d="M32 18V56M32 32L24 26M32 40L40 34" stroke="#9C4200" stroke-width="2.4" stroke-linecap="round"/></svg>`
      },
      {
        id: 'kis', ad: 'Kış', alt: 'Karlı & Soğuk', zemin: '#EAF6FF', kenar: '#38BDF8',
        svg: `<svg viewBox="0 0 64 64" fill="none"><g stroke="#38BDF8" stroke-width="3.6" stroke-linecap="round"><line x1="32" y1="10" x2="32" y2="54"/><line x1="10" y1="32" x2="54" y2="32"/><line x1="16" y1="16" x2="48" y2="48"/><line x1="48" y1="16" x2="16" y2="48"/></g><circle cx="32" cy="32" r="6" fill="#BAE6FD" stroke="#0284C7" stroke-width="2.2"/></svg>`
      }
    ],
    geridonusum: [
      {
        id: 'kagit', ad: 'Kağıt', alt: 'Mavi Kutu', zemin: '#E8F3FF', kenar: '#3B82F6',
        svg: `<svg viewBox="0 0 64 64" fill="none"><rect x="14" y="18" width="36" height="38" rx="6" fill="#3B82F6" stroke="#1D4ED8" stroke-width="2.4"/><rect x="10" y="12" width="44" height="8" rx="4" fill="#60A5FA" stroke="#1D4ED8" stroke-width="2.2"/><text x="32" y="44" text-anchor="middle" font-size="20" fill="#FFFFFF">♻</text></svg>`
      },
      {
        id: 'plastik', ad: 'Plastik', alt: 'Sarı Kutu', zemin: '#FFF9DF', kenar: '#F59E0B',
        svg: `<svg viewBox="0 0 64 64" fill="none"><rect x="14" y="18" width="36" height="38" rx="6" fill="#FBBF24" stroke="#B45309" stroke-width="2.4"/><rect x="10" y="12" width="44" height="8" rx="4" fill="#FDE047" stroke="#B45309" stroke-width="2.2"/><text x="32" y="44" text-anchor="middle" font-size="20" fill="#78350F">♻</text></svg>`
      },
      {
        id: 'cam', ad: 'Cam', alt: 'Yeşil Kutu', zemin: '#E9FBF0', kenar: '#22C55E',
        svg: `<svg viewBox="0 0 64 64" fill="none"><rect x="14" y="18" width="36" height="38" rx="6" fill="#22C55E" stroke="#15803D" stroke-width="2.4"/><rect x="10" y="12" width="44" height="8" rx="4" fill="#4ADE80" stroke="#15803D" stroke-width="2.2"/><text x="32" y="44" text-anchor="middle" font-size="20" fill="#FFFFFF">♻</text></svg>`
      },
      {
        id: 'organik', ad: 'Organik', alt: 'Kahverengi Kutu', zemin: '#F7EFE7', kenar: '#A16207',
        svg: `<svg viewBox="0 0 64 64" fill="none"><rect x="14" y="18" width="36" height="38" rx="6" fill="#A16207" stroke="#713F12" stroke-width="2.4"/><rect x="10" y="12" width="44" height="8" rx="4" fill="#CA8A04" stroke="#713F12" stroke-width="2.2"/><text x="32" y="44" text-anchor="middle" font-size="19" fill="#FEF3C7">🌱</text></svg>`
      }
    ],
    besin: [
      {
        id: 'saglikli', ad: 'Sağlıklı Besin', alt: 'Güç ve Vitamin', zemin: '#E9FBF0', kenar: '#22A559',
        svg: `<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="36" r="18" fill="#22C55E" stroke="#15803D" stroke-width="2.6"/><path d="M23 36L29 42L42 29" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`
      },
      {
        id: 'arasira', ad: 'Ara Sıra', alt: 'Çok Şekerli / Tuzlu', zemin: '#FFF1F2', kenar: '#F43F5E',
        svg: `<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="24" r="14" fill="#FF78B3" stroke="#BE185D" stroke-width="2.4"/><path d="M24 24C26 19 38 19 40 24" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/><line x1="32" y1="38" x2="32" y2="56" stroke="#94A3B8" stroke-width="4" stroke-linecap="round"/></svg>`
      }
    ]
  };

  /* ========================================================================
     3. Keşif Öğeleri (Her Öğe İçin Özel Çevrimdışı SVG + Eğitici Mini Bilgi)
     ======================================================================== */
  const OGELER = {
    yasam: [
      { id: 'aslan', ad: 'Aslan', kat: 'kara', bilgi: 'Aslanlar geniş savanlarda ve karada yaşar!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="28" fill="#FF9F1C"/><circle cx="40" cy="41" r="19" fill="#FFD166" stroke="#B86B00" stroke-width="2.4"/><circle cx="33" cy="38" r="3" fill="#2B3044"/><circle cx="47" cy="38" r="3" fill="#2B3044"/><path d="M36 45H44L40 49Z" fill="#B85A18"/><path d="M35 53Q40 56 45 53" stroke="#2B3044" stroke-width="2.2" stroke-linecap="round"/></svg>` },
      { id: 'fil', ad: 'Fil', kat: 'kara', bilgi: 'Filler karada yaşayan en büyük hayvanlardır!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><ellipse cx="20" cy="36" rx="13" ry="18" fill="#8EA6C9" stroke="#455A7A" stroke-width="2.4"/><ellipse cx="60" cy="36" rx="13" ry="18" fill="#8EA6C9" stroke="#455A7A" stroke-width="2.4"/><circle cx="40" cy="38" r="19" fill="#A7BCE0" stroke="#455A7A" stroke-width="2.4"/><path d="M36 46V63C36 67 43 68 45 64" stroke="#455A7A" stroke-width="6" stroke-linecap="round"/><circle cx="33" cy="35" r="3" fill="#2B3044"/><circle cx="47" cy="35" r="3" fill="#2B3044"/></svg>` },
      { id: 'tavsan', ad: 'Tavşan', kat: 'kara', bilgi: 'Tavşanlar çayırlarda zıplayarak dolaşır!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><ellipse cx="30" cy="22" rx="7" ry="16" fill="#FFFFFF" stroke="#6E758A" stroke-width="2.4"/><ellipse cx="50" cy="22" rx="7" ry="16" fill="#FFFFFF" stroke="#6E758A" stroke-width="2.4"/><circle cx="40" cy="49" r="20" fill="#FFFFFF" stroke="#6E758A" stroke-width="2.4"/><circle cx="33" cy="47" r="3" fill="#2B3044"/><circle cx="47" cy="47" r="3" fill="#2B3044"/><circle cx="40" cy="53" r="3" fill="#FF7B9C"/></svg>` },
      { id: 'ayi', ad: 'Ayı', kat: 'kara', bilgi: 'Ayılar ormanlarda yaşar ve balı çok sever!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><circle cx="22" cy="24" r="10" fill="#9C6644" stroke="#5A3619" stroke-width="2.4"/><circle cx="58" cy="24" r="10" fill="#9C6644" stroke="#5A3619" stroke-width="2.4"/><circle cx="40" cy="44" r="23" fill="#B07A56" stroke="#5A3619" stroke-width="2.6"/><ellipse cx="40" cy="51" rx="11" ry="8" fill="#E6C5A5"/><circle cx="32" cy="40" r="3" fill="#2B3044"/><circle cx="48" cy="40" r="3" fill="#2B3044"/><circle cx="40" cy="48" r="3.2" fill="#2B3044"/></svg>` },
      { id: 'balik', ad: 'Balık', kat: 'su', bilgi: 'Balıklar solungaçlarıyla suyun içinde nefes alır!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M56 40L72 24V56L56 40Z" fill="#FF8C42" stroke="#9C4500" stroke-width="2.4"/><ellipse cx="36" cy="40" rx="24" ry="17" fill="#3CC7F4" stroke="#116B8A" stroke-width="2.4"/><circle cx="23" cy="36" r="3.6" fill="#2B3044"/></svg>` },
      { id: 'ahtapot', ad: 'Ahtapot', kat: 'su', bilgi: 'Ahtapotların sekiz kolu vardır ve denizde yaşar!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M18 58C16 48 24 46 25 54M29 63C29 52 36 51 37 59M43 59C44 51 51 52 51 63M55 54C56 46 64 48 62 58" stroke="#9B6BFF" stroke-width="6.5" stroke-linecap="round"/><circle cx="40" cy="34" r="20" fill="#B185FF" stroke="#683CC9" stroke-width="2.6"/><circle cx="33" cy="33" r="3.2" fill="#2B3044"/><circle cx="47" cy="33" r="3.2" fill="#2B3044"/><path d="M35 41Q40 45 45 41" stroke="#2B3044" stroke-width="2.2" stroke-linecap="round"/></svg>` },
      { id: 'balina', ad: 'Balina', kat: 'su', bilgi: 'Balinalar okyanuslarda yüzen dev dostlarımızdır!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M36 16C34 11 28 10 26 14M38 16C40 11 46 10 48 14" stroke="#60B6FF" stroke-width="3" stroke-linecap="round"/><path d="M12 46C12 30 26 24 44 26C56 27 64 36 64 46L74 36V56L62 49C56 57 42 60 28 58C18 57 12 52 12 46Z" fill="#3B82F6" stroke="#1D4ED8" stroke-width="2.4"/><circle cx="24" cy="41" r="3" fill="#FFFFFF"/></svg>` },
      { id: 'denizyildizi', ad: 'Deniz Yıldızı', kat: 'su', bilgi: 'Deniz yıldızları okyanus tabanında yaşar!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M40 10L49 28L69 31L54 45L58 65L40 55L22 65L26 45L11 31L31 28Z" fill="#FF7B54" stroke="#B83B1A" stroke-width="2.6" stroke-linejoin="round"/><circle cx="34" cy="40" r="2.8" fill="#2B3044"/><circle cx="46" cy="40" r="2.8" fill="#2B3044"/><path d="M36 47Q40 50 44 47" stroke="#2B3044" stroke-width="2.2" stroke-linecap="round"/></svg>` },
      { id: 'kus', ad: 'Kuş', kat: 'hava', bilgi: 'Kuşlar kanat çırparak gökyüzünde özgürce uçar!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M12 48L24 42C24 28 34 20 46 22C56 23 62 30 62 40L72 44L62 49C59 58 50 64 38 64C26 64 16 58 12 48Z" fill="#4DC9F6" stroke="#187BA0" stroke-width="2.6"/><circle cx="53" cy="34" r="3" fill="#2B3044"/></svg>` },
      { id: 'kelebek', ad: 'Kelebek', kat: 'hava', bilgi: 'Kelebekler rengarenk kanatlarıyla çiçekten çiçeğe uçar!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M38 38C28 16 8 14 10 32C11 42 22 44 36 42C20 46 14 58 24 64C32 69 38 56 38 46Z" fill="#FF6FA5" stroke="#992052" stroke-width="2.4"/><path d="M42 38C52 16 72 14 70 32C69 42 58 44 44 42C60 46 66 58 56 64C48 69 42 56 42 46Z" fill="#FF6FA5" stroke="#992052" stroke-width="2.4"/><rect x="37" y="24" width="6" height="36" rx="3" fill="#4A3B5C"/></svg>` },
      { id: 'ari', ad: 'Arı', kat: 'hava', bilgi: 'Arılar uçarak çiçeklerden bal toplar!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><ellipse cx="32" cy="24" rx="11" ry="7" transform="rotate(-20 32 24)" fill="#DFF4FF" stroke="#74B9FF" stroke-width="2.2"/><ellipse cx="48" cy="24" rx="11" ry="7" transform="rotate(20 48 24)" fill="#DFF4FF" stroke="#74B9FF" stroke-width="2.2"/><ellipse cx="40" cy="46" rx="22" ry="16" fill="#FFD133" stroke="#2B3044" stroke-width="2.4"/><path d="M34 31V61M46 31V61" stroke="#2B3044" stroke-width="5"/><circle cx="25" cy="44" r="2.8" fill="#2B3044"/></svg>` },
      { id: 'baykus', ad: 'Baykuş', kat: 'hava', bilgi: 'Baykuşlar geceleri sessizce süzülerek uçar!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><ellipse cx="40" cy="46" rx="22" ry="24" fill="#A16207" stroke="#5A3619" stroke-width="2.6"/><circle cx="31" cy="36" r="9" fill="#FFFFFF" stroke="#5A3619" stroke-width="2.2"/><circle cx="49" cy="36" r="9" fill="#FFFFFF" stroke="#5A3619" stroke-width="2.2"/><circle cx="31" cy="36" r="4" fill="#2B3044"/><circle cx="49" cy="36" r="4" fill="#2B3044"/><path d="M36 44H44L40 51Z" fill="#FF9F1C"/></svg>` }
    ],
    canli: [
      { id: 'cicek', ad: 'Çiçek', kat: 'canli', bilgi: 'Çiçekler su ve güneş ışığıyla büyüyen canlılardır!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M40 46V72" stroke="#2EC982" stroke-width="5" stroke-linecap="round"/><circle cx="40" cy="20" r="10" fill="#FF6FA5"/><circle cx="55" cy="31" r="10" fill="#FF6FA5"/><circle cx="49" cy="47" r="10" fill="#FF6FA5"/><circle cx="31" cy="47" r="10" fill="#FF6FA5"/><circle cx="25" cy="31" r="10" fill="#FF6FA5"/><circle cx="40" cy="34" r="11" fill="#FFD133"/></svg>` },
      { id: 'agac', ad: 'Ağaç', kat: 'canli', bilgi: 'Ağaçlar kökleriyle su içer ve büyüyen canlılardır!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><rect x="34" y="46" width="12" height="24" rx="3" fill="#8C5932"/><circle cx="40" cy="32" r="22" fill="#2EC982" stroke="#147D4B" stroke-width="2.6"/></svg>` },
      { id: 'kedi_c', ad: 'Kedi', kat: 'canli', bilgi: 'Kediler nefes alır, beslenir ve büyür; yani canlıdır!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M18 32L14 14L31 24H49L66 14L62 32C66 44 58 64 40 64C22 64 14 44 18 32Z" fill="#FFB347" stroke="#8C4F00" stroke-width="2.6"/><circle cx="32" cy="42" r="3.4" fill="#2B3044"/><circle cx="48" cy="42" r="3.4" fill="#2B3044"/></svg>` },
      { id: 'tas', ad: 'Taş', kat: 'cansiz', bilgi: 'Taşlar büyümez ve nefes almaz; cansız varlıklardır!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M14 58L22 28L46 20L66 38L58 60H14Z" fill="#94A3B8" stroke="#475569" stroke-width="2.8" stroke-linejoin="round"/></svg>` },
      { id: 'top', ad: 'Top', kat: 'cansiz', bilgi: 'Oyun topu kendi kendine büyüyemez, cansız bir eşyadır!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="26" fill="#FF595E" stroke="#9E1E24" stroke-width="2.8"/><path d="M22 22C34 32 46 32 58 22M22 58C34 48 46 48 58 58" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/></svg>` },
      { id: 'kalem', ad: 'Kalem', kat: 'cansiz', bilgi: 'Kalem resim çizmemize yardım eden cansız bir eşyadır!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><g transform="rotate(-35 40 40)"><rect x="32" y="14" width="16" height="44" rx="3" fill="#FFD133" stroke="#B87E00" stroke-width="2.6"/><polygon points="32,58 48,58 40,72" fill="#FFE0B5" stroke="#B87E00" stroke-width="2.4"/><rect x="32" y="10" width="16" height="8" rx="2" fill="#FF78B3"/></g></svg>` }
    ],
    mevsim: [
      { id: 'kardanadam', ad: 'Kardan Adam', kat: 'kis', bilgi: 'Kardan adam soğuk kış günlerinde kar yağınca yapılır!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><circle cx="40" cy="52" r="18" fill="#FFFFFF" stroke="#6CA6D9" stroke-width="2.6"/><circle cx="40" cy="27" r="13" fill="#FFFFFF" stroke="#6CA6D9" stroke-width="2.6"/><path d="M40 27L51 30L40 32Z" fill="#FF9F1C"/><circle cx="35" cy="25" r="2.2" fill="#2B3044"/><circle cx="45" cy="25" r="2.2" fill="#2B3044"/><path d="M29 38H51" stroke="#FF595E" stroke-width="5" stroke-linecap="round"/></svg>` },
      { id: 'kartanesi', ad: 'Kar Tanesi', kat: 'kis', bilgi: 'Her kar tanesinin deseni birbirinden farklıdır ve kışın yağar!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><g stroke="#38BDF8" stroke-width="5" stroke-linecap="round"><line x1="40" y1="10" x2="40" y2="70"/><line x1="10" y1="40" x2="70" y2="40"/><line x1="18" y1="18" x2="62" y2="62"/><line x1="62" y1="18" x2="18" y2="62"/></g><circle cx="40" cy="40" r="8" fill="#E0F2FE" stroke="#0284C7" stroke-width="2.6"/></svg>` },
      { id: 'bere', ad: 'Sıcak Bere', kat: 'kis', bilgi: 'Kışın üşümemek için kalın bere ve atkı takarız!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><circle cx="40" cy="18" r="8" fill="#FFD166" stroke="#B87E00" stroke-width="2.2"/><path d="M16 52C16 32 26 22 40 22C54 22 64 32 64 52Z" fill="#3B82F6" stroke="#1D4ED8" stroke-width="2.6"/><rect x="13" y="48" width="54" height="14" rx="7" fill="#60A5FA" stroke="#1D4ED8" stroke-width="2.6"/></svg>` },
      { id: 'dondurma', ad: 'Dondurma', kat: 'yaz', bilgi: 'Sıcak yaz günlerinde dondurma bizi serinletir!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><polygon points="28,42 52,42 40,72" fill="#F4B860" stroke="#9C6418" stroke-width="2.6"/><circle cx="40" cy="30" r="16" fill="#FF78B3" stroke="#B52B6B" stroke-width="2.6"/></svg>` },
      { id: 'karpuz', ad: 'Karpuz', kat: 'yaz', bilgi: 'Tatlı ve sulu karpuzlar yaz mevsiminde yetişir!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M10 34A30 30 0 0 0 70 34Z" fill="#22A559" stroke="#146B38" stroke-width="2.6"/><path d="M16 34A24 24 0 0 0 64 34Z" fill="#FF595E"/><circle cx="32" cy="44" r="2.4" fill="#2B3044"/><circle cx="40" cy="48" r="2.4" fill="#2B3044"/><circle cx="48" cy="44" r="2.4" fill="#2B3044"/></svg>` },
      { id: 'gozluk', ad: 'Güneş Gözlüğü', kat: 'yaz', bilgi: 'Parlak yaz güneşinde gözlerimizi güneş gözlüğü korur!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><rect x="10" y="30" width="24" height="18" rx="7" fill="#2B3044" stroke="#FF9F1C" stroke-width="3.5"/><rect x="46" y="30" width="24" height="18" rx="7" fill="#2B3044" stroke="#FF9F1C" stroke-width="3.5"/><path d="M34 38H46" stroke="#FF9F1C" stroke-width="4"/></svg>` },
      { id: 'yaprak', ad: 'Sarı Yaprak', kat: 'sonbahar', bilgi: 'Sonbaharda ağaçların yaprakları sararıp dökülür!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M40 10C56 20 62 38 52 56C46 62 42 64 40 64C38 64 34 62 28 56C18 38 24 20 40 10Z" fill="#FF8C24" stroke="#A64800" stroke-width="2.6"/><path d="M40 20V72" stroke="#8C3B00" stroke-width="3" stroke-linecap="round"/></svg>` },
      { id: 'palamut', ad: 'Meşe Palamudu', kat: 'sonbahar', bilgi: 'Sincaplar sonbaharda meşe palamudu toplar!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M40 12V22" stroke="#713F12" stroke-width="4" stroke-linecap="round"/><path d="M22 36C22 54 30 66 40 68C50 66 58 54 58 36H22Z" fill="#D98A3C" stroke="#7A4414" stroke-width="2.6"/><path d="M18 36C18 24 28 20 40 20C52 20 62 24 62 36Z" fill="#8C5932" stroke="#5A3619" stroke-width="2.6"/></svg>` },
      { id: 'semsiye_m', ad: 'Yağmur Şemsiyesi', kat: 'sonbahar', bilgi: 'Sonbaharda serin yağmurlar başlar, şemsiye bizi korur!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M12 42C14 20 26 14 40 14C54 14 66 20 68 42Z" fill="#F59E0B" stroke="#B45309" stroke-width="2.6"/><path d="M40 14V60C40 66 32 67 30 62" stroke="#7A4B2A" stroke-width="4" stroke-linecap="round"/></svg>` },
      { id: 'gokkusagi', ad: 'Gökkuşağı', kat: 'ilkbahar', bilgi: 'İlkbahar yağmurlarından sonra güneş açınca gökkuşağı çıkar!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M12 58A28 28 0 0 1 68 58" stroke="#FF595E" stroke-width="7" stroke-linecap="round"/><path d="M20 58A20 20 0 0 1 60 58" stroke="#FFD133" stroke-width="7" stroke-linecap="round"/><path d="M28 58A12 12 0 0 1 52 58" stroke="#3D8BFF" stroke-width="7" stroke-linecap="round"/></svg>` },
      { id: 'papatya', ad: 'Açan Çiçekler', kat: 'ilkbahar', bilgi: 'İlkbaharda doğa uyanır ve rengarenk çiçekler açar!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M40 46V70" stroke="#22A559" stroke-width="5" stroke-linecap="round"/><circle cx="40" cy="20" r="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/><circle cx="55" cy="31" r="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/><circle cx="49" cy="47" r="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/><circle cx="31" cy="47" r="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/><circle cx="25" cy="31" r="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/><circle cx="40" cy="34" r="11" fill="#FFD133"/></svg>` },
      { id: 'fidan', ad: 'Taze Fidan', kat: 'ilkbahar', bilgi: 'İlkbaharda ağaçlar taze yeşil yapraklar çıkarır!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M40 66V30" stroke="#22A559" stroke-width="5" stroke-linecap="round"/><path d="M40 42C26 40 18 30 20 20C30 20 38 28 40 42Z" fill="#4ADE80" stroke="#15803D" stroke-width="2.4"/><path d="M40 34C54 32 62 22 60 12C50 12 42 20 40 34Z" fill="#22C55E" stroke="#15803D" stroke-width="2.4"/></svg>` }
    ],
    geridonusum: [
      { id: 'gazete', ad: 'Gazete Kağıdı', kat: 'kagit', bilgi: 'Kağıtları mavi kutuya atarak ağaçları koruruz!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><rect x="14" y="16" width="52" height="48" rx="6" fill="#F8FAFC" stroke="#475569" stroke-width="2.6"/><rect x="22" y="24" width="36" height="10" rx="2" fill="#3B82F6"/><line x1="22" y1="42" x2="58" y2="42" stroke="#94A3B8" stroke-width="4" stroke-linecap="round"/><line x1="22" y1="52" x2="48" y2="52" stroke="#94A3B8" stroke-width="4" stroke-linecap="round"/></svg>` },
      { id: 'karton', ad: 'Karton Kutu', kat: 'kagit', bilgi: 'Karton kutular mavi kağıt geri dönüşüm kutusuna gider!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><rect x="16" y="24" width="48" height="40" rx="5" fill="#D9A066" stroke="#8C5932" stroke-width="2.6"/><path d="M16 24L26 14H54L64 24Z" fill="#E8BA88" stroke="#8C5932" stroke-width="2.4"/><line x1="40" y1="24" x2="40" y2="64" stroke="#8C5932" stroke-width="2.4"/></svg>` },
      { id: 'defter', ad: 'Eski Defter', kat: 'kagit', bilgi: 'Eski defter yaprakları mavi kutuda yeni kağıtlara dönüşür!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><rect x="18" y="14" width="44" height="52" rx="6" fill="#93C5FD" stroke="#1D4ED8" stroke-width="2.6"/><line x1="26" y1="14" x2="26" y2="66" stroke="#1D4ED8" stroke-width="3"/><line x1="34" y1="30" x2="54" y2="30" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/><line x1="34" y1="42" x2="54" y2="42" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/></svg>` },
      { id: 'petsise', ad: 'Plastik Şişe', kat: 'plastik', bilgi: 'Plastik şişeler sarı geri dönüşüm kutusuna atılır!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><rect x="33" y="10" width="14" height="8" rx="3" fill="#3B82F6"/><path d="M33 18L26 28V64C26 67 28 69 31 69H49C52 69 54 67 54 64V28L47 18Z" fill="#BAE6FD" stroke="#0284C7" stroke-width="2.6"/><rect x="26" y="38" width="28" height="14" fill="#FBBF24"/></svg>` },
      { id: 'plastikbardak', ad: 'Plastik Kap', kat: 'plastik', bilgi: 'Plastik kapları sarı kutuya atarak doğayı temiz tutarız!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><polygon points="20,22 60,22 52,66 28,66" fill="#FDE047" stroke="#CA8A04" stroke-width="2.6" stroke-linejoin="round"/><rect x="16" y="16" width="48" height="8" rx="4" fill="#FACC15" stroke="#CA8A04" stroke-width="2.4"/></svg>` },
      { id: 'kavanoz', ad: 'Cam Kavanoz', kat: 'cam', bilgi: 'Cam kavanozlar yeşil cam kutusunda sonsuz kez geri dönüşür!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><rect x="26" y="14" width="28" height="9" rx="3" fill="#FF7B54" stroke="#B54624" stroke-width="2.4"/><rect x="20" y="23" width="40" height="44" rx="10" fill="#DCFCE7" stroke="#15803D" stroke-width="2.8"/><path d="M29 33V56" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/></svg>` },
      { id: 'camsise', ad: 'Cam Şişe', kat: 'cam', bilgi: 'Cam şişeler yeşil geri dönüşüm kutusuna atılır!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><rect x="34" y="10" width="12" height="18" rx="3" fill="#4ADE80" stroke="#15803D" stroke-width="2.4"/><path d="M34 28L24 40V64C24 67 26 69 29 69H51C54 69 56 67 56 64V40L46 28Z" fill="#86EFAC" stroke="#15803D" stroke-width="2.6"/></svg>` },
      { id: 'elmacopu', ad: 'Elma Çöpü', kat: 'organik', bilgi: 'Meyve kabukları organik kutuda toprağa vitamin olur!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M40 14V22" stroke="#7A4B2A" stroke-width="3.5" stroke-linecap="round"/><path d="M24 22H56C54 30 47 32 45 40C47 48 54 50 56 60H24C26 50 33 48 35 40C33 32 26 30 24 22Z" fill="#FF595E" stroke="#9E1E24" stroke-width="2.6"/><circle cx="38" cy="40" r="2.2" fill="#5A3619"/><circle cx="43" cy="42" r="2.2" fill="#5A3619"/></svg>` },
      { id: 'muzkabugu', ad: 'Muz Kabuğu', kat: 'organik', bilgi: 'Muz kabuğu doğal organik atıktır, kahverengi kutuya gider!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M40 16V26C30 34 18 48 16 60C28 54 34 46 40 38C46 46 52 54 64 60C62 48 50 34 40 26" fill="#FFD43B" stroke="#B88700" stroke-width="2.6" stroke-linejoin="round"/></svg>` }
    ],
    besin: [
      { id: 'elma_b', ad: 'Elma', kat: 'saglikli', bilgi: 'Elma bol vitaminli ve çok sağlıklı bir meyvedir!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M40 22V12" stroke="#7A4B2A" stroke-width="4" stroke-linecap="round"/><path d="M42 16C48 10 56 11 58 17C52 21 46 21 42 16Z" fill="#2EC982"/><path d="M40 24C25 21 15 32 16 47C17 62 29 70 40 66C51 70 63 62 64 47C65 32 55 21 40 24Z" fill="#FF595E" stroke="#B02229" stroke-width="2.6"/></svg>` },
      { id: 'brokoli', ad: 'Brokoli', kat: 'saglikli', bilgi: 'Brokoli kemiklerimizi ve vücudumuzu çok güçlendirir!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><rect x="33" y="44" width="14" height="24" rx="5" fill="#86EFAC" stroke="#15803D" stroke-width="2.4"/><circle cx="28" cy="36" r="14" fill="#22A559" stroke="#146B38" stroke-width="2.4"/><circle cx="52" cy="36" r="14" fill="#22A559" stroke="#146B38" stroke-width="2.4"/><circle cx="40" cy="24" r="15" fill="#2EC971" stroke="#146B38" stroke-width="2.4"/></svg>` },
      { id: 'havuc_b', ad: 'Havuç', kat: 'saglikli', bilgi: 'Havuç gözlerimizin keskin görmesine yardım eder!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M40 22L32 10M40 22V8M40 22L48 10" stroke="#22A559" stroke-width="4" stroke-linecap="round"/><polygon points="24,24 56,24 40,70" fill="#FF8C24" stroke="#B85A00" stroke-width="2.6" stroke-linejoin="round"/></svg>` },
      { id: 'sut', ad: 'Süt', kat: 'saglikli', bilgi: 'Süt dişlerimizi ve kemiklerimizi güçlendirir!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M24 24L32 12H48L56 24V66H24V24Z" fill="#FFFFFF" stroke="#3B82F6" stroke-width="2.8" stroke-linejoin="round"/><rect x="24" y="34" width="32" height="18" fill="#DBEAFE"/></svg>` },
      { id: 'lolipop', ad: 'Lolipop Şeker', kat: 'arasira', bilgi: 'Şekerli yiyecekleri sadece ara sıra yemeli ve dişlerimizi fırçalamalıyız!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><line x1="40" y1="46" x2="40" y2="72" stroke="#94A3B8" stroke-width="5" stroke-linecap="round"/><circle cx="40" cy="30" r="18" fill="#FF6FA5" stroke="#BE185D" stroke-width="2.6"/><path d="M30 30C33 22 47 22 50 30" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/></svg>` },
      { id: 'gazoz', ad: 'Şekerli Gazoz', kat: 'arasira', bilgi: 'Su ve süt yerine çok şekerli içecekler sadece ara sıra içilmeli!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><rect x="24" y="20" width="32" height="48" rx="7" fill="#F43F5E" stroke="#9F1239" stroke-width="2.6"/><rect x="28" y="14" width="24" height="6" rx="3" fill="#CBD5E1"/><circle cx="40" cy="44" r="9" fill="#FFFFFF" opacity="0.85"/></svg>` },
      { id: 'cips', ad: 'Tuzlu Cips', kat: 'arasira', bilgi: 'Paketli tuzlu atıştırmalıkları çok az ve ara sıra yemeliyiz!',
        svg: `<svg viewBox="0 0 80 80" fill="none"><rect x="18" y="16" width="44" height="50" rx="6" fill="#F59E0B" stroke="#B45309" stroke-width="2.6"/><circle cx="40" cy="41" r="13" fill="#FEF08A" stroke="#CA8A04" stroke-width="2.4"/></svg>` }
    ]
  };

  /* ========================================================================
     4. Yardımcılar ve İlerleme
     ======================================================================== */
  function karistir(arr) {
    const k = arr.slice();
    for (let i = k.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = k[i]; k[i] = k[j]; k[j] = t;
    }
    return k;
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
  let kullanilanlar = new Set();
  let ipucuKullandi = false;
  let kilitli = false;
  let bitti = false;
  let gecenSaniye = 0;
  let zamanlayiciId = null;
  let gecisTimerId = null;
  let zaferBilgiKlip = null;

  /* ========================================================================
     5. DOM Referansları
     ======================================================================== */
  const $ = (id) => document.getElementById(id);

  const ekranHarita = $('ekran-harita');
  const ekranOyun = $('ekran-oyun');
  const haritaSelam = $('harita-selam');
  const isimInput = $('dog-isim-input');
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
  const nesneKart = $('nesne-kart');
  const nesneGorsel = $('nesne-gorsel');
  const nesneAd = $('nesne-ad');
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
    if (klipId && window.CocukSes) window.CocukSes.halpKonus(klipId);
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
    haritaSelam.textContent = ad === 'Kahraman' ? 'Hoş geldin! Adını yaz:' : `Merhaba ${ad}! Doğayı keşfedelim mi?`;
  }

  /* ========================================================================
     6. Dünya ve Bölüm Kilit Kuralları (5 Bölümde Sonraki Dünya Açılır)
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
     7. Ekran 1: 60 Bölümlü Saga Haritası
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
    const yolRenk = dunya.id === 'dunya-1' ? '#6FD99B' : dunya.id === 'dunya-2' ? '#FFBE6B' : '#7BCBFF';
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
     8. Soru Üretici ve Oyun Akışı
     ======================================================================== */
  function soruUret(bolum) {
    const tip = bolum.tip;
    const havuz = OGELER[tip];
    let adaylar = havuz.filter((o) => !kullanilanlar.has(o.id));
    if (adaylar.length === 0) {
      kullanilanlar.clear();
      adaylar = havuz.slice();
    }
    const oge = adaylar[Math.floor(Math.random() * adaylar.length)];
    kullanilanlar.add(oge.id);

    const tumKat = KATEGORILER[tip];
    let secenekler = tumKat.slice();
    if (bolum.secenekAdet && bolum.secenekAdet < tumKat.length) {
      const dogruKat = tumKat.find((k) => k.id === oge.kat);
      const diger = karistir(tumKat.filter((k) => k.id !== oge.kat)).slice(0, bolum.secenekAdet - 1);
      secenekler = karistir([dogruKat].concat(diger));
    }

    const basliklar = {
      yasam: 'Bu hayvan nerede yaşar?',
      canli: 'Bu varlık canlı mı, cansız mı?',
      mevsim: 'Bu resim hangi mevsime ait?',
      geridonusum: 'Hangi geri dönüşüm kutusuna atılmalı?',
      besin: 'Bu besin sağlıklı mı, yoksa ara sıra mı yenmeli?'
    };

    return {
      tip,
      baslik: basliklar[tip],
      oge,
      dogru: oge.kat,
      secenekler
    };
  }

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

  function soruyuCiz() {
    aktifSoru = soruUret(aktifBolum);
    ipucuKullandi = false;
    kilitli = false;

    turNoktalariCiz();
    soruBaslik.textContent = aktifSoru.baslik;
    nesneKart.classList.remove('kutla');
    nesneGorsel.innerHTML = aktifSoru.oge.svg;
    nesneAd.textContent = aktifSoru.oge.ad;

    secenekIzgara.innerHTML = '';
    secenekIzgara.className = 'secenek-izgara' + (aktifSoru.secenekler.length === 3 ? ' uc-kolon' : '');

    aktifSoru.secenekler.forEach((kat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'secenek-btn';
      btn.dataset.val = kat.id;
      btn.style.backgroundColor = kat.zemin;
      btn.style.borderColor = kat.kenar;
      btn.setAttribute('aria-label', `${kat.ad} (${kat.alt})`);
      btn.innerHTML = `
        ${kat.svg}
        <span class="secenek-etiket">${kat.ad}</span>
        <span class="secenek-alt">${kat.alt}</span>
      `;
      btn.addEventListener('click', () => secenekTiklandi(btn, kat.id));
      secenekIzgara.appendChild(btn);
    });
  }

  function secenekTiklandi(btn, katId) {
    if (kilitli || bitti || btn.classList.contains('yanlis') || btn.classList.contains('ipucu-elendi')) return;

    if (katId === aktifSoru.dogru) {
      kilitli = true;
      seriSayisi += 1;
      btn.classList.add('dogru');
      nesneKart.classList.add('kutla');

      if (window.CocukSes) window.CocukSes.yerlestir();
      aktifTur += 1;
      turNoktalariCiz();

      if (aktifTur >= TUR_SAYISI) {
        balonGoster(`${aktifSoru.oge.bilgi}`, 'sevinc');
        gecisTimerId = setTimeout(() => bolumuTamamla(), 850);
      } else {
        const ovguler = ['harika_1', 'harika_2', 'harika_3', 'quiz_dogru'];
        const klip = aktifTur === TUR_SAYISI - 1 ? 'az_kaldi' : ovguler[aktifTur % ovguler.length];
        balonGoster(aktifSoru.oge.bilgi, 'sevinc', klip);
        gecisTimerId = setTimeout(() => soruyuCiz(), 1250);
      }
    } else {
      seriSayisi = 0;
      turNoktalariCiz();
      btn.classList.add('yanlis');
      if (window.CocukSes) window.CocukSes.nazikUyari();
      balonGoster(`Bir daha düşünelim ${oyuncuAd()}! ${aktifSoru.oge.ad} hangisine daha çok yakışır?`, 'merakli', 'quiz_tekrar');
    }
  }

  function ipucuVer() {
    if (kilitli || bitti || ipucuKullandi || !aktifSoru) return;
    ipucuKullandi = true;

    const yanlislar = Array.from(secenekIzgara.querySelectorAll('.secenek-btn')).filter((b) => {
      return b.dataset.val !== aktifSoru.dogru && !b.classList.contains('yanlis');
    });
    const eleme = Math.min(2, Math.max(1, yanlislar.length - 1));
    karistir(yanlislar).slice(0, eleme).forEach((b) => b.classList.add('ipucu-elendi'));

    if (window.CocukSes) window.CocukSes.ipucu();
    balonGoster(`İpucu ${oyuncuAd()}: ${aktifSoru.oge.bilgi}`, 'merakli', 'ipucu');
  }

  function bolumBaslat(bolumNo) {
    zamanlayicilariTemizle();
    if (window.CocukSes) window.CocukSes.sustur();

    aktifBolum = BOLUMLER[Math.max(0, Math.min(BOLUMLER.length - 1, bolumNo - 1))];
    aktifTur = 0;
    seriSayisi = 0;
    kullanilanlar.clear();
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

    balonGoster(`Bölüm ${aktifBolum.no} başlıyor ${oyuncuAd()}! Doğa kaşifi göreve hazır!`, 'mutlu', 'basla');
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

    if (kazanilan > onceki) ilerleme.yildizlar[aktifBolum.no] = kazanilan;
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
      window.CocukYildiz.ekle(fark, 'doga');
    }

    if (window.CocukKonfeti) window.CocukKonfeti.patlat(95);
    if (window.CocukSes) window.CocukSes.kazandin();

    const ad = oyuncuAd();
    zaferYildizlar.innerHTML =
      yildizSvg(kazanilan >= 1) +
      yildizSvg(kazanilan >= 2, 'orta-yildiz') +
      yildizSvg(kazanilan >= 3);

    zaferBaslik.textContent = kazanilan === 3
      ? `Doğa Kahramanı ${ad}!`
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
     9. Başlatma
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

  window.CocukDoga = {
    get aktifSoru() { return aktifSoru; }
  };

  document.addEventListener('DOMContentLoaded', baslat);
})();
