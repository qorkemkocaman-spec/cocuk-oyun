/* ==========================================================================
   Çocuk Oyun — Hece ve Harf Bahçesi (oyunlar/okuma/game.js)
   4–8 yaş ilkokula ve okuma yazmaya hazırlık:
   - Dünya 1 (Bölüm 1–20): Alkışla Hecele (Hece Sayma, 1–4 Hece + Ritim Boncukları)
   - Dünya 2 (Bölüm 21–40): İlk Sesi Bul (Başlangıç Sesi & Harf Farkındalığı)
   - Dünya 3 (Bölüm 41–60): Hece Treni (Eksik Hece Tamamlama & Hece Birleştirme)
   - 5 bölüm tamamlayınca sonraki zorluk dünyası otomatik açılır
   - Ortak yıldız havuzu (CocukYildiz) + Halp'in onaylı doğal çocuk sesi
   ========================================================================== */
(function () {
  'use strict';

  const PROGRESS_KEY = 'cocuk_oyun_okuma_ilerleme_v1';
  const BICIM_KEY = 'cocuk_oyun_okuma_bicim_v1';
  const TOPLAM_BOLUM = 120;
  const DUNYA_ACMA_HEDEF = 5;

  const UNLULER = ['A', 'E', 'I', 'İ', 'O', 'Ö', 'U', 'Ü'];

  function trBuyuk(s) {
    return String(s || '').toLocaleUpperCase('tr-TR');
  }

  function trKucuk(s) {
    return String(s || '').toLocaleLowerCase('tr-TR');
  }

  function unluMu(harf) {
    return UNLULER.indexOf(trBuyuk(harf)) !== -1;
  }

  /* ==========================================================================
     HARF GÖRÜNÜMÜ SEÇENEKLERİ
     ========================================================================== */
  const HARF_BICIMLERI = [
    { id: 'buyuk', ornek: 'A B', etiket: 'BÜYÜK' },
    { id: 'karma', ornek: 'A a', etiket: 'Büyük + küçük' },
    { id: 'kucuk', ornek: 'a b', etiket: 'küçük' }
  ];

  /* ==========================================================================
     4 DÜNYA (120 BÖLÜM — HER DÜNYA 30 BÖLÜM)
     ========================================================================== */
  const DUNYALAR = [
    {
      id: 'hece',
      no: 1,
      kisaAd: 'Alkışla',
      tamAd: 'Alkışla Hecele • Hece Sayma',
      aciklama: 'Bölüm 1–30 • Dinle, alkışla ve kelimenin kaç hece olduğunu bul!',
      sinif: 'dunya-hece',
      baslangic: 1,
      bitis: 30,
      yolRenk: '#4DB8F5',
      sesYonerge: 'okuma_hece_say'
    },
    {
      id: 'ses',
      no: 2,
      kisaAd: 'İlk Ses',
      tamAd: 'İlk Sesi Bul • Harf Avı',
      aciklama: 'Bölüm 31–60 • Kelime hangi sesle başlıyor? Dinle ve harfi seç!',
      sinif: 'dunya-ses',
      baslangic: 31,
      bitis: 60,
      yolRenk: '#3ED693',
      sesYonerge: 'okuma_ilk_ses'
    },
    {
      id: 'tren',
      no: 3,
      kisaAd: 'Hece Treni',
      tamAd: 'Hece Treni • Kelime Kur',
      aciklama: 'Bölüm 61–90 • Heceleri vagonlara yerleştir, kelimeyi kur!',
      sinif: 'dunya-tren',
      baslangic: 61,
      bitis: 90,
      yolRenk: '#FF9E5E',
      sesYonerge: 'okuma_hece_kur'
    },
    {
      id: 'oku',
      no: 4,
      kisaAd: 'Oku & Bul',
      tamAd: 'Okuma Ustası • Oku ve Bul',
      aciklama: 'Bölüm 91–120 • Kelimeyi kendi başına oku, doğru resmi seç!',
      sinif: 'dunya-oku',
      baslangic: 91,
      bitis: 120,
      yolRenk: '#9B7BFF',
      sesYonerge: 'okuma_oku_bul'
    }
  ];

  /* ==========================================================================
     36 PEDAGOJİK KELİME + TEMİZ INLINE SVG ÇİZİMLERİ + HALP SES KİMLİKLERİ
     TDK hece kurallarına %100 uygun
     ========================================================================== */
  const KELIMELER = [
    /* --- 1 HECELİ (6) --- */
    {
      id: 'top', ad: 'TOP', heceler: ['TOP'], bas: 'T', sesId: 'kelime_top',
      svg: `<svg viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="30" fill="#FF6B6B" stroke="#2B3044" stroke-width="3"/><path d="M16 24C28 32 52 32 64 24" stroke="#FFFDF5" stroke-width="4" stroke-linecap="round"/><path d="M16 56C28 48 52 48 64 56" stroke="#FFD166" stroke-width="4" stroke-linecap="round"/><path d="M40 10V70" stroke="#4D96FF" stroke-width="4" stroke-linecap="round"/><circle cx="40" cy="40" r="9" fill="#FFD166" stroke="#2B3044" stroke-width="2.5"/></svg>`
    },
    {
      id: 'ay', ad: 'AY', heceler: ['AY'], bas: 'A', sesId: 'kelime_ay',
      svg: `<svg viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="32" fill="#23396B"/><path d="M48 16C34 17 24 28 24 41C24 55 35 65 49 65C54 65 59 63 62 60C50 61 40 52 40 40C40 29 48 20 58 18C55 16.6 51.6 16 48 16Z" fill="#FFD95E" stroke="#F0A500" stroke-width="2.4" stroke-linejoin="round"/><circle cx="22" cy="24" r="2.6" fill="#FFF4B8"/><circle cx="60" cy="30" r="2.2" fill="#FFF4B8"/><circle cx="56" cy="48" r="2" fill="#FFF4B8"/></svg>`
    },
    {
      id: 'ev', ad: 'EV', heceler: ['EV'], bas: 'E', sesId: 'kelime_ev',
      svg: `<svg viewBox="0 0 80 80" fill="none"><rect x="18" y="36" width="44" height="32" rx="4" fill="#FFF1CF" stroke="#2B3044" stroke-width="3"/><path d="M10 38L40 13L70 38Z" fill="#FF6B6B" stroke="#2B3044" stroke-width="3" stroke-linejoin="round"/><rect x="33" y="47" width="14" height="21" rx="3" fill="#B5651D" stroke="#2B3044" stroke-width="2.4"/><circle cx="43" cy="58" r="1.8" fill="#FFD166"/><rect x="23" y="44" width="7" height="8" rx="1.5" fill="#70D6FF" stroke="#2B3044" stroke-width="2"/><rect x="50" y="44" width="7" height="8" rx="1.5" fill="#70D6FF" stroke="#2B3044" stroke-width="2"/></svg>`
    },
    {
      id: 'kus', ad: 'KUŞ', heceler: ['KUŞ'], bas: 'K', sesId: 'kelime_kus',
      svg: `<svg viewBox="0 0 80 80" fill="none"><ellipse cx="42" cy="45" rx="22" ry="17" fill="#4DB8FF" stroke="#2B3044" stroke-width="3"/><circle cx="54" cy="32" r="13" fill="#4DB8FF" stroke="#2B3044" stroke-width="3"/><path d="M66 31L75 35L66 39Z" fill="#FF9F1C" stroke="#2B3044" stroke-width="2.2" stroke-linejoin="round"/><path d="M22 44L10 36L14 48L10 56L24 52Z" fill="#2088D6" stroke="#2B3044" stroke-width="2.4" stroke-linejoin="round"/><path d="M32 45C36 37 48 39 49 48C43 52 34 51 32 45Z" fill="#9EE2FF" stroke="#2B3044" stroke-width="2.2"/><circle cx="57" cy="30" r="3" fill="#2B3044"/><circle cx="58" cy="29" r="1" fill="#FFFFFF"/><path d="M38 62V69M46 62V69" stroke="#FF9F1C" stroke-width="3" stroke-linecap="round"/></svg>`
    },
    {
      id: 'muz', ad: 'MUZ', heceler: ['MUZ'], bas: 'M', sesId: 'kelime_muz',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M58 16C62 38 48 61 18 62C14 62 12 58 15 55C32 50 45 38 49 18L58 16Z" fill="#FFE052" stroke="#2B3044" stroke-width="3" stroke-linejoin="round"/><path d="M52 12L58 16L54 20L49 17Z" fill="#8D5A2B" stroke="#2B3044" stroke-width="2"/><path d="M27 56C40 50 49 39 53 24" stroke="#F4B400" stroke-width="2.5" stroke-linecap="round"/></svg>`
    },
    {
      id: 'fil', ad: 'FİL', heceler: ['FİL'], bas: 'F', sesId: 'kelime_fil',
      svg: `<svg viewBox="0 0 80 80" fill="none"><ellipse cx="20" cy="40" rx="13" ry="18" fill="#A5B8D0" stroke="#2B3044" stroke-width="2.8"/><ellipse cx="60" cy="40" rx="13" ry="18" fill="#A5B8D0" stroke="#2B3044" stroke-width="2.8"/><ellipse cx="21" cy="42" rx="7" ry="11" fill="#FFD0DC"/><ellipse cx="59" cy="42" rx="7" ry="11" fill="#FFD0DC"/><circle cx="40" cy="38" r="20" fill="#B8CAE0" stroke="#2B3044" stroke-width="3"/><path d="M36 45C36 56 38 65 46 65C50 65 52 62 50 58C48 56 44 58 44 52V45" fill="#B8CAE0" stroke="#2B3044" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="35" r="3" fill="#2B3044"/><circle cx="48" cy="35" r="3" fill="#2B3044"/></svg>`
    },

    /* --- 2 HECELİ (15) --- */
    {
      id: 'elma', ad: 'ELMA', heceler: ['EL', 'MA'], bas: 'E', sesId: 'kelime_elma',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M40 24C25 20 14 31 16 47C18 62 29 70 40 66C51 70 62 62 64 47C66 31 55 20 40 24Z" fill="#FF595E" stroke="#2B3044" stroke-width="3"/><path d="M40 24C40 16 43 12 46 10" stroke="#7F4F24" stroke-width="3.5" stroke-linecap="round"/><path d="M42 18C47 11 56 11 59 17C53 22 46 22 42 18Z" fill="#2EC982" stroke="#2B3044" stroke-width="2.3"/><ellipse cx="28" cy="36" rx="4" ry="8" transform="rotate(-18 28 36)" fill="#FFFFFF" opacity="0.45"/></svg>`
    },
    {
      id: 'ari', ad: 'ARI', heceler: ['A', 'RI'], bas: 'A', sesId: 'kelime_ari',
      svg: `<svg viewBox="0 0 80 80" fill="none"><ellipse cx="32" cy="24" rx="11" ry="14" transform="rotate(-24 32 24)" fill="#DFF4FF" stroke="#2B3044" stroke-width="2.5"/><ellipse cx="48" cy="24" rx="11" ry="14" transform="rotate(24 48 24)" fill="#DFF4FF" stroke="#2B3044" stroke-width="2.5"/><ellipse cx="40" cy="46" rx="22" ry="16" fill="#FFD166" stroke="#2B3044" stroke-width="3"/><path d="M31 32V60M42 30V62M52 33V59" stroke="#2B3044" stroke-width="5"/><circle cx="24" cy="43" r="2.6" fill="#2B3044"/><path d="M20 49Q24 52 28 49" stroke="#2B3044" stroke-width="2.2" stroke-linecap="round"/><path d="M62 46L69 46" stroke="#2B3044" stroke-width="3.2" stroke-linecap="round"/></svg>`
    },
    {
      id: 'aslan', ad: 'ASLAN', heceler: ['AS', 'LAN'], bas: 'A', sesId: 'kelime_aslan',
      svg: `<svg viewBox="0 0 80 80" fill="none"><circle cx="40" cy="41" r="27" fill="#FF9F1C" stroke="#2B3044" stroke-width="3"/><circle cx="24" cy="23" r="8" fill="#FFD166" stroke="#2B3044" stroke-width="2.5"/><circle cx="56" cy="23" r="8" fill="#FFD166" stroke="#2B3044" stroke-width="2.5"/><circle cx="40" cy="42" r="19" fill="#FFD97D" stroke="#2B3044" stroke-width="2.5"/><circle cx="33" cy="39" r="3" fill="#2B3044"/><circle cx="47" cy="39" r="3" fill="#2B3044"/><path d="M36 45H44L40 49Z" fill="#C94B27"/><path d="M35 53Q40 57 45 53" stroke="#2B3044" stroke-width="2.5" stroke-linecap="round"/></svg>`
    },
    {
      id: 'kedi', ad: 'KEDİ', heceler: ['KE', 'Dİ'], bas: 'K', sesId: 'kelime_kedi',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M20 34L17 14L34 24Z" fill="#FFA96B" stroke="#2B3044" stroke-width="2.8" stroke-linejoin="round"/><path d="M60 34L63 14L46 24Z" fill="#FFA96B" stroke="#2B3044" stroke-width="2.8" stroke-linejoin="round"/><ellipse cx="40" cy="45" rx="23" ry="20" fill="#FFC08A" stroke="#2B3044" stroke-width="3"/><circle cx="32" cy="42" r="3.2" fill="#2B3044"/><circle cx="48" cy="42" r="3.2" fill="#2B3044"/><path d="M37 48H43L40 52Z" fill="#FF6B8B"/><path d="M35 55Q40 58 45 55" stroke="#2B3044" stroke-width="2.2" stroke-linecap="round"/><path d="M13 46H25M13 51H25M55 46H67M55 51H67" stroke="#2B3044" stroke-width="2.2" stroke-linecap="round"/></svg>`
    },
    {
      id: 'balik', ad: 'BALIK', heceler: ['BA', 'LIK'], bas: 'B', sesId: 'kelime_balik',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M56 40L72 24V56L56 40Z" fill="#FF9F1C" stroke="#2B3044" stroke-width="2.8" stroke-linejoin="round"/><ellipse cx="36" cy="40" rx="24" ry="17" fill="#38BDF8" stroke="#2B3044" stroke-width="3"/><path d="M35 24C39 33 39 47 35 56" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/><path d="M44 26C47 34 47 46 44 54" stroke="#FFD166" stroke-width="3.5" stroke-linecap="round"/><circle cx="23" cy="36" r="3.5" fill="#2B3044"/><circle cx="24" cy="35" r="1.2" fill="#FFFFFF"/><path d="M15 44Q20 48 24 45" stroke="#2B3044" stroke-width="2.2" stroke-linecap="round"/></svg>`
    },
    {
      id: 'gunes', ad: 'GÜNEŞ', heceler: ['GÜ', 'NEŞ'], bas: 'G', sesId: 'kelime_gunes',
      svg: `<svg viewBox="0 0 80 80" fill="none"><g stroke="#FF9F1C" stroke-width="4.5" stroke-linecap="round"><line x1="40" y1="7" x2="40" y2="15"/><line x1="40" y1="65" x2="40" y2="73"/><line x1="7" y1="40" x2="15" y2="40"/><line x1="65" y1="40" x2="73" y2="40"/><line x1="16" y1="16" x2="22" y2="22"/><line x1="58" y1="58" x2="64" y2="64"/><line x1="64" y1="16" x2="58" y2="22"/><line x1="22" y1="58" x2="16" y2="64"/></g><circle cx="40" cy="40" r="20" fill="#FFD166" stroke="#2B3044" stroke-width="3"/><circle cx="33" cy="37" r="2.8" fill="#2B3044"/><circle cx="47" cy="37" r="2.8" fill="#2B3044"/><path d="M34 46Q40 52 46 46" stroke="#2B3044" stroke-width="2.6" stroke-linecap="round"/></svg>`
    },
    {
      id: 'cilek', ad: 'ÇİLEK', heceler: ['Çİ', 'LEK'], bas: 'Ç', sesId: 'kelime_cilek',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M40 68C25 65 16 44 21 31C25 22 55 22 59 31C64 44 55 65 40 68Z" fill="#FF4D6D" stroke="#2B3044" stroke-width="3"/><path d="M26 24L34 15L40 23L46 15L54 24L45 28H35Z" fill="#2EC982" stroke="#2B3044" stroke-width="2.4" stroke-linejoin="round"/><circle cx="31" cy="38" r="2" fill="#FFE699"/><circle cx="41" cy="36" r="2" fill="#FFE699"/><circle cx="50" cy="40" r="2" fill="#FFE699"/><circle cx="35" cy="49" r="2" fill="#FFE699"/><circle cx="46" cy="50" r="2" fill="#FFE699"/><circle cx="40" cy="58" r="2" fill="#FFE699"/></svg>`
    },
    {
      id: 'ucak', ad: 'UÇAK', heceler: ['U', 'ÇAK'], bas: 'U', sesId: 'kelime_ucak',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M34 38L24 14L38 14L49 36Z" fill="#4D96FF" stroke="#2B3044" stroke-width="2.6" stroke-linejoin="round"/><path d="M34 45L26 66L38 66L49 46Z" fill="#4D96FF" stroke="#2B3044" stroke-width="2.6" stroke-linejoin="round"/><path d="M12 41C12 34 22 31 54 31C64 31 70 36 70 41C70 46 64 50 54 50H22L14 46Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="3"/><path d="M14 39L9 27H18L24 38Z" fill="#FF6B6B" stroke="#2B3044" stroke-width="2.4" stroke-linejoin="round"/><circle cx="54" cy="40" r="4" fill="#70D6FF" stroke="#2B3044" stroke-width="2"/><circle cx="42" cy="40" r="3.5" fill="#70D6FF" stroke="#2B3044" stroke-width="2"/></svg>`
    },
    {
      id: 'gemi', ad: 'GEMİ', heceler: ['GE', 'Mİ'], bas: 'G', sesId: 'kelime_gemi',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M39 14V46" stroke="#2B3044" stroke-width="3.5" stroke-linecap="round"/><path d="M40 16L62 42H40Z" fill="#FF6B6B" stroke="#2B3044" stroke-width="2.6" stroke-linejoin="round"/><path d="M37 22L20 42H37Z" fill="#FFD166" stroke="#2B3044" stroke-width="2.6" stroke-linejoin="round"/><path d="M12 46H68L60 62H20L12 46Z" fill="#4D96FF" stroke="#2B3044" stroke-width="3" stroke-linejoin="round"/><path d="M10 66Q20 61 30 66T50 66T70 66" stroke="#20A4F3" stroke-width="3.5" stroke-linecap="round"/></svg>`
    },
    {
      id: 'cicek', ad: 'ÇİÇEK', heceler: ['Çİ', 'ÇEK'], bas: 'Ç', sesId: 'kelime_cicek',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M40 44V70" stroke="#2EC982" stroke-width="4.5" stroke-linecap="round"/><path d="M40 58C30 56 26 51 26 47C33 47 38 51 40 58Z" fill="#2EC982" stroke="#2B3044" stroke-width="2.2"/><circle cx="40" cy="20" r="10" fill="#FF7AA2" stroke="#2B3044" stroke-width="2.4"/><circle cx="54" cy="30" r="10" fill="#FF7AA2" stroke="#2B3044" stroke-width="2.4"/><circle cx="49" cy="45" r="10" fill="#FF7AA2" stroke="#2B3044" stroke-width="2.4"/><circle cx="31" cy="45" r="10" fill="#FF7AA2" stroke="#2B3044" stroke-width="2.4"/><circle cx="26" cy="30" r="10" fill="#FF7AA2" stroke="#2B3044" stroke-width="2.4"/><circle cx="40" cy="34" r="10" fill="#FFD166" stroke="#2B3044" stroke-width="2.6"/></svg>`
    },
    {
      id: 'bulut', ad: 'BULUT', heceler: ['BU', 'LUT'], bas: 'B', sesId: 'kelime_bulut',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M22 56H59C66 56 71 51 71 44C71 38 66 33 60 33C59 23 50 16 40 16C31 16 24 22 22 30C15 31 10 37 10 44C10 51 15 56 22 56Z" fill="#E6F5FF" stroke="#2B3044" stroke-width="3" stroke-linejoin="round"/><circle cx="34" cy="39" r="2.6" fill="#2B3044"/><circle cx="46" cy="39" r="2.6" fill="#2B3044"/><path d="M36 46Q40 50 44 46" stroke="#2B3044" stroke-width="2.4" stroke-linecap="round"/></svg>`
    },
    {
      id: 'okul', ad: 'OKUL', heceler: ['O', 'KUL'], bas: 'O', sesId: 'kelime_okul',
      svg: `<svg viewBox="0 0 80 80" fill="none"><rect x="14" y="34" width="52" height="34" rx="4" fill="#FFE082" stroke="#2B3044" stroke-width="3"/><path d="M10 36L40 16L70 36Z" fill="#FF6B6B" stroke="#2B3044" stroke-width="3" stroke-linejoin="round"/><circle cx="40" cy="28" r="5" fill="#FFFFFF" stroke="#2B3044" stroke-width="2"/><path d="M40 25V28H42.5" stroke="#2B3044" stroke-width="1.8" stroke-linecap="round"/><rect x="33" y="48" width="14" height="20" rx="3" fill="#4D96FF" stroke="#2B3044" stroke-width="2.4"/><rect x="19" y="42" width="9" height="9" rx="2" fill="#FFFFFF" stroke="#2B3044" stroke-width="2"/><rect x="52" y="42" width="9" height="9" rx="2" fill="#FFFFFF" stroke="#2B3044" stroke-width="2"/><path d="M40 16V8M40 8L50 11L40 14" stroke="#2B3044" stroke-width="2.2" fill="#FF595E"/></svg>`
    },
    {
      id: 'ordek', ad: 'ÖRDEK', heceler: ['ÖR', 'DEK'], bas: 'Ö', sesId: 'kelime_ordek',
      svg: `<svg viewBox="0 0 80 80" fill="none"><ellipse cx="38" cy="51" rx="22" ry="15" fill="#FFE052" stroke="#2B3044" stroke-width="3"/><circle cx="50" cy="31" r="13" fill="#FFE052" stroke="#2B3044" stroke-width="3"/><path d="M61 30C69 30 71 36 63 38H59Z" fill="#FF7B54" stroke="#2B3044" stroke-width="2.4" stroke-linejoin="round"/><path d="M28 50C34 45 45 46 46 54C39 58 30 56 28 50Z" fill="#F4C430" stroke="#2B3044" stroke-width="2.2"/><circle cx="53" cy="29" r="2.8" fill="#2B3044"/><circle cx="54" cy="28" r="1" fill="#FFFFFF"/></svg>`
    },
    {
      id: 'uzum', ad: 'ÜZÜM', heceler: ['Ü', 'ZÜM'], bas: 'Ü', sesId: 'kelime_uzum',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M40 12V24" stroke="#7F4F24" stroke-width="3.5" stroke-linecap="round"/><path d="M42 18C49 12 56 14 58 20C51 24 45 23 42 18Z" fill="#2EC982" stroke="#2B3044" stroke-width="2.2"/><circle cx="29" cy="32" r="9" fill="#8B5CF6" stroke="#2B3044" stroke-width="2.5"/><circle cx="40" cy="31" r="9" fill="#9D72FF" stroke="#2B3044" stroke-width="2.5"/><circle cx="51" cy="32" r="9" fill="#8B5CF6" stroke="#2B3044" stroke-width="2.5"/><circle cx="34" cy="44" r="9" fill="#9D72FF" stroke="#2B3044" stroke-width="2.5"/><circle cx="46" cy="44" r="9" fill="#8B5CF6" stroke="#2B3044" stroke-width="2.5"/><circle cx="40" cy="56" r="9" fill="#9D72FF" stroke="#2B3044" stroke-width="2.5"/></svg>`
    },
    {
      id: 'inek', ad: 'İNEK', heceler: ['İ', 'NEK'], bas: 'İ', sesId: 'kelime_inek',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M22 24C16 18 18 12 24 14" stroke="#F4D399" stroke-width="5" stroke-linecap="round"/><path d="M58 24C64 18 62 12 56 14" stroke="#F4D399" stroke-width="5" stroke-linecap="round"/><ellipse cx="16" cy="32" rx="8" ry="5" transform="rotate(-20 16 32)" fill="#FFFFFF" stroke="#2B3044" stroke-width="2.4"/><ellipse cx="64" cy="32" rx="8" ry="5" transform="rotate(20 64 32)" fill="#FFFFFF" stroke="#2B3044" stroke-width="2.4"/><rect x="20" y="20" width="40" height="44" rx="18" fill="#FFFFFF" stroke="#2B3044" stroke-width="3"/><path d="M21 28C28 24 34 30 30 37C25 40 20 35 21 28Z" fill="#2B3044"/><ellipse cx="40" cy="53" rx="17" ry="11" fill="#FFB8C6" stroke="#2B3044" stroke-width="2.6"/><circle cx="32" cy="36" r="3" fill="#2B3044"/><circle cx="48" cy="36" r="3" fill="#2B3044"/><circle cx="34" cy="52" r="2.2" fill="#8F3B52"/><circle cx="46" cy="52" r="2.2" fill="#8F3B52"/></svg>`
    },

    /* --- 3 HECELİ (9) --- */
    {
      id: 'araba', ad: 'ARABA', heceler: ['A', 'RA', 'BA'], bas: 'A', sesId: 'kelime_araba',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M21 40L28 24H52L59 40Z" fill="#70D6FF" stroke="#2B3044" stroke-width="3" stroke-linejoin="round"/><rect x="10" y="38" width="60" height="20" rx="9" fill="#FF595E" stroke="#2B3044" stroke-width="3"/><circle cx="24" cy="58" r="9" fill="#2B3044"/><circle cx="24" cy="58" r="4" fill="#FFD166"/><circle cx="56" cy="58" r="9" fill="#2B3044"/><circle cx="56" cy="58" r="4" fill="#FFD166"/><rect x="61" y="43" width="6" height="5" rx="2" fill="#FFE66D"/></svg>`
    },
    {
      id: 'kelebek', ad: 'KELEBEK', heceler: ['KE', 'LE', 'BEK'], bas: 'K', sesId: 'kelime_kelebek',
      svg: `<svg viewBox="0 0 80 80" fill="none"><ellipse cx="24" cy="31" rx="15" ry="13" fill="#FF85A1" stroke="#2B3044" stroke-width="2.8"/><ellipse cx="56" cy="31" rx="15" ry="13" fill="#FF85A1" stroke="#2B3044" stroke-width="2.8"/><ellipse cx="27" cy="51" rx="11" ry="10" fill="#FFD166" stroke="#2B3044" stroke-width="2.8"/><ellipse cx="53" cy="51" rx="11" ry="10" fill="#FFD166" stroke="#2B3044" stroke-width="2.8"/><rect x="36" y="24" width="8" height="36" rx="4" fill="#4B3B6B" stroke="#2B3044" stroke-width="2.4"/><path d="M38 24C34 15 29 14 27 17M42 24C46 15 51 14 53 17" stroke="#2B3044" stroke-width="2.4" stroke-linecap="round"/><circle cx="23" cy="31" r="4" fill="#FFF3B0"/><circle cx="57" cy="31" r="4" fill="#FFF3B0"/></svg>`
    },
    {
      id: 'ahtapot', ad: 'AHTAPOT', heceler: ['AH', 'TA', 'POT'], bas: 'A', sesId: 'kelime_ahtapot',
      svg: `<svg viewBox="0 0 80 80" fill="none"><circle cx="40" cy="33" r="21" fill="#A67CFF" stroke="#2B3044" stroke-width="3"/><path d="M22 50C14 55 13 65 20 66M30 53C28 62 24 68 30 69M40 54V70M50 53C52 62 56 68 50 69M58 50C66 55 67 65 60 66" stroke="#8F5BFF" stroke-width="6.5" stroke-linecap="round"/><circle cx="32" cy="32" r="3.4" fill="#2B3044"/><circle cx="48" cy="32" r="3.4" fill="#2B3044"/><path d="M35 41Q40 46 45 41" stroke="#2B3044" stroke-width="2.5" stroke-linecap="round"/></svg>`
    },
    {
      id: 'zurafa', ad: 'ZÜRAFA', heceler: ['ZÜ', 'RA', 'FA'], bas: 'Z', sesId: 'kelime_zurafa',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M34 16V10M46 16V10" stroke="#2B3044" stroke-width="3" stroke-linecap="round"/><circle cx="34" cy="9" r="3" fill="#B5651D"/><circle cx="46" cy="9" r="3" fill="#B5651D"/><rect x="33" y="34" width="14" height="36" rx="6" fill="#FFD166" stroke="#2B3044" stroke-width="3"/><ellipse cx="40" cy="27" rx="16" ry="13" fill="#FFD166" stroke="#2B3044" stroke-width="3"/><circle cx="38" cy="48" r="3.5" fill="#C47425"/><circle cx="42" cy="60" r="3.5" fill="#C47425"/><circle cx="34" cy="25" r="2.8" fill="#2B3044"/><circle cx="46" cy="25" r="2.8" fill="#2B3044"/><path d="M36 33Q40 36 44 33" stroke="#2B3044" stroke-width="2.2" stroke-linecap="round"/></svg>`
    },
    {
      id: 'kurbaga', ad: 'KURBAĞA', heceler: ['KUR', 'BA', 'ĞA'], bas: 'K', sesId: 'kelime_kurbaga',
      svg: `<svg viewBox="0 0 80 80" fill="none"><circle cx="27" cy="25" r="10" fill="#4ADE80" stroke="#2B3044" stroke-width="3"/><circle cx="53" cy="25" r="10" fill="#4ADE80" stroke="#2B3044" stroke-width="3"/><circle cx="27" cy="24" r="4.5" fill="#FFFFFF"/><circle cx="53" cy="24" r="4.5" fill="#FFFFFF"/><circle cx="27" cy="24" r="2.4" fill="#2B3044"/><circle cx="53" cy="24" r="2.4" fill="#2B3044"/><ellipse cx="40" cy="48" rx="25" ry="18" fill="#4ADE80" stroke="#2B3044" stroke-width="3"/><ellipse cx="40" cy="54" rx="15" ry="9" fill="#CCFCE0"/><path d="M29 46Q40 55 51 46" stroke="#2B3044" stroke-width="2.8" stroke-linecap="round"/></svg>`
    },
    {
      id: 'portakal', ad: 'PORTAKAL', heceler: ['POR', 'TA', 'KAL'], bas: 'P', sesId: 'kelime_portakal',
      svg: `<svg viewBox="0 0 80 80" fill="none"><circle cx="40" cy="44" r="24" fill="#FF922B" stroke="#2B3044" stroke-width="3"/><path d="M40 20V13" stroke="#7F4F24" stroke-width="3.5" stroke-linecap="round"/><path d="M42 18C48 11 56 12 58 18C52 22 46 22 42 18Z" fill="#2EC982" stroke="#2B3044" stroke-width="2.3"/><circle cx="30" cy="38" r="2" fill="#FFD8A8"/><circle cx="35" cy="49" r="2" fill="#FFD8A8"/><circle cx="48" cy="42" r="2" fill="#FFD8A8"/><circle cx="52" cy="53" r="2" fill="#FFD8A8"/></svg>`
    },
    {
      id: 'penguen', ad: 'PENGUEN', heceler: ['PEN', 'GU', 'EN'], bas: 'P', sesId: 'kelime_penguen',
      svg: `<svg viewBox="0 0 80 80" fill="none"><ellipse cx="40" cy="44" rx="21" ry="26" fill="#2B3044" stroke="#1A1E2B" stroke-width="3"/><ellipse cx="40" cy="49" rx="14" ry="18" fill="#FFFFFF"/><circle cx="33" cy="30" r="3" fill="#FFFFFF"/><circle cx="47" cy="30" r="3" fill="#FFFFFF"/><circle cx="33" cy="30" r="1.5" fill="#2B3044"/><circle cx="47" cy="30" r="1.5" fill="#2B3044"/><path d="M35 35H45L40 42Z" fill="#FF9F1C" stroke="#2B3044" stroke-width="2" stroke-linejoin="round"/><ellipse cx="32" cy="69" rx="6" ry="3.5" fill="#FF9F1C" stroke="#2B3044" stroke-width="2"/><ellipse cx="48" cy="69" rx="6" ry="3.5" fill="#FF9F1C" stroke="#2B3044" stroke-width="2"/></svg>`
    },
    {
      id: 'dinozor', ad: 'DİNOZOR', heceler: ['Dİ', 'NO', 'ZOR'], bas: 'D', sesId: 'kelime_dinozor',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M26 24L20 20L24 30L18 32L24 39" fill="#FF9F1C" stroke="#2B3044" stroke-width="2" stroke-linejoin="round"/><path d="M26 58C15 58 11 53 11 49C18 49 23 47 26 42V27C26 17 34 14 45 14C56 14 62 19 62 27C62 34 55 37 46 37H42V45C49 46 53 51 53 60V68H44V60H34V68H26V58Z" fill="#34D399" stroke="#2B3044" stroke-width="3" stroke-linejoin="round"/><circle cx="51" cy="23" r="3" fill="#2B3044"/><circle cx="52" cy="22" r="1" fill="#FFFFFF"/><path d="M51 31H60" stroke="#2B3044" stroke-width="2.4" stroke-linecap="round"/></svg>`
    },
    {
      id: 'papatya', ad: 'PAPATYA', heceler: ['PA', 'PAT', 'YA'], bas: 'P', sesId: 'kelime_papatya',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M40 46V70" stroke="#2EC982" stroke-width="4.5" stroke-linecap="round"/><g fill="#FFFFFF" stroke="#2B3044" stroke-width="2.2"><ellipse cx="40" cy="18" rx="6" ry="10"/><ellipse cx="40" cy="52" rx="6" ry="10"/><ellipse cx="23" cy="35" rx="10" ry="6"/><ellipse cx="57" cy="35" rx="10" ry="6"/><ellipse cx="28" cy="23" rx="6" ry="9" transform="rotate(-45 28 23)"/><ellipse cx="52" cy="47" rx="6" ry="9" transform="rotate(-45 52 47)"/><ellipse cx="52" cy="23" rx="6" ry="9" transform="rotate(45 52 23)"/><ellipse cx="28" cy="47" rx="6" ry="9" transform="rotate(45 28 47)"/></g><circle cx="40" cy="35" r="10" fill="#FFC933" stroke="#2B3044" stroke-width="2.6"/></svg>`
    },

    /* --- 4 HECELİ (6) --- */
    {
      id: 'kaplumbaga', ad: 'KAPLUMBAĞA', heceler: ['KAP', 'LUM', 'BA', 'ĞA'], bas: 'K', sesId: 'kelime_kaplumbaga',
      svg: `<svg viewBox="0 0 80 80" fill="none"><circle cx="64" cy="46" r="10" fill="#6EE7B7" stroke="#2B3044" stroke-width="2.8"/><circle cx="67" cy="44" r="2.2" fill="#2B3044"/><rect x="20" y="54" width="10" height="11" rx="4" fill="#6EE7B7" stroke="#2B3044" stroke-width="2.6"/><rect x="44" y="54" width="10" height="11" rx="4" fill="#6EE7B7" stroke="#2B3044" stroke-width="2.6"/><path d="M12 54C12 33 23 24 38 24C53 24 60 35 60 54Z" fill="#2EC982" stroke="#2B3044" stroke-width="3" stroke-linejoin="round"/><path d="M24 38L36 32L48 38L44 49H28Z" fill="#16945A" stroke="#2B3044" stroke-width="2"/></svg>`
    },
    {
      id: 'mandalina', ad: 'MANDALİNA', heceler: ['MAN', 'DA', 'Lİ', 'NA'], bas: 'M', sesId: 'kelime_mandalina',
      svg: `<svg viewBox="0 0 80 80" fill="none"><ellipse cx="40" cy="46" rx="25" ry="21" fill="#FF7B29" stroke="#2B3044" stroke-width="3"/><path d="M40 25V17" stroke="#7F4F24" stroke-width="3.2" stroke-linecap="round"/><path d="M41 21C47 14 55 15 57 21C51 25 45 25 41 21Z" fill="#2EC982" stroke="#2B3044" stroke-width="2.2"/><path d="M24 38C28 33 34 32 39 33" stroke="#FFD6B0" stroke-width="3" stroke-linecap="round"/><path d="M24 54C30 60 50 60 56 54" stroke="#E05A00" stroke-width="2.5" stroke-linecap="round"/></svg>`
    },
    {
      id: 'helikopter', ad: 'HELİKOPTER', heceler: ['HE', 'Lİ', 'KOP', 'TER'], bas: 'H', sesId: 'kelime_helikopter',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M16 18H66" stroke="#2B3044" stroke-width="4" stroke-linecap="round"/><path d="M42 18V28" stroke="#2B3044" stroke-width="3.5"/><path d="M26 42H10L8 34" stroke="#FF6B6B" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="46" cy="42" rx="22" ry="14" fill="#FF6B6B" stroke="#2B3044" stroke-width="3"/><path d="M46 31C56 31 63 35 64 42H46Z" fill="#9EE2FF" stroke="#2B3044" stroke-width="2.4" stroke-linejoin="round"/><path d="M30 62H62M38 56V62M54 56V62" stroke="#2B3044" stroke-width="3.2" stroke-linecap="round"/></svg>`
    },
    {
      id: 'cikolata', ad: 'ÇİKOLATA', heceler: ['Çİ', 'KO', 'LA', 'TA'], bas: 'Ç', sesId: 'kelime_cikolata',
      svg: `<svg viewBox="0 0 80 80" fill="none"><rect x="18" y="14" width="44" height="54" rx="7" fill="#7B4B2A" stroke="#2B3044" stroke-width="3"/><rect x="24" y="20" width="13" height="12" rx="2.5" fill="#9B633A"/><rect x="43" y="20" width="13" height="12" rx="2.5" fill="#9B633A"/><rect x="24" y="36" width="13" height="12" rx="2.5" fill="#9B633A"/><rect x="43" y="36" width="13" height="12" rx="2.5" fill="#9B633A"/><path d="M16 44H64V64C64 67 61 69 58 69H22C19 69 16 67 16 64V44Z" fill="#FF6B6B" stroke="#2B3044" stroke-width="2.8"/><path d="M16 44L26 39L36 44L46 39L56 44L64 40" stroke="#FFD166" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      id: 'salatalik', ad: 'SALATALIK', heceler: ['SA', 'LA', 'TA', 'LIK'], bas: 'S', sesId: 'kelime_salatalik',
      svg: `<svg viewBox="0 0 80 80" fill="none"><rect x="14" y="29" width="52" height="22" rx="11" transform="rotate(-24 40 40)" fill="#2EC982" stroke="#2B3044" stroke-width="3"/><circle cx="28" cy="44" r="2.2" fill="#16794B"/><circle cx="40" cy="39" r="2.2" fill="#16794B"/><circle cx="52" cy="34" r="2.2" fill="#16794B"/><circle cx="35" cy="46" r="2" fill="#98F5C4"/><circle cx="47" cy="41" r="2" fill="#98F5C4"/></svg>`
    },
    {
      id: 'bilgisayar', ad: 'BİLGİSAYAR', heceler: ['BİL', 'Gİ', 'SA', 'YAR'], bas: 'B', sesId: 'kelime_bilgisayar',
      svg: `<svg viewBox="0 0 80 80" fill="none"><rect x="14" y="16" width="52" height="36" rx="6" fill="#4D96FF" stroke="#2B3044" stroke-width="3"/><rect x="20" y="22" width="40" height="24" rx="3" fill="#E8F6FF"/><circle cx="34" cy="32" r="2.6" fill="#2B3044"/><circle cx="46" cy="32" r="2.6" fill="#2B3044"/><path d="M35 38Q40 42 45 38" stroke="#2B3044" stroke-width="2.2" stroke-linecap="round"/><path d="M8 54H72L67 64H13L8 54Z" fill="#CBD5E1" stroke="#2B3044" stroke-width="3" stroke-linejoin="round"/><rect x="33" y="57" width="14" height="3.5" rx="1.5" fill="#64748B"/></svg>`
    },

    /* --- +6 YENİ 1 HECELİ (Toplam 12) --- */
    {
      id: 'at', ad: 'AT', heceler: ['AT'], bas: 'A', sesId: 'kelime_at',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M22 26L18 12L30 20Z" fill="#C67D3B" stroke="#2B3044" stroke-width="2.6" stroke-linejoin="round"/><path d="M52 24L58 12L44 18Z" fill="#C67D3B" stroke="#2B3044" stroke-width="2.6" stroke-linejoin="round"/><path d="M28 18C38 14 48 16 54 24L60 44C62 54 55 64 42 64C29 64 20 56 20 44L24 24Z" fill="#C67D3B" stroke="#2B3044" stroke-width="3" stroke-linejoin="round"/><path d="M36 16C34 26 37 32 42 30C44 24 44 19 42 15Z" fill="#5C3518"/><ellipse cx="42" cy="52" rx="16" ry="11" fill="#F2C89B" stroke="#2B3044" stroke-width="2.4"/><circle cx="32" cy="36" r="3" fill="#2B3044"/><circle cx="48" cy="36" r="3" fill="#2B3044"/><circle cx="36" cy="50" r="2.2" fill="#6B3D1A"/><circle cx="48" cy="50" r="2.2" fill="#6B3D1A"/></svg>`
    },
    {
      id: 'gul', ad: 'GÜL', heceler: ['GÜL'], bas: 'G', sesId: 'kelime_gul',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M40 44V70" stroke="#2EC982" stroke-width="4.5" stroke-linecap="round"/><path d="M40 58C30 56 26 51 26 47C33 47 38 51 40 58Z" fill="#2EC982" stroke="#2B3044" stroke-width="2.2"/><path d="M40 54C50 52 54 47 54 43C47 43 42 47 40 54Z" fill="#2EC982" stroke="#2B3044" stroke-width="2.2"/><circle cx="40" cy="30" r="18" fill="#FF4D6D" stroke="#2B3044" stroke-width="3"/><path d="M32 26C35 20 45 20 48 26C50 32 44 38 38 36C34 35 34 29 39 28C42 27 44 30 42 32" stroke="#9E1938" stroke-width="2.6" stroke-linecap="round"/></svg>`
    },
    {
      id: 'nar', ad: 'NAR', heceler: ['NAR'], bas: 'N', sesId: 'kelime_nar',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M32 22L30 12L37 18L40 11L43 18L50 12L48 22Z" fill="#D93848" stroke="#2B3044" stroke-width="2.4" stroke-linejoin="round"/><circle cx="40" cy="45" r="23" fill="#E63946" stroke="#2B3044" stroke-width="3"/><circle cx="33" cy="40" r="3" fill="#FF9EB5"/><circle cx="44" cy="37" r="3" fill="#FF9EB5"/><circle cx="38" cy="49" r="3" fill="#FF9EB5"/><circle cx="49" cy="48" r="3" fill="#FF9EB5"/><ellipse cx="28" cy="36" rx="3.5" ry="7" transform="rotate(-22 28 36)" fill="#FFFFFF" opacity="0.35"/></svg>`
    },
    {
      id: 'tas', ad: 'TAŞ', heceler: ['TAŞ'], bas: 'T', sesId: 'kelime_tas',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M14 54C12 40 20 26 35 23C50 20 65 28 68 44C70 55 62 63 45 63C27 63 15 62 14 54Z" fill="#94A3B8" stroke="#2B3044" stroke-width="3" stroke-linejoin="round"/><path d="M26 34C32 29 42 28 48 31" stroke="#E2E8F0" stroke-width="3.5" stroke-linecap="round"/><circle cx="30" cy="48" r="2.5" fill="#64748B"/><circle cx="48" cy="50" r="3" fill="#64748B"/><circle cx="54" cy="40" r="2" fill="#64748B"/></svg>`
    },
    {
      id: 'sut', ad: 'SÜT', heceler: ['SÜT'], bas: 'S', sesId: 'kelime_sut',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M24 26L30 14H50L56 26V66C56 68 54 70 52 70H28C26 70 24 68 24 66V26Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="3" stroke-linejoin="round"/><path d="M24 26H56" stroke="#2B3044" stroke-width="2.6"/><rect x="27" y="34" width="26" height="24" rx="4" fill="#70D6FF"/><circle cx="40" cy="46" r="7" fill="#FFFFFF"/><rect x="30" y="10" width="20" height="5" rx="2" fill="#4D96FF" stroke="#2B3044" stroke-width="2.2"/></svg>`
    },
    {
      id: 'mum', ad: 'MUM', heceler: ['MUM'], bas: 'M', sesId: 'kelime_mum',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M40 10C46 18 48 24 40 30C32 24 34 18 40 10Z" fill="#FF9F1C" stroke="#2B3044" stroke-width="2.4" stroke-linejoin="round"/><path d="M40 17C43 21 43 25 40 28C37 25 37 21 40 17Z" fill="#FFE66D"/><path d="M40 29V34" stroke="#2B3044" stroke-width="2.6" stroke-linecap="round"/><rect x="28" y="34" width="24" height="34" rx="5" fill="#FFF3D6" stroke="#2B3044" stroke-width="3"/><path d="M28 44C34 48 39 40 45 45C48 48 50 45 52 44" stroke="#FF85A1" stroke-width="3.5" stroke-linecap="round"/><rect x="20" y="64" width="40" height="6" rx="3" fill="#4D96FF" stroke="#2B3044" stroke-width="2.5"/></svg>`
    },

    /* --- +12 YENİ 2 HECELİ (Toplam 27) --- */
    {
      id: 'kopek', ad: 'KÖPEK', heceler: ['KÖ', 'PEK'], bas: 'K', sesId: 'kelime_kopek',
      svg: `<svg viewBox="0 0 80 80" fill="none"><ellipse cx="18" cy="42" rx="9" ry="18" transform="rotate(14 18 42)" fill="#A46434" stroke="#2B3044" stroke-width="2.8"/><ellipse cx="62" cy="42" rx="9" ry="18" transform="rotate(-14 62 42)" fill="#A46434" stroke="#2B3044" stroke-width="2.8"/><circle cx="40" cy="40" r="22" fill="#E09F5A" stroke="#2B3044" stroke-width="3"/><ellipse cx="40" cy="49" rx="12" ry="9" fill="#FFF1D6"/><circle cx="32" cy="36" r="3.2" fill="#2B3044"/><circle cx="48" cy="36" r="3.2" fill="#2B3044"/><ellipse cx="40" cy="46" rx="5" ry="3.6" fill="#2B3044"/><path d="M35 53Q40 58 45 53" stroke="#2B3044" stroke-width="2.4" stroke-linecap="round"/><path d="M38 56C38 61 42 61 42 56" fill="#FF6B8B"/></svg>`
    },
    {
      id: 'tavsan', ad: 'TAVŞAN', heceler: ['TAV', 'ŞAN'], bas: 'T', sesId: 'kelime_tavsan',
      svg: `<svg viewBox="0 0 80 80" fill="none"><ellipse cx="30" cy="22" rx="7" ry="17" transform="rotate(-8 30 22)" fill="#FFFFFF" stroke="#2B3044" stroke-width="2.8"/><ellipse cx="50" cy="22" rx="7" ry="17" transform="rotate(8 50 22)" fill="#FFFFFF" stroke="#2B3044" stroke-width="2.8"/><ellipse cx="30" cy="23" rx="3.5" ry="11" transform="rotate(-8 30 23)" fill="#FFB8C6"/><ellipse cx="50" cy="23" rx="3.5" ry="11" transform="rotate(8 50 23)" fill="#FFB8C6"/><circle cx="40" cy="48" r="20" fill="#FFFFFF" stroke="#2B3044" stroke-width="3"/><circle cx="33" cy="45" r="3" fill="#2B3044"/><circle cx="47" cy="45" r="3" fill="#2B3044"/><path d="M37 51H43L40 54Z" fill="#FF6B8B"/><path d="M35 57Q40 60 45 57" stroke="#2B3044" stroke-width="2.2" stroke-linecap="round"/></svg>`
    },
    {
      id: 'baykus', ad: 'BAYKUŞ', heceler: ['BAY', 'KUŞ'], bas: 'B', sesId: 'kelime_baykus',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M22 24L18 12L32 19Z" fill="#8B5E3C" stroke="#2B3044" stroke-width="2.6" stroke-linejoin="round"/><path d="M58 24L62 12L48 19Z" fill="#8B5E3C" stroke="#2B3044" stroke-width="2.6" stroke-linejoin="round"/><ellipse cx="40" cy="44" rx="23" ry="25" fill="#9E6B43" stroke="#2B3044" stroke-width="3"/><ellipse cx="40" cy="54" rx="14" ry="12" fill="#F2D7B6"/><circle cx="31" cy="34" r="9" fill="#FFFFFF" stroke="#2B3044" stroke-width="2.5"/><circle cx="49" cy="34" r="9" fill="#FFFFFF" stroke="#2B3044" stroke-width="2.5"/><circle cx="31" cy="34" r="4" fill="#2B3044"/><circle cx="49" cy="34" r="4" fill="#2B3044"/><path d="M36 40H44L40 47Z" fill="#FF9F1C" stroke="#2B3044" stroke-width="2" stroke-linejoin="round"/></svg>`
    },
    {
      id: 'yildiz', ad: 'YILDIZ', heceler: ['YIL', 'DIZ'], bas: 'Y', sesId: 'kelime_yildiz',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M40 10L48.5 29L69 31.5L53.5 45.5L58 66L40 55.5L22 66L26.5 45.5L11 31.5L31.5 29L40 10Z" fill="#FFD166" stroke="#2B3044" stroke-width="3" stroke-linejoin="round"/><circle cx="34" cy="39" r="2.8" fill="#2B3044"/><circle cx="46" cy="39" r="2.8" fill="#2B3044"/><path d="M35 46Q40 50 45 46" stroke="#2B3044" stroke-width="2.4" stroke-linecap="round"/></svg>`
    },
    {
      id: 'havuc', ad: 'HAVUÇ', heceler: ['HA', 'VUÇ'], bas: 'H', sesId: 'kelime_havuc',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M48 24C52 14 58 10 62 12C62 18 57 22 52 26" fill="#2EC982" stroke="#2B3044" stroke-width="2.2"/><path d="M52 28C60 22 68 22 69 27C64 31 57 32 52 30" fill="#2EC982" stroke="#2B3044" stroke-width="2.2"/><path d="M54 27C60 33 57 42 46 52L20 68C16 70 12 66 14 62L30 36C40 25 49 22 54 27Z" fill="#FF7B29" stroke="#2B3044" stroke-width="3" stroke-linejoin="round"/><path d="M36 37L43 44M28 47L34 53" stroke="#D95300" stroke-width="2.6" stroke-linecap="round"/></svg>`
    },
    {
      id: 'karpuz', ad: 'KARPUZ', heceler: ['KAR', 'PUZ'], bas: 'K', sesId: 'kelime_karpuz',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M10 34C10 54 23 66 40 66C57 66 70 54 70 34H10Z" fill="#2EC982" stroke="#2B3044" stroke-width="3" stroke-linejoin="round"/><path d="M16 34C16 49 27 59 40 59C53 59 64 49 64 34H16Z" fill="#FF595E" stroke="#2B3044" stroke-width="2.4"/><circle cx="30" cy="43" r="2.3" fill="#2B3044"/><circle cx="40" cy="47" r="2.3" fill="#2B3044"/><circle cx="50" cy="43" r="2.3" fill="#2B3044"/><circle cx="35" cy="52" r="2.2" fill="#2B3044"/><circle cx="46" cy="52" r="2.2" fill="#2B3044"/></svg>`
    },
    {
      id: 'kalem', ad: 'KALEM', heceler: ['KA', 'LEM'], bas: 'K', sesId: 'kelime_kalem',
      svg: `<svg viewBox="0 0 80 80" fill="none"><g transform="rotate(38 40 40)"><rect x="31" y="14" width="18" height="42" rx="3" fill="#FFD166" stroke="#2B3044" stroke-width="3"/><rect x="31" y="10" width="18" height="9" rx="3" fill="#FF85A1" stroke="#2B3044" stroke-width="2.6"/><rect x="31" y="18" width="18" height="5" fill="#CBD5E1" stroke="#2B3044" stroke-width="2.2"/><path d="M31 56H49L40 72Z" fill="#FDE6C4" stroke="#2B3044" stroke-width="2.8" stroke-linejoin="round"/><path d="M37 66H43L40 72Z" fill="#2B3044"/></g></svg>`
    },
    {
      id: 'kitap', ad: 'KİTAP', heceler: ['Kİ', 'TAP'], bas: 'K', sesId: 'kelime_kitap',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M10 22C20 18 32 19 40 25C48 19 60 18 70 22V60C60 56 48 57 40 63C32 57 20 56 10 60V22Z" fill="#FFFDF7" stroke="#2B3044" stroke-width="3" stroke-linejoin="round"/><path d="M40 25V63" stroke="#2B3044" stroke-width="3"/><path d="M18 32H33M18 40H33M18 48H30M47 32H62M47 40H62M47 48H58" stroke="#4D96FF" stroke-width="3" stroke-linecap="round"/><path d="M10 60L14 65H66L70 60" stroke="#FF6B6B" stroke-width="4" stroke-linecap="round"/></svg>`
    },
    {
      id: 'canta', ad: 'ÇANTA', heceler: ['ÇAN', 'TA'], bas: 'Ç', sesId: 'kelime_canta',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M30 22C30 13 50 13 50 22" stroke="#2B3044" stroke-width="3.5" stroke-linecap="round"/><rect x="18" y="22" width="44" height="46" rx="14" fill="#FF6B6B" stroke="#2B3044" stroke-width="3"/><path d="M18 38C28 45 52 45 62 38" stroke="#2B3044" stroke-width="2.6"/><rect x="26" y="46" width="28" height="15" rx="6" fill="#FFD166" stroke="#2B3044" stroke-width="2.4"/><path d="M33 52H47" stroke="#2B3044" stroke-width="2.5" stroke-linecap="round"/></svg>`
    },
    {
      id: 'roket', ad: 'ROKET', heceler: ['RO', 'KET'], bas: 'R', sesId: 'kelime_roket',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M34 58L40 72L46 58Z" fill="#FF9F1C" stroke="#2B3044" stroke-width="2.2"/><path d="M26 44L14 56L26 56Z" fill="#FF595E" stroke="#2B3044" stroke-width="2.6" stroke-linejoin="round"/><path d="M54 44L66 56L54 56Z" fill="#FF595E" stroke="#2B3044" stroke-width="2.6" stroke-linejoin="round"/><path d="M40 10C51 18 56 32 54 58H26C24 32 29 18 40 10Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="3" stroke-linejoin="round"/><path d="M31 21H49L40 10Z" fill="#FF595E" stroke="#2B3044" stroke-width="2.4" stroke-linejoin="round"/><circle cx="40" cy="36" r="8" fill="#70D6FF" stroke="#2B3044" stroke-width="2.6"/></svg>`
    },
    {
      id: 'limon', ad: 'LİMON', heceler: ['Lİ', 'MON'], bas: 'L', sesId: 'kelime_limon',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M16 48C14 34 25 22 40 20C54 18 65 28 65 40C65 54 52 63 36 63C23 63 17 56 16 48Z" fill="#FFE652" stroke="#2B3044" stroke-width="3"/><circle cx="15" cy="46" r="4" fill="#FFE652" stroke="#2B3044" stroke-width="2.4"/><circle cx="65" cy="36" r="4" fill="#FFE652" stroke="#2B3044" stroke-width="2.4"/><path d="M40 20C44 12 52 11 56 16C50 21 44 22 40 20Z" fill="#2EC982" stroke="#2B3044" stroke-width="2.2"/><ellipse cx="32" cy="34" rx="5" ry="3" transform="rotate(-20 32 34)" fill="#FFFFFF" opacity="0.55"/></svg>`
    },
    {
      id: 'sapka', ad: 'ŞAPKA', heceler: ['ŞAP', 'KA'], bas: 'Ş', sesId: 'kelime_sapka',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M18 48C18 28 28 20 40 20C52 20 62 28 62 48Z" fill="#4D96FF" stroke="#2B3044" stroke-width="3"/><rect x="18" y="42" width="44" height="8" fill="#FFD166" stroke="#2B3044" stroke-width="2.4"/><ellipse cx="40" cy="52" rx="32" ry="9" fill="#2088D6" stroke="#2B3044" stroke-width="3"/><circle cx="40" cy="18" r="5" fill="#FF6B6B" stroke="#2B3044" stroke-width="2.2"/></svg>`
    },

    /* --- +12 YENİ 3 HECELİ (Toplam 21) --- */
    {
      id: 'bisiklet', ad: 'BİSİKLET', heceler: ['Bİ', 'SİK', 'LET'], bas: 'B', sesId: 'kelime_bisiklet',
      svg: `<svg viewBox="0 0 80 80" fill="none"><circle cx="20" cy="54" r="13" fill="#E8F6FF" stroke="#2B3044" stroke-width="3.2"/><circle cx="60" cy="54" r="13" fill="#E8F6FF" stroke="#2B3044" stroke-width="3.2"/><circle cx="20" cy="54" r="3" fill="#2B3044"/><circle cx="60" cy="54" r="3" fill="#2B3044"/><path d="M20 54L36 34H54L60 54M36 34L42 54H20M54 34L50 24H58M31 28H40" stroke="#FF595E" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      id: 'dondurma', ad: 'DONDURMA', heceler: ['DON', 'DUR', 'MA'], bas: 'D', sesId: 'kelime_dondurma',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M26 40H54L40 72Z" fill="#F4A261" stroke="#2B3044" stroke-width="3" stroke-linejoin="round"/><path d="M32 48L46 56M35 58L44 62" stroke="#C87533" stroke-width="2.2" stroke-linecap="round"/><circle cx="30" cy="34" r="11" fill="#FF85A1" stroke="#2B3044" stroke-width="2.6"/><circle cx="50" cy="34" r="11" fill="#98F5C4" stroke="#2B3044" stroke-width="2.6"/><circle cx="40" cy="24" r="12" fill="#FFF3B0" stroke="#2B3044" stroke-width="2.6"/><circle cx="40" cy="11" r="4" fill="#FF4D6D" stroke="#2B3044" stroke-width="2"/></svg>`
    },
    {
      id: 'semsiye', ad: 'ŞEMSİYE', heceler: ['ŞEM', 'Sİ', 'YE'], bas: 'Ş', sesId: 'kelime_semsiye',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M40 12V62C40 67 34 69 30 65" stroke="#2B3044" stroke-width="3.4" stroke-linecap="round"/><path d="M10 42C10 23 23 14 40 14C57 14 70 23 70 42C63 37 56 37 50 42C44 37 36 37 30 42C24 37 17 37 10 42Z" fill="#FF6B6B" stroke="#2B3044" stroke-width="3" stroke-linejoin="round"/><path d="M40 14C34 22 31 32 30 42M40 14C46 22 49 32 50 42" stroke="#FFD166" stroke-width="3"/></svg>`
    },
    {
      id: 'domates', ad: 'DOMATES', heceler: ['DO', 'MA', 'TES'], bas: 'D', sesId: 'kelime_domates',
      svg: `<svg viewBox="0 0 80 80" fill="none"><circle cx="40" cy="46" r="23" fill="#FF4D4D" stroke="#2B3044" stroke-width="3"/><path d="M40 24L32 16L38 25L27 25L37 29L40 34L43 29L53 25L42 25L48 16L40 24Z" fill="#2EC982" stroke="#2B3044" stroke-width="2" stroke-linejoin="round"/><ellipse cx="28" cy="40" rx="4" ry="7" transform="rotate(-18 28 40)" fill="#FFFFFF" opacity="0.4"/></svg>`
    },
    {
      id: 'patates', ad: 'PATATES', heceler: ['PA', 'TA', 'TES'], bas: 'P', sesId: 'kelime_patates',
      svg: `<svg viewBox="0 0 80 80" fill="none"><ellipse cx="40" cy="43" rx="26" ry="20" transform="rotate(-14 40 43)" fill="#D8A366" stroke="#2B3044" stroke-width="3"/><circle cx="29" cy="38" r="2.2" fill="#8D5A2B"/><circle cx="44" cy="34" r="2.6" fill="#8D5A2B"/><circle cx="52" cy="46" r="2.2" fill="#8D5A2B"/><circle cx="36" cy="50" r="2.4" fill="#8D5A2B"/><ellipse cx="32" cy="32" rx="6" ry="3" transform="rotate(-22 32 32)" fill="#F3D5AE" opacity="0.65"/></svg>`
    },
    {
      id: 'karinca', ad: 'KARINCA', heceler: ['KA', 'RIN', 'CA'], bas: 'K', sesId: 'kelime_karinca',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M24 52L18 64M38 52L34 64M44 52L48 64M54 50L62 62" stroke="#2B3044" stroke-width="2.8" stroke-linecap="round"/><circle cx="22" cy="44" r="11" fill="#8B3A2B" stroke="#2B3044" stroke-width="2.8"/><circle cx="40" cy="44" r="9" fill="#A64636" stroke="#2B3044" stroke-width="2.8"/><circle cx="56" cy="40" r="11" fill="#8B3A2B" stroke="#2B3044" stroke-width="2.8"/><path d="M58 29C62 20 67 18 70 20M53 29C54 20 58 17 61 18" stroke="#2B3044" stroke-width="2.4" stroke-linecap="round"/><circle cx="60" cy="38" r="2.4" fill="#FFFFFF"/><circle cx="60.5" cy="38" r="1.2" fill="#2B3044"/></svg>`
    },
    {
      id: 'otobus', ad: 'OTOBÜS', heceler: ['O', 'TO', 'BÜS'], bas: 'O', sesId: 'kelime_otobus',
      svg: `<svg viewBox="0 0 80 80" fill="none"><rect x="10" y="22" width="60" height="36" rx="9" fill="#FFD166" stroke="#2B3044" stroke-width="3"/><rect x="16" y="28" width="12" height="12" rx="3" fill="#9EE2FF" stroke="#2B3044" stroke-width="2.2"/><rect x="32" y="28" width="12" height="12" rx="3" fill="#9EE2FF" stroke="#2B3044" stroke-width="2.2"/><rect x="48" y="28" width="16" height="12" rx="3" fill="#9EE2FF" stroke="#2B3044" stroke-width="2.2"/><rect x="10" y="45" width="60" height="5" fill="#FF8C42"/><circle cx="24" cy="59" r="8" fill="#2B3044"/><circle cx="24" cy="59" r="3.5" fill="#E2E8F0"/><circle cx="56" cy="59" r="8" fill="#2B3044"/><circle cx="56" cy="59" r="3.5" fill="#E2E8F0"/></svg>`
    },
    {
      id: 'ananas', ad: 'ANANAS', heceler: ['A', 'NA', 'NAS'], bas: 'A', sesId: 'kelime_ananas',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M40 10L34 26H46L40 10Z" fill="#2EC982" stroke="#2B3044" stroke-width="2.2" stroke-linejoin="round"/><path d="M27 16L35 28H45L53 16L40 24Z" fill="#22A86B" stroke="#2B3044" stroke-width="2.2" stroke-linejoin="round"/><ellipse cx="40" cy="48" rx="18" ry="22" fill="#FFB703" stroke="#2B3044" stroke-width="3"/><path d="M26 38L52 58M26 52L46 66M34 30L56 47M54 38L28 58M54 52L34 66" stroke="#C77C00" stroke-width="2.2" stroke-linecap="round"/></svg>`
    },
    {
      id: 'yumurta', ad: 'YUMURTA', heceler: ['YU', 'MUR', 'TA'], bas: 'Y', sesId: 'kelime_yumurta',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M40 12C54 12 62 32 62 47C62 61 52 69 40 69C28 69 18 61 18 47C18 32 26 12 40 12Z" fill="#FFF4E0" stroke="#2B3044" stroke-width="3"/><ellipse cx="32" cy="34" rx="4.5" ry="9" transform="rotate(-16 32 34)" fill="#FFFFFF" opacity="0.8"/><circle cx="34" cy="45" r="2.6" fill="#2B3044"/><circle cx="46" cy="45" r="2.6" fill="#2B3044"/><path d="M35 53Q40 57 45 53" stroke="#2B3044" stroke-width="2.3" stroke-linecap="round"/></svg>`
    },
    {
      id: 'sandalye', ad: 'SANDALYE', heceler: ['SAN', 'DAL', 'YE'], bas: 'S', sesId: 'kelime_sandalye',
      svg: `<svg viewBox="0 0 80 80" fill="none"><rect x="24" y="14" width="32" height="24" rx="6" fill="#FF8C42" stroke="#2B3044" stroke-width="3"/><rect x="20" y="42" width="40" height="9" rx="4" fill="#FFD166" stroke="#2B3044" stroke-width="3"/><path d="M26 38V42M54 38V42M24 51V69M56 51V69M24 60H56" stroke="#2B3044" stroke-width="3.6" stroke-linecap="round"/></svg>`
    },
    {
      id: 'pencere', ad: 'PENCERE', heceler: ['PEN', 'CE', 'RE'], bas: 'P', sesId: 'kelime_pencere',
      svg: `<svg viewBox="0 0 80 80" fill="none"><rect x="14" y="14" width="52" height="52" rx="7" fill="#9EE2FF" stroke="#2B3044" stroke-width="3.2"/><circle cx="27" cy="27" r="6" fill="#FFD166"/><path d="M46 34H60C62 34 62 29 58 29C57 26 52 25 50 28C46 28 45 34 46 34Z" fill="#FFFFFF"/><path d="M40 14V66M14 40H66" stroke="#B5651D" stroke-width="4.5"/><rect x="10" y="64" width="60" height="7" rx="3" fill="#B5651D" stroke="#2B3044" stroke-width="2.4"/></svg>`
    },
    {
      id: 'ayicik', ad: 'AYICIK', heceler: ['A', 'YI', 'CIK'], bas: 'A', sesId: 'kelime_ayicik',
      svg: `<svg viewBox="0 0 80 80" fill="none"><circle cx="22" cy="22" r="10" fill="#B97A4B" stroke="#2B3044" stroke-width="2.8"/><circle cx="58" cy="22" r="10" fill="#B97A4B" stroke="#2B3044" stroke-width="2.8"/><circle cx="22" cy="22" r="5" fill="#F2C89B"/><circle cx="58" cy="22" r="5" fill="#F2C89B"/><circle cx="40" cy="44" r="24" fill="#C98A5B" stroke="#2B3044" stroke-width="3"/><ellipse cx="40" cy="51" rx="12" ry="9" fill="#F7DEC0"/><circle cx="32" cy="39" r="3.2" fill="#2B3044"/><circle cx="48" cy="39" r="3.2" fill="#2B3044"/><ellipse cx="40" cy="48" rx="4.5" ry="3.2" fill="#2B3044"/><path d="M35 55Q40 59 45 55" stroke="#2B3044" stroke-width="2.3" stroke-linecap="round"/></svg>`
    },

    /* --- +6 YENİ 4 HECELİ (Toplam 12) --- */
    {
      id: 'televizyon', ad: 'TELEVİZYON', heceler: ['TE', 'LE', 'VİZ', 'YON'], bas: 'T', sesId: 'kelime_televizyon',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M28 12L38 22M52 12L42 22" stroke="#2B3044" stroke-width="3" stroke-linecap="round"/><rect x="10" y="22" width="60" height="42" rx="10" fill="#7B61FF" stroke="#2B3044" stroke-width="3"/><rect x="17" y="29" width="38" height="28" rx="5" fill="#E8F6FF" stroke="#2B3044" stroke-width="2.4"/><path d="M31 37L43 43L31 49V37Z" fill="#FF6B6B"/><circle cx="62" cy="36" r="3.5" fill="#FFD166"/><circle cx="62" cy="46" r="3.5" fill="#2EC982"/><path d="M24 64L20 70M56 64L60 70" stroke="#2B3044" stroke-width="3.4" stroke-linecap="round"/></svg>`
    },
    {
      id: 'gokkusagi', ad: 'GÖKKUŞAĞI', heceler: ['GÖK', 'KU', 'ŞA', 'ĞI'], bas: 'G', sesId: 'kelime_gokkusagi',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M12 56A28 28 0 0 1 68 56" stroke="#FF595E" stroke-width="6" stroke-linecap="round"/><path d="M18 56A22 22 0 0 1 62 56" stroke="#FFD166" stroke-width="6" stroke-linecap="round"/><path d="M24 56A16 16 0 0 1 56 56" stroke="#2EC982" stroke-width="6" stroke-linecap="round"/><path d="M30 56A10 10 0 0 1 50 56" stroke="#4D96FF" stroke-width="6" stroke-linecap="round"/><circle cx="16" cy="58" r="9" fill="#FFFFFF" stroke="#2B3044" stroke-width="2.4"/><circle cx="64" cy="58" r="9" fill="#FFFFFF" stroke="#2B3044" stroke-width="2.4"/></svg>`
    },
    {
      id: 'denizalti', ad: 'DENİZALTI', heceler: ['DE', 'NİZ', 'AL', 'TI'], bas: 'D', sesId: 'kelime_denizalti',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M40 26V14H48" stroke="#2B3044" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><rect x="32" y="24" width="16" height="14" rx="4" fill="#FFD166" stroke="#2B3044" stroke-width="2.8"/><ellipse cx="42" cy="48" rx="26" ry="15" fill="#FFCA3A" stroke="#2B3044" stroke-width="3"/><path d="M16 48H8M8 41V55" stroke="#FF595E" stroke-width="3.6" stroke-linecap="round"/><circle cx="33" cy="48" r="5" fill="#9EE2FF" stroke="#2B3044" stroke-width="2.4"/><circle cx="48" cy="48" r="5" fill="#9EE2FF" stroke="#2B3044" stroke-width="2.4"/></svg>`
    },
    {
      id: 'kurabiye', ad: 'KURABİYE', heceler: ['KU', 'RA', 'Bİ', 'YE'], bas: 'K', sesId: 'kelime_kurabiye',
      svg: `<svg viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="27" fill="#E3A869" stroke="#2B3044" stroke-width="3"/><circle cx="30" cy="28" r="4" fill="#5C3518"/><circle cx="49" cy="26" r="3.5" fill="#5C3518"/><circle cx="26" cy="45" r="3.8" fill="#5C3518"/><circle cx="42" cy="42" r="4.5" fill="#5C3518"/><circle cx="55" cy="46" r="3.8" fill="#5C3518"/><circle cx="36" cy="56" r="3.5" fill="#5C3518"/></svg>`
    },
    {
      id: 'limonata', ad: 'LİMONATA', heceler: ['Lİ', 'MO', 'NA', 'TA'], bas: 'L', sesId: 'kelime_limonata',
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M46 12L42 32" stroke="#FF595E" stroke-width="4" stroke-linecap="round"/><path d="M46 12L56 10" stroke="#FF595E" stroke-width="4" stroke-linecap="round"/><circle cx="54" cy="26" r="9" fill="#FFE652" stroke="#2B3044" stroke-width="2.4"/><path d="M22 26H54L49 68H27L22 26Z" fill="#FFFDF7" stroke="#2B3044" stroke-width="3" stroke-linejoin="round"/><path d="M24 36H52L48 65H28L24 36Z" fill="#FFE66D"/><rect x="30" y="42" width="8" height="8" rx="2" fill="#FFFFFF" opacity="0.75"/><rect x="40" y="50" width="7" height="7" rx="2" fill="#FFFFFF" opacity="0.75"/></svg>`
    },
    {
      id: 'agackakan', ad: 'AĞAÇKAKAN', heceler: ['A', 'ĞAÇ', 'KA', 'KAN'], bas: 'A', sesId: 'kelime_agackakan',
      svg: `<svg viewBox="0 0 80 80" fill="none"><rect x="52" y="10" width="16" height="60" rx="4" fill="#A46434" stroke="#2B3044" stroke-width="2.8"/><path d="M39 28L54 31L39 35Z" fill="#FFD166" stroke="#2B3044" stroke-width="2.2" stroke-linejoin="round"/><ellipse cx="32" cy="44" rx="12" ry="17" fill="#2B3044" stroke="#1A1E2B" stroke-width="2.6"/><ellipse cx="35" cy="46" rx="6" ry="11" fill="#FFFFFF"/><circle cx="34" cy="26" r="10" fill="#FFFFFF" stroke="#2B3044" stroke-width="2.6"/><path d="M24 22C28 12 39 12 42 20H24Z" fill="#FF4D4D" stroke="#2B3044" stroke-width="2.2"/><circle cx="37" cy="25" r="2.2" fill="#2B3044"/></svg>`
    }
  ];

  const LOKOMOTIF_SVG = `
    <svg viewBox="0 0 68 62" fill="none" aria-hidden="true">
      <rect x="44" y="10" width="9" height="16" rx="3" fill="#FF6B6B" stroke="#2B3044" stroke-width="2.4"/>
      <circle cx="48" cy="6" r="4" fill="#E2EEFA"/>
      <circle cx="56" cy="4" r="3" fill="#E2EEFA"/>
      <rect x="10" y="16" width="22" height="28" rx="5" fill="#20A4F3" stroke="#2B3044" stroke-width="2.6"/>
      <rect x="15" y="21" width="12" height="10" rx="2.5" fill="#FFF4C2" stroke="#2B3044" stroke-width="2"/>
      <rect x="28" y="24" width="30" height="22" rx="6" fill="#FF8C42" stroke="#2B3044" stroke-width="2.6"/>
      <path d="M58 34L65 44H58Z" fill="#FFD166" stroke="#2B3044" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="22" cy="49" r="8" fill="#2B3044"/><circle cx="22" cy="49" r="3.5" fill="#FFD166"/>
      <circle cx="46" cy="49" r="8" fill="#2B3044"/><circle cx="46" cy="49" r="3.5" fill="#FFD166"/>
    </svg>
  `;

  /* Çeldirici hece havuzu (Türkçe doğal heceler) */
  const YEDEK_HECELER = [
    'MA', 'LA', 'KA', 'BA', 'RA', 'TA', 'PA', 'SA', 'DA', 'NA', 'GA', 'FA', 'ZA', 'CA', 'YA',
    'KE', 'LE', 'BE', 'TE', 'SE', 'GE', 'ME', 'NE', 'RE', 'YE', 'CE',
    'Lİ', 'Mİ', 'Dİ', 'Çİ', 'Pİ', 'Bİ', 'Gİ', 'Tİ', 'Sİ', 'Nİ',
    'KU', 'BU', 'MU', 'SU', 'TU', 'KO', 'LO', 'TO', 'BO', 'PO', 'MO', 'RO', 'DO',
    'LIK', 'LEK', 'DEK', 'NEK', 'BEK', 'ÇAK', 'KUL', 'LUT', 'LAN', 'KAL', 'ZOR',
    'LEM', 'TAP', 'MON', 'KET', 'TES', 'PEK', 'ŞAN', 'KUŞ', 'PUZ', 'VUÇ', 'BÜS', 'LET'
  ];

  const YEDEK_UNLULER = ['A', 'E', 'İ', 'O', 'Ö', 'U', 'Ü'];
  const YEDEK_HARFLER = ['A', 'B', 'Ç', 'D', 'E', 'F', 'G', 'H', 'İ', 'K', 'L', 'M', 'N', 'O', 'Ö', 'P', 'R', 'S', 'Ş', 'T', 'U', 'Ü', 'Y', 'Z'];

  /* ==========================================================================
     YARDIMCI FONKSİYONLAR & DURUM
     ========================================================================== */
  function karistir(arr) {
    const k = arr.slice();
    for (let i = k.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = k[i];
      k[i] = k[j];
      k[j] = tmp;
    }
    return k;
  }

  function bicimleMetin(metin, bicim) {
    if (bicim === 'kucuk') return trKucuk(metin);
    return trBuyuk(metin);
  }

  function bicimleKelime(metin, bicim) {
    if (bicim === 'kucuk') return trKucuk(metin);
    if (bicim === 'karma') {
      const b = trBuyuk(metin);
      return b.charAt(0) + trKucuk(b.slice(1));
    }
    return trBuyuk(metin);
  }

  function bicimleHarfKart(harf, bicim) {
    const b = trBuyuk(harf);
    const k = trKucuk(harf);
    if (bicim === 'buyuk') return b;
    if (bicim === 'kucuk') return k;
    return `${b} ${k}`;
  }

  function formatSure(sn) {
    const d = Math.floor(sn / 60);
    const s = sn % 60;
    return `${String(d).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function ilerlemeYukle() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (!raw) return { bolumler: {}, v120: true };
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || !parsed.bolumler) {
        return { bolumler: {}, v120: true };
      }
      // Eski 60 bölümlü (20/20/20) kaydı 120 bölümlü (30/30/30/30) numaralara güvenle taşı
      if (!parsed.v120) {
        const yeniBolumler = {};
        Object.keys(parsed.bolumler).forEach((k) => {
          const no = parseInt(k, 10);
          if (!Number.isFinite(no)) return;
          let yeniNo = no;
          if (no >= 21 && no <= 40) yeniNo = no + 10;      // Dünya 2: 31..50
          else if (no >= 41 && no <= 60) yeniNo = no + 20; // Dünya 3: 61..80
          yeniBolumler[String(yeniNo)] = parsed.bolumler[k];
        });
        const guncel = { bolumler: yeniBolumler, v120: true };
        ilerlemeKaydet(guncel);
        return guncel;
      }
      return parsed;
    } catch (_) {
      return { bolumler: {}, v120: true };
    }
  }

  function ilerlemeKaydet(veri) {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(veri));
    } catch (_) {}
  }

  function bicimYukle() {
    try {
      const v = localStorage.getItem(BICIM_KEY);
      if (v === 'buyuk' || v === 'karma' || v === 'kucuk') return v;
    } catch (_) {}
    return 'karma';
  }

  function bicimKaydet(v) {
    try {
      localStorage.setItem(BICIM_KEY, v);
    } catch (_) {}
  }

  /* ==========================================================================
     120 BÖLÜM KONFİGÜRASYONU + 5 BÖLÜMLE SONRAKİ DÜNYAYI AÇMA KURALI
     ========================================================================== */
  function dunyaGetir(dunyaId) {
    return DUNYALAR.find((d) => d.id === dunyaId) || DUNYALAR[0];
  }

  function dunyaBolumden(bolumNo) {
    return DUNYALAR.find((d) => bolumNo >= d.baslangic && bolumNo <= d.bitis) || DUNYALAR[0];
  }

  function bolumYildiz(bolumNo) {
    const kayit = state.ilerleme.bolumler[String(bolumNo)];
    return kayit ? Math.max(0, Math.min(3, kayit.yildiz || 0)) : 0;
  }

  function dunyaTamamlananSayisi(dunyaId) {
    const d = dunyaGetir(dunyaId);
    let sayac = 0;
    for (let b = d.baslangic; b <= d.bitis; b++) {
      if (bolumYildiz(b) > 0) sayac += 1;
    }
    return sayac;
  }

  function oncekiDunyaGetir(dunyaId) {
    const idx = DUNYALAR.findIndex((d) => d.id === dunyaId);
    return idx > 0 ? DUNYALAR[idx - 1] : null;
  }

  function dunyaAcikMi(dunyaId) {
    const onceki = oncekiDunyaGetir(dunyaId);
    if (!onceki) return true;
    return dunyaTamamlananSayisi(onceki.id) >= DUNYA_ACMA_HEDEF;
  }

  function bolumAcikMi(bolumNo) {
    if (bolumNo < 1 || bolumNo > TOPLAM_BOLUM) return false;
    const dunya = dunyaBolumden(bolumNo);
    if (!dunyaAcikMi(dunya.id)) return false;
    if (bolumNo === dunya.baslangic) return true;
    return bolumYildiz(bolumNo - 1) > 0;
  }

  function dunyadaSiradakiBolum(dunyaId) {
    const d = dunyaGetir(dunyaId);
    if (!dunyaAcikMi(d.id)) return d.baslangic;
    for (let b = d.baslangic; b <= d.bitis; b++) {
      if (bolumYildiz(b) === 0) return b;
    }
    return d.bitis;
  }

  function dunyaYildizToplam(dunyaId) {
    const d = dunyaGetir(dunyaId);
    let top = 0;
    for (let b = d.baslangic; b <= d.bitis; b++) {
      top += bolumYildiz(b);
    }
    return top;
  }

  function enSonAcikDunyaId() {
    for (let i = DUNYALAR.length - 1; i >= 0; i--) {
      if (dunyaAcikMi(DUNYALAR[i].id)) {
        const d = DUNYALAR[i];
        if (dunyaTamamlananSayisi(d.id) > 0 || i === 0) return d.id;
      }
    }
    return DUNYALAR[0].id;
  }

  function bolumKonfig(bolumNo) {
    const dunya = dunyaBolumden(bolumNo);
    const localIdx = bolumNo - dunya.baslangic + 1; // 1..30

    if (dunya.id === 'hece') {
      const soruSayisi = localIdx <= 8 ? 4 : (localIdx <= 20 ? 5 : 6);
      const maxHece = localIdx <= 10 ? 2 : (localIdx <= 20 ? 3 : 4);
      const secenekSayisi = maxHece <= 3 ? 3 : 4;
      return {
        bolumNo,
        dunya,
        tip: 'hece_say',
        soruSayisi,
        maxHece,
        secenekSayisi,
        ucYildizSn: soruSayisi * 16,
        ikiYildizSn: soruSayisi * 28,
        etiket: maxHece === 2 ? '1–2 Hece' : (maxHece === 3 ? '1–3 Hece' : '1–4 Hece')
      };
    }

    if (dunya.id === 'ses') {
      const soruSayisi = localIdx <= 8 ? 4 : (localIdx <= 20 ? 5 : 6);
      const sadeceUnlu = localIdx <= 10;
      const secenekSayisi = localIdx <= 10 ? 3 : 4;
      return {
        bolumNo,
        dunya,
        tip: 'ilk_ses',
        soruSayisi,
        sadeceUnlu,
        secenekSayisi,
        ucYildizSn: soruSayisi * 16,
        ikiYildizSn: soruSayisi * 28,
        etiket: sadeceUnlu ? 'Ünlü Sesler' : 'Tüm Harfler'
      };
    }

    if (dunya.id === 'tren') {
      const eksikMod = localIdx <= 15;
      const soruSayisi = localIdx <= 8 ? 4 : (localIdx <= 22 ? 5 : 6);
      const maxHece = localIdx <= 8 ? 2 : (localIdx <= 22 ? 3 : 4);
      const ekstraCeldirici = !eksikMod && localIdx >= 23;
      return {
        bolumNo,
        dunya,
        tip: eksikMod ? 'tren_eksik' : 'tren_kur',
        soruSayisi,
        maxHece,
        ekstraCeldirici,
        ucYildizSn: soruSayisi * 20,
        ikiYildizSn: soruSayisi * 36,
        etiket: eksikMod ? 'Eksik Hece' : 'Hece Kur'
      };
    }

    // Dünya 4: Okuma Ustası (Kelimeyi Oku & Doğru Resmi Bul)
    const heceliGoster = localIdx <= 15;
    const soruSayisi = localIdx <= 8 ? 4 : (localIdx <= 20 ? 5 : 6);
    const maxHece = localIdx <= 8 ? 2 : (localIdx <= 20 ? 3 : 4);
    const secenekSayisi = localIdx <= 10 ? 3 : 4;
    return {
      bolumNo,
      dunya,
      tip: 'oku_bul',
      heceliGoster,
      soruSayisi,
      maxHece,
      secenekSayisi,
      ucYildizSn: soruSayisi * 18,
      ikiYildizSn: soruSayisi * 32,
      etiket: heceliGoster ? 'Heceli Oku' : 'Tam Oku'
    };
  }

  /* ==========================================================================
     SORU ÜRETİCİSİ
     ========================================================================== */
  function bolumSorulariniUret(konfig) {
    let havuz = [];

    if (konfig.tip === 'hece_say' || konfig.tip === 'oku_bul') {
      havuz = KELIMELER.filter((k) => k.heceler.length <= konfig.maxHece);
    } else if (konfig.tip === 'ilk_ses') {
      havuz = konfig.sadeceUnlu
        ? KELIMELER.filter((k) => unluMu(k.bas))
        : KELIMELER.slice();
    } else {
      // Hece treni için en az 2 heceli kelimeler
      havuz = KELIMELER.filter((k) => k.heceler.length >= 2 && k.heceler.length <= konfig.maxHece);
    }

    const secilenler = karistir(havuz).slice(0, konfig.soruSayisi);
    while (secilenler.length < konfig.soruSayisi) {
      const rastgele = havuz[Math.floor(Math.random() * havuz.length)];
      secilenler.push(rastgele);
    }

    return secilenler.map((kelime) => {
      if (konfig.tip === 'hece_say') {
        const secenekler = konfig.secenekSayisi === 3 ? [1, 2, 3] : [1, 2, 3, 4];
        return {
          tip: 'hece_say',
          kelime,
          dogru: kelime.heceler.length,
          secenekler
        };
      }

      if (konfig.tip === 'ilk_ses') {
        const dogruHarf = trBuyuk(kelime.bas);
        const adayHavuz = (konfig.sadeceUnlu ? YEDEK_UNLULER : YEDEK_HARFLER)
          .filter((h) => h !== dogruHarf);
        const yanlislar = karistir(adayHavuz).slice(0, konfig.secenekSayisi - 1);
        return {
          tip: 'ilk_ses',
          kelime,
          dogru: dogruHarf,
          secenekler: karistir([dogruHarf].concat(yanlislar))
        };
      }

      if (konfig.tip === 'tren_eksik') {
        const eksikIdx = Math.floor(Math.random() * kelime.heceler.length);
        const dogruHece = kelime.heceler[eksikIdx];
        const celdiriciler = karistir(
          YEDEK_HECELER.filter((h) => h !== dogruHece && kelime.heceler.indexOf(h) === -1)
        ).slice(0, 3);
        return {
          tip: 'tren_eksik',
          kelime,
          eksikIdx,
          dogru: dogruHece,
          secenekler: karistir([dogruHece].concat(celdiriciler))
        };
      }

      if (konfig.tip === 'oku_bul') {
        const celdiriciler = karistir(
          KELIMELER.filter((k) => k.id !== kelime.id)
        ).slice(0, konfig.secenekSayisi - 1);
        return {
          tip: 'oku_bul',
          heceliGoster: konfig.heceliGoster,
          kelime,
          dogru: kelime.id,
          secenekler: karistir([kelime].concat(celdiriciler))
        };
      }

      // tren_kur: tüm heceleri sırayla yerleştir
      const kartlar = kelime.heceler.map((h, i) => ({
        uid: `d_${i}_${h}`,
        metin: h,
        gercek: true
      }));
      if (konfig.ekstraCeldirici) {
        const sahte = karistir(
          YEDEK_HECELER.filter((h) => kelime.heceler.indexOf(h) === -1)
        )[0];
        kartlar.push({ uid: `s_0_${sahte}`, metin: sahte, gercek: false });
      }
      return {
        tip: 'tren_kur',
        kelime,
        kartlar: karistir(kartlar),
        yerlestirilen: [] // [{ uid, metin }]
      };
    });
  }

  /* ==========================================================================
     UYGULAMA DURUMU & DOM BAĞLANTILARI
     ========================================================================== */
  const state = {
    ilerleme: ilerlemeYukle(),
    bicim: bicimYukle(),
    seciliDunya: 'hece',
    aktifBolum: 1,
    konfig: null,
    sorular: [],
    soruIdx: 0,
    alkisSayisi: 0,
    seri: 0,
    gecisKilitli: false,
    sureSn: 0,
    sureInterval: null,
    ipucuTimeoutlar: [],
    sonBilgi: null
  };

  state.seciliDunya = enSonAcikDunyaId();

  const el = {
    ekranHarita: document.getElementById('ekran-harita'),
    ekranOyun: document.getElementById('ekran-oyun'),
    haritaSelam: document.getElementById('harita-selam'),
    isimInput: document.getElementById('okuma-isim-input'),
    harfBicimSecici: document.getElementById('harf-bicim-secici'),
    dunyaSecici: document.getElementById('dunya-secici'),
    btnSiradaki: document.getElementById('btn-siradaki-bolum'),
    siradakiYazi: document.getElementById('siradaki-bolum-yazi'),
    haritaSahne: document.getElementById('harita-sahne'),
    haritaDunyaBaslik: document.getElementById('harita-dunya-baslik'),
    haritaDunyaAlt: document.getElementById('harita-dunya-alt'),
    haritaDunyaYildiz: document.getElementById('harita-dunya-yildiz'),
    haritaUyari: document.getElementById('harita-uyari'),
    sagaKaydir: document.getElementById('saga-yol-kaydir'),
    sagaSvg: document.getElementById('saga-yol-svg'),
    sagaDugumler: document.getElementById('saga-dugumler'),

    btnHaritayaDon: document.getElementById('btn-haritaya-don'),
    oyunBolumRozet: document.getElementById('oyun-bolum-rozet'),
    sureMetin: document.getElementById('sure-metin'),
    canliYildizlar: document.getElementById('canli-yildizlar'),
    btnSesOyun: document.getElementById('btn-ses-oyun'),

    balon: document.getElementById('geri-bildirim-balon'),
    balonMaskot: document.getElementById('balon-maskot'),
    balonMetin: document.getElementById('geri-bildirim-metin'),

    turNoktalar: document.getElementById('tur-noktalar'),
    seriRozet: document.getElementById('seri-rozet'),
    hedefBilgi: document.getElementById('hedef-bilgi'),

    soruBaslik: document.getElementById('soru-baslik'),
    btnKelimeResim: document.getElementById('btn-kelime-resim'),
    kelimeSvgAlan: document.getElementById('kelime-svg-alan'),
    kelimeEtkilesim: document.getElementById('kelime-etkilesim'),
    heceGosterim: document.getElementById('hece-gosterim'),
    secenekIzgara: document.getElementById('secenek-izgara'),

    btnDinleAlt: document.getElementById('btn-dinle-alt'),
    btnIpucu: document.getElementById('btn-ipucu'),
    btnYeniOyun: document.getElementById('btn-yeni-oyun'),

    zaferKatman: document.getElementById('zafer-katman'),
    zaferYildizlar: document.getElementById('zafer-yildizlar'),
    zaferBaslik: document.getElementById('zafer-baslik'),
    zaferSureOzet: document.getElementById('zafer-sure-ozet'),
    zaferAlt: document.getElementById('zafer-alt'),
    zaferHalpAvatar: document.getElementById('zafer-halp-avatar'),
    zaferBilgiMetin: document.getElementById('zafer-bilgi-metin'),
    btnZaferBilgiDinle: document.getElementById('btn-zafer-bilgi-dinle'),
    btnZaferSonraki: document.getElementById('btn-zafer-sonraki'),
    btnZaferTekrar: document.getElementById('btn-zafer-tekrar'),
    btnZaferHarita: document.getElementById('btn-zafer-harita')
  };

  /* ==========================================================================
     SES & HALP BALONU YARDIMCILARI
     ========================================================================== */
  function zamanlayicilariTemizle() {
    while (state.ipucuTimeoutlar.length > 0) {
      clearTimeout(state.ipucuTimeoutlar.pop());
    }
  }

  function alkisSesiCal() {
    if (window.CocukSes) window.CocukSes.tikla();
  }

  function kelimeSeslendir(kelime) {
    if (!kelime) return;
    el.btnKelimeResim.classList.remove('ses-caliyor');
    void el.btnKelimeResim.offsetWidth;
    el.btnKelimeResim.classList.add('ses-caliyor');
    if (window.CocukSes && kelime.sesId) {
      window.CocukSes.halpKonus(kelime.sesId);
    }
  }

  function balonGuncelle(metin, tip, ifade) {
    el.balon.className = 'geri-bildirim-balon' + (tip ? ` ${tip}` : '');
    el.balonMetin.textContent = metin;
    if (window.CocukHalp) {
      el.balonMaskot.innerHTML = window.CocukHalp.yuzSvg(ifade || 'mutlu');
    }
  }

  function yildizSvg(dolu) {
    return `<svg viewBox="0 0 32 32" fill="none"><path d="M16 3L19.8 11.1L28.7 12.2L22.1 18.4L23.8 27.2L16 22.8L8.2 27.2L9.9 18.4L3.3 12.2L12.2 11.1L16 3Z" fill="${dolu ? '#FFC933' : '#E5DEC9'}" stroke="${dolu ? '#D69B00' : '#C7BBA4'}" stroke-width="2" stroke-linejoin="round"/></svg>`;
  }

  function hesaplaYildiz(sn) {
    if (!state.konfig) return 3;
    if (sn <= state.konfig.ucYildizSn) return 3;
    if (sn <= state.konfig.ikiYildizSn) return 2;
    return 1;
  }

  function canliYildizCiz() {
    const y = hesaplaYildiz(state.sureSn);
    let html = '';
    for (let i = 1; i <= 3; i++) {
      html += yildizSvg(i <= y);
    }
    el.canliYildizlar.innerHTML = html;
  }

  function sureyiDurdur() {
    if (state.sureInterval) {
      clearInterval(state.sureInterval);
      state.sureInterval = null;
    }
  }

  function sureyiBaslat() {
    sureyiDurdur();
    state.sureSn = 0;
    el.sureMetin.textContent = '00:00';
    canliYildizCiz();
    state.sureInterval = setInterval(() => {
      state.sureSn += 1;
      el.sureMetin.textContent = formatSure(state.sureSn);
      canliYildizCiz();
    }, 1000);
  }

  function sesButonuGuncelle() {
    if (!window.CocukSes || !el.btnSesOyun) return;
    const acik = window.CocukSes.acikMi();
    el.btnSesOyun.setAttribute('aria-pressed', acik ? 'true' : 'false');
    el.btnSesOyun.innerHTML = acik
      ? `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M6 12.5V19.5H11L17.5 25V7L11 12.5H6Z" fill="#20A4F3" stroke="#2B3044" stroke-width="2.2" stroke-linejoin="round"/><path d="M21.5 11.5C23.5 13.5 23.5 18.5 21.5 20.5" stroke="#2B3044" stroke-width="2.4" stroke-linecap="round"/><path d="M24.8 8.5C28 12 28 20 24.8 23.5" stroke="#2B3044" stroke-width="2.4" stroke-linecap="round"/></svg>`
      : `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M6 12.5V19.5H11L17.5 25V7L11 12.5H6Z" fill="#CBD5E1" stroke="#2B3044" stroke-width="2.2" stroke-linejoin="round"/><path d="M21 12L28 20M28 12L21 20" stroke="#E63946" stroke-width="2.6" stroke-linecap="round"/></svg>`;
  }

  /* ==========================================================================
     EKRAN 1: KURULUM VE 60 BÖLÜMLÜ SAGA HARİTASI
     ========================================================================== */
  function haritaSelamGuncelle() {
    const isim = window.CocukOyuncu ? window.CocukOyuncu.isim() : '';
    el.haritaSelam.textContent = isim ? `Hoş geldin, ${isim}! 📖` : 'Hoş geldin! 📖';
  }

  function harfBicimSeciciCiz() {
    el.harfBicimSecici.innerHTML = '';
    HARF_BICIMLERI.forEach((b) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bicim-btn' + (state.bicim === b.id ? ' aktif' : '');
      btn.innerHTML = `
        <span class="bicim-ornek">${b.ornek}</span>
        <span class="bicim-etiket">${b.etiket}</span>
      `;
      btn.addEventListener('click', () => {
        if (window.CocukSes) window.CocukSes.tikla();
        state.bicim = b.id;
        bicimKaydet(b.id);
        harfBicimSeciciCiz();
      });
      el.harfBicimSecici.appendChild(btn);
    });
  }

  function dunyaSeciciCiz() {
    el.dunyaSecici.innerHTML = '';
    DUNYALAR.forEach((d) => {
      const acik = dunyaAcikMi(d.id);
      const onceki = oncekiDunyaGetir(d.id);
      const ilerlemeSayisi = onceki ? Math.min(DUNYA_ACMA_HEDEF, dunyaTamamlananSayisi(onceki.id)) : DUNYA_ACMA_HEDEF;
      const yildiz = dunyaYildizToplam(d.id);
      const maxYildiz = (d.bitis - d.baslangic + 1) * 3;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `dunya-btn dunya-${d.no}` + (state.seciliDunya === d.id ? ' aktif' : '') + (!acik ? ' kilitli-dunya' : '');
      btn.innerHTML = `
        <span class="dunya-btn-boyut">${d.kisaAd}</span>
        <span class="dunya-btn-ad">Bölüm ${d.baslangic}–${d.bitis}</span>
        <span class="dunya-btn-yildiz">${acik ? `★ ${yildiz}/${maxYildiz}` : `🔒 ${ilerlemeSayisi}/${DUNYA_ACMA_HEDEF}`}</span>
      `;
      btn.addEventListener('click', () => {
        if (window.CocukSes) window.CocukSes.tikla();
        state.seciliDunya = d.id;
        el.haritaUyari.classList.add('gizli');
        dunyaSeciciCiz();
        sagaHaritaCiz();
      });
      el.dunyaSecici.appendChild(btn);
    });
  }

  function sagaHaritaCiz() {
    const dunya = dunyaGetir(state.seciliDunya);
    const acik = dunyaAcikMi(dunya.id);
    const onceki = oncekiDunyaGetir(dunya.id);
    const tamamSay = onceki ? dunyaTamamlananSayisi(onceki.id) : DUNYA_ACMA_HEDEF;
    const siradaki = dunyadaSiradakiBolum(dunya.id);
    const bolumAdet = dunya.bitis - dunya.baslangic + 1;
    const maxYildiz = bolumAdet * 3;
    const haritaYukseklik = 1440;

    el.haritaSahne.className = `harita-sahne ${dunya.sinif}`;
    el.haritaDunyaBaslik.textContent = dunya.tamAd;
    el.haritaDunyaAlt.textContent = acik
      ? dunya.aciklama
      : `Açmak için ${onceki.kisaAd} dünyasından ${Math.max(0, DUNYA_ACMA_HEDEF - tamamSay)} bölüm daha tamamla! (${tamamSay}/${DUNYA_ACMA_HEDEF})`;
    el.haritaDunyaYildiz.textContent = acik
      ? `★ ${dunyaYildizToplam(dunya.id)} / ${maxYildiz}`
      : `🔒 ${Math.min(DUNYA_ACMA_HEDEF, tamamSay)} / ${DUNYA_ACMA_HEDEF}`;

    el.siradakiYazi.textContent = acik
      ? `Bölüm ${siradaki} Oyna`
      : `🔒 ${onceki.kisaAd}: ${Math.min(DUNYA_ACMA_HEDEF, tamamSay)}/${DUNYA_ACMA_HEDEF}`;

    const noktalar = [];
    for (let i = 0; i < bolumAdet; i++) {
      const y = (haritaYukseklik - 45) - i * 46.5;
      const dalga = Math.sin(i * 0.82) * 104;
      const x = 180 + dalga;
      noktalar.push({ x, y, bolumNo: dunya.baslangic + i });
    }

    let pathD = `M ${noktalar[0].x} ${noktalar[0].y}`;
    for (let i = 1; i < noktalar.length; i++) {
      const prev = noktalar[i - 1];
      const cur = noktalar[i];
      const midY = (prev.y + cur.y) / 2;
      pathD += ` C ${prev.x} ${midY}, ${cur.x} ${midY}, ${cur.x} ${cur.y}`;
    }

    el.sagaSvg.setAttribute('viewBox', `0 0 360 ${haritaYukseklik}`);
    el.sagaSvg.innerHTML = `
      <path d="${pathD}" fill="none" stroke="rgba(255,255,255,0.86)" stroke-width="24" stroke-linecap="round"/>
      <path d="${pathD}" fill="none" stroke="${dunya.yolRenk}" stroke-width="11" stroke-linecap="round" stroke-dasharray="14 14" opacity="0.82"/>
    `;

    el.sagaDugumler.innerHTML = '';
    noktalar.forEach((p) => {
      const yildiz = bolumYildiz(p.bolumNo);
      const bAcik = bolumAcikMi(p.bolumNo);
      const konf = bolumKonfig(p.bolumNo);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'saga-dugum ' + (yildiz > 0 ? 'tamam' : (bAcik ? 'acik' : 'kilitli'));
      btn.style.left = `${(p.x / 360) * 100}%`;
      btn.style.top = `${(p.y / haritaYukseklik) * 100}%`;
      btn.setAttribute('aria-label', `Bölüm ${p.bolumNo}`);

      if (bAcik) {
        const yildizMetin = yildiz > 0 ? '★'.repeat(yildiz) + '☆'.repeat(3 - yildiz) : '▶';
        btn.innerHTML = `
          <span class="saga-dugum-no">${p.bolumNo}</span>
          <span class="saga-dugum-yildiz">${yildizMetin}</span>
          ${p.bolumNo === siradaki ? `<span class="saga-dugum-etiket">${konf.etiket}</span>` : ''}
        `;
      } else {
        btn.innerHTML = `
          <svg class="saga-dugum-kilit" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="5" y="11" width="14" height="10" rx="3" fill="#B6ADA0" stroke="#7A7366" stroke-width="2"/>
            <path d="M8 11V8C8 5.8 9.8 4 12 4C14.2 4 16 5.8 16 8V11" stroke="#7A7366" stroke-width="2.2" stroke-linecap="round"/>
          </svg>
          <span class="saga-dugum-no" style="font-size:0.76rem">${p.bolumNo}</span>
        `;
      }

      btn.addEventListener('click', () => {
        if (!bAcik) {
          btn.classList.remove('sallan');
          void btn.offsetWidth;
          btn.classList.add('sallan');
          if (window.CocukSes) {
            window.CocukSes.nazikUyari();
            window.CocukSes.halpKonus('kilitli');
          }
          el.haritaUyari.textContent = !acik
            ? `🔒 Bu aşamayı açmak için ${onceki.kisaAd} dünyasından ${Math.max(0, DUNYA_ACMA_HEDEF - tamamSay)} bölüm daha tamamla!`
            : `🔒 Bölüm ${p.bolumNo}'i açmak için önce Bölüm ${p.bolumNo - 1}'i tamamlayalım!`;
          el.haritaUyari.classList.remove('gizli');
          return;
        }
        if (window.CocukSes) window.CocukSes.tikla();
        bolumuBaslat(p.bolumNo);
      });

      el.sagaDugumler.appendChild(btn);
    });

    // Aktif düğüme kaydır
    const hedefNokta = noktalar.find((n) => n.bolumNo === siradaki) || noktalar[0];
    requestAnimationFrame(() => {
      if (el.sagaKaydir && hedefNokta) {
        const oran = hedefNokta.y / haritaYukseklik;
        const hedefTop = Math.max(0, oran * el.sagaKaydir.scrollHeight - el.sagaKaydir.clientHeight * 0.55);
        el.sagaKaydir.scrollTop = hedefTop;
      }
    });
  }

  function haritayiGoster() {
    sureyiDurdur();
    zamanlayicilariTemizle();
    if (window.CocukSes) window.CocukSes.sustur();
    el.zaferKatman.classList.add('gizli');
    el.ekranOyun.classList.add('gizli');
    el.ekranHarita.classList.remove('gizli');
    haritaSelamGuncelle();
    harfBicimSeciciCiz();
    dunyaSeciciCiz();
    sagaHaritaCiz();
  }

  /* ==========================================================================
     EKRAN 2: OYUN AKIŞI
     ========================================================================== */
  function bolumuBaslat(bolumNo) {
    zamanlayicilariTemizle();
    state.aktifBolum = bolumNo;
    state.konfig = bolumKonfig(bolumNo);
    state.seciliDunya = state.konfig.dunya.id;
    state.sorular = bolumSorulariniUret(state.konfig);
    state.soruIdx = 0;
    state.seri = 0;
    state.gecisKilitli = false;

    el.zaferKatman.classList.add('gizli');
    el.ekranHarita.classList.add('gizli');
    el.ekranOyun.classList.remove('gizli');
    el.oyunBolumRozet.textContent = `Bölüm ${bolumNo}`;
    el.hedefBilgi.textContent = `${state.konfig.dunya.kisaAd} • ${state.konfig.etiket}`;
    el.seriRozet.classList.add('gizli');

    sesButonuGuncelle();
    sureyiBaslat();
    soruyuCiz(true);
  }

  function turNoktalariniCiz() {
    el.turNoktalar.innerHTML = '';
    for (let i = 0; i < state.sorular.length; i++) {
      const span = document.createElement('span');
      span.className = 'tur-nokta' + (i < state.soruIdx ? ' tamam' : (i === state.soruIdx ? ' aktif' : ''));
      el.turNoktalar.appendChild(span);
    }
  }

  function seriGuncelle() {
    if (state.seri >= 2) {
      el.seriRozet.textContent = `🔥 ${state.seri}x Seri!`;
      el.seriRozet.classList.remove('gizli');
    } else {
      el.seriRozet.classList.add('gizli');
    }
  }

  function renkliHeceGoster(kelime, animasyonlu) {
    el.heceGosterim.classList.remove('gizli');
    el.heceGosterim.innerHTML = '';

    const bloklar = [];
    kelime.heceler.forEach((h, idx) => {
      if (idx > 0) {
        const sep = document.createElement('span');
        sep.className = 'hece-ayirac';
        sep.textContent = '•';
        el.heceGosterim.appendChild(sep);
      }
      const blok = document.createElement('span');
      blok.className = `hece-blok h-renk-${idx % 4}` + (animasyonlu ? '' : ' parla');
      const goster = state.bicim === 'karma'
        ? (idx === 0 ? bicimleKelime(h, 'karma') : trKucuk(h))
        : bicimleMetin(h, state.bicim);
      blok.textContent = goster;
      el.heceGosterim.appendChild(blok);
      bloklar.push(blok);
    });

    if (animasyonlu) {
      bloklar.forEach((blok, i) => {
        const tid = setTimeout(() => {
          blok.classList.add('parla');
          if (window.CocukSes) window.CocukSes.tikla();
        }, i * 320);
        state.ipucuTimeoutlar.push(tid);
      });
    }
  }

  function soruyuCiz(ilkSoruMu) {
    zamanlayicilariTemizle();
    state.gecisKilitli = false;
    state.alkisSayisi = 0;

    const soru = state.sorular[state.soruIdx];
    const kelime = soru.kelime;

    turNoktalariniCiz();
    el.kelimeSvgAlan.innerHTML = kelime.svg;
    el.btnKelimeResim.classList.toggle('gizli', soru.tip === 'oku_bul');
    el.heceGosterim.classList.add('gizli');
    el.heceGosterim.innerHTML = '';
    el.kelimeEtkilesim.innerHTML = '';
    el.secenekIzgara.innerHTML = '';

    if (soru.tip === 'hece_say') {
      el.soruBaslik.textContent = 'Bu kelime kaç hece? Alkışlayarak say!';
      balonGuncelle(
        ilkSoruMu
          ? 'Dinle, istersen alkışla ve kaç hece olduğunu seç!'
          : 'Harika gidiyorsun! Şimdi bu kelime kaç hece?',
        '',
        'mutlu'
      );
      cizHeceSayAlani(soru);
    } else if (soru.tip === 'ilk_ses') {
      el.soruBaslik.textContent = 'Bu kelime hangi sesle başlıyor?';
      balonGuncelle(
        ilkSoruMu
          ? 'Kelimeyi dikkatlice dinle ve ilk harfini bul!'
          : 'Süper! Bu kelime hangi sesle başlıyor?',
        '',
        'mutlu'
      );
      cizIlkSesAlani(soru);
    } else if (soru.tip === 'tren_eksik') {
      el.soruBaslik.textContent = 'Eksik vagonun hecesini bul!';
      balonGuncelle(
        ilkSoruMu
          ? 'Hece trenini dinle ve eksik vagonu tamamla!'
          : 'Hangi hece bu vagona gelmeli?',
        '',
        'mutlu'
      );
      cizTrenEksikAlani(soru);
    } else if (soru.tip === 'oku_bul') {
      el.soruBaslik.textContent = 'Kelimeyi oku ve doğru resmi bul!';
      balonGuncelle(
        ilkSoruMu
          ? 'Kelimeyi kendi başına oku! Takılırsan Dinle butonuna basabilirsin.'
          : 'Harika okuyorsun! Şimdi bu kelimenin resmini bul!',
        '',
        'mutlu'
      );
      cizOkuBulAlani(soru);
    } else {
      el.soruBaslik.textContent = 'Heceleri sırayla vagonlara yerleştir!';
      balonGuncelle(
        ilkSoruMu
          ? 'Kelimeyi dinle, hecelere sırayla dokunup treni kur!'
          : 'Hadi heceleri doğru sırayla trene dizelim!',
        '',
        'mutlu'
      );
      cizTrenKurAlani(soru);
    }

    // Dünya 1-3'te Halp kelimeyi otomatik seslendirsin; Dünya 4'te çocuk önce kendi okusun
    if (soru.tip !== 'oku_bul') {
      const sesGecikme = setTimeout(() => {
        kelimeSeslendir(kelime);
      }, ilkSoruMu ? 320 : 220);
      state.ipucuTimeoutlar.push(sesGecikme);
    }
  }

  /* --- DÜNYA 1: ALKIŞLA HECELE (HECE SAYMA) --- */
  function cizHeceSayAlani(soru) {
    const kutu = document.createElement('div');
    kutu.className = 'alkis-kutu';

    const satir = document.createElement('div');
    satir.className = 'alkis-satir';

    const alkisBtn = document.createElement('button');
    alkisBtn.type = 'button';
    alkisBtn.id = 'btn-alkis-ritim';
    alkisBtn.className = 'alkis-btn';
    alkisBtn.innerHTML = '<span>👏</span><span>Alkışla!</span>';

    const boncuklar = document.createElement('div');
    boncuklar.className = 'alkis-boncuklar';
    boncuklar.id = 'alkis-boncuklar';
    const maxBoncuk = Math.max(4, soru.secenekler.length);
    for (let i = 0; i < maxBoncuk; i++) {
      const b = document.createElement('span');
      b.className = 'alkis-boncuk';
      boncuklar.appendChild(b);
    }

    alkisBtn.addEventListener('click', () => {
      if (state.gecisKilitli) return;
      alkisSesiCal();
      state.alkisSayisi = (state.alkisSayisi % maxBoncuk) + 1;
      const tumBoncuklar = boncuklar.querySelectorAll('.alkis-boncuk');
      tumBoncuklar.forEach((b, idx) => {
        b.classList.remove('ipucu-yan');
        b.classList.toggle('dolu', idx < state.alkisSayisi);
      });
    });

    satir.appendChild(alkisBtn);
    satir.appendChild(boncuklar);
    kutu.appendChild(satir);
    el.kelimeEtkilesim.appendChild(kutu);

    el.secenekIzgara.className = 'secenek-izgara' + (soru.secenekler.length === 4 ? ' dortlu' : '');
    soru.secenekler.forEach((sayi) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'secenek-btn';
      btn.dataset.deger = String(sayi);

      let noktalar = '';
      for (let i = 0; i < sayi; i++) {
        noktalar += '<span class="secenek-nokta"></span>';
      }

      btn.innerHTML = `
        <span class="secenek-ana">${sayi}</span>
        <span class="secenek-alt-noktalar" aria-hidden="true">${noktalar}</span>
        <span class="secenek-alt-yazi">${sayi} Hece</span>
      `;

      btn.addEventListener('click', () => {
        if (state.gecisKilitli) return;
        if (sayi === soru.dogru) {
          btn.classList.add('dogru');
          dogruCevapIsle(soru, `Bravo! "${bicimleKelime(soru.kelime.ad, state.bicim)}" tam ${sayi} heceli!`);
        } else {
          yanlisCevapIsle(btn, 'Neredeyse! Kelimeyi bir kez daha dinleyip alkışlayarak sayalım!');
          kelimeSeslendir(soru.kelime);
        }
      });

      el.secenekIzgara.appendChild(btn);
    });
  }

  /* --- DÜNYA 2: İLK SESİ BUL (HARF FARKINDALIĞI) --- */
  function cizIlkSesAlani(soru) {
    const serit = document.createElement('div');
    serit.className = 'harf-serit';
    serit.id = 'ilk-ses-serit';

    const harfler = Array.from(soru.kelime.ad);
    harfler.forEach((h, idx) => {
      const kutu = document.createElement('span');
      if (idx === 0) {
        kutu.className = 'harf-kutu bos-ilk';
        kutu.id = 'ilk-harf-bos';
        kutu.textContent = '?';
      } else {
        kutu.className = 'harf-kutu' + (unluMu(h) ? ' unlu' : '');
        kutu.textContent = state.bicim === 'buyuk' ? trBuyuk(h) : trKucuk(h);
      }
      serit.appendChild(kutu);
    });
    el.kelimeEtkilesim.appendChild(serit);

    el.secenekIzgara.className = 'secenek-izgara' + (soru.secenekler.length === 4 ? ' dortlu' : '');
    soru.secenekler.forEach((harf) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'secenek-btn ' + (unluMu(harf) ? 'unlu-kart' : 'unsuz-kart');
      btn.dataset.deger = harf;
      btn.innerHTML = `
        <span class="secenek-ana">${bicimleHarfKart(harf, state.bicim)}</span>
        <span class="secenek-alt-yazi">${unluMu(harf) ? 'Ünlü Ses' : 'Ünsüz Ses'}</span>
      `;

      btn.addEventListener('click', () => {
        if (state.gecisKilitli) return;
        if (harf === soru.dogru) {
          btn.classList.add('dogru');
          const bosKutu = document.getElementById('ilk-harf-bos');
          if (bosKutu) {
            bosKutu.className = 'harf-kutu doldu-ilk';
            bosKutu.textContent = state.bicim === 'kucuk' ? trKucuk(harf) : trBuyuk(harf);
          }
          dogruCevapIsle(soru, `Süpersin! "${bicimleKelime(soru.kelime.ad, state.bicim)}" "${bicimleHarfKart(harf, state.bicim)}" sesiyle başlar!`);
        } else {
          yanlisCevapIsle(btn, 'Bir daha dikkatlice dinleyelim, kelimenin ilk sesi hangisi?');
          kelimeSeslendir(soru.kelime);
        }
      });

      el.secenekIzgara.appendChild(btn);
    });
  }

  /* --- DÜNYA 3A: HECE TRENİ — EKSİK VAGON --- */
  function cizTrenEksikAlani(soru) {
    const sahne = document.createElement('div');
    sahne.className = 'hece-tren-sahne';

    const satir = document.createElement('div');
    satir.className = 'hece-tren-satir';
    satir.innerHTML = `<span class="tren-lokomotif">${LOKOMOTIF_SVG}</span>`;

    soru.kelime.heceler.forEach((h, idx) => {
      const vagon = document.createElement('span');
      if (idx === soru.eksikIdx) {
        vagon.className = 'tren-vagon vagon-bos vagon-aktif';
        vagon.id = 'eksik-vagon';
        vagon.textContent = '?';
      } else {
        vagon.className = `tren-vagon vagon-renk-${idx % 4}`;
        vagon.textContent = bicimleMetin(h, state.bicim);
      }
      satir.appendChild(vagon);
    });

    const ray = document.createElement('div');
    ray.className = 'tren-ray';

    sahne.appendChild(satir);
    sahne.appendChild(ray);
    el.kelimeEtkilesim.appendChild(sahne);

    el.secenekIzgara.className = 'secenek-izgara dortlu';
    soru.secenekler.forEach((hece) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'secenek-btn';
      btn.dataset.deger = hece;
      btn.innerHTML = `<span class="secenek-ana hece-yazi">${bicimleMetin(hece, state.bicim)}</span>`;

      btn.addEventListener('click', () => {
        if (state.gecisKilitli) return;
        if (hece === soru.dogru) {
          btn.classList.add('dogru');
          const vagon = document.getElementById('eksik-vagon');
          if (vagon) {
            vagon.className = `tren-vagon vagon-renk-${soru.eksikIdx % 4} vagon-oturdu`;
            vagon.textContent = bicimleMetin(hece, state.bicim);
          }
          dogruCevapIsle(soru, `Çuf çuf! "${bicimleKelime(soru.kelime.ad, state.bicim)}" treni tamamlandı!`);
        } else {
          yanlisCevapIsle(btn, 'Bu hece uymadı, kelimeyi tekrar dinleyip diğer heceyi deneyelim!');
          kelimeSeslendir(soru.kelime);
        }
      });

      el.secenekIzgara.appendChild(btn);
    });
  }

  /* --- DÜNYA 3B: HECE TRENİ — HECE BİRLEŞTİREREK KELİME KUR --- */
  function cizTrenKurAlani(soru) {
    el.kelimeEtkilesim.innerHTML = '';
    el.secenekIzgara.innerHTML = '';

    const sahne = document.createElement('div');
    sahne.className = 'hece-tren-sahne';

    const satir = document.createElement('div');
    satir.className = 'hece-tren-satir';
    satir.innerHTML = `<span class="tren-lokomotif">${LOKOMOTIF_SVG}</span>`;

    const siradakiVagonIdx = soru.yerlestirilen.length;

    soru.kelime.heceler.forEach((_, idx) => {
      const dolu = soru.yerlestirilen[idx];
      const vagon = document.createElement('button');
      vagon.type = 'button';
      if (dolu) {
        vagon.className = `tren-vagon vagon-renk-${idx % 4} vagon-oturdu`;
        vagon.textContent = bicimleMetin(dolu.metin, state.bicim);
      } else {
        vagon.className = 'tren-vagon vagon-bos' + (idx === siradakiVagonIdx ? ' vagon-aktif' : '');
        vagon.textContent = '?';
      }
      satir.appendChild(vagon);
    });

    const ray = document.createElement('div');
    ray.className = 'tren-ray';

    sahne.appendChild(satir);
    sahne.appendChild(ray);
    el.kelimeEtkilesim.appendChild(sahne);

    el.secenekIzgara.className = 'secenek-izgara' + (soru.kartlar.length >= 4 ? ' dortlu' : '');
    const kullanilanUidler = new Set(soru.yerlestirilen.map((y) => y.uid));

    soru.kartlar.forEach((kart) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const kullanildi = kullanilanUidler.has(kart.uid);
      btn.className = 'secenek-btn' + (kullanildi ? ' kullanildi' : '');
      btn.dataset.uid = kart.uid;
      btn.dataset.deger = kart.metin;
      btn.innerHTML = `<span class="secenek-ana hece-yazi">${bicimleMetin(kart.metin, state.bicim)}</span>`;

      btn.addEventListener('click', () => {
        if (state.gecisKilitli || kullanildi) return;
        const beklenenHece = soru.kelime.heceler[soru.yerlestirilen.length];

        if (kart.metin === beklenenHece) {
          if (window.CocukSes) window.CocukSes.yerlestir();
          soru.yerlestirilen.push({ uid: kart.uid, metin: kart.metin });
          cizTrenKurAlani(soru);

          if (soru.yerlestirilen.length === soru.kelime.heceler.length) {
            dogruCevapIsle(soru, `Muhteşemsin! "${bicimleKelime(soru.kelime.ad, state.bicim)}" kelimesini harika kurdun!`);
          } else {
            balonGuncelle('Harika! Şimdi sıradaki heceyi seç!', 'basari', 'heyecanli');
          }
        } else {
          yanlisCevapIsle(btn, 'Sıradaki hece bu değil, kelimeyi dinleyip tekrar seçelim!');
          kelimeSeslendir(soru.kelime);
        }
      });

      el.secenekIzgara.appendChild(btn);
    });
  }

  /* --- DÜNYA 4: OKUMA USTASI (KELİMEYİ OKU & DOĞRU RESMİ BUL) --- */
  function cizOkuBulAlani(soru) {
    const kart = document.createElement('div');
    kart.className = 'oku-kelime-kart';
    kart.id = 'oku-kelime-kart';

    const satir = document.createElement('div');
    satir.className = 'oku-kelime-satir';

    if (soru.heceliGoster && soru.kelime.heceler.length > 1) {
      soru.kelime.heceler.forEach((h, idx) => {
        if (idx > 0) {
          const sep = document.createElement('span');
          sep.className = 'hece-ayirac';
          sep.textContent = '•';
          satir.appendChild(sep);
        }
        const parca = document.createElement('span');
        parca.className = `oku-hece-parca h-renk-${idx % 4}`;
        parca.textContent = state.bicim === 'karma'
          ? (idx === 0 ? bicimleKelime(h, 'karma') : trKucuk(h))
          : bicimleMetin(h, state.bicim);
        satir.appendChild(parca);
      });
    } else {
      const yazi = document.createElement('span');
      yazi.className = 'oku-bitisik-yazi';
      yazi.textContent = bicimleKelime(soru.kelime.ad, state.bicim);
      satir.appendChild(yazi);
    }

    const not = document.createElement('span');
    not.className = 'oku-ipucu-not';
    not.textContent = '📖 Önce kendin oku • İstersen alttan Dinle!';

    kart.appendChild(satir);
    kart.appendChild(not);
    el.kelimeEtkilesim.appendChild(kart);

    el.secenekIzgara.className = 'secenek-izgara' + (soru.secenekler.length === 4 ? ' dortlu' : '');
    soru.secenekler.forEach((aday) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'secenek-btn resim-secenek';
      btn.dataset.deger = aday.id;
      btn.setAttribute('aria-label', aday.ad);
      btn.innerHTML = `<span class="secenek-resim-svg">${aday.svg}</span>`;

      btn.addEventListener('click', () => {
        if (state.gecisKilitli) return;
        if (aday.id === soru.dogru) {
          btn.classList.add('dogru');
          kelimeSeslendir(soru.kelime);
          dogruCevapIsle(soru, `Harika okudun! Bu "${bicimleKelime(soru.kelime.ad, state.bicim)}"!`);
        } else {
          yanlisCevapIsle(btn, 'Bir kez daha dikkatlice okuyalım, istersen Dinle butonuna basabilirsin!');
        }
      });

      el.secenekIzgara.appendChild(btn);
    });
  }

  /* ==========================================================================
     DOĞRU / YANLIŞ CEVAP VE İPUCU İŞLEMLERİ
     ========================================================================== */
  function dogruCevapIsle(soru, mesaj) {
    state.gecisKilitli = true;
    state.seri += 1;
    seriGuncelle();

    if (window.CocukSes) {
      window.CocukSes.yerlestir();
    }
    balonGuncelle(mesaj, 'basari', 'heyecanli');
    renkliHeceGoster(soru.kelime, true);

    const gecisSuresi = Math.max(1500, soru.kelime.heceler.length * 360 + 950);
    const tid = setTimeout(() => {
      if (state.soruIdx + 1 < state.sorular.length) {
        state.soruIdx += 1;
        soruyuCiz(false);
      } else {
        bolumTamamlandi();
      }
    }, gecisSuresi);
    state.ipucuTimeoutlar.push(tid);
  }

  function yanlisCevapIsle(btn, mesaj) {
    state.seri = 0;
    seriGuncelle();
    btn.classList.remove('yanlis');
    void btn.offsetWidth;
    btn.classList.add('yanlis');
    if (window.CocukSes) {
      window.CocukSes.nazikUyari();
    }
    balonGuncelle(mesaj, 'uyari', 'dusunceli');
  }

  function ipucuGoster() {
    if (state.gecisKilitli) return;
    const soru = state.sorular[state.soruIdx];
    if (!soru) return;

    if (window.CocukSes) {
      window.CocukSes.ipucu();
    }

    // Önceki parlamaları temizle
    el.secenekIzgara.querySelectorAll('.ipucu-parla').forEach((b) => b.classList.remove('ipucu-parla'));

    if (soru.tip === 'hece_say') {
      balonGuncelle(`Dinle ve yanan boncukları say: ${soru.kelime.heceler.join(' - ')}!`, 'ipucu', 'mutlu');
      kelimeSeslendir(soru.kelime);

      const boncuklar = document.querySelectorAll('#alkis-boncuklar .alkis-boncuk');
      boncuklar.forEach((b) => b.classList.remove('dolu', 'ipucu-yan'));
      for (let i = 0; i < soru.dogru; i++) {
        const tid = setTimeout(() => {
          if (boncuklar[i]) boncuklar[i].classList.add('ipucu-yan');
          alkisSesiCal();
        }, 450 + i * 380);
        state.ipucuTimeoutlar.push(tid);
      }

      const hedef = el.secenekIzgara.querySelector(`[data-deger="${soru.dogru}"]`);
      if (hedef) hedef.classList.add('ipucu-parla');
      return;
    }

    if (soru.tip === 'ilk_ses') {
      balonGuncelle(`İşte ipucu! "${bicimleHarfKart(soru.dogru, state.bicim)}" kartına bak!`, 'ipucu', 'mutlu');
      kelimeSeslendir(soru.kelime);
      const hedef = el.secenekIzgara.querySelector(`[data-deger="${soru.dogru}"]`);
      if (hedef) hedef.classList.add('ipucu-parla');
      return;
    }

    if (soru.tip === 'tren_eksik') {
      balonGuncelle(`İşte ipucu! Eksik vagon "${bicimleMetin(soru.dogru, state.bicim)}" hecesi!`, 'ipucu', 'mutlu');
      kelimeSeslendir(soru.kelime);
      const hedef = el.secenekIzgara.querySelector(`[data-deger="${soru.dogru}"]`);
      if (hedef) hedef.classList.add('ipucu-parla');
      return;
    }

    if (soru.tip === 'oku_bul') {
      balonGuncelle(`İşte ipucu! Dinle: "${soru.kelime.heceler.join(' - ')}"! Parlayan resme bak!`, 'ipucu', 'mutlu');
      kelimeSeslendir(soru.kelime);
      const hedef = el.secenekIzgara.querySelector(`[data-deger="${soru.dogru}"]`);
      if (hedef) hedef.classList.add('ipucu-parla');
      return;
    }

    // tren_kur
    const siradakiHece = soru.kelime.heceler[soru.yerlestirilen.length];
    balonGuncelle(`İşte ipucu! Sıradaki hece "${bicimleMetin(siradakiHece, state.bicim)}"!`, 'ipucu', 'mutlu');
    kelimeSeslendir(soru.kelime);
    const butonlar = Array.from(el.secenekIzgara.querySelectorAll('.secenek-btn:not(.kullanildi)'));
    const hedef = butonlar.find((b) => b.dataset.deger === siradakiHece);
    if (hedef) hedef.classList.add('ipucu-parla');
  }

  /* ==========================================================================
     BÖLÜM TAMAMLAMA VE ZAFER EKRANI
     ========================================================================== */
  function bolumTamamlandi() {
    sureyiDurdur();
    zamanlayicilariTemizle();

    const bolumNo = state.aktifBolum;
    const dunya = state.konfig.dunya;
    const kazanilan = hesaplaYildiz(state.sureSn);

    const oncekiW2 = dunyaAcikMi('ses');
    const oncekiW3 = dunyaAcikMi('tren');
    const oncekiW4 = dunyaAcikMi('oku');

    const kayitlar = state.ilerleme.bolumler;
    const eski = kayitlar[String(bolumNo)] || { yildiz: 0, enIyiSn: 0 };
    const yildizFark = Math.max(0, kazanilan - (eski.yildiz || 0));

    kayitlar[String(bolumNo)] = {
      yildiz: Math.max(eski.yildiz || 0, kazanilan),
      enIyiSn: eski.enIyiSn ? Math.min(eski.enIyiSn, state.sureSn) : state.sureSn
    };
    ilerlemeKaydet(state.ilerleme);

    if (yildizFark > 0 && window.CocukYildiz) {
      window.CocukYildiz.ekle(yildizFark, 'okuma');
    }

    const yeniW2 = !oncekiW2 && dunyaAcikMi('ses');
    const yeniW3 = !oncekiW3 && dunyaAcikMi('tren');
    const yeniW4 = !oncekiW4 && dunyaAcikMi('oku');
    const yeniAcilanDunya = yeniW2
      ? dunyaGetir('ses')
      : (yeniW3 ? dunyaGetir('tren') : (yeniW4 ? dunyaGetir('oku') : null));

    let yildizHtml = '';
    for (let i = 1; i <= 3; i++) {
      yildizHtml += yildizSvg(i <= kazanilan);
    }
    el.zaferYildizlar.innerHTML = yildizHtml;

    const isim = window.CocukOyuncu ? window.CocukOyuncu.isim() : '';
    el.zaferBaslik.textContent = yeniAcilanDunya
      ? `🎉 Yeni Aşama Açıldı: ${yeniAcilanDunya.kisaAd}!`
      : (isim ? `Harikasın, ${isim}!` : 'Harikasın!');
    el.zaferSureOzet.textContent = `⏱ ${formatSure(state.sureSn)} • Bölüm ${bolumNo}`;

    if (yeniAcilanDunya) {
      el.zaferAlt.textContent = `${dunya.kisaAd} aşamasında ${DUNYA_ACMA_HEDEF} bölüm tamamladın! ${yeniAcilanDunya.tamAd} artık açık!`;
    } else {
      el.zaferAlt.textContent = yildizFark > 0
        ? `★ ${kazanilan} Yıldız! (+${yildizFark} ortak yıldız eklendi)`
        : `★ ${kazanilan} Yıldız ile tamamladın!`;
    }

    // Halp günün bilgisi
    if (window.CocukHalp) {
      el.zaferHalpAvatar.innerHTML = window.CocukHalp.yuzSvg('heyecanli');
    }
    const bilgi = window.CocukBilgi ? window.CocukBilgi.yeniBilgi() : null;
    state.sonBilgi = bilgi;
    el.zaferBilgiMetin.textContent = bilgi ? bilgi.metin : 'Her gün biraz hecelemek seni süper bir okuyucu yapar!';

    // Sonraki buton metni
    const sonrakiBolum = yeniAcilanDunya
      ? yeniAcilanDunya.baslangic
      : (bolumNo < dunya.bitis ? bolumNo + 1 : (bolumNo < TOPLAM_BOLUM && bolumAcikMi(bolumNo + 1) ? bolumNo + 1 : null));

    if (sonrakiBolum) {
      el.btnZaferSonraki.classList.remove('gizli');
      el.btnZaferSonraki.dataset.hedefBolum = String(sonrakiBolum);
      el.btnZaferSonraki.querySelector('span').textContent = yeniAcilanDunya
        ? `${yeniAcilanDunya.kisaAd}'e Geç (Bölüm ${sonrakiBolum}) ▶`
        : `Sonraki Bölüm (${sonrakiBolum}) ▶`;
    } else {
      el.btnZaferSonraki.classList.add('gizli');
    }

    el.zaferKatman.classList.remove('gizli');

    if (window.CocukKonfeti) window.CocukKonfeti.patlat();
    if (window.CocukSes) {
      window.CocukSes.kazandin();
      const zaferKlip = kazanilan === 3 ? 'zafer_3' : (kazanilan === 2 ? 'zafer_2' : 'zafer_1');
      const bilgiKlip = bilgi ? (bilgi.sesId || (bilgi.id ? `bilgi_${bilgi.id}` : '')) : '';
      const sirali = ['okuma_harika', zaferKlip];
      if (bilgiKlip) sirali.push({ klip: bilgiKlip, metin: bilgi.metin });
      setTimeout(() => {
        window.CocukSes.halpSiraliKonus(sirali);
      }, 650);
    }
  }

  /* ==========================================================================
     OLAY DİNLEYİCİLERİ VE BAŞLATMA
     ========================================================================== */
  function olaylariBagla() {
    if (el.isimInput) {
      if (window.CocukOyuncu) {
        el.isimInput.value = window.CocukOyuncu.isim();
      }
      el.isimInput.addEventListener('input', () => {
        if (window.CocukOyuncu) {
          window.CocukOyuncu.kaydet(el.isimInput.value);
        }
        haritaSelamGuncelle();
      });
    }

    el.btnSiradaki.addEventListener('click', () => {
      const dunya = dunyaGetir(state.seciliDunya);
      if (!dunyaAcikMi(dunya.id)) {
        const onceki = oncekiDunyaGetir(dunya.id);
        const tamamSay = onceki ? dunyaTamamlananSayisi(onceki.id) : 0;
        if (window.CocukSes) {
          window.CocukSes.nazikUyari();
          window.CocukSes.halpKonus('kilitli');
        }
        el.haritaUyari.textContent = `🔒 ${dunya.kisaAd} aşamasını açmak için ${onceki.kisaAd} dünyasından ${Math.max(0, DUNYA_ACMA_HEDEF - tamamSay)} bölüm daha tamamla!`;
        el.haritaUyari.classList.remove('gizli');
        return;
      }
      if (window.CocukSes) window.CocukSes.tikla();
      bolumuBaslat(dunyadaSiradakiBolum(dunya.id));
    });

    el.btnHaritayaDon.addEventListener('click', () => {
      if (window.CocukSes) window.CocukSes.tikla();
      haritayiGoster();
    });

    el.btnSesOyun.addEventListener('click', () => {
      if (window.CocukSes) {
        window.CocukSes.degistir();
        sesButonuGuncelle();
      }
    });

    el.btnKelimeResim.addEventListener('click', () => {
      const soru = state.sorular[state.soruIdx];
      if (soru) kelimeSeslendir(soru.kelime);
    });

    el.btnDinleAlt.addEventListener('click', () => {
      const soru = state.sorular[state.soruIdx];
      if (soru) kelimeSeslendir(soru.kelime);
    });

    el.btnIpucu.addEventListener('click', ipucuGoster);

    el.btnYeniOyun.addEventListener('click', () => {
      if (window.CocukSes) window.CocukSes.tikla();
      bolumuBaslat(state.aktifBolum);
    });

    el.btnZaferBilgiDinle.addEventListener('click', () => {
      const b = state.sonBilgi;
      const klip = b ? (b.sesId || (b.id ? `bilgi_${b.id}` : '')) : '';
      if (klip && window.CocukSes) {
        window.CocukSes.halpKonus(klip, b.metin);
      }
    });

    el.btnZaferSonraki.addEventListener('click', () => {
      if (window.CocukSes) window.CocukSes.tikla();
      const hedef = parseInt(el.btnZaferSonraki.dataset.hedefBolum || '1', 10);
      bolumuBaslat(hedef);
    });

    el.btnZaferTekrar.addEventListener('click', () => {
      if (window.CocukSes) window.CocukSes.tikla();
      bolumuBaslat(state.aktifBolum);
    });

    el.btnZaferHarita.addEventListener('click', () => {
      if (window.CocukSes) window.CocukSes.tikla();
      haritayiGoster();
    });
  }

  function baslat() {
    if (window.CocukEkran) window.CocukEkran.baslat();
    olaylariBagla();
    sesButonuGuncelle();
    haritayiGoster();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', baslat);
  } else {
    baslat();
  }
})();
