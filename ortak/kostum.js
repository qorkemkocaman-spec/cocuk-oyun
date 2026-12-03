/* ==========================================================================
   Halp — 6 Yuvalı Giydirme, 10 Tam Set (60 Parça) & Yıldız Işıltısı Parlatma
   (ortak/kostum.js)
   - Yuvalar: Başlık, Üst, Pantolon, Kolluk, Ayakkabı, El Aksesuarı
   - 10 Tam Set: Normal, Doğa Kaşifi, Türk Milli Takım, Deniz Kaptanı,
     Astronot, Gökbilimci, Gümüş Muhafız, Altın Savaşçı, Süper Kahraman, Ejder
   - Parlatma: +1 → +7 kademeli parıltı (asla yanmaz), ardından
     ✨ YILDIZ IŞILTISI (★1 → ★5) ile kıyafet parçalarının kendisi parlar!
   - Tek tıkla Tam Set Giy & Tek tıkla Normale Döndür (Halp'in günlük kıyafeti)
   ========================================================================== */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'cocuk_oyun_halp_ekipman_v2';

  const YUVALAR = [
    { id: 'baslik', ad: 'Başlık', ikon: '👑', taraf: 'sol', klasikId: 'baslik_klasik' },
    { id: 'ust', ad: 'Üst', ikon: '👕', taraf: 'sol', klasikId: 'ust_klasik' },
    { id: 'pantolon', ad: 'Pantolon', ikon: '👖', taraf: 'sol', klasikId: 'pantolon_klasik' },
    { id: 'kolluk', ad: 'Kolluk', ikon: '🧤', taraf: 'sag', klasikId: 'kolluk_klasik' },
    { id: 'ayakkabi', ad: 'Ayakkabı', ikon: '👟', taraf: 'sag', klasikId: 'ayakkabi_klasik' },
    { id: 'aksesuar', ad: 'El Aksesuarı', ikon: '⭐', taraf: 'sag', klasikId: 'aksesuar_klasik' }
  ];

  const SETLER = [
    { id: 'tumu', ad: 'Tümü', ikon: '🌟' },
    { id: 'millitakim', ad: 'Milli Takım', ikon: '🇹🇷' },
    { id: 'astronot', ad: 'Astronot', ikon: '🚀' },
    { id: 'sovalye', ad: 'Muhafız', ikon: '🛡️' },
    { id: 'savasci', ad: 'Savaşçı', ikon: '🦁' },
    { id: 'buyucu', ad: 'Gökbilimci', ikon: '🔭' },
    { id: 'korsan', ad: 'Kaptan', ikon: '⚓' },
    { id: 'kasif', ad: 'Kaşif', ikon: '🧭' },
    { id: 'kahraman', ad: 'Kahraman', ikon: '🦸' },
    { id: 'ejder', ad: 'Ejder', ikon: '🐉' },
    { id: 'klasik', ad: 'Normal', ikon: '👦' }
  ];

  /* 10 Tam Set × 6 Yuva = 60 Parça */
  const PARCALAR = [
    /* ---- BAŞLIK (10) ---- */
    { id: 'baslik_klasik', yuva: 'baslik', setId: 'klasik', set: 'Normal', ad: 'Normal Saç', ikon: '👦', fiyat: 0, aciklama: 'Halp’in sevilen altın saçlı normal görünümü.' },
    { id: 'baslik_kasif', yuva: 'baslik', setId: 'kasif', set: 'Kaşif', ad: 'Kaşif Şapkası', ikon: '👒', fiyat: 4, aciklama: 'Orman ve dağ keşifleri için macera şapkası!' },
    { id: 'baslik_millitakim', yuva: 'baslik', setId: 'millitakim', set: 'Milli Takım', ad: 'Ay-Yıldızlı Bandana', ikon: '🇹🇷', fiyat: 8, aciklama: 'Kırmızı-beyaz Ay-Yıldızlı şampiyon saç bandı!' },
    { id: 'baslik_korsan', yuva: 'baslik', setId: 'korsan', set: 'Kaptan', ad: 'Kaptan Şapkası', ikon: '⚓', fiyat: 10, aciklama: 'Altın yıldızlı deniz kaptanı şapkası!' },
    { id: 'baslik_astronot', yuva: 'baslik', setId: 'astronot', set: 'Astronot', ad: 'Astronot Kaskı', ikon: '👨‍🚀', fiyat: 12, aciklama: 'Parlak camlı ve antenli uzay kaşifi kaskı!' },
    { id: 'baslik_buyucu', yuva: 'baslik', setId: 'buyucu', set: 'Gökbilimci', ad: 'Yıldız Bilgini Şapkası', ikon: '🔭', fiyat: 16, aciklama: 'Gece mavisi, altın ay-yıldızlı gökbilimci başlığı!' },
    { id: 'baslik_sovalye', yuva: 'baslik', setId: 'sovalye', set: 'Muhafız', ad: 'Gümüş Muhafız Miğferi', ikon: '🛡️', fiyat: 20, aciklama: 'Mavi sorguçlu parlak çelik muhafız miğferi!' },
    { id: 'baslik_savasci', yuva: 'baslik', setId: 'savasci', set: 'Savaşçı', ad: 'Altın Aslan Miğferi', ikon: '🦁', fiyat: 26, aciklama: 'Altın kanatlı, kızıl taşlı savaşçı miğferi!' },
    { id: 'baslik_kahraman', yuva: 'baslik', setId: 'kahraman', set: 'Kahraman', ad: 'Kahraman Alın Bandı', ikon: '🦸', fiyat: 32, aciklama: 'Altın yıldızlı süper kahraman alın bandı!' },
    { id: 'baslik_ejder', yuva: 'baslik', setId: 'ejder', set: 'Ejder', ad: 'Altın Ejder Tacı', ikon: '👑', fiyat: 42, aciklama: 'Renkli taşlarla ışıldayan efsane ejder tacı!' },

    /* ---- ÜST (10) ---- */
    { id: 'ust_klasik', yuva: 'ust', setId: 'klasik', set: 'Normal', ad: 'Günlük Kapüşonlu', ikon: '🧥', fiyat: 0, aciklama: 'Halp’in rahat günlük kapüşonlu montu.' },
    { id: 'ust_kasif', yuva: 'ust', setId: 'kasif', set: 'Kaşif', ad: 'Kaşif Yeleği', ikon: '🦺', fiyat: 5, aciklama: 'Doğa rozetli yemyeşil orman kaşifi yeleği!' },
    { id: 'ust_millitakim', yuva: 'ust', setId: 'millitakim', set: 'Milli Takım', ad: 'Türk Milli Forma', ikon: '🇹🇷', fiyat: 10, aciklama: 'Göğsünde Ay-Yıldız taşıyan kırmızı-beyaz milli forma!' },
    { id: 'ust_korsan', yuva: 'ust', setId: 'korsan', set: 'Kaptan', ad: 'Kaptan Ceketi', ikon: '⚓', fiyat: 12, aciklama: 'Altın omuzluklu lacivert deniz kaptanı ceketi!' },
    { id: 'ust_uzay', yuva: 'ust', setId: 'astronot', set: 'Astronot', ad: 'Astronot Giysisi', ikon: '🚀', fiyat: 14, aciklama: 'Göğsünde ışıklı kontrol paneli olan uzay giysisi!' },
    { id: 'ust_buyucu', yuva: 'ust', setId: 'buyucu', set: 'Gökbilimci', ad: 'Gökbilimci Cübbesi', ikon: '🌟', fiyat: 18, aciklama: 'Parlak kumaştan yıldızlı gökbilimci cübbesi!' },
    { id: 'ust_sovalye', yuva: 'ust', setId: 'sovalye', set: 'Muhafız', ad: 'Gümüş Plaka Zırh', ikon: '🛡️', fiyat: 24, aciklama: 'Mavi pelerinli ve yıldız armalı parlak çelik zırh!' },
    { id: 'ust_savasci', yuva: 'ust', setId: 'savasci', set: 'Savaşçı', ad: 'Altın Savaşçı Zırhı', ikon: '🦁', fiyat: 30, aciklama: 'Altın omuzluklu ve kızıl pelerinli ağır savaşçı zırhı!' },
    { id: 'ust_kahraman', yuva: 'ust', setId: 'kahraman', set: 'Kahraman', ad: 'Süper Pelerin', ikon: '🦸', fiyat: 36, aciklama: 'Kırmızı pelerinli ve altın yıldızlı kahraman üstü!' },
    { id: 'ust_ejder', yuva: 'ust', setId: 'ejder', set: 'Ejder', ad: 'Kanatlı Ejder Zırhı', ikon: '🐉', fiyat: 48, aciklama: 'Mor ejder kanatlı ve altın nişanlı efsane zırh!' },

    /* ---- PANTOLON (10) ---- */
    { id: 'pantolon_klasik', yuva: 'pantolon', setId: 'klasik', set: 'Normal', ad: 'Günlük Pantolon', ikon: '👖', fiyat: 0, aciklama: 'Halp’in rahat günlük pantolonu.' },
    { id: 'pantolon_kasif', yuva: 'pantolon', setId: 'kasif', set: 'Kaşif', ad: 'Kaşif Kargo', ikon: '🏕️', fiyat: 4, aciklama: 'Çok cepli macera ve doğa yürüyüşü pantolonu!' },
    { id: 'pantolon_millitakim', yuva: 'pantolon', setId: 'millitakim', set: 'Milli Takım', ad: 'Milli Takım Şortu', ikon: '⚽', fiyat: 8, aciklama: 'Kırmızı şeritli beyaz milli takım şortu!' },
    { id: 'pantolon_korsan', yuva: 'pantolon', setId: 'korsan', set: 'Kaptan', ad: 'Denizci Pantolonu', ikon: '⚓', fiyat: 10, aciklama: 'Altın kemerli lacivert denizci pantolonu!' },
    { id: 'pantolon_uzay', yuva: 'pantolon', setId: 'astronot', set: 'Astronot', ad: 'Astronot Tulum Altı', ikon: '🛸', fiyat: 12, aciklama: 'Hafif ve parlak gümüş uzay yürüyüşü pantolonu!' },
    { id: 'pantolon_buyucu', yuva: 'pantolon', setId: 'buyucu', set: 'Gökbilimci', ad: 'Yıldızlı Kumaş Altı', ikon: '✨', fiyat: 15, aciklama: 'Lacivert parıltılı rahat gökbilimci pantolonu!' },
    { id: 'pantolon_sovalye', yuva: 'pantolon', setId: 'sovalye', set: 'Muhafız', ad: 'Çelik Zırh Pantolonu', ikon: '🛡️', fiyat: 19, aciklama: 'Parlak gümüş dizlikli muhafız zırh altı!' },
    { id: 'pantolon_savasci', yuva: 'pantolon', setId: 'savasci', set: 'Savaşçı', ad: 'Savaşçı Zırh Altı', ikon: '🦁', fiyat: 24, aciklama: 'Altın şeritli kızıl savaşçı zırh pantolonu!' },
    { id: 'pantolon_kahraman', yuva: 'pantolon', setId: 'kahraman', set: 'Kahraman', ad: 'Kahraman Altı', ikon: '⚡', fiyat: 28, aciklama: 'Hızlı koşu için mavi-altın süper pantolon!' },
    { id: 'pantolon_ejder', yuva: 'pantolon', setId: 'ejder', set: 'Ejder', ad: 'Ejder Zırh Altı', ikon: '🐉', fiyat: 38, aciklama: 'Mor-altın işlemeli efsane ejder zırh pantolonu!' },

    /* ---- KOLLUK (10) ---- */
    { id: 'kolluk_klasik', yuva: 'kolluk', setId: 'klasik', set: 'Normal', ad: 'Günlük Bileklik', ikon: '✋', fiyat: 0, aciklama: 'Halp’in normal sade bilekliği.' },
    { id: 'kolluk_kasif', yuva: 'kolluk', setId: 'kasif', set: 'Kaşif', ad: 'Kaşif Eldiveni', ikon: '🧤', fiyat: 4, aciklama: 'Tırmanış ve keşifler için yeşil eldiven!' },
    { id: 'kolluk_millitakim', yuva: 'kolluk', setId: 'millitakim', set: 'Milli Takım', ad: 'Kırmızı Bileklik', ikon: '🇹🇷', fiyat: 7, aciklama: 'Milli takım renklerinde sporcu bilekliği!' },
    { id: 'kolluk_korsan', yuva: 'kolluk', setId: 'korsan', set: 'Kaptan', ad: 'Altın Manşet Kolluk', ikon: '⚓', fiyat: 9, aciklama: 'Altın şeritli kaptan bilekliği!' },
    { id: 'kolluk_uzay', yuva: 'kolluk', setId: 'astronot', set: 'Astronot', ad: 'Astronot Eldiveni', ikon: '🛰️', fiyat: 11, aciklama: 'Turkuaz ışıklı uzay mekiği eldiveni!' },
    { id: 'kolluk_buyucu', yuva: 'kolluk', setId: 'buyucu', set: 'Gökbilimci', ad: 'Yıldızlı Kolluk', ikon: '🌟', fiyat: 14, aciklama: 'Altın yıldızlı yumuşak gökbilimci eldiveni!' },
    { id: 'kolluk_sovalye', yuva: 'kolluk', setId: 'sovalye', set: 'Muhafız', ad: 'Gümüş Zırh Kolluğu', ikon: '🛡️', fiyat: 18, aciklama: 'Parlak çelik plaka muhafız eldiveni!' },
    { id: 'kolluk_savasci', yuva: 'kolluk', setId: 'savasci', set: 'Savaşçı', ad: 'Altın Pençe Kolluğu', ikon: '🦁', fiyat: 22, aciklama: 'Altın kaplama güçlü savaşçı eldiveni!' },
    { id: 'kolluk_kahraman', yuva: 'kolluk', setId: 'kahraman', set: 'Kahraman', ad: 'Süper Güç Eldiveni', ikon: '💪', fiyat: 26, aciklama: 'Altın bileklikli kırmızı kahraman eldiveni!' },
    { id: 'kolluk_ejder', yuva: 'kolluk', setId: 'ejder', set: 'Ejder', ad: 'Ejder Kolluğu', ikon: '🔥', fiyat: 35, aciklama: 'Altın ve mor ışıldayan efsane ejder eldiveni!' },

    /* ---- AYAKKABI (10) ---- */
    { id: 'ayakkabi_klasik', yuva: 'ayakkabi', setId: 'klasik', set: 'Normal', ad: 'Günlük Spor Ayakkabı', ikon: '👟', fiyat: 0, aciklama: 'Halp’in rahat günlük kırmızı spor ayakkabısı.' },
    { id: 'ayakkabi_kasif', yuva: 'ayakkabi', setId: 'kasif', set: 'Kaşif', ad: 'Doğa Botu', ikon: '🥾', fiyat: 4, aciklama: 'Orman ve dağ patikaları için sağlam bot!' },
    { id: 'ayakkabi_millitakim', yuva: 'ayakkabi', setId: 'millitakim', set: 'Milli Takım', ad: 'Milli Krampon', ikon: '⚽', fiyat: 8, aciklama: 'Hızlı goller için kırmızı-beyaz krampon!' },
    { id: 'ayakkabi_korsan', yuva: 'ayakkabi', setId: 'korsan', set: 'Kaptan', ad: 'Kaptan Çizmesi', ikon: '⚓', fiyat: 10, aciklama: 'Altın tokalı dayanıklı kaptan çizmesi!' },
    { id: 'ayakkabi_uzay', yuva: 'ayakkabi', setId: 'astronot', set: 'Astronot', ad: 'Ay Yürüyüş Botu', ikon: '🚀', fiyat: 12, aciklama: 'Ayda zıplamayı sağlayan turkuaz uzay botu!' },
    { id: 'ayakkabi_buyucu', yuva: 'ayakkabi', setId: 'buyucu', set: 'Gökbilimci', ad: 'Gökbilimci Botu', ikon: '✨', fiyat: 15, aciklama: 'Altın tabanlı gece mavisi yıldızlı çizme!' },
    { id: 'ayakkabi_sovalye', yuva: 'ayakkabi', setId: 'sovalye', set: 'Muhafız', ad: 'Demir Zırh Botu', ikon: '🛡️', fiyat: 19, aciklama: 'Parlak gümüş muhafız zırh çizmesi!' },
    { id: 'ayakkabi_savasci', yuva: 'ayakkabi', setId: 'savasci', set: 'Savaşçı', ad: 'Altın Savaşçı Botu', ikon: '🦁', fiyat: 24, aciklama: 'Altın zırhlı güçlü savaşçı çizmesi!' },
    { id: 'ayakkabi_kahraman', yuva: 'ayakkabi', setId: 'kahraman', set: 'Kahraman', ad: 'Turbo Çizme', ikon: '⚡', fiyat: 28, aciklama: 'Şimşek hızında koşan kahraman çizmesi!' },
    { id: 'ayakkabi_ejder', yuva: 'ayakkabi', setId: 'ejder', set: 'Ejder', ad: 'Kanatlı Ejder Botu', ikon: '🪽', fiyat: 38, aciklama: 'Altın kanatlı efsane ejder zırh botu!' },

    /* ---- EL AKSESUARI (10 — Çocuk dostu, kesici silah yok!) ---- */
    { id: 'aksesuar_klasik', yuva: 'aksesuar', setId: 'klasik', set: 'Normal', ad: 'Aksesuarsız (Normal)', ikon: '✋', fiyat: 0, aciklama: 'Halp’in normal eli — aksesuar taşımaz.' },
    { id: 'aksesuar_buyutec', yuva: 'aksesuar', setId: 'kasif', set: 'Kaşif', ad: 'Altın Büyüteç', ikon: '🔍', fiyat: 5, aciklama: 'Doğa ve bilim sırlarını inceleyen altın büyüteç!' },
    { id: 'aksesuar_millitakim', yuva: 'aksesuar', setId: 'millitakim', set: 'Milli Takım', ad: 'Şampiyonluk Topu', ikon: '⚽', fiyat: 9, aciklama: 'Kırmızı-beyaz yıldızlı şampiyonluk futbol topu!' },
    { id: 'aksesuar_korsan', yuva: 'aksesuar', setId: 'korsan', set: 'Kaptan', ad: 'Altın Dürbün', ikon: '🔭', fiyat: 11, aciklama: 'Uzak adaları gören pirinç kaptan dürbünü!' },
    { id: 'aksesuar_fener', yuva: 'aksesuar', setId: 'astronot', set: 'Astronot', ad: 'Yıldız Feneri', ikon: '🔦', fiyat: 14, aciklama: 'Karanlık uzay yollarını aydınlatan ışıklı fener!' },
    { id: 'aksesuar_buyucu', yuva: 'aksesuar', setId: 'buyucu', set: 'Gökbilimci', ad: 'Hilal Işık Asası', ikon: '🌙', fiyat: 18, aciklama: 'Hilal kristalli parlayan gökbilimci asası!' },
    { id: 'aksesuar_sovalye', yuva: 'aksesuar', setId: 'sovalye', set: 'Muhafız', ad: 'Güneş Kalkanı', ikon: '🛡️', fiyat: 22, aciklama: 'Altın yıldızlı, dostları koruyan muhafız kalkanı!' },
    { id: 'aksesuar_savasci', yuva: 'aksesuar', setId: 'savasci', set: 'Savaşçı', ad: 'Şimşek Sancağı', ikon: '⚡', fiyat: 28, aciklama: 'Altın şimşekli cesaret sancağı!' },
    { id: 'aksesuar_ruzgargulu', yuva: 'aksesuar', setId: 'kahraman', set: 'Kahraman', ad: 'Gökkuşağı Rüzgar Gülü', ikon: '🌀', fiyat: 32, aciklama: 'Döndükçe renk saçan neşeli rüzgar gülü!' },
    { id: 'aksesuar_asa', yuva: 'aksesuar', setId: 'ejder', set: 'Ejder', ad: 'Efsane Yıldız Asası', ikon: '🌟', fiyat: 44, aciklama: 'Altın yıldızlı, ışıl ışıl efsane ejder asası!' }
  ];

  const VARSAYILAN_GIYILEN = {
    baslik: 'baslik_klasik',
    ust: 'ust_klasik',
    pantolon: 'pantolon_klasik',
    kolluk: 'kolluk_klasik',
    ayakkabi: 'ayakkabi_klasik',
    aksesuar: 'aksesuar_klasik'
  };

  const VARSAYILAN_ACIKLAR = Object.values(VARSAYILAN_GIYILEN);

  /* +1..+7 parlatma maliyetleri (asla yanmaz, %100 güvenli!) */
  const NORMAL_MALIYET = [0, 2, 3, 4, 5, 6, 8, 10];
  /* +7 -> ★1 .. ★5 Yıldız Işıltısı maliyetleri */
  const ISILTI_MALIYET = [0, 12, 16, 22, 28, 36];

  const dinleyiciler = [];
  let modalEl = null;
  let stilEklendi = false;
  let seciliYuva = 'ust';
  let seciliSet = 'tumu';

  function okuVeri() {
    try {
      const ham = localStorage.getItem(STORAGE_KEY);
      if (ham) {
        const p = JSON.parse(ham);
        if (p && typeof p === 'object') {
          const aciklar = Array.isArray(p.aciklar) ? p.aciklar.slice() : VARSAYILAN_ACIKLAR.slice();
          VARSAYILAN_ACIKLAR.forEach((id) => {
            if (!aciklar.includes(id)) aciklar.push(id);
          });
          return {
            giyilen: Object.assign({}, VARSAYILAN_GIYILEN, p.giyilen || {}),
            aciklar,
            seviyeler: p.seviyeler && typeof p.seviyeler === 'object' ? p.seviyeler : {}
          };
        }
      }
    } catch (_) {}
    return {
      giyilen: Object.assign({}, VARSAYILAN_GIYILEN),
      aciklar: VARSAYILAN_ACIKLAR.slice(),
      seviyeler: {}
    };
  }

  function yazVeri(veri) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(veri)); } catch (_) {}
  }

  function seviyeAl(veri, itemId) {
    if (!itemId || String(itemId).endsWith('_klasik')) return { plus: 0, isilti: 0 };
    const s = veri.seviyeler && veri.seviyeler[itemId];
    const hamIsilti = s && Number.isFinite(s.isilti) ? s.isilti : (s && Number.isFinite(s.reb) ? s.reb : 0);
    return {
      plus: s && Number.isFinite(s.plus) ? Math.max(0, Math.min(7, s.plus)) : 0,
      isilti: Math.max(0, Math.min(5, hamIsilti))
    };
  }

  function seviyeEtiketi(s) {
    if (s.isilti > 0) return `★${s.isilti} Işıltı`;
    if (s.plus > 0) return `+${s.plus}`;
    return '+0';
  }

  function parlamaYuzde(s) {
    return Math.round(((s.plus + s.isilti) / 12) * 100);
  }

  function tamSetKontrol(veri) {
    const g = veri.giyilen;
    const setler = YUVALAR.map((y) => {
      const p = PARCALAR.find((x) => x.id === g[y.id]);
      return p ? p.setId : 'klasik';
    });
    const ilk = setler[0];
    if (ilk && ilk !== 'klasik' && setler.every((s) => s === ilk)) {
      return SETLER.find((s) => s.id === ilk) || null;
    }
    return null;
  }

  function bildir() {
    sayaclariGuncelle();
    const aktif = global.CocukHalp ? global.CocukHalp.aktifKostum() : 'klasik';
    dinleyiciler.forEach((fn) => {
      try { fn(aktif); } catch (_) {}
    });
  }

  function stilleriEkle() {
    if (stilEklendi) return;
    stilEklendi = true;
    const style = document.createElement('style');
    style.id = 'halp-kostum-stilleri';
    style.textContent = `
      .kostum-katman {
        position: fixed; inset: 0; background: rgba(24, 30, 52, 0.62);
        backdrop-filter: blur(4px); display: flex; align-items: center;
        justify-content: center; padding: 10px; z-index: 70; overflow: hidden;
      }
      .kostum-katman.gizli { display: none; }
      .kostum-kart {
        width: 100%; max-width: 680px; max-height: 92dvh; overflow-y: auto; overflow-x: hidden;
        background: #FFFDF7; border: 3px solid #F2B84B; border-radius: 26px;
        box-shadow: 0 18px 42px rgba(24, 30, 52, 0.34); padding: 14px;
        display: flex; flex-direction: column; gap: 10px;
      }
      .kostum-kart > * { flex-shrink: 0; }
      .kostum-ust { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
      .kostum-ust h2 { margin: 0; font-size: 1.18rem; font-weight: 900; color: #2B3044; }
      .kostum-ust-sag { display: flex; align-items: center; gap: 8px; }
      .kostum-bakiye {
        padding: 6px 12px; border-radius: 999px; background: #FFF3C4;
        border: 2px solid #F4C45D; font-weight: 900; color: #8A4B00; font-size: 0.94rem;
      }

      /* Set Filtre Şeridi */
      .ko-set-serit {
        display: flex; gap: 6px; overflow-x: auto; padding: 2px 0 6px;
        scrollbar-width: thin; -webkit-overflow-scrolling: touch;
      }
      .ko-set-pill {
        flex-shrink: 0; min-height: 38px; padding: 5px 12px; border-radius: 999px;
        border: 2px solid #E8DEC9; background: #FFFFFF; color: #334155;
        font: inherit; font-size: 0.8rem; font-weight: 900; cursor: pointer;
        white-space: nowrap; transition: transform 0.1s ease;
      }
      .ko-set-pill.aktif {
        background: linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%);
        border-color: #F59E0B; color: #78350F; box-shadow: 0 2px 0 #D97706;
      }

      /* Karakter + 6 Yuva Sahnesi */
      .ko-sahne {
        display: grid; grid-template-columns: minmax(0, 82px) minmax(0, 1fr) minmax(0, 82px); gap: 8px;
        align-items: center; padding: 12px 8px; border-radius: 22px;
        background: radial-gradient(circle at 50% 45%, #2B365E 0%, #171D35 100%);
        border: 2.5px solid #475569; box-shadow: inset 0 0 24px rgba(0, 0, 0, 0.35);
      }
      .ko-sutun { display: flex; flex-direction: column; gap: 8px; }
      .ko-yuva {
        position: relative; width: 100%; min-height: 76px; padding: 19px 4px 6px;
        border-radius: 16px; border: 2.5px solid #475569;
        background: rgba(30, 41, 59, 0.9); color: #F8FAFC;
        display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px;
        cursor: pointer; transition: transform 0.1s ease, border-color 0.15s ease;
      }
      .ko-yuva:active { transform: scale(0.96); }
      .ko-yuva.secili { border-color: #FFD43B; box-shadow: 0 0 0 3px rgba(255, 212, 59, 0.45); }
      .ko-yuva-ikon { font-size: 1.45rem; line-height: 1; }
      .ko-yuva-ad { font-size: 0.64rem; font-weight: 800; color: #CBD5E1; line-height: 1.05; }
      .ko-yuva-sev {
        position: absolute; top: 3px; left: 50%; transform: translateX(-50%);
        padding: 1px 6px; border-radius: 999px; white-space: nowrap;
        font-size: 0.58rem; font-weight: 900; background: #334155; color: #F8FAFC;
      }
      /* Parça yükseldikçe yuva parlaması */
      .ko-yuva.plus-1, .ko-yuva.plus-2, .ko-yuva.plus-3 { border-color: #60A5FA; }
      .ko-yuva.plus-4, .ko-yuva.plus-5, .ko-yuva.plus-6 { border-color: #38BDF8; box-shadow: 0 0 10px rgba(56, 189, 248, 0.45); }
      .ko-yuva.plus-7 { border-color: #FACC15; box-shadow: 0 0 14px rgba(250, 204, 21, 0.7); }
      .ko-yuva.plus-7 .ko-yuva-sev { background: #EAB308; color: #1E293B; }
      .ko-yuva.isilti-1 { border-color: #38BDF8; box-shadow: 0 0 14px rgba(56, 189, 248, 0.85); background: rgba(12, 74, 110, 0.8); }
      .ko-yuva.isilti-1 .ko-yuva-sev { background: #0284C7; color: #FFF; }
      .ko-yuva.isilti-2 { border-color: #C084FC; box-shadow: 0 0 16px rgba(192, 132, 252, 0.9); background: rgba(88, 28, 135, 0.78); }
      .ko-yuva.isilti-2 .ko-yuva-sev { background: #9333EA; color: #FFF; }
      .ko-yuva.isilti-3 { border-color: #FBBF24; box-shadow: 0 0 18px rgba(251, 191, 36, 0.95); background: rgba(120, 53, 15, 0.78); }
      .ko-yuva.isilti-3 .ko-yuva-sev { background: #D97706; color: #FFF; }
      .ko-yuva.isilti-4 { border-color: #34D399; box-shadow: 0 0 20px rgba(52, 211, 153, 0.95); background: rgba(6, 78, 59, 0.78); }
      .ko-yuva.isilti-4 .ko-yuva-sev { background: #059669; color: #FFF; }
      .ko-yuva.isilti-5 {
        border-color: #F472B6; background: linear-gradient(135deg, rgba(157, 23, 77, 0.85), rgba(30, 58, 138, 0.85));
        box-shadow: 0 0 22px rgba(244, 114, 182, 0.95), 0 0 12px rgba(250, 204, 21, 0.8);
      }
      .ko-yuva.isilti-5 .ko-yuva-sev { background: linear-gradient(90deg, #EC4899, #F59E0B); color: #FFF; }

      .ko-orta { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; min-width: 0; }
      .ko-halp-vitrin { width: 158px; height: 176px; display: flex; align-items: center; justify-content: center; }
      .ko-halp-vitrin svg { width: 100%; height: 100%; overflow: visible; }
      .ko-aura-etiket {
        font-size: 0.74rem; font-weight: 900; padding: 3px 10px; border-radius: 999px;
        background: rgba(255, 255, 255, 0.14); color: #FDE047; text-align: center;
      }
      .ko-tam-set-rozet {
        font-size: 0.72rem; font-weight: 900; padding: 3px 10px; border-radius: 999px;
        background: linear-gradient(90deg, #F59E0B, #EF4444); color: #FFFFFF;
      }
      .ko-tam-set-rozet.gizli { display: none; }
      .ko-hizli-satir {
        display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; width: 100%;
      }
      .ko-normale-btn {
        min-height: 36px; padding: 4px 10px; border-radius: 999px;
        border: 1.8px solid rgba(255, 255, 255, 0.35); background: rgba(255, 255, 255, 0.12);
        color: #F8FAFC; font: inherit; font-size: 0.72rem; font-weight: 900; cursor: pointer;
      }
      .ko-tamset-giy-btn {
        min-height: 36px; padding: 4px 10px; border-radius: 999px;
        border: 1.8px solid #FDE047; background: linear-gradient(90deg, #F59E0B, #EA580C);
        color: #FFFFFF; font: inherit; font-size: 0.72rem; font-weight: 900; cursor: pointer;
      }
      .ko-tamset-giy-btn.gizli { display: none; }

      /* Parlatma Örsü Kartı */
      .ko-ors {
        background: linear-gradient(135deg, #FFF7E0 0%, #FFEBC2 100%);
        border: 2.5px solid #F2B84B; border-radius: 20px; padding: 10px 12px;
        display: flex; flex-direction: column; gap: 7px;
      }
      .ko-ors-ust { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
      .ko-ors-baslik { font-size: 0.94rem; font-weight: 900; color: #7A4B00; }
      .ko-ors-alt { font-size: 0.8rem; font-weight: 700; color: #5B4631; }
      .ko-parlama-bar {
        width: 100%; height: 10px; background: #F1E3C6; border-radius: 999px; overflow: hidden;
      }
      .ko-parlama-dolgu {
        height: 100%; border-radius: 999px;
        background: linear-gradient(90deg, #38BDF8 0%, #A855F7 50%, #F59E0B 80%, #EC4899 100%);
        transition: width 0.25s ease;
      }
      .ko-ors-aksiyonlar { display: flex; gap: 8px; flex-wrap: wrap; }
      .ko-yukselt-btn {
        flex: 1 1 180px; min-height: 48px; border-radius: 16px; font: inherit; font-size: 0.92rem; font-weight: 900;
        border: 2.5px solid #1E998D; background: linear-gradient(180deg, #35D0C1, #1E998D);
        color: #FFFFFF; box-shadow: 0 4px 0 #146E65; cursor: pointer; padding: 0 12px;
      }
      .ko-yukselt-btn.isilti-mod {
        border-color: #A21CAF; background: linear-gradient(90deg, #EC4899, #8B5CF6, #F59E0B);
        box-shadow: 0 4px 0 #701A75;
      }
      .ko-yukselt-btn:disabled { opacity: 0.55; cursor: default; }
      .ko-cikar-btn {
        min-height: 48px; padding: 0 12px; border-radius: 16px;
        border: 2.5px solid #CBD5E1; background: #FFFFFF; color: #334155;
        font: inherit; font-size: 0.84rem; font-weight: 900; box-shadow: 0 3px 0 #CBD5E1; cursor: pointer;
      }

      /* Eşya Listesi */
      .ko-liste-baslik {
        font-size: 0.9rem; font-weight: 900; color: #2B3044;
        display: flex; align-items: center; justify-content: space-between;
      }
      .kostum-izgara { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
      .kostum-oge {
        background: #FFFFFF; border: 2.5px solid #E8DEC9; border-radius: 18px;
        padding: 9px 7px; display: flex; flex-direction: column; align-items: center;
        gap: 3px; cursor: pointer; text-align: center; transition: transform 0.1s ease;
      }
      .kostum-oge:active { transform: translateY(2px); }
      .kostum-oge.secili { border-color: #22A559; background: #ECFCF3; box-shadow: 0 4px 0 #1C8B49; }
      .kostum-oge.kilitli { background: #FAF7F0; }
      .kostum-oge-ikon { font-size: 1.6rem; line-height: 1; }
      .kostum-oge-ad { font-size: 0.82rem; font-weight: 900; color: #2B3044; line-height: 1.15; }
      .kostum-oge-set { font-size: 0.68rem; font-weight: 800; color: #64748B; }
      .kostum-oge-durum {
        font-size: 0.72rem; font-weight: 900; padding: 3px 9px; border-radius: 999px;
        background: #FFF3C4; color: #8A4B00; margin-top: 2px;
      }
      .kostum-oge.secili .kostum-oge-durum { background: #22A559; color: #FFFFFF; }
      .kostum-oge.acik .kostum-oge-durum { background: #E0F2FE; color: #0369A1; }
      .kostum-mesaj {
        min-height: 22px; text-align: center; font-size: 0.86rem; font-weight: 800; color: #9A5B00;
      }
      @media (min-width: 540px) {
        .kostum-izgara { grid-template-columns: repeat(3, minmax(0, 1fr)); }
        .ko-sahne { grid-template-columns: minmax(0, 108px) minmax(0, 1fr) minmax(0, 108px); gap: 12px; padding: 14px 12px; }
        .ko-halp-vitrin { width: 176px; height: 194px; }
      }
      @media (max-width: 390px) {
        .kostum-kart { padding: 10px; }
        .ko-sahne { grid-template-columns: minmax(0, 74px) minmax(0, 1fr) minmax(0, 74px); gap: 5px; padding: 8px 5px; }
        .ko-halp-vitrin { width: 132px; height: 148px; }
        .ko-yuva { min-height: 62px; }
      }
    `;
    document.head.appendChild(style);
  }

  function sayaclariGuncelle() {
    const veri = okuVeri();
    const acikSayi = veri.aciklar.length;
    const pBilgi = global.CocukHalp ? global.CocukHalp.parlamaBilgisi() : { maxIsilti: 0, maxPlus: 0 };
    const ek = pBilgi.maxIsilti > 0
      ? ` • ★${pBilgi.maxIsilti}`
      : (pBilgi.maxPlus > 0 ? ` • +${pBilgi.maxPlus}` : '');
    document.querySelectorAll('[data-kostum-sayac]').forEach((el) => {
      el.textContent = `${acikSayi}/${PARCALAR.length}${ek}`;
    });
  }

  function modalOlustur() {
    if (modalEl) return modalEl;
    stilleriEkle();
    const div = document.createElement('div');
    div.id = 'halp-kostum-katman';
    div.className = 'kostum-katman gizli';
    div.setAttribute('role', 'dialog');
    div.setAttribute('aria-modal', 'true');
    div.setAttribute('aria-labelledby', 'kostum-baslik');

    div.innerHTML = `
      <div class="kostum-kart">
        <div class="kostum-ust">
          <h2 id="kostum-baslik">🛡️ Halp'i Giydir & Parlat</h2>
          <div class="kostum-ust-sag">
            <span id="kostum-bakiye" class="kostum-bakiye">★ 0</span>
            <button type="button" id="btn-kostum-kapat" class="ikon-btn kare" aria-label="Kapat">
              <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <path d="M8 8L20 20M20 8L8 20" stroke="#2B3044" stroke-width="3" stroke-linecap="round"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- 10 Set Hızlı Filtre Şeridi -->
        <div id="ko-set-serit" class="ko-set-serit" role="tablist" aria-label="Kostüm setleri"></div>

        <!-- 6 Yuvalı Karakter Ekranı -->
        <div class="ko-sahne">
          <div id="ko-sol-yuvalar" class="ko-sutun"></div>
          <div class="ko-orta">
            <div id="kostum-halp-vitrin" class="ko-halp-vitrin"></div>
            <span id="ko-tam-set-rozet" class="ko-tam-set-rozet gizli"></span>
            <span id="ko-aura-etiket" class="ko-aura-etiket">Normal Donanım</span>
            <div class="ko-hizli-satir">
              <button type="button" id="btn-ko-tamset" class="ko-tamset-giy-btn gizli">✨ Tam Seti Giy</button>
              <button type="button" id="btn-ko-normale" class="ko-normale-btn">↩️ Normale Döndür</button>
            </div>
          </div>
          <div id="ko-sag-yuvalar" class="ko-sutun"></div>
        </div>

        <!-- Parlatma & Yıldız Işıltısı Örsü -->
        <div id="ko-ors" class="ko-ors"></div>

        <div class="ko-liste-baslik">
          <span id="ko-liste-baslik-yazi">👕 Üst Seçenekleri</span>
          <span style="font-size:0.74rem;color:#64748B;">10 Tam Set • 60 Parça</span>
        </div>
        <div id="kostum-mesaj" class="kostum-mesaj"></div>
        <div id="kostum-izgara" class="kostum-izgara"></div>
      </div>
    `;

    div.addEventListener('click', (e) => { if (e.target === div) kapat(); });
    div.querySelector('#btn-kostum-kapat').addEventListener('click', () => {
      if (global.CocukSes) global.CocukSes.tikla();
      kapat();
    });
    div.querySelector('#btn-ko-normale').addEventListener('click', () => normaleDondur());
    div.querySelector('#btn-ko-tamset').addEventListener('click', () => tamSetGiy(seciliSet));

    document.body.appendChild(div);
    modalEl = div;
    return modalEl;
  }

  function mesajGoster(metin) {
    if (!modalEl) return;
    const el = modalEl.querySelector('#kostum-mesaj');
    if (el) el.textContent = metin || '';
  }

  function normaleDondur() {
    const veri = okuVeri();
    veri.giyilen = Object.assign({}, VARSAYILAN_GIYILEN);
    yazVeri(veri);
    if (global.CocukSes) global.CocukSes.tikla();
    mesajGoster('Halp günlük normal kıyafetlerine döndü!');
    bildir();
    modalCiz();
  }

  function yuvayiNormaleAl(yuvaId) {
    const yuva = YUVALAR.find((y) => y.id === yuvaId);
    if (!yuva) return;
    const veri = okuVeri();
    veri.giyilen[yuvaId] = yuva.klasikId;
    yazVeri(veri);
    if (global.CocukSes) global.CocukSes.tikla();
    mesajGoster(`${yuva.ad} normal haline döndürüldü!`);
    bildir();
    modalCiz();
  }

  function tamSetGiy(setId) {
    if (!setId || setId === 'tumu') return;
    const veri = okuVeri();
    let giyilenAdet = 0;
    let eksikAdet = 0;
    YUVALAR.forEach((y) => {
      const p = PARCALAR.find((x) => x.yuva === y.id && x.setId === setId);
      if (!p) return;
      if (veri.aciklar.includes(p.id)) {
        veri.giyilen[y.id] = p.id;
        giyilenAdet += 1;
      } else {
        eksikAdet += 1;
      }
    });
    if (giyilenAdet === 0) {
      mesajGoster('Bu setten henüz açık parçan yok; aşağıdan yıldızlarınla açabilirsin!');
      return;
    }
    yazVeri(veri);
    if (global.CocukSes) global.CocukSes.yerlestir();
    const setObj = SETLER.find((s) => s.id === setId);
    mesajGoster(eksikAdet === 0
      ? `🎉 ${setObj.ikon} ${setObj.ad} Tam Seti (6/6) giyildi!`
      : `${setObj.ikon} ${setObj.ad} setinden ${giyilenAdet}/6 parça giyildi!`);
    bildir();
    modalCiz();
  }

  function parcaYukselt(itemId) {
    const veri = okuVeri();
    const parca = PARCALAR.find((p) => p.id === itemId);
    if (!parca || !veri.aciklar.includes(itemId)) return;

    const sev = seviyeAl(veri, itemId);
    const bakiye = global.CocukYildiz ? global.CocukYildiz.bakiye() : 0;

    if (sev.isilti >= 5) {
      mesajGoster(`${parca.ad} zaten maksimum ★5 Efsane Yıldız Işıltısında!`);
      return;
    }

    let maliyet = 0;
    let yeniSev = null;
    let isiltiMi = false;

    if (sev.plus < 7) {
      maliyet = NORMAL_MALIYET[sev.plus + 1];
      yeniSev = { plus: sev.plus + 1, isilti: 0, reb: 0 };
    } else {
      isiltiMi = true;
      maliyet = ISILTI_MALIYET[sev.isilti + 1];
      yeniSev = { plus: 7, isilti: sev.isilti + 1, reb: sev.isilti + 1 };
    }

    if (bakiye < maliyet) {
      if (global.CocukSes) global.CocukSes.uyari();
      mesajGoster(`Bu parlatma için ${maliyet - bakiye} ★ daha kazanmalısın!`);
      return;
    }

    if (global.CocukYildiz) global.CocukYildiz.harca(maliyet);
    veri.seviyeler[itemId] = yeniSev;
    yazVeri(veri);

    if (global.CocukSes) {
      if (isiltiMi) global.CocukSes.kazandin();
      else global.CocukSes.yerlestir();
    }
    if (isiltiMi && global.CocukKonfeti) global.CocukKonfeti.patlat(70);

    if (isiltiMi) {
      mesajGoster(`✨ MUHTEŞEM! ${parca.ad} artık ★${yeniSev.isilti} Yıldız Işıltısı ile parlıyor!`);
    } else if (yeniSev.plus === 7) {
      mesajGoster(`🌟 ${parca.ad} +7 oldu! Artık ✨ YILDIZ IŞILTISI basıp parlatabilirsin!`);
    } else {
      mesajGoster(`✨ ${parca.ad} +${yeniSev.plus} seviyesine parlatıldı!`);
    }

    bildir();
    modalCiz();
  }

  function modalCiz() {
    const el = modalOlustur();
    const veri = okuVeri();
    const bakiye = global.CocukYildiz ? global.CocukYildiz.bakiye() : 0;
    el.querySelector('#kostum-bakiye').textContent = `★ ${bakiye}`;

    // 1. Set filtre şeridi
    const setSerit = el.querySelector('#ko-set-serit');
    setSerit.innerHTML = '';
    SETLER.forEach((s) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ko-set-pill' + (seciliSet === s.id ? ' aktif' : '');
      btn.dataset.setId = s.id;
      btn.textContent = `${s.ikon} ${s.ad}`;
      btn.addEventListener('click', () => {
        seciliSet = s.id;
        if (global.CocukSes) global.CocukSes.tikla();
        modalCiz();
      });
      setSerit.appendChild(btn);
    });

    // 2. Halp Vitrin & Tam Set / Parlama Etiketleri
    if (global.CocukHalp) {
      el.querySelector('#kostum-halp-vitrin').innerHTML = global.CocukHalp.tamSvg('sevinc', veri);
      const pBilgi = global.CocukHalp.parlamaBilgisi();
      const auraEl = el.querySelector('#ko-aura-etiket');
      if (pBilgi.maxIsilti > 0) {
        auraEl.textContent = `✨ ★${pBilgi.maxIsilti} Yıldız Işıltısı! (${pBilgi.isiltiParca}/6 Parça)`;
      } else if (pBilgi.maxPlus > 0) {
        auraEl.textContent = `✨ En Yüksek Parlaklık: +${pBilgi.maxPlus}`;
      } else {
        auraEl.textContent = 'Kıyafetlerini +7 & ★5 Işıltı ile parlat!';
      }
    }

    const tamSet = tamSetKontrol(veri);
    const tamSetEl = el.querySelector('#ko-tam-set-rozet');
    if (tamSet) {
      tamSetEl.textContent = `🏆 6/6 Tam ${tamSet.ad} Seti!`;
      tamSetEl.classList.remove('gizli');
    } else {
      tamSetEl.classList.add('gizli');
    }

    const tamSetBtn = el.querySelector('#btn-ko-tamset');
    if (seciliSet !== 'tumu' && seciliSet !== 'klasik') {
      const sObj = SETLER.find((s) => s.id === seciliSet);
      tamSetBtn.textContent = `✨ ${sObj.ikon} ${sObj.ad} Setini Giy`;
      tamSetBtn.classList.remove('gizli');
    } else {
      tamSetBtn.classList.add('gizli');
    }

    // 3. Sol & Sağ 6 Yuva
    const solEl = el.querySelector('#ko-sol-yuvalar');
    const sagEl = el.querySelector('#ko-sag-yuvalar');
    solEl.innerHTML = '';
    sagEl.innerHTML = '';

    YUVALAR.forEach((y) => {
      const giyilenId = veri.giyilen[y.id];
      const parca = PARCALAR.find((p) => p.id === giyilenId) || PARCALAR.find((p) => p.yuva === y.id);
      const sev = seviyeAl(veri, giyilenId);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.yuva = y.id;
      let parlamaSinif = '';
      if (sev.isilti > 0) parlamaSinif = ` isilti-${sev.isilti}`;
      else if (sev.plus > 0) parlamaSinif = ` plus-${sev.plus}`;

      btn.className = 'ko-yuva' + (seciliYuva === y.id ? ' secili' : '') + parlamaSinif;
      btn.innerHTML = `
        <span class="ko-yuva-sev">${seviyeEtiketi(sev)}</span>
        <span class="ko-yuva-ikon" aria-hidden="true">${parca ? parca.ikon : y.ikon}</span>
        <span class="ko-yuva-ad">${y.ad}</span>
      `;
      btn.addEventListener('click', () => {
        seciliYuva = y.id;
        if (global.CocukSes) global.CocukSes.tikla();
        modalCiz();
      });
      (y.taraf === 'sol' ? solEl : sagEl).appendChild(btn);
    });

    // 4. Seçili Yuva Parlatma Örsü
    const aktifYuvaBilgi = YUVALAR.find((y) => y.id === seciliYuva) || YUVALAR[1];
    const aktifId = veri.giyilen[seciliYuva];
    const aktifParca = PARCALAR.find((p) => p.id === aktifId);
    const sev = seviyeAl(veri, aktifId);
    const orsEl = el.querySelector('#ko-ors');

    let btnMetin = '';
    let btnSinif = 'ko-yukselt-btn';
    let altBilgi = '';
    let devreDisi = false;

    if (String(aktifId).endsWith('_klasik')) {
      btnMetin = '👦 Normal Kıyafet (Parlatılmaz)';
      altBilgi = 'Bu Halp’in sade normal halidir. Parlatmak için aşağıdan bir kostüm seti giy!';
      devreDisi = true;
    } else if (sev.isilti >= 5) {
      btnMetin = '🌟 Maksimum ★5 Efsane Işıltı!';
      btnSinif += ' isilti-mod';
      altBilgi = 'Bu parça en parlak ★5 Yıldız Işıltısı seviyesinde!';
      devreDisi = true;
    } else if (sev.plus < 7) {
      const m = NORMAL_MALIYET[sev.plus + 1];
      btnMetin = `🔨 Parlat: +${sev.plus} → +${sev.plus + 1} (★ ${m})`;
      altBilgi = sev.plus === 6
        ? 'Bir adım sonra +7 olacak ve ✨ Yıldız Işıltısı açılacak!'
        : `Bastıkça kıyafetin kendi parlaklığı artar! (+7 sonrası ★1–★5 Yıldız Işıltısı)`;
    } else {
      const m = ISILTI_MALIYET[sev.isilti + 1];
      btnMetin = `✨ YILDIZ IŞILTISI BAS! → ★${sev.isilti + 1} (★ ${m})`;
      btnSinif += ' isilti-mod';
      altBilgi = 'Her Yıldız Işıltısı bastığında kıyafetin daha da güçlü parlar!';
    }

    const cikarBtnHtml = aktifId !== aktifYuvaBilgi.klasikId
      ? `<button type="button" id="btn-ko-cikar" class="ko-cikar-btn">↩️ Normal</button>`
      : '';

    orsEl.innerHTML = `
      <div class="ko-ors-ust">
        <span class="ko-ors-baslik">${aktifParca.ikon} ${aktifParca.ad} (${seviyeEtiketi(sev)})</span>
        <span class="ko-ors-alt">Parlaklık: %${parlamaYuzde(sev)}</span>
      </div>
      <div class="ko-parlama-bar"><div class="ko-parlama-dolgu" style="width:${Math.max(4, parlamaYuzde(sev))}%"></div></div>
      <div class="ko-ors-alt">${altBilgi}</div>
      <div class="ko-ors-aksiyonlar">
        <button type="button" id="btn-ko-yukselt" class="${btnSinif}" ${devreDisi ? 'disabled' : ''}>${btnMetin}</button>
        ${cikarBtnHtml}
      </div>
    `;

    const yukseltBtn = orsEl.querySelector('#btn-ko-yukselt');
    if (yukseltBtn && !devreDisi) {
      yukseltBtn.addEventListener('click', () => parcaYukselt(aktifId));
    }
    const cikarBtn = orsEl.querySelector('#btn-ko-cikar');
    if (cikarBtn) {
      cikarBtn.addEventListener('click', () => yuvayiNormaleAl(seciliYuva));
    }

    // 5. Seçili Yuva + Set Filtresi Eşya Listesi
    const setEtiket = seciliSet === 'tumu' ? '' : ` • ${(SETLER.find((s) => s.id === seciliSet) || {}).ad}`;
    el.querySelector('#ko-liste-baslik-yazi').textContent = `${aktifYuvaBilgi.ikon} ${aktifYuvaBilgi.ad} Seçenekleri${setEtiket}`;

    const izgara = el.querySelector('#kostum-izgara');
    izgara.innerHTML = '';

    const yuvaParcalari = PARCALAR.filter((p) => {
      if (seciliSet !== 'tumu') return p.setId === seciliSet;
      return p.yuva === seciliYuva;
    });

    yuvaParcalari.forEach((p) => {
      const acik = veri.aciklar.includes(p.id);
      const secili = veri.giyilen[p.yuva] === p.id;
      const pSev = seviyeAl(veri, p.id);
      const yuvaBilgi = YUVALAR.find((y) => y.id === p.yuva);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.parcaId = p.id;
      btn.className = 'kostum-oge' + (secili ? ' secili' : (acik ? ' acik' : ' kilitli'));
      const sevMetin = (pSev.plus > 0 || pSev.isilti > 0) ? ` ${seviyeEtiketi(pSev)}` : '';
      const altSatir = seciliSet !== 'tumu' ? yuvaBilgi.ad : `${p.set} Seti`;
      btn.innerHTML = `
        <span class="kostum-oge-ikon" aria-hidden="true">${p.ikon}</span>
        <span class="kostum-oge-ad">${p.ad}${sevMetin}</span>
        <span class="kostum-oge-set">${altSatir}</span>
        <span class="kostum-oge-durum">${secili ? '✓ Giydi' : (acik ? 'Giydir' : `★ ${p.fiyat}`)}</span>
      `;
      btn.addEventListener('click', () => {
        seciliYuva = p.yuva;
        parcaTikla(p);
      });
      izgara.appendChild(btn);
    });
  }

  function parcaTikla(p) {
    const veri = okuVeri();
    if (veri.aciklar.includes(p.id)) {
      if (veri.giyilen[p.yuva] === p.id && p.setId !== 'klasik') {
        yuvayiNormaleAl(p.yuva);
        return;
      }
      veri.giyilen[p.yuva] = p.id;
      yazVeri(veri);
      if (global.CocukSes) global.CocukSes.tikla();
      mesajGoster(`${p.ad} giyildi! Şimdi Parlat tuşuyla kıyafeti parlatabilirsin!`);
      bildir();
      modalCiz();
      return;
    }

    const bakiye = global.CocukYildiz ? global.CocukYildiz.bakiye() : 0;
    if (bakiye < p.fiyat) {
      if (global.CocukSes) global.CocukSes.uyari();
      mesajGoster(`${p.ad} için ${p.fiyat - bakiye} ★ daha kazanmalısın!`);
      return;
    }

    if (global.CocukYildiz) global.CocukYildiz.harca(p.fiyat);
    veri.aciklar.push(p.id);
    veri.giyilen[p.yuva] = p.id;
    yazVeri(veri);

    if (global.CocukKonfeti) global.CocukKonfeti.patlat(65);
    if (global.CocukSes) {
      global.CocukSes.kazandin();
      global.CocukSes.halpKonus('harika_1');
    }
    mesajGoster(`🎉 ${p.ad} açıldı ve giyildi! Artık +7 & ★5 Işıltı basabilirsin!`);
    bildir();
    modalCiz();
  }

  function ac() {
    modalOlustur();
    mesajGoster('');
    modalCiz();
    modalEl.classList.remove('gizli');
  }

  function kapat() {
    if (modalEl) modalEl.classList.add('gizli');
  }

  function bagla() {
    document.querySelectorAll('[data-kostum-btn]').forEach((btn) => {
      if (btn.dataset.kostumBagli) return;
      btn.dataset.kostumBagli = '1';
      btn.addEventListener('click', () => {
        if (global.CocukSes) global.CocukSes.tikla();
        ac();
      });
    });
    sayaclariGuncelle();
  }

  global.CocukKostum = {
    YUVALAR,
    SETLER,
    PARCALAR,
    KOSTUMLER: PARCALAR,
    aktif: () => (global.CocukHalp ? global.CocukHalp.aktifKostum() : 'klasik'),
    durum: okuVeri,
    normaleDondur,
    tamSetGiy,
    yenile: bildir,
    dinle(fn) { if (typeof fn === 'function') dinleyiciler.push(fn); },
    ac,
    kapat,
    bagla
  };

  document.addEventListener('DOMContentLoaded', bagla);
})(window);
