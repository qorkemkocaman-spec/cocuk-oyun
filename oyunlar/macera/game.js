/* ==========================================================================
   Halp — Halp'in Macerası (oyunlar/macera/game.js)
   60 Bölümlü, 3 Dünyalı Mario Tarzı Platform Macerası
   - Kahramanımız HALP: sarı-altın saçlı, geometrik montlu animasyonlu karakter
   - Dünya 1 (1–20): Yeşil Vadi (Borular, Soru Kutuları, Mantarcan, Yaylar)
   - Dünya 2 (21–40): Çöl Piramitleri (Hareketli Platformlar, Kum Böceği, Vaha)
   - Dünya 3 (41–60): Bulut Kalesi (Bulut Asansörler, Fırtına Puf, Gökkuşağı)
   - Ortak yıldız havuzu, 5 bölümde yeni dünya açma, Halp sesli rehber!
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'cocuk_oyun_macera_ilerleme_v1';
  const TOPLAM_BOLUM = 60;
  const DUNYA_ACMA_HEDEF = 5;

  let CW = 720;
  const CH = 420;
  const GROUND_Y = 344;
  const TILE = 40;

  /* Çocuk dostu, affedici Mario fiziği */
  const GRAVITY = 1340;
  const MAX_SPEED = 248;
  const ACCEL = 1650;
  const FRICTION = 1550;
  const JUMP_VY = -575;
  const SPRING_VY = -745;
  const STOMP_VY = -395;
  const COYOTE_TIME = 0.13;
  const JUMP_BUFFER = 0.13;

  const DUNYALAR = [
    {
      id: 'vadi',
      ad: 'Yeşil Vadi',
      kisaAd: 'Vadi',
      etiket: '🌿 Vadi',
      baslik: 'Yeşil Vadi • İlk Macera',
      alt: 'Bölüm 1–20 • Yeşil borular, altın soru kutuları ve zıplatan yaylar!',
      baslangic: 1,
      bitis: 20,
      sinif: 'dunya-vadi',
      gokyuzuUst: '#5CC8FF',
      gokyuzuAlt: '#D8F5FF',
      tepeUzak: '#8CD9A3',
      tepeYakin: '#59C17B',
      zeminUst: '#2DB964',
      zeminKenar: '#1C8E48',
      toprak: '#C68447',
      toprakKoyu: '#A56831',
      boruAna: '#24B35B',
      boruAcik: '#5CE08B',
      boruKoyu: '#147A3B',
      tuglaAna: '#D97B3E',
      tuglaKoyu: '#A65320',
      dusmanTip: 'mantar'
    },
    {
      id: 'col',
      ad: 'Çöl Piramitleri',
      kisaAd: 'Çöl',
      etiket: '🏜️ Çöl',
      baslik: 'Çöl Piramitleri • Hareketli Yollar',
      alt: 'Bölüm 21–40 • Hareketli platformlar, sıcak kum tepeleri ve sürpriz kutular!',
      baslangic: 21,
      bitis: 40,
      sinif: 'dunya-col',
      gokyuzuUst: '#FFAD5C',
      gokyuzuAlt: '#FFF0C4',
      tepeUzak: '#F2C078',
      tepeYakin: '#E5A550',
      zeminUst: '#F2B84B',
      zeminKenar: '#C98A22',
      toprak: '#D68F3C',
      toprakKoyu: '#B26F24',
      boruAna: '#D99126',
      boruAcik: '#FFC766',
      boruKoyu: '#9A6010',
      tuglaAna: '#D9944A',
      tuglaKoyu: '#A66728',
      dusmanTip: 'bocek'
    },
    {
      id: 'bulut',
      ad: 'Bulut Kalesi',
      kisaAd: 'Bulut',
      etiket: '☁️ Bulut',
      baslik: 'Bulut Kalesi • Gökyüzü Şampiyonu',
      alt: 'Bölüm 41–60 • Yüzen bulut adaları, gökkuşağı yolları ve büyük kale!',
      baslangic: 41,
      bitis: 60,
      sinif: 'dunya-bulut',
      gokyuzuUst: '#6B8CFF',
      gokyuzuAlt: '#E2E9FF',
      tepeUzak: '#C5D4FF',
      tepeYakin: '#A8BFFF',
      zeminUst: '#FFFFFF',
      zeminKenar: '#B8CAFF',
      toprak: '#D8E3FF',
      toprakKoyu: '#B5C7FA',
      boruAna: '#5A7BFF',
      boruAcik: '#9CB2FF',
      boruKoyu: '#3551C9',
      tuglaAna: '#8B74FF',
      tuglaKoyu: '#624CD4',
      dusmanTip: 'bulutcu'
    }
  ];

  const SAGA_NOKTALAR = [
    [180, 945], [262, 902], [295, 852], [235, 804], [126, 760],
    [76, 712], [116, 662], [220, 616], [292, 568], [265, 516],
    [164, 470], [80, 422], [96, 372], [198, 326], [290, 278],
    [270, 228], [170, 180], [88, 134], [136, 86], [236, 46]
  ];

  /* Deterministik PRNG (60 bölüm hep aynı, dengeli ve garantili geçilebilir!) */
  function prngOlustur(seed) {
    let s = (seed >>> 0) || 1;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  /* ========================================================================
     WEB AUDIO MARIO TARZI RETRO-SICAK SES EFEKTLERİ
     ======================================================================== */
  let sfxCtx = null;

  function sfxContextAl() {
    if (window.CocukSes && !window.CocukSes.acikMi()) return null;
    try {
      if (!sfxCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        sfxCtx = new AC();
      }
      if (sfxCtx.state === 'suspended') sfxCtx.resume().catch(() => {});
      return sfxCtx;
    } catch (_) {
      return null;
    }
  }

  function tonCal(frekBas, frekBit, sure, tip, ses, gecikme) {
    const ctx = sfxContextAl();
    if (!ctx) return;
    const t0 = ctx.currentTime + (gecikme || 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = tip || 'triangle';
    osc.frequency.setValueAtTime(frekBas, t0);
    if (frekBit && frekBit !== frekBas) {
      osc.frequency.exponentialRampToValueAtTime(frekBit, t0 + sure);
    }
    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.linearRampToValueAtTime(ses || 0.14, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + sure);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + sure + 0.02);
  }

  function sesZipla() {
    tonCal(260, 580, 0.15, 'triangle', 0.14, 0);
  }

  function sesYay() {
    tonCal(220, 740, 0.16, 'sine', 0.15, 0);
    tonCal(420, 960, 0.18, 'triangle', 0.12, 0.06);
  }

  function sesAltin() {
    tonCal(987.77, 987.77, 0.08, 'sine', 0.13, 0);
    tonCal(1318.51, 1318.51, 0.22, 'sine', 0.14, 0.065);
  }

  function sesKutu() {
    tonCal(320, 620, 0.09, 'square', 0.08, 0);
    tonCal(784, 1046.5, 0.18, 'triangle', 0.13, 0.06);
  }

  function sesEz() {
    tonCal(420, 150, 0.11, 'square', 0.08, 0);
    tonCal(520, 780, 0.12, 'triangle', 0.12, 0.05);
  }

  function sesKalkan() {
    const notalar = [523.25, 659.25, 783.99, 1046.5];
    notalar.forEach((f, i) => tonCal(f, f * 1.02, 0.16, 'sine', 0.12, i * 0.055));
  }

  function sesHasar() {
    tonCal(330, 180, 0.22, 'sawtooth', 0.08, 0);
  }

  function sesAraBayrak() {
    tonCal(587.33, 587.33, 0.1, 'triangle', 0.13, 0);
    tonCal(783.99, 783.99, 0.1, 'triangle', 0.13, 0.09);
    tonCal(1046.5, 1046.5, 0.24, 'triangle', 0.15, 0.18);
  }

  function sesBayrakZafer() {
    const melodi = [
      [523.25, 0.11, 0.00],
      [659.25, 0.11, 0.11],
      [783.99, 0.11, 0.22],
      [1046.5, 0.18, 0.33],
      [783.99, 0.11, 0.52],
      [1046.5, 0.42, 0.64]
    ];
    melodi.forEach(([f, s, g]) => tonCal(f, f, s, 'triangle', 0.16, g));
  }

  /* ========================================================================
     60 BÖLÜMLÜ SEVİYE ÜRETİCİSİ (GEÇİLEBİLİRLİK GARANTİLİ)
     ======================================================================== */
  function bolumDunyasi(bolumNo) {
    return DUNYALAR.find((d) => bolumNo >= d.baslangic && bolumNo <= d.bitis) || DUNYALAR[0];
  }

  function bolumUret(bolumNo) {
    const dunya = bolumDunyasi(bolumNo);
    const dIdx = DUNYALAR.indexOf(dunya); // 0, 1, 2
    const yerel = bolumNo - dunya.baslangic; // 0..19
    const rng = prngOlustur(bolumNo * 7919 + dIdx * 104729 + 31);

    const zeminler = [];
    const bloklar = []; // { x, y, w, h, tip: 'tugla'|'soru'|'boru', odul?, kullanildi?, ziplamaY }
    const hareketliler = []; // { x, y, w, h, basX, basY, dx, dy, hiz, faz }
    const yaylar = []; // { x, y, w, h, sikisma }
    const altinlar = []; // { x, y, r, alindi, faz }
    const dusmanlar = []; // { x, y, w, h, vx, minX, maxX, canli, ezilme, tip }

    /* 1. Güvenli başlangıç zemini */
    let curX = 0;
    const basW = 420;
    zeminler.push({ x: curX, y: GROUND_Y, w: basW, h: CH - GROUND_Y });

    /* Başlangıçta 3 neşeli karşılama yıldızı */
    for (let i = 0; i < 3; i++) {
      altinlar.push({ x: 312 + i * 36, y: GROUND_Y - 46, r: 12, alindi: false, faz: i * 0.6 });
    }
    curX += basW;

    /* Bölüm uzunluğu (segment sayısı): 4..7 arası, çocukları sıkmayan ritim */
    const segmentSayisi = 4 + Math.min(3, Math.floor(yerel / 5)) + (dIdx > 0 ? 1 : 0);
    let araBayrakX = null;

    for (let seg = 0; seg < segmentSayisi; seg++) {
      /* Orta noktaya Ara Bayrak (Checkpoint) ekle */
      if (bolumNo >= 8 && seg === Math.floor(segmentSayisi / 2) && !araBayrakX) {
        const cpW = 140;
        zeminler.push({ x: curX, y: GROUND_Y, w: cpW, h: CH - GROUND_Y });
        araBayrakX = curX + 64;
        curX += cpW;
      }

      /* Segment tipi seçimi (dünyaya göre zenginleşir) */
      const r = rng();
      let tip = 'soru_yol';
      if (seg === 0 && yerel < 3 && dIdx === 0) {
        tip = 'soru_yol';
      } else if (dIdx === 0) {
        if (r < 0.28) tip = 'soru_yol';
        else if (r < 0.54) tip = 'boru_parkur';
        else if (r < 0.78) tip = 'yay_bulut';
        else tip = 'cukur_kopru';
      } else if (dIdx === 1) {
        if (r < 0.25) tip = 'hareketli_yatay';
        else if (r < 0.48) tip = 'boru_parkur';
        else if (r < 0.72) tip = 'yay_bulut';
        else if (r < 0.88) tip = 'soru_yol';
        else tip = 'cukur_kopru';
      } else {
        if (r < 0.30) tip = 'hareketli_yatay';
        else if (r < 0.54) tip = 'hareketli_dikey';
        else if (r < 0.76) tip = 'yay_bulut';
        else tip = 'soru_yol';
      }

      if (tip === 'soru_yol') {
        const segW = 320;
        zeminler.push({ x: curX, y: GROUND_Y, w: segW, h: CH - GROUND_Y });

        /* Havada Mario tuğla + soru kutusu dizisi (alttan rahatça zıplanır: GROUND_Y - 104) */
        const blokY = GROUND_Y - 104;
        const bx = curX + 68;
        bloklar.push({ x: bx, y: blokY, w: TILE, h: TILE, tip: 'tugla', ziplamaY: 0 });
        bloklar.push({
          x: bx + TILE, y: blokY, w: TILE, h: TILE, tip: 'soru',
          odul: seg === 0 ? 'mantar' : (seg === 1 ? (bolumNo % 2 === 0 ? 'hiz' : 'kalkan') : 'altin'),
          kullanildi: false, ziplamaY: 0
        });
        bloklar.push({ x: bx + TILE * 2, y: blokY, w: TILE, h: TILE, tip: 'tugla', ziplamaY: 0 });
        bloklar.push({
          x: bx + TILE * 3, y: blokY, w: TILE, h: TILE, tip: 'soru',
          odul: seg === 2 ? 'hiz' : 'altin', kullanildi: false, ziplamaY: 0
        });

        /* Blokların üstünde bonus yıldızlar */
        for (let k = 0; k < 3; k++) {
          altinlar.push({ x: bx + 28 + k * 42, y: blokY - 36, r: 12, alindi: false, faz: k * 0.5 });
        }

        /* Sevimli yürüyen düşman (geniş alanda devriye) */
        if (bolumNo >= 2 || seg > 0) {
          const hiz = 52 + dIdx * 14 + Math.min(22, yerel);
          dusmanlar.push({
            x: curX + 210, y: GROUND_Y - 32, w: 34, h: 32,
            vx: -hiz, minX: curX + 20, maxX: curX + segW - 20,
            canli: true, ezilme: 0, tip: dunya.dusmanTip
          });
        }
        curX += segW;
      } else if (tip === 'boru_parkur') {
        const segW = 340;
        zeminler.push({ x: curX, y: GROUND_Y, w: segW, h: CH - GROUND_Y });

        const boru1H = 54;
        const boru2H = 74;
        const p1x = curX + 66;
        const p2x = curX + 228;
        bloklar.push({ x: p1x, y: GROUND_Y - boru1H, w: 54, h: boru1H, tip: 'boru', ziplamaY: 0 });
        bloklar.push({ x: p2x, y: GROUND_Y - boru2H, w: 54, h: boru2H, tip: 'boru', ziplamaY: 0 });

        /* Boruların arasında altın yıldız yayı + 1 sevimli düşman */
        altinlar.push({ x: p1x + 27, y: GROUND_Y - boru1H - 36, r: 12, alindi: false, faz: 0.2 });
        altinlar.push({ x: p1x + 106, y: GROUND_Y - 92, r: 12, alindi: false, faz: 0.8 });
        altinlar.push({ x: p2x + 27, y: GROUND_Y - boru2H - 36, r: 12, alindi: false, faz: 1.4 });

        const hiz = 48 + dIdx * 12 + Math.min(18, yerel);
        dusmanlar.push({
          x: p1x + 92, y: GROUND_Y - 32, w: 34, h: 32,
          vx: hiz, minX: p1x + 56, maxX: p2x - 4,
          canli: true, ezilme: 0, tip: dunya.dusmanTip
        });
        curX += segW;
      } else if (tip === 'yay_bulut') {
        const segW = 340;
        zeminler.push({ x: curX, y: GROUND_Y, w: segW, h: CH - GROUND_Y });

        /* Zıplatan yay + yukarıda ödüllü platform */
        const yayX = curX + 52;
        yaylar.push({ x: yayX, y: GROUND_Y - 22, w: 42, h: 22, sikisma: 0 });

        const yuksekY = GROUND_Y - 156;
        for (let k = 0; k < 4; k++) {
          bloklar.push({
            x: curX + 124 + k * TILE, y: yuksekY, w: TILE, h: 28,
            tip: k === 2 ? 'soru' : 'tugla',
            odul: k === 2 ? 'altin' : undefined,
            kullanildi: false, ziplamaY: 0
          });
          altinlar.push({ x: curX + 144 + k * TILE, y: yuksekY - 34, r: 12, alindi: false, faz: k * 0.4 });
        }

        /* Altta isteğe bağlı düşman */
        const hiz = 54 + dIdx * 12;
        dusmanlar.push({
          x: curX + 220, y: GROUND_Y - 32, w: 34, h: 32,
          vx: -hiz, minX: curX + 110, maxX: curX + segW - 24,
          canli: true, ezilme: 0, tip: dunya.dusmanTip
        });
        curX += segW;
      } else if (tip === 'cukur_kopru') {
        /* Çok affedici çukur + gökyüzü yıldız yayı */
        const solW = 110;
        const boslukW = 76 + Math.min(34, dIdx * 14 + Math.floor(yerel / 2) * 2); // 76..110px (Halp 205px zıplar!)
        const sagW = 150;

        zeminler.push({ x: curX, y: GROUND_Y, w: solW, h: CH - GROUND_Y });

        /* Boşluk üstünde kılavuz yıldız yayı */
        const ortaX = curX + solW + boslukW / 2;
        altinlar.push({ x: ortaX - 28, y: GROUND_Y - 76, r: 12, alindi: false, faz: 0.1 });
        altinlar.push({ x: ortaX, y: GROUND_Y - 96, r: 12, alindi: false, faz: 0.6 });
        altinlar.push({ x: ortaX + 28, y: GROUND_Y - 76, r: 12, alindi: false, faz: 1.1 });

        curX += solW + boslukW;
        zeminler.push({ x: curX, y: GROUND_Y, w: sagW, h: CH - GROUND_Y });

        /* İniş sonrası sürpriz soru kutusu */
        bloklar.push({
          x: curX + 54, y: GROUND_Y - 104, w: TILE, h: TILE,
          tip: 'soru', odul: 'kalp', kullanildi: false, ziplamaY: 0
        });
        curX += sagW;
      } else if (tip === 'hareketli_yatay') {
        /* Yatay hareketli platform ile neşeli geçiş */
        const solW = 100;
        const boslukW = 210;
        const sagW = 140;

        zeminler.push({ x: curX, y: GROUND_Y, w: solW, h: CH - GROUND_Y });
        const platW = 92;
        hareketliler.push({
          x: curX + solW + 18,
          y: GROUND_Y - 26,
          w: platW,
          h: 22,
          basX: curX + solW + 58,
          basY: GROUND_Y - 26,
          dx: 46,
          dy: 0,
          hiz: 1.45 + Math.min(0.6, yerel * 0.025),
          faz: seg * 1.1
        });
        altinlar.push({ x: curX + solW + boslukW / 2 - 26, y: GROUND_Y - 82, r: 12, alindi: false, faz: 0.3 });
        altinlar.push({ x: curX + solW + boslukW / 2 + 26, y: GROUND_Y - 82, r: 12, alindi: false, faz: 0.9 });

        curX += solW + boslukW;
        zeminler.push({ x: curX, y: GROUND_Y, w: sagW, h: CH - GROUND_Y });
        curX += sagW;
      } else if (tip === 'hareketli_dikey') {
        /* Bulut asansörü + üst ada */
        const solW = 110;
        const ortaBosluk = 110;
        const adaW = 160;

        zeminler.push({ x: curX, y: GROUND_Y, w: solW, h: CH - GROUND_Y });
        hareketliler.push({
          x: curX + solW + 12,
          y: GROUND_Y - 56,
          w: 86,
          h: 22,
          basX: curX + solW + 12,
          basY: GROUND_Y - 64,
          dx: 0,
          dy: 44,
          hiz: 1.5,
          faz: seg * 0.8
        });

        curX += solW + ortaBosluk;
        zeminler.push({ x: curX, y: GROUND_Y, w: adaW, h: CH - GROUND_Y });

        /* Üstteki bulut platform + soru kutusu */
        const ustY = GROUND_Y - 122;
        bloklar.push({ x: curX + 20, y: ustY, w: TILE, h: 28, tip: 'tugla', ziplamaY: 0 });
        bloklar.push({ x: curX + 60, y: ustY, w: TILE, h: 28, tip: 'soru', odul: 'kalkan', kullanildi: false, ziplamaY: 0 });
        bloklar.push({ x: curX + 100, y: ustY, w: TILE, h: 28, tip: 'tugla', ziplamaY: 0 });
        altinlar.push({ x: curX + 40, y: ustY - 34, r: 12, alindi: false, faz: 0.2 });
        altinlar.push({ x: curX + 80, y: ustY - 34, r: 12, alindi: false, faz: 0.7 });
        altinlar.push({ x: curX + 120, y: ustY - 34, r: 12, alindi: false, faz: 1.2 });

        curX += adaW;
      }
    }

    /* 1.5 Bölüm Sonu Boss Arenası (Her Dünyanın Finali: Bölüm 20, 40, 60) */
    let boss = null;
    if (bolumNo === 20 || bolumNo === 40 || bolumNo === 60) {
      const arenaW = 430;
      zeminler.push({ x: curX, y: GROUND_Y, w: arenaW, h: CH - GROUND_Y });
      /* Boss'un kafasına rahatça zıplamak için 2 yardımcı yay */
      yaylar.push({ x: curX + 36, y: GROUND_Y - 22, w: 42, h: 22, sikisma: 0 });
      yaylar.push({ x: curX + arenaW - 86, y: GROUND_Y - 22, w: 42, h: 22, sikisma: 0 });

      const bossAd = bolumNo === 20
        ? 'Dev Mantar Kralı'
        : (bolumNo === 40 ? 'Altın Kum Kralı' : 'Fırtına Kralı');
      boss = {
        ad: bossAd,
        tip: dunya.dusmanTip,
        x: curX + 220,
        y: GROUND_Y - 64,
        w: 66,
        h: 64,
        vx: -82 - dIdx * 16,
        vy: 0,
        minX: curX + 86,
        maxX: curX + arenaW - 96,
        bariyerX: curX + arenaW - 14,
        can: 3,
        maksCan: 3,
        canli: true,
        hasarFlaş: 0,
        ziplaSayac: 1.8
      };
      curX += arenaW;
    }

    /* 2. Bitiş Alanı: Mario Tarzı Küçük Merdiven + Yıldızlı Bayrak Direği + Halp Kalesi */
    const bitisW = 400;
    zeminler.push({ x: curX, y: GROUND_Y, w: bitisW, h: CH - GROUND_Y });

    /* 3 basamaklı sevimli merdiven (her basamak 32px -> çok kolay tırmanılır) */
    const merdX = curX + 36;
    for (let b = 0; b < 3; b++) {
      const h = (b + 1) * 30;
      bloklar.push({ x: merdX + b * 36, y: GROUND_Y - h, w: 36, h: h, tip: 'tugla', ziplamaY: 0 });
    }
    altinlar.push({ x: merdX + 132, y: GROUND_Y - 126, r: 13, alindi: false, faz: 0 });

    const bayrakX = curX + 216;
    const kaleX = curX + 292;
    const toplamGenislik = curX + bitisW;

    return {
      bolumNo,
      dunya,
      toplamGenislik,
      zeminler,
      bloklar,
      hareketliler,
      yaylar,
      altinlar,
      dusmanlar,
      gucler: [],
      boss,
      araBayrakX,
      araBayrakAlindi: false,
      bayrakX,
      bayrakY: GROUND_Y - 210,
      bayrakH: 210,
      bayrakInis: 0,
      kaleX
    };
  }

  /* ========================================================================
     DURUM VE DOM
     ======================================================================== */
  const dom = {
    ekranHarita: document.getElementById('ekran-harita'),
    ekranOyun: document.getElementById('ekran-oyun'),
    btnSes: document.getElementById('btn-ses'),
    btnSesOyun: document.getElementById('btn-ses-oyun'),
    btnTamEkran: document.getElementById('btn-tam-ekran'),
    haritaSelam: document.getElementById('harita-selam'),
    isimInput: document.getElementById('mac-isim-input'),
    dunyaSecici: document.getElementById('dunya-secici'),
    btnSiradaki: document.getElementById('btn-siradaki-bolum'),
    siradakiYazi: document.getElementById('siradaki-bolum-yazi'),
    haritaSahne: document.getElementById('harita-sahne'),
    haritaBaslik: document.getElementById('harita-dunya-baslik'),
    haritaAlt: document.getElementById('harita-dunya-alt'),
    haritaYildiz: document.getElementById('harita-dunya-yildiz'),
    haritaUyari: document.getElementById('harita-uyari'),
    sagaKaydir: document.getElementById('saga-yol-kaydir'),
    sagaSvg: document.getElementById('saga-yol-svg'),
    sagaDugumler: document.getElementById('saga-dugumler'),

    btnHaritayaDon: document.getElementById('btn-haritaya-don'),
    bolumRozet: document.getElementById('oyun-bolum-rozet'),
    sureMetin: document.getElementById('sure-metin'),
    canliYildizlar: document.getElementById('canli-yildizlar'),
    balon: document.getElementById('geri-bildirim-balon'),
    balonMaskot: document.getElementById('balon-maskot'),
    balonMetin: document.getElementById('geri-bildirim-metin'),
    hudKalpler: document.getElementById('hud-kalpler'),
    hudYolDolgu: document.getElementById('hud-yol-dolgu'),
    hudAltinMetin: document.getElementById('hud-altin-metin'),
    hudKalkan: document.getElementById('hud-kalkan'),
    canvas: document.getElementById('oyun-canvas'),
    btnSol: document.getElementById('btn-sol'),
    btnSag: document.getElementById('btn-sag'),
    btnZipla: document.getElementById('btn-zipla'),
    btnKalkan: document.getElementById('btn-kalkan'),
    btnYeniOyun: document.getElementById('btn-yeni-oyun'),
    btnYatayTamEkran: document.getElementById('btn-yatay-tam-ekran'),
    btnYatayHarita: document.getElementById('btn-yatay-harita'),
    btnYatayKalkan: document.getElementById('btn-yatay-kalkan'),
    btnYataySes: document.getElementById('btn-yatay-ses'),
    btnYatayCikis: document.getElementById('btn-yatay-cikis'),
    yatayBolum: document.getElementById('yatay-bolum'),
    yatayKalpler: document.getElementById('yatay-kalpler'),
    yatayAltin: document.getElementById('yatay-altin'),

    zaferKatman: document.getElementById('zafer-katman'),
    zaferYildizlar: document.getElementById('zafer-yildizlar'),
    zaferBaslik: document.getElementById('zafer-baslik'),
    zaferSureOzet: document.getElementById('zafer-sure-ozet'),
    zaferAlt: document.getElementById('zafer-alt'),
    zaferHalpAvatar: document.getElementById('zafer-halp-avatar'),
    zaferBilgiMetin: document.getElementById('zafer-bilgi-metin'),
    btnZaferDinle: document.getElementById('btn-zafer-bilgi-dinle'),
    btnZaferSonraki: document.getElementById('btn-zafer-sonraki'),
    btnZaferTekrar: document.getElementById('btn-zafer-tekrar'),
    btnZaferHarita: document.getElementById('btn-zafer-harita'),
    quizKatman: document.getElementById('mac-quiz-katman'),
    quizKategori: document.getElementById('mac-quiz-kategori'),
    quizOdul: document.getElementById('mac-quiz-odul'),
    quizGorsel: document.getElementById('mac-quiz-gorsel'),
    quizSoru: document.getElementById('mac-quiz-soru'),
    quizSecenekler: document.getElementById('mac-quiz-secenekler'),
    quizGeri: document.getElementById('mac-quiz-geri'),
    btnQuizDinle: document.getElementById('btn-mac-quiz-dinle')
  };

  const ctx = dom.canvas.getContext('2d');

  let ilerleme = ilerlemeYukle();
  let seciliDunyaId = 'vadi';
  let seviye = null;
  let aktifBolumNo = 1;
  let oyunCalisiyor = false;
  let zaferAnimasyon = false;
  let zaferSure = 0;
  let rafId = null;
  let sonZaman = 0;
  let gecenSaniye = 0;
  let sureTimer = null;
  let sonBilgi = null;
  let sonZaferKlip = null;
  let toplamAltin = 0;
  let alinanAltin = 0;
  let kameraX = 0;
  let dunyaZaman = 0;
  let quizAcik = false;
  let bolumQuizSayisi = 0;
  let bolumDogruQuiz = 0;
  let quizSayac = 0;

  /* Halp Karakter Durumu */
  const halp = {
    x: 64,
    y: GROUND_Y - 38,
    w: 28,
    h: 38,
    vx: 0,
    vy: 0,
    yon: 1,
    yerde: false,
    coyote: 0,
    jumpBuf: 0,
    kalp: 3,
    kalkan: false,
    buyuk: false,
    hizSure: 0,
    dokunulmaz: 0,
    kosuFaz: 0,
    sonGuvenliX: 64,
    sonGuvenliY: GROUND_Y - 38,
    ifade: 'mutlu',
    ifadeSure: 0
  };

  /* Görsel Parçacıklar ve Uçan Metinler */
  let parcaciklar = [];
  let ucanYazilar = [];

  /* Girdi Durumu (Çoklu dokunma + Klavye) */
  const girdi = {
    sol: false,
    sag: false,
    zipla: false,
    klavyeSol: false,
    klavyeSag: false,
    klavyeZipla: false,
    dokunSol: false,
    dokunSag: false,
    dokunZipla: false
  };

  function oyuncuAd() {
    const ad = window.CocukOyuncu ? window.CocukOyuncu.isim() : '';
    return (ad && ad.trim()) ? ad.trim() : 'Kahraman';
  }

  /* ========================================================================
     İLERLEME YÖNETİMİ (5 BÖLÜMDE SONRAKİ DÜNYA AÇMA KURALI)
     ======================================================================== */
  function ilerlemeYukle() {
    try {
      const ham = localStorage.getItem(STORAGE_KEY);
      if (ham) {
        const parsed = JSON.parse(ham);
        if (parsed && typeof parsed === 'object' && parsed.yildizlar) return parsed;
      }
    } catch (_) {}
    return { yildizlar: {} };
  }

  function ilerlemeKaydet() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ilerleme));
    } catch (_) {}
  }

  function bolumYildiz(no) {
    return Number(ilerleme.yildizlar[String(no)] || 0);
  }

  function dunyaTamamSayisi(dunya) {
    let s = 0;
    for (let i = dunya.baslangic; i <= dunya.bitis; i++) {
      if (bolumYildiz(i) > 0) s++;
    }
    return s;
  }

  function dunyaAcikMi(dunya) {
    const idx = DUNYALAR.indexOf(dunya);
    if (idx <= 0) return true;
    return dunyaTamamSayisi(DUNYALAR[idx - 1]) >= DUNYA_ACMA_HEDEF;
  }

  function bolumAcikMi(no) {
    const d = bolumDunyasi(no);
    if (!dunyaAcikMi(d)) return false;
    if (no === d.baslangic) return true;
    return bolumYildiz(no - 1) > 0;
  }

  function siradakiBolumBul(dunya) {
    for (let i = dunya.baslangic; i <= dunya.bitis; i++) {
      if (bolumYildiz(i) === 0 && bolumAcikMi(i)) return i;
    }
    return dunya.bitis;
  }

  function dunyaYildizToplam(dunya) {
    let t = 0;
    for (let i = dunya.baslangic; i <= dunya.bitis; i++) t += bolumYildiz(i);
    return t;
  }

  /* ========================================================================
     YARDIMCI GÖRSEL SVG'LER VE UI GÜNCELLEME
     ======================================================================== */
  function yildizSvg(dolu) {
    return `<svg viewBox="0 0 24 24" fill="none" class="${dolu ? '' : 'sonuk'}" aria-hidden="true">
      <path d="M12 2.5L14.9 8.6L21.6 9.5L16.7 14.2L17.9 20.9L12 17.7L6.1 20.9L7.3 14.2L2.4 9.5L9.1 8.6L12 2.5Z" fill="#FFC933" stroke="#D69B00" stroke-width="1.6" stroke-linejoin="round"/>
    </svg>`;
  }

  function sesIkonSvg(acik) {
    return acik
      ? `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M6 12.5H11.5L18.5 7V25L11.5 19.5H6V12.5Z" fill="#2EC4B6" stroke="#2B3044" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M22.5 11.5C24.5 13.5 24.5 18.5 22.5 20.5" stroke="#2B3044" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M25.8 8.5C29.2 12.2 29.2 19.8 25.8 23.5" stroke="#2B3044" stroke-width="2.5" stroke-linecap="round"/>
        </svg>`
      : `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M6 12.5H11.5L18.5 7V25L11.5 19.5H6V12.5Z" fill="#CBD2E0" stroke="#2B3044" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M22 12L28 20M28 12L22 20" stroke="#E63946" stroke-width="2.6" stroke-linecap="round"/>
        </svg>`;
  }

  function sesButonGuncelle() {
    const acik = window.CocukSes ? window.CocukSes.acikMi() : true;
    const html = sesIkonSvg(acik);
    if (dom.btnSes) dom.btnSes.innerHTML = html;
    if (dom.btnSesOyun) dom.btnSesOyun.innerHTML = html;
    if (dom.btnYataySes) dom.btnYataySes.innerHTML = html;
  }

  function balonGuncelle(metin, tip, ifade) {
    dom.balonMetin.textContent = metin;
    dom.balon.classList.remove('basari', 'uyari');
    if (tip === 'basari') dom.balon.classList.add('basari');
    else if (tip === 'uyari') dom.balon.classList.add('uyari');
    if (window.CocukHalp) {
      dom.balonMaskot.innerHTML = window.CocukHalp.yuzSvg(ifade || (tip === 'basari' ? 'sevinc' : 'mutlu'));
    }
  }

  function sureBicimle(sn) {
    const dk = Math.floor(sn / 60);
    const k = sn % 60;
    return `${String(dk).padStart(2, '0')}:${String(k).padStart(2, '0')}`;
  }

  function canliYildizHesapla() {
    if (halp.kalp >= 3 && alinanAltin >= Math.max(1, Math.floor(toplamAltin * 0.5))) return 3;
    if (halp.kalp >= 2 || alinanAltin >= Math.max(1, Math.floor(toplamAltin * 0.35))) return 2;
    return 1;
  }

  function hudGuncelle() {
    let kalpMetin = '';
    for (let i = 0; i < 3; i++) kalpMetin += i < halp.kalp ? '❤️' : '🤍';
    dom.hudKalpler.textContent = kalpMetin;
    dom.hudAltinMetin.textContent = `${alinanAltin}/${toplamAltin}`;
    dom.hudKalkan.classList.toggle('gizli', !halp.kalkan);

    if (dom.yatayBolum) dom.yatayBolum.textContent = `B${aktifBolumNo}`;
    if (dom.yatayKalpler) dom.yatayKalpler.textContent = kalpMetin;
    if (dom.yatayAltin) dom.yatayAltin.textContent = `⭐ ${alinanAltin}/${toplamAltin}${halp.kalkan ? ' 🛡️' : ''}`;

    if (seviye) {
      const oran = Math.max(0, Math.min(100, Math.round((halp.x / Math.max(1, seviye.bayrakX)) * 100)));
      dom.hudYolDolgu.style.width = `${oran}%`;
    }

    const y = canliYildizHesapla();
    dom.canliYildizlar.innerHTML = yildizSvg(y >= 1) + yildizSvg(y >= 2) + yildizSvg(y >= 3);
  }

  /* ========================================================================
     HARİTA EKRANI
     ======================================================================== */
  function haritaCiz() {
    const ad = oyuncuAd();
    dom.haritaSelam.textContent = `Hoş geldin, ${ad}!`;

    /* Dünya seçici butonları */
    dom.dunyaSecici.innerHTML = '';
    DUNYALAR.forEach((d, idx) => {
      const acik = dunyaAcikMi(d);
      const yTop = dunyaYildizToplam(d);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dunya-btn' + (d.id === seciliDunyaId ? ' secili' : '') + (acik ? '' : ' kilitli-dunya');
      btn.dataset.dunya = d.id;

      let altBilgi = `★ ${yTop}/60`;
      if (!acik) {
        const oncekiTamam = dunyaTamamSayisi(DUNYALAR[idx - 1]);
        altBilgi = `🔒 ${oncekiTamam}/${DUNYA_ACMA_HEDEF}`;
      }

      btn.innerHTML = `
        <span class="dunya-btn-boyut">${d.etiket}</span>
        <span class="dunya-btn-ad">${d.ad}</span>
        <span class="dunya-btn-yildiz">${altBilgi}</span>
      `;
      btn.addEventListener('click', () => {
        if (!acik) {
          const onceki = DUNYALAR[idx - 1];
          const kalan = Math.max(1, DUNYA_ACMA_HEDEF - dunyaTamamSayisi(onceki));
          dom.haritaUyari.textContent = `🔒 ${d.ad} dünyasını açmak için ${onceki.ad} dünyasından ${kalan} bölüm daha tamamla!`;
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
    dom.haritaYildiz.textContent = `★ ${dunyaYildizToplam(dunya)} / 60`;

    const siradaki = siradakiBolumBul(dunya);
    dom.siradakiYazi.textContent = `Bölüm ${siradaki} Oyna`;

    /* Saga yolu SVG */
    let yolD = '';
    SAGA_NOKTALAR.forEach(([px, py], i) => {
      yolD += (i === 0 ? `M ${px} ${py}` : ` L ${px} ${py}`);
    });
    dom.sagaSvg.innerHTML = `
      <path d="${yolD}" fill="none" stroke="rgba(255,255,255,0.8)" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${yolD}" fill="none" stroke="#F4A261" stroke-width="7" stroke-dasharray="10 12" stroke-linecap="round" stroke-linejoin="round"/>
    `;

    /* 20 düğüm */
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

      let sinif = 'saga-dugum ';
      if (y > 0) sinif += 'tamam';
      else if (acik && bNo === siradaki) sinif += 'siradaki';
      else if (acik) sinif += 'tamam';
      else sinif += 'kilitli';
      btn.className = sinif;
      btn.setAttribute('aria-label', `Bölüm ${bNo}${acik ? '' : ' kilitli'}`);

      if (acik) {
        const yildizMetin = y > 0 ? '★'.repeat(y) + '☆'.repeat(3 - y) : '☆☆☆';
        const rozet = bNo === siradaki ? '<span class="dugum-rozet">Şimdi!</span>' : '';
        btn.innerHTML = `${rozet}<span class="dugum-no">${bNo}</span><span class="dugum-yildiz">${yildizMetin}</span>`;
        btn.addEventListener('click', () => bolumBaslat(bNo));
      } else {
        btn.innerHTML = `
          <span class="dugum-no">${bNo}</span>
          <svg class="dugum-kilit" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="5" y="10" width="14" height="10" rx="3" fill="#B8BFC9" stroke="#6E768A" stroke-width="2"/>
            <path d="M8 10V7.5C8 5.5 9.8 4 12 4C14.2 4 16 5.5 16 7.5V10" stroke="#6E768A" stroke-width="2" stroke-linecap="round"/>
          </svg>
        `;
        btn.addEventListener('click', () => {
          dom.haritaUyari.textContent = `🔒 Bölüm ${bNo} için önce Bölüm ${bNo - 1}'i tamamla!`;
          dom.haritaUyari.classList.remove('gizli');
          if (window.CocukSes) window.CocukSes.halpKonus('kilitli');
        });
      }
      dom.sagaDugumler.appendChild(btn);
    }

    /* Sıradaki düğüme yumuşak kaydır */
    setTimeout(() => {
      const aktifEl = dom.sagaDugumler.querySelector('.saga-dugum.siradaki');
      if (aktifEl && dom.sagaKaydir) {
        const hedefTop = aktifEl.offsetTop - dom.sagaKaydir.clientHeight / 2;
        dom.sagaKaydir.scrollTop = Math.max(0, hedefTop);
      }
    }, 30);
  }

  /* ========================================================================
     OYUN BAŞLATMA VE FİZİK MOTORU
     ======================================================================== */
  function girisSifirla() {
    girdi.sol = girdi.sag = girdi.zipla = false;
    girdi.klavyeSol = girdi.klavyeSag = girdi.klavyeZipla = false;
    girdi.dokunSol = girdi.dokunSag = girdi.dokunZipla = false;
    dom.btnSol.classList.remove('basili');
    dom.btnSag.classList.remove('basili');
    dom.btnZipla.classList.remove('basili');
  }

  function bolumBaslat(no) {
    aktifBolumNo = Math.max(1, Math.min(TOPLAM_BOLUM, no));
    seviye = bolumUret(aktifBolumNo);
    toplamAltin = seviye.altinlar.length;
    alinanAltin = 0;
    kameraX = 0;
    dunyaZaman = 0;
    parcaciklar = [];
    ucanYazilar = [];
    zaferAnimasyon = false;
    zaferSure = 0;
    quizAcik = false;
    bolumQuizSayisi = 0;
    bolumDogruQuiz = 0;

    halp.x = 252;
    halp.y = GROUND_Y - halp.h;
    halp.vx = 0;
    halp.vy = 0;
    halp.yon = 1;
    halp.yerde = true;
    halp.coyote = COYOTE_TIME;
    halp.jumpBuf = 0;
    halp.kalp = 3;
    halp.kalkan = false;
    halp.buyuk = false;
    halp.hizSure = 0;
    halp.dokunulmaz = 0;
    halp.kosuFaz = 0;
    halp.sonGuvenliX = 252;
    halp.sonGuvenliY = GROUND_Y - halp.h;
    halp.ifade = 'mutlu';
    halp.ifadeSure = 0;

    girisSifirla();

    document.body.classList.add('oyun-aktif');
    dom.ekranHarita.classList.add('gizli');
    dom.ekranOyun.classList.remove('gizli');
    dom.zaferKatman.classList.add('gizli');
    if (dom.quizKatman) dom.quizKatman.classList.add('gizli');
    dom.bolumRozet.textContent = seviye.boss ? `Bölüm ${aktifBolumNo} 👑` : `Bölüm ${aktifBolumNo}`;

    const girisYazi = seviye.boss
      ? `👑 Final Bölümü ${oyuncuAd()}! Sonda ${seviye.boss.ad} bekliyor — kafasına 3 kez zıpla!`
      : `Bölüm ${aktifBolumNo} başlıyor ${oyuncuAd()}! Altın ? bilgi kutularına vur, soruyu bil ve güç kazan!`;
    balonGuncelle(girisYazi, 'normal', 'mutlu');
    if (window.CocukSes) window.CocukSes.halpKonus('basla');

    gecenSaniye = 0;
    dom.sureMetin.textContent = '00:00';
    if (sureTimer) clearInterval(sureTimer);
    sureTimer = setInterval(() => {
      if (oyunCalisiyor && !zaferAnimasyon && !quizAcik) {
        gecenSaniye++;
        dom.sureMetin.textContent = sureBicimle(gecenSaniye);
      }
    }, 1000);

    canvasBoyutGuncelle(true);
    hudGuncelle();
    oyunCalisiyor = true;
    sonZaman = performance.now();
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(oyunDongusu);
  }

  function haritayaDon() {
    oyunCalisiyor = false;
    if (rafId) cancelAnimationFrame(rafId);
    if (sureTimer) clearInterval(sureTimer);
    girisSifirla();
    document.body.classList.remove('oyun-aktif');
    dom.zaferKatman.classList.add('gizli');
    dom.ekranOyun.classList.add('gizli');
    dom.ekranHarita.classList.remove('gizli');
    seciliDunyaId = bolumDunyasi(aktifBolumNo).id;
    haritaCiz();
  }

  function parcacikSac(x, y, renk, adet) {
    for (let i = 0; i < (adet || 10); i++) {
      const aci = (Math.PI * 2 * i) / (adet || 10) + Math.random() * 0.4;
      const hiz = 70 + Math.random() * 140;
      parcaciklar.push({
        x, y,
        vx: Math.cos(aci) * hiz,
        vy: Math.sin(aci) * hiz - 60,
        r: 3 + Math.random() * 4,
        renk,
        omur: 0.45 + Math.random() * 0.35,
        maksOmur: 0.8
      });
    }
  }

  function yaziUcur(x, y, metin, renk) {
    ucanYazilar.push({ x, y, metin, renk: renk || '#FFC933', omur: 0.9, maksOmur: 0.9 });
  }

  function aabbCakisir(ax, ay, aw, ah, bx, by, bw, bh) {
    return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
  }

  function katiNesneleriAl() {
    const liste = [];
    for (let i = 0; i < seviye.zeminler.length; i++) liste.push(seviye.zeminler[i]);
    for (let i = 0; i < seviye.bloklar.length; i++) liste.push(seviye.bloklar[i]);
    for (let i = 0; i < seviye.hareketliler.length; i++) liste.push(seviye.hareketliler[i]);
    return liste;
  }

  /* ========================================================================
     EĞLENİRKEN ÖĞRETEN SESLİ + GÖRSEL SİHİRLİ ? BİLGİ KUTULARI (4–8 YAŞ)
     Okuma yazma bilmeyen çocuklar için Halp her soruyu sesli okur ve
     tüm seçenekler büyük resimli/simgeli kartlarla sunulur!
     ======================================================================== */
  const SABIT_SORULAR_W1 = [
    { kat: '🔤 Harf Kutusu', klip: 'mq_elma_harf', gorsel: '🍎', soru: '“Elma” hangi harfle başlar?', sec: [{ ik: 'E', t: '' }, { ik: 'M', t: '' }, { ik: 'A', t: '' }], dogru: 0 },
    { kat: '🔤 Harf Kutusu', klip: 'mq_kedi_harf', gorsel: '🐱', soru: '“Kedi” hangi harfle başlar?', sec: [{ ik: 'T', t: '' }, { ik: 'K', t: '' }, { ik: 'D', t: '' }], dogru: 1 },
    { kat: '🔺 Şekil Kutusu', klip: 'mq_ucgen', gorsel: '🔺', soru: 'Üçgenin kaç kenarı vardır?', sec: [{ ik: '3', t: '●●●' }, { ik: '4', t: '●●●●' }, { ik: '5', t: '●●●●●' }], dogru: 0 },
    { kat: '🔺 Şekil Kutusu', klip: 'mq_kare', gorsel: '🟥', soru: 'Karenin kaç köşesi vardır?', sec: [{ ik: '2', t: '●●' }, { ik: '3', t: '●●●' }, { ik: '4', t: '●●●●' }], dogru: 2 },
    { kat: '🎨 Renk Kutusu', klip: 'mq_sari_mavi', gorsel: '🟡 + 🔵 = ?', soru: 'Sarı + Mavi hangi renk olur?', sec: [{ ik: '🟣', t: 'Mor' }, { ik: '🟢', t: 'Yeşil' }, { ik: '🟠', t: 'Turuncu' }], dogru: 1 },
    { kat: '🇬🇧 İngilizce Kutusu', klipler: ['mq_ingilizce', 'en_cat'], gorsel: '🔊 CAT', soru: 'Duyduğun İngilizce kelime hangisi?', sec: [{ ik: '🐱', t: 'Kedi' }, { ik: '🐶', t: 'Köpek' }, { ik: '🐦', t: 'Kuş' }], dogru: 0 },
    { kat: '🇬🇧 İngilizce Kutusu', klipler: ['mq_ingilizce', 'en_apple'], gorsel: '🔊 APPLE', soru: 'Duyduğun İngilizce kelime hangisi?', sec: [{ ik: '🍌', t: 'Muz' }, { ik: '🍐', t: 'Armut' }, { ik: '🍎', t: 'Elma' }], dogru: 2 },
    { kat: '🌿 Doğa Kutusu', klip: 'mq_balik', gorsel: '🐟', soru: 'Balıklar nerede yaşar?', sec: [{ ik: '🌊', t: 'Suda' }, { ik: '🌳', t: 'Ağaçta' }, { ik: '🏜️', t: 'Çölde' }], dogru: 0 }
  ];

  const SABIT_SORULAR_W2 = [
    { kat: '🎨 Renk Kutusu', klip: 'mq_kirmizi_sari', gorsel: '🔴 + 🟡 = ?', soru: 'Kırmızı + Sarı hangi renk olur?', sec: [{ ik: '🟠', t: 'Turuncu' }, { ik: '🔵', t: 'Mavi' }, { ik: '🟢', t: 'Yeşil' }], dogru: 0 },
    { kat: '🎨 Renk Kutusu', klip: 'mq_kirmizi_mavi', gorsel: '🔴 + 🔵 = ?', soru: 'Kırmızı + Mavi hangi renk olur?', sec: [{ ik: '🟢', t: 'Yeşil' }, { ik: '🟣', t: 'Mor' }, { ik: '🟡', t: 'Sarı' }], dogru: 1 },
    { kat: '❄️ Mevsim Kutusu', klip: 'mq_kardan_adam', gorsel: '⛄', soru: 'Kardan adam hangi mevsimde yapılır?', sec: [{ ik: '☀️', t: 'Yaz' }, { ik: '🌸', t: 'İlkbahar' }, { ik: '❄️', t: 'Kış' }], dogru: 2 },
    { kat: '🐝 Doğa Kutusu', klip: 'mq_ari', gorsel: '🐝', soru: 'Çalışkan arılar ne yapar?', sec: [{ ik: '🍯', t: 'Bal' }, { ik: '🥛', t: 'Süt' }, { ik: '🥚', t: 'Yumurta' }], dogru: 0 },
    { kat: '👏 Hece Kutusu', klip: 'mq_araba_hece', gorsel: '🚗 👏', soru: '“Araba” kaç hecelidir?', sec: [{ ik: '2', t: '👏👏' }, { ik: '3', t: '👏👏👏' }, { ik: '4', t: '👏👏👏👏' }], dogru: 1 },
    { kat: '🇬🇧 İngilizce Kutusu', klipler: ['mq_ingilizce', 'en_sun'], gorsel: '🔊 SUN', soru: 'Duyduğun İngilizce kelime hangisi?', sec: [{ ik: '🌙', t: 'Ay' }, { ik: '⭐', t: 'Yıldız' }, { ik: '☀️', t: 'Güneş' }], dogru: 2 },
    { kat: '🇬🇧 İngilizce Kutusu', klipler: ['mq_ingilizce', 'en_blue'], gorsel: '🔊 BLUE', soru: 'Duyduğun İngilizce kelime hangisi?', sec: [{ ik: '🔵', t: 'Mavi' }, { ik: '🔴', t: 'Kırmızı' }, { ik: '🟡', t: 'Sarı' }], dogru: 0 },
    { kat: '🧩 Örüntü Kutusu', klip: 'mq_oruntu', gorsel: '🔴 🔵 🔴 🔵 ?', soru: 'Sırada hangi renk gelmeli?', sec: [{ ik: '🔵', t: 'Mavi' }, { ik: '🔴', t: 'Kırmızı' }, { ik: '🟢', t: 'Yeşil' }], dogru: 1 }
  ];

  const SABIT_SORULAR_W3 = [
    { kat: '🪐 Uzay Kutusu', klip: 'mq_mars', gorsel: '🔴 🪐', soru: 'Kızıl Gezegen hangisidir?', sec: [{ ik: '🔴', t: 'Mars' }, { ik: '🪐', t: 'Satürn' }, { ik: '🌕', t: 'Ay' }], dogru: 0 },
    { kat: '🪐 Uzay Kutusu', klip: 'mq_saturn', gorsel: '🪐', soru: 'Halkalı dev gezegen hangisidir?', sec: [{ ik: '🪨', t: 'Merkür' }, { ik: '🪐', t: 'Satürn' }, { ik: '💛', t: 'Venüs' }], dogru: 1 },
    { kat: '♻️ Doğa Kutusu', klip: 'mq_kagit', gorsel: '📰 📦', soru: 'Defter ve gazeteler hangi kutuya atılır?', sec: [{ ik: '🍾', t: 'Cam' }, { ik: '🧴', t: 'Plastik' }, { ik: '📄', t: 'Kağıt' }], dogru: 2 },
    { kat: '⏰ Saat Kutusu', klip: 'mq_gun_saat', gorsel: '🕒', soru: 'Bir gün kaç saattir?', sec: [{ ik: '12', t: 'Saat' }, { ik: '24', t: 'Saat' }, { ik: '60', t: 'Saat' }], dogru: 1 },
    { kat: '✖️ Çarpma Kutusu', klip: 'mq_carp_3x2', gorsel: '⭐⭐ + ⭐⭐ + ⭐⭐', soru: '3 tane 2 kaç eder?', sec: [{ ik: '5', t: '' }, { ik: '6', t: '' }, { ik: '8', t: '' }], dogru: 1 },
    { kat: '✖️ Çarpma Kutusu', klip: 'mq_carp_2x3', gorsel: '🍎🍎🍎 + 🍎🍎🍎', soru: '2 tane 3 kaç eder?', sec: [{ ik: '6', t: '' }, { ik: '5', t: '' }, { ik: '9', t: '' }], dogru: 0 },
    { kat: '🇬🇧 İngilizce Kutusu', klipler: ['mq_ingilizce', 'en_tree'], gorsel: '🔊 TREE', soru: 'Duyduğun İngilizce kelime hangisi?', sec: [{ ik: '🌸', t: 'Çiçek' }, { ik: '🌳', t: 'Ağaç' }, { ik: '📚', t: 'Kitap' }], dogru: 1 },
    { kat: '🇬🇧 İngilizce Kutusu', klipler: ['mq_ingilizce', 'en_book'], gorsel: '🔊 BOOK', soru: 'Duyduğun İngilizce kelime hangisi?', sec: [{ ik: '✏️', t: 'Kalem' }, { ik: '🚗', t: 'Araba' }, { ik: '📚', t: 'Kitap' }], dogru: 2 }
  ];

  function quizSesiniCal(q) {
    if (!q || !window.CocukSes) return;
    if (Array.isArray(q.klipler) && typeof window.CocukSes.halpSiraliKonus === 'function') {
      window.CocukSes.halpSiraliKonus(q.klipler);
    } else if (q.klip) {
      window.CocukSes.halpKonus(q.klip);
    }
  }

  function egiticiSoruUret() {
    const dIdx = DUNYALAR.indexOf(bolumDunyasi(aktifBolumNo));
    quizSayac++;

    /* Her 2 sorudan biri canlı görsel matematik, diğeri sesli-simgeli bilgi sorusu */
    if (quizSayac % 2 === 1) {
      if (dIdx === 0) {
        const a = 1 + ((aktifBolumNo + quizSayac) % 4);
        const b = 1 + ((aktifBolumNo * 2 + quizSayac) % 4);
        const top = a + b;
        const ikonlar = ['🍎', '⭐', '🍓', '🎈'];
        const ik = ikonlar[(aktifBolumNo + quizSayac) % ikonlar.length];
        const sec = [String(top), String(top + 1), String(Math.max(1, top - 1))];
        const sira = [0, 1, 2].sort(() => Math.random() - 0.5);
        return {
          kat: '🧮 Matematik Kutusu',
          klip: 'mq_topla',
          gorsel: `${ik.repeat(a)} + ${ik.repeat(b)} = ?`,
          soru: `Resimleri say! (${a} + ${b})`,
          sec: sira.map((i) => ({ ik: sec[i], t: '' })),
          dogru: sira.indexOf(0)
        };
      }
      if (dIdx === 1) {
        const cikarmaMi = quizSayac % 4 === 3;
        const a = cikarmaMi ? (6 + (quizSayac % 5)) : (3 + (quizSayac % 6));
        const b = cikarmaMi ? (2 + (aktifBolumNo % 4)) : (2 + (aktifBolumNo % 5));
        const cev = cikarmaMi ? (a - b) : (a + b);
        const sec = [String(cev), String(cev + 2), String(Math.max(1, cev - 1))];
        const sira = [0, 1, 2].sort(() => Math.random() - 0.5);
        return {
          kat: '🧮 İşlem Kutusu',
          klip: cikarmaMi ? 'mq_cikar' : 'mq_islem',
          gorsel: cikarmaMi ? `${a} − ${b} = ?` : `${a} + ${b} = ?`,
          soru: cikarmaMi ? 'Çıkarma işleminin sonucu kaç?' : 'Toplama işleminin sonucu kaç?',
          sec: sira.map((i) => ({ ik: sec[i], t: '' })),
          dogru: sira.indexOf(0)
        };
      }
      const a = 7 + (quizSayac % 8);
      const b = 3 + (aktifBolumNo % 6);
      const cikarmaMi = quizSayac % 4 === 3;
      const cev = cikarmaMi ? (a - b) : (a + b);
      const sec = [String(cev), String(cev + 1), String(Math.max(1, cev - 2))];
      const sira = [0, 1, 2].sort(() => Math.random() - 0.5);
      return {
        kat: '🧮 Zeka Kutusu',
        klip: cikarmaMi ? 'mq_cikar' : 'mq_islem',
        gorsel: cikarmaMi ? `${a} − ${b} = ?` : `${a} + ${b} = ?`,
        soru: cikarmaMi ? 'Çıkarma işleminin sonucu kaç?' : 'Toplama işleminin sonucu kaç?',
        sec: sira.map((i) => ({ ik: sec[i], t: '' })),
        dogru: sira.indexOf(0)
      };
    }

    const havuz = dIdx === 0 ? SABIT_SORULAR_W1 : (dIdx === 1 ? SABIT_SORULAR_W2 : SABIT_SORULAR_W3);
    return havuz[(aktifBolumNo + quizSayac) % havuz.length];
  }

  function kutuOdulEtiketi(odul) {
    if (odul === 'mantar') return 'Ödül: 🍄 Süper Mantar';
    if (odul === 'hiz') return 'Ödül: 🌟 Hız Yıldızı';
    if (odul === 'kalkan') return 'Ödül: 🛡️ Süper Kalkan';
    if (odul === 'kalp') return 'Ödül: ❤️ +1 Can';
    return 'Ödül: ⭐ +3 Yıldız';
  }

  function kutuOdulunuVer(blok, quizBonus) {
    sesKutu();
    parcacikSac(blok.x + blok.w / 2, blok.y, '#FFD166', 14);
    if (quizBonus) {
      alinanAltin += 2;
      toplamAltin += 2;
    }

    if (blok.odul === 'mantar') {
      seviye.gucler.push({
        tip: 'mantar', x: blok.x + 6, y: blok.y - 30, w: 28, h: 28,
        vx: 85, vy: -180, alindi: false
      });
      sesKalkan();
      yaziUcur(blok.x + 20, blok.y - 12, '🍄 Süper Mantar!', '#E63946');
      balonGuncelle('Doğru bildin! Süper Mantar çıktı — onu yakala ve Dev Halp ol!', 'basari', 'sevinc');
    } else if (blok.odul === 'hiz') {
      seviye.gucler.push({
        tip: 'hiz', x: blok.x + 6, y: blok.y - 32, w: 28, h: 28,
        vx: 105, vy: -240, alindi: false
      });
      sesKalkan();
      yaziUcur(blok.x + 20, blok.y - 12, '🌟 Hız Yıldızı!', '#FFB703');
      balonGuncelle('Harika cevap! Gökkuşağı Hız Yıldızı çıktı, yakala!', 'basari', 'sevinc');
    } else if (blok.odul === 'kalkan') {
      halp.kalkan = true;
      sesKalkan();
      yaziUcur(blok.x + 20, blok.y - 10, '🛡️ Süper Kalkan!', '#38BDF8');
      balonGuncelle('Süper cevap! Süper Kalkan kazandın, artık çok güçlüsün!', 'basari', 'sevinc');
    } else if (blok.odul === 'kalp' && halp.kalp < 3) {
      halp.kalp = Math.min(3, halp.kalp + 1);
      sesKalkan();
      yaziUcur(blok.x + 20, blok.y - 10, '❤️ +1 Can!', '#EF4444');
      balonGuncelle('Doğru bildin! Gizli kutudan ekstra can çıktı!', 'basari', 'sevinc');
    } else {
      alinanAltin += 3;
      toplamAltin += 3;
      sesAltin();
      yaziUcur(blok.x + 20, blok.y - 10, quizBonus ? '+5 ⭐' : '+3 ⭐', '#FFB703');
      balonGuncelle('Soru kutusundan altın yıldızlar fırladı!', 'basari', 'sevinc');
    }
    halp.ifade = 'sevinc';
    halp.ifadeSure = 0.9;
    hudGuncelle();
  }

  function bilgiKutusuAc(blok) {
    if (!dom.quizKatman) {
      kutuOdulunuVer(blok, false);
      return;
    }
    quizAcik = true;
    bolumQuizSayisi++;
    girisSifirla();
    halp.vx = 0;

    const q = egiticiSoruUret();
    dom.quizKategori.textContent = q.kat;
    dom.quizOdul.textContent = kutuOdulEtiketi(blok.odul);
    dom.quizGorsel.textContent = q.gorsel;
    dom.quizSoru.textContent = q.soru;
    dom.quizGeri.textContent = '🔊 Halp’i dinle ve doğru resmi seç!';
    dom.quizSecenekler.innerHTML = '';

    if (dom.btnQuizDinle) {
      dom.btnQuizDinle.onclick = () => quizSesiniCal(q);
    }

    let cozuldu = false;
    q.sec.forEach((secObj, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mac-quiz-btn';
      btn.dataset.dogru = idx === q.dogru ? '1' : '0';
      btn.innerHTML = `<span class="mac-quiz-ikon" aria-hidden="true">${secObj.ik}</span>${secObj.t ? `<span class="mac-quiz-etiket">${secObj.t}</span>` : ''}`;
      btn.setAttribute('aria-label', `${secObj.ik} ${secObj.t || ''}`.trim());
      btn.addEventListener('click', () => {
        if (cozuldu) return;
        if (idx === q.dogru) {
          cozuldu = true;
          bolumDogruQuiz++;
          btn.classList.add('dogru');
          dom.quizGeri.textContent = '🎉 Harikasın! Doğru cevap! Ödülün açılıyor...';
          if (window.CocukSes) {
            window.CocukSes.yerlestir();
            window.CocukSes.halpKonus('quiz_dogru');
          }
          setTimeout(() => {
            dom.quizKatman.classList.add('gizli');
            quizAcik = false;
            sonZaman = performance.now();
            kutuOdulunuVer(blok, true);
          }, 560);
        } else {
          btn.classList.add('elendi');
          dom.quizGeri.textContent = '💡 Neredeyse! Bir daha dinleyip diğerine bakalım!';
          if (window.CocukSes) {
            window.CocukSes.nazikUyari();
            window.CocukSes.halpKonus('quiz_tekrar');
          }
        }
      });
      dom.quizSecenekler.appendChild(btn);
    });

    dom.quizKatman.classList.remove('gizli');
    setTimeout(() => quizSesiniCal(q), 180);
  }

  function kutuVuruldu(blok) {
    blok.ziplamaY = -10;
    if (blok.tip === 'soru' && !blok.kullanildi) {
      blok.kullanildi = true;
      /* Her bölümde ilk 2 altın ? kutusu eğitici Sihirli Bilgi Kutusu açar! */
      if (bolumQuizSayisi < 2) {
        bilgiKutusuAc(blok);
      } else {
        kutuOdulunuVer(blok, false);
      }
    } else if (blok.tip === 'tugla') {
      tonCal(210, 140, 0.08, 'square', 0.06, 0);
    }
  }

  function hasarAl(neden) {
    if (halp.dokunulmaz > 0 || zaferAnimasyon) return;
    if (halp.hizSure > 0 && neden !== 'cukur') return;

    if (halp.kalkan) {
      halp.kalkan = false;
      halp.dokunulmaz = 1.4;
      halp.vy = -320;
      sesKalkan();
      parcacikSac(halp.x + halp.w / 2, halp.y + halp.h / 2, '#38BDF8', 16);
      yaziUcur(halp.x + 14, halp.y - 12, '🛡️ Kalkan Korudu!', '#38BDF8');
      balonGuncelle('Süper Kalkan seni korudu! Yola devam!', 'uyari', 'mutlu');
      hudGuncelle();
      return;
    }

    if (halp.buyuk && neden !== 'cukur') {
      halp.buyuk = false;
      halp.dokunulmaz = 1.5;
      halp.vy = -300;
      sesHasar();
      parcacikSac(halp.x + halp.w / 2, halp.y + halp.h / 2, '#FFD166', 14);
      yaziUcur(halp.x + 14, halp.y - 12, '🍄 Mantar Korudu!', '#FF9F1C');
      balonGuncelle('Süper Mantar gücün canını korudu! Devam et!', 'uyari', 'mutlu');
      hudGuncelle();
      return;
    }

    halp.kalp = Math.max(0, halp.kalp - 1);
    sesHasar();
    parcacikSac(halp.x + halp.w / 2, halp.y + halp.h / 2, '#FF6B6B', 10);

    if (halp.kalp <= 0) {
      /* Çocuk dostu: Korkutucu Game Over yok, güvenle Ara Bayrağa veya başa döner */
      halp.kalp = 3;
      if (seviye.araBayrakAlindi && seviye.araBayrakX) {
        halp.x = seviye.araBayrakX;
        halp.y = GROUND_Y - halp.h - 4;
        balonGuncelle('Hiç sorun değil! Ara bayraktan yeniden koşalım!', 'uyari', 'mutlu');
      } else {
        halp.x = 252;
        halp.y = GROUND_Y - halp.h - 4;
        balonGuncelle('Hadi bir daha deneyelim, bu sefer başaracaksın!', 'uyari', 'mutlu');
      }
      halp.vx = 0;
      halp.vy = -120;
      halp.dokunulmaz = 1.6;
    } else {
      halp.dokunulmaz = 1.6;
      if (neden === 'cukur') {
        halp.x = halp.sonGuvenliX;
        halp.y = halp.sonGuvenliY - 12;
        halp.vx = 0;
        halp.vy = -180;
        balonGuncelle('Hop! Çukurdan hemen geri zıpladık, dikkatli ol!', 'uyari', 'mutlu');
      } else {
        halp.vy = -310;
        halp.vx = -halp.yon * 160;
        balonGuncelle('Ayy! Düşmanların üstünden zıplarsan onları yenebilirsin!', 'uyari', 'mutlu');
      }
    }
    hudGuncelle();
  }

  function zaferiBaslat() {
    if (zaferAnimasyon) return;
    zaferAnimasyon = true;
    zaferSure = 0;
    halp.vx = 0;
    halp.vy = 0;
    halp.ifade = 'sevinc';
    halp.ifadeSure = 3;
    sesBayrakZafer();
    parcacikSac(seviye.bayrakX, seviye.bayrakY + 30, '#FFD166', 22);
    parcacikSac(seviye.bayrakX, seviye.bayrakY + 80, '#32C86D', 18);
    balonGuncelle(`Yaşasın ${oyuncuAd()}! Yıldızlı bayrağa ulaştın!`, 'basari', 'sevinc');
  }

  function zaferModaliniAc() {
    oyunCalisiyor = false;
    if (sureTimer) clearInterval(sureTimer);
    girisSifirla();

    const kazanilan = canliYildizHesapla();
    const eski = bolumYildiz(aktifBolumNo);
    const fark = Math.max(0, kazanilan - eski);

    const oncekiDunyaAcik = DUNYALAR.map((d) => dunyaAcikMi(d));
    if (kazanilan > eski) {
      ilerleme.yildizlar[String(aktifBolumNo)] = kazanilan;
      ilerlemeKaydet();
    }
    if (fark > 0 && window.CocukYildiz) {
      window.CocukYildiz.ekle(fark, 'macera');
    }

    let yeniAcilanDunya = null;
    DUNYALAR.forEach((d, idx) => {
      if (!oncekiDunyaAcik[idx] && dunyaAcikMi(d)) yeniAcilanDunya = d;
    });

    dom.zaferYildizlar.innerHTML = yildizSvg(kazanilan >= 1) + yildizSvg(kazanilan >= 2) + yildizSvg(kazanilan >= 3);
    dom.zaferBaslik.textContent = `Harikasın, ${oyuncuAd()}!`;
    dom.zaferSureOzet.textContent = bolumDogruQuiz > 0
      ? `⏱ ${sureBicimle(gecenSaniye)} • ⭐ ${alinanAltin} Altın • 🧠 ${bolumDogruQuiz} Bilgi`
      : `⏱ ${sureBicimle(gecenSaniye)} • ⭐ ${alinanAltin} Altın Yıldız`;

    if (yeniAcilanDunya) {
      dom.zaferAlt.textContent = `🎉 Yeni Dünya Açıldı: ${yeniAcilanDunya.ad}! (+${kazanilan} Yıldız)`;
    } else if (fark > 0) {
      dom.zaferAlt.textContent = `${kazanilan} Yıldız Kazandın! (+${fark} yeni yıldız eklendi)`;
    } else {
      dom.zaferAlt.textContent = `Bölüm ${aktifBolumNo} tamamlandı! (${kazanilan} Yıldız)`;
    }

    if (window.CocukHalp) {
      dom.zaferHalpAvatar.innerHTML = window.CocukHalp.yuzSvg('sevinc');
    }

    if (window.CocukBilgi && typeof window.CocukBilgi.yeniBilgi === 'function') {
      sonBilgi = window.CocukBilgi.yeniBilgi();
      dom.zaferBilgiMetin.textContent = (sonBilgi && sonBilgi.metin) || '';
    }

    dom.btnZaferSonraki.classList.toggle('gizli', aktifBolumNo >= TOPLAM_BOLUM);
    dom.zaferKatman.classList.remove('gizli');

    if (window.CocukKonfeti) window.CocukKonfeti.patlat(95);
    const zKlip = kazanilan === 3 ? 'zafer_3' : (kazanilan === 2 ? 'zafer_2' : 'zafer_1');
    sonZaferKlip = zKlip;
    if (window.CocukSes) {
      if (sonBilgi && sonBilgi.id && typeof window.CocukSes.halpSiraliKonus === 'function') {
        window.CocukSes.halpSiraliKonus([zKlip, `bilgi_${sonBilgi.id}`]);
      } else {
        window.CocukSes.halpKonus(zKlip);
      }
    }
  }

  function guncelle(dt) {
    dunyaZaman += dt;

    /* 1. Blok zıplama sönümleme & yay animasyonu */
    for (let i = 0; i < seviye.bloklar.length; i++) {
      const b = seviye.bloklar[i];
      if (b.ziplamaY < 0) b.ziplamaY = Math.min(0, b.ziplamaY + dt * 65);
    }
    for (let i = 0; i < seviye.yaylar.length; i++) {
      const y = seviye.yaylar[i];
      if (y.sikisma > 0) y.sikisma = Math.max(0, y.sikisma - dt * 5);
    }

    /* 2. Hareketli platformları güncelle (Halp üstündeyse birlikte taşı) */
    for (let i = 0; i < seviye.hareketliler.length; i++) {
      const p = seviye.hareketliler[i];
      const eskiX = p.x;
      const eskiY = p.y;
      p.x = p.basX + Math.sin(dunyaZaman * p.hiz + p.faz) * p.dx;
      p.y = p.basY + Math.sin(dunyaZaman * p.hiz + p.faz) * p.dy;
      const deltaX = p.x - eskiX;
      const deltaY = p.y - eskiY;

      if (
        !zaferAnimasyon &&
        halp.yerde &&
        halp.x + halp.w > eskiX + 2 &&
        halp.x < eskiX + p.w - 2 &&
        Math.abs((halp.y + halp.h) - eskiY) <= 6
      ) {
        halp.x += deltaX;
        halp.y += deltaY;
      }
    }

    /* 3. Zafer Bayrak Animasyonu */
    if (zaferAnimasyon) {
      zaferSure += dt;
      seviye.bayrakInis = Math.min(1, seviye.bayrakInis + dt * 1.4);
      const hedefX = seviye.kaleX + 28;
      if (halp.x < hedefX) {
        halp.x += 130 * dt;
        halp.yon = 1;
        halp.kosuFaz += dt * 12;
      }
      if (halp.y + halp.h < GROUND_Y) {
        halp.vy += GRAVITY * dt;
        halp.y = Math.min(GROUND_Y - halp.h, halp.y + halp.vy * dt);
      }
      parcacikGuncelle(dt);
      if (zaferSure >= 1.15) {
        zaferModaliniAc();
      }
      return;
    }

    /* 4. Halp Girdi + Yatay Hareket */
    if (halp.hizSure > 0) {
      halp.hizSure = Math.max(0, halp.hizSure - dt);
      if (Math.random() < 0.35) {
        const renkler = ['#FF595E', '#FFCA3A', '#8AC926', '#1982C4', '#A855F7'];
        parcaciklar.push({
          x: halp.x + halp.w / 2,
          y: halp.y + halp.h * 0.6,
          vx: (Math.random() - 0.5) * 45,
          vy: (Math.random() - 0.5) * 45,
          r: 3.2,
          renk: renkler[Math.floor(Math.random() * renkler.length)],
          omur: 0.35,
          maksOmur: 0.35
        });
      }
    }

    const solBasili = girdi.klavyeSol || girdi.dokunSol;
    const sagBasili = girdi.klavyeSag || girdi.dokunSag;
    const ziplaBasili = girdi.klavyeZipla || girdi.dokunZipla;
    const aktifMaxHiz = halp.hizSure > 0 ? MAX_SPEED * 1.32 : MAX_SPEED;

    if (solBasili && !sagBasili) {
      halp.vx = Math.max(-aktifMaxHiz, halp.vx - ACCEL * dt);
      halp.yon = -1;
    } else if (sagBasili && !solBasili) {
      halp.vx = Math.min(aktifMaxHiz, halp.vx + ACCEL * dt);
      halp.yon = 1;
    } else {
      if (Math.abs(halp.vx) < FRICTION * dt) halp.vx = 0;
      else halp.vx -= Math.sign(halp.vx) * FRICTION * dt;
    }

    if (halp.yerde && Math.abs(halp.vx) > 20) {
      halp.kosuFaz += dt * (Math.abs(halp.vx) * 0.055);
    }

    /* Coyote time + Jump buffer */
    if (halp.yerde) halp.coyote = COYOTE_TIME;
    else halp.coyote = Math.max(0, halp.coyote - dt);

    if (halp.jumpBuf > 0) halp.jumpBuf = Math.max(0, halp.jumpBuf - dt);

    if (halp.jumpBuf > 0 && halp.coyote > 0) {
      halp.vy = JUMP_VY;
      halp.yerde = false;
      halp.coyote = 0;
      halp.jumpBuf = 0;
      halp.ifade = 'sevinc';
      halp.ifadeSure = 0.35;
      sesZipla();
      parcacikSac(halp.x + halp.w / 2, halp.y + halp.h, '#FFFFFF', 5);
    }

    /* Değişken zıplama yüksekliği (tuşu erken bırakınca kısa zıplama) */
    if (!ziplaBasili && halp.vy < -230) {
      halp.vy *= 0.9;
    }

    halp.vy = Math.min(720, halp.vy + GRAVITY * dt);
    if (halp.dokunulmaz > 0) halp.dokunulmaz = Math.max(0, halp.dokunulmaz - dt);
    if (halp.ifadeSure > 0) {
      halp.ifadeSure -= dt;
      if (halp.ifadeSure <= 0) halp.ifade = 'mutlu';
    }

    const katilar = katiNesneleriAl();

    /* 5. Yatay çarpışma */
    halp.x += halp.vx * dt;
    if (halp.x < 8) {
      halp.x = 8;
      halp.vx = 0;
    }
    if (halp.x > seviye.toplamGenislik - halp.w - 8) {
      halp.x = seviye.toplamGenislik - halp.w - 8;
      halp.vx = 0;
    }

    for (let i = 0; i < katilar.length; i++) {
      const k = katilar[i];
      if (aabbCakisir(halp.x, halp.y, halp.w, halp.h, k.x, k.y, k.w, k.h)) {
        if (halp.vx > 0) {
          halp.x = k.x - halp.w;
          halp.vx = 0;
        } else if (halp.vx < 0) {
          halp.x = k.x + k.w;
          halp.vx = 0;
        }
      }
    }

    /* 6. Dikey çarpışma */
    halp.yerde = false;
    halp.y += halp.vy * dt;

    for (let i = 0; i < katilar.length; i++) {
      const k = katilar[i];
      if (aabbCakisir(halp.x, halp.y, halp.w, halp.h, k.x, k.y, k.w, k.h)) {
        if (halp.vy > 0) {
          halp.y = k.y - halp.h;
          halp.vy = 0;
          halp.yerde = true;
          /* Güvenli zemin noktasını kaydet (çukurdan yumuşak kurtarma için) */
          if (k.y === GROUND_Y && k.w >= 80) {
            halp.sonGuvenliX = Math.max(k.x + 14, Math.min(k.x + k.w - halp.w - 14, halp.x));
            halp.sonGuvenliY = GROUND_Y - halp.h;
          }
        } else if (halp.vy < 0) {
          halp.y = k.y + k.h;
          halp.vy = 20;
          if (k.tip === 'soru' || k.tip === 'tugla') {
            kutuVuruldu(k);
          }
        }
      }
    }

    /* 7. Zıplatan Yaylar */
    for (let i = 0; i < seviye.yaylar.length; i++) {
      const y = seviye.yaylar[i];
      if (aabbCakisir(halp.x, halp.y, halp.w, halp.h, y.x, y.y, y.w, y.h) && halp.vy >= -50) {
        halp.vy = SPRING_VY;
        halp.yerde = false;
        halp.ifade = 'sevinc';
        halp.ifadeSure = 0.6;
        y.sikisma = 1;
        sesYay();
        parcacikSac(y.x + y.w / 2, y.y, '#FFD166', 10);
        yaziUcur(y.x + 20, y.y - 16, 'BOİNG!', '#FF595E');
      }
    }

    /* 8. Altın Yıldız Toplama */
    const hx = halp.x + halp.w / 2;
    const hy = halp.y + halp.h / 2;
    for (let i = 0; i < seviye.altinlar.length; i++) {
      const a = seviye.altinlar[i];
      if (a.alindi) continue;
      const dist = Math.hypot(hx - a.x, hy - a.y);
      if (dist < a.r + 22) {
        a.alindi = true;
        alinanAltin++;
        sesAltin();
        parcacikSac(a.x, a.y, '#FFD166', 7);
        yaziUcur(a.x, a.y - 10, '+1 ⭐', '#FFB703');
        hudGuncelle();
      }
    }

    /* 9. Sevimli Düşmanlar (Devriye + Üstten Ezme) */
    for (let i = 0; i < seviye.dusmanlar.length; i++) {
      const d = seviye.dusmanlar[i];
      if (!d.canli) {
        if (d.ezilme > 0) d.ezilme = Math.max(0, d.ezilme - dt);
        continue;
      }
      d.x += d.vx * dt;
      if (d.x <= d.minX) {
        d.x = d.minX;
        d.vx = Math.abs(d.vx);
      } else if (d.x + d.w >= d.maxX) {
        d.x = d.maxX - d.w;
        d.vx = -Math.abs(d.vx);
      }

      if (aabbCakisir(halp.x + 2, halp.y + 2, halp.w - 4, halp.h - 2, d.x + 2, d.y + 4, d.w - 4, d.h - 4)) {
        const usttenEzdi = halp.vy > 0 && (halp.y + halp.h) <= (d.y + d.h * 0.68);
        if (usttenEzdi || halp.hizSure > 0) {
          d.canli = false;
          d.ezilme = 0.45;
          if (usttenEzdi) halp.vy = STOMP_VY;
          halp.ifade = 'sevinc';
          halp.ifadeSure = 0.6;
          sesEz();
          parcacikSac(d.x + d.w / 2, d.y + 10, '#FF9F1C', 12);
          yaziUcur(d.x + d.w / 2, d.y - 8, halp.hizSure > 0 ? '⚡ Süper +2 ⭐' : 'Süper! ⭐', '#2EC4B6');
          if (halp.hizSure > 0) {
            alinanAltin += 2;
            toplamAltin += 2;
          }
        } else {
          hasarAl('dusman');
        }
      }
    }

    /* 9.5 Süper Mantar ve Gökkuşağı Hız Yıldızı Güçleri */
    for (let i = 0; i < seviye.gucler.length; i++) {
      const g = seviye.gucler[i];
      if (g.alindi) continue;
      g.vy = Math.min(500, g.vy + 900 * dt);
      g.x += g.vx * dt;
      g.y += g.vy * dt;

      for (let j = 0; j < katilar.length; j++) {
        const k = katilar[j];
        if (aabbCakisir(g.x, g.y, g.w, g.h, k.x, k.y, k.w, k.h)) {
          if (g.vy > 0 && g.y + g.h - g.vy * dt <= k.y + 12) {
            g.y = k.y - g.h;
            g.vy = g.tip === 'hiz' ? -290 : 0;
          } else {
            g.vx = -g.vx;
          }
        }
      }

      if (aabbCakisir(halp.x - 4, halp.y - 4, halp.w + 8, halp.h + 8, g.x, g.y, g.w, g.h)) {
        g.alindi = true;
        halp.ifade = 'sevinc';
        halp.ifadeSure = 1.0;
        if (g.tip === 'mantar') {
          halp.buyuk = true;
          tonCal(330, 660, 0.14, 'triangle', 0.15, 0);
          tonCal(494, 988, 0.22, 'triangle', 0.15, 0.1);
          parcacikSac(halp.x + halp.w / 2, halp.y + halp.h / 2, '#E63946', 16);
          yaziUcur(halp.x + 14, halp.y - 16, '🍄 DEV HALP!', '#E63946');
          balonGuncelle('Vay canına! Süper Mantar seni Dev Halp yaptı!', 'basari', 'sevinc');
        } else if (g.tip === 'hiz') {
          halp.hizSure = 8;
          sesKalkan();
          parcacikSac(halp.x + halp.w / 2, halp.y + halp.h / 2, '#FFD43B', 20);
          yaziUcur(halp.x + 14, halp.y - 16, '🌟 GÖKKUŞAĞI HIZI!', '#FFB703');
          balonGuncelle('Gökkuşağı Hız Yıldızı aktif! Artık çok hızlı ve yenilmezsin!', 'basari', 'sevinc');
        }
        hudGuncelle();
      }
    }

    /* 9.8 Bölüm Sonu Boss Mücadelesi (Bölüm 20, 40, 60) */
    if (seviye.boss && seviye.boss.canli) {
      const boss = seviye.boss;
      if (boss.hasarFlaş > 0) boss.hasarFlaş = Math.max(0, boss.hasarFlaş - dt);

      boss.x += boss.vx * dt;
      if (boss.x <= boss.minX) {
        boss.x = boss.minX;
        boss.vx = Math.abs(boss.vx);
      } else if (boss.x + boss.w >= boss.maxX) {
        boss.x = boss.maxX - boss.w;
        boss.vx = -Math.abs(boss.vx);
      }

      /* Boss arada neşeli bir zıplama yapar */
      boss.ziplaSayac -= dt;
      if (boss.ziplaSayac <= 0 && boss.y >= GROUND_Y - boss.h - 1) {
        boss.vy = -340;
        boss.ziplaSayac = 2.0 + Math.random() * 0.8;
      }
      boss.vy += 980 * dt;
      boss.y += boss.vy * dt;
      if (boss.y >= GROUND_Y - boss.h) {
        boss.y = GROUND_Y - boss.h;
        boss.vy = 0;
      }

      /* Boss yenilmeden bayrağa geçiş bariyeri */
      if (halp.x + halp.w > boss.bariyerX) {
        halp.x = boss.bariyerX - halp.w;
        halp.vx = -120;
        balonGuncelle(`Önce ${boss.ad}'nın kafasına zıplayarak onu yen!`, 'uyari', 'mutlu');
      }

      /* Boss çarpışma (üstten zıplayarak 3 vuruşta yen!) */
      if (
        boss.hasarFlaş <= 0 &&
        aabbCakisir(halp.x + 2, halp.y + 2, halp.w - 4, halp.h - 2, boss.x + 4, boss.y + 4, boss.w - 8, boss.h - 4)
      ) {
        const bossUst = halp.vy > 0 && (halp.y + halp.h) <= (boss.y + boss.h * 0.58);
        if (bossUst || halp.hizSure > 0) {
          boss.can--;
          boss.hasarFlaş = 0.65;
          halp.vy = -445;
          halp.ifade = 'sevinc';
          halp.ifadeSure = 0.8;
          sesEz();
          parcacikSac(boss.x + boss.w / 2, boss.y + 10, '#FFD43B', 18);

          if (boss.can <= 0) {
            boss.canli = false;
            alinanAltin += 5;
            toplamAltin += 5;
            sesBayrakZafer();
            parcacikSac(boss.x + boss.w / 2, boss.y + 24, '#32C86D', 26);
            yaziUcur(boss.x + boss.w / 2, boss.y - 16, '👑 BOSS YENİLDİ! +5 ⭐', '#FFD43B');
            balonGuncelle(`MUHTEŞEM ${oyuncuAd()}! ${boss.ad} yenildi — bayrak açıldı!`, 'basari', 'sevinc');
            hudGuncelle();
          } else {
            yaziUcur(boss.x + boss.w / 2, boss.y - 12, `💥 ${boss.can} Kaldı!`, '#FF595E');
            balonGuncelle(`Süper vuruş! ${boss.ad}'ya ${boss.can} kez daha zıpla!`, 'basari', 'sevinc');
          }
        } else {
          hasarAl('dusman');
        }
      }
    }

    /* 10. Çukura Düşme Kontrolü */
    if (halp.y > CH + 30) {
      hasarAl('cukur');
    }

    /* 11. Ara Bayrak (Checkpoint) */
    if (seviye.araBayrakX && !seviye.araBayrakAlindi) {
      if (Math.abs((halp.x + halp.w / 2) - seviye.araBayrakX) < 28) {
        seviye.araBayrakAlindi = true;
        sesAraBayrak();
        parcacikSac(seviye.araBayrakX, GROUND_Y - 50, '#32C86D', 14);
        yaziUcur(seviye.araBayrakX, GROUND_Y - 76, '🚩 Ara Bayrak!', '#1E9E52');
        balonGuncelle('Harika! Ara bayrağa ulaştın, yolun yarısı bitti!', 'basari', 'sevinc');
      }
    }

    /* 12. Bitiş Bayrak Direği */
    if (halp.x + halp.w >= seviye.bayrakX - 8) {
      zaferiBaslat();
    }

    /* 13. Yumuşak Kamera Takibi */
    const hedefKamera = Math.max(0, Math.min(seviye.toplamGenislik - CW, halp.x - CW * 0.34));
    kameraX += (hedefKamera - kameraX) * Math.min(1, dt * 8.5);

    parcacikGuncelle(dt);
    hudGuncelle();
  }

  function parcacikGuncelle(dt) {
    for (let i = parcaciklar.length - 1; i >= 0; i--) {
      const p = parcaciklar[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 420 * dt;
      p.omur -= dt;
      if (p.omur <= 0) parcaciklar.splice(i, 1);
    }
    for (let i = ucanYazilar.length - 1; i >= 0; i--) {
      const u = ucanYazilar[i];
      u.y -= 48 * dt;
      u.omur -= dt;
      if (u.omur <= 0) ucanYazilar.splice(i, 1);
    }
  }

  /* ========================================================================
     CANVAS ÇİZİM MOTORU (HALP + 3 MARIO DÜNYASI)
     ======================================================================== */
  function yuvarlakKutu(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function cizYildiz(cx, cy, disR, icR, dolgu, kenar) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? disR : icR;
      const aci = (Math.PI * i) / 5 - Math.PI / 2;
      const px = cx + Math.cos(aci) * r;
      const py = cy + Math.sin(aci) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = dolgu;
    ctx.fill();
    if (kenar) {
      ctx.strokeStyle = kenar;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  function cizArkaPlan(dunya) {
    const grad = ctx.createLinearGradient(0, 0, 0, CH);
    grad.addColorStop(0, dunya.gokyuzuUst);
    grad.addColorStop(1, dunya.gokyuzuAlt);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, CW, CH);

    /* Güneş veya Gökkuşağı */
    if (dunya.id === 'bulut') {
      const renkler = ['#FF6B6B', '#FFA94D', '#FFD43B', '#51CF66', '#4DABF7'];
      renkler.forEach((c, idx) => {
        ctx.beginPath();
        ctx.arc(CW * 0.72, 230, 170 - idx * 12, Math.PI, 0);
        ctx.strokeStyle = c;
        ctx.globalAlpha = 0.24;
        ctx.lineWidth = 10;
        ctx.stroke();
      });
      ctx.globalAlpha = 1;
    } else {
      ctx.beginPath();
      ctx.arc(CW - 92, 68, 34, 0, Math.PI * 2);
      ctx.fillStyle = dunya.id === 'col' ? '#FFF1A6' : '#FFE066';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(CW - 92, 68, 46, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 235, 130, 0.28)';
      ctx.fill();
    }

    /* Paralaks Bulutlar */
    const bulutOfset = (kameraX * 0.2) % 280;
    const bulutSayi = Math.ceil(CW / 280) + 2;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.86)';
    for (let i = -1; i < bulutSayi; i++) {
      const bx = i * 280 - bulutOfset + 60;
      const by = 52 + (Math.abs(i) % 2) * 34;
      ctx.beginPath();
      ctx.arc(bx, by, 22, 0, Math.PI * 2);
      ctx.arc(bx + 22, by - 8, 26, 0, Math.PI * 2);
      ctx.arc(bx + 46, by, 20, 0, Math.PI * 2);
      ctx.fill();
    }

    /* Paralaks Uzak Tepeler veya Piramitler */
    const uzakOfset = (kameraX * 0.35) % 360;
    const uzakSayi = Math.ceil(CW / 360) + 2;
    ctx.fillStyle = dunya.tepeUzak;
    for (let i = -1; i < uzakSayi; i++) {
      const tx = i * 360 - uzakOfset;
      ctx.beginPath();
      if (dunya.id === 'col') {
        ctx.moveTo(tx, GROUND_Y);
        ctx.lineTo(tx + 120, GROUND_Y - 125);
        ctx.lineTo(tx + 240, GROUND_Y);
      } else {
        ctx.arc(tx + 140, GROUND_Y + 20, 140, Math.PI, 0);
      }
      ctx.closePath();
      ctx.fill();
    }

    /* Yakın Tepeler */
    const yakinOfset = (kameraX * 0.55) % 260;
    const yakinSayi = Math.ceil(CW / 260) + 2;
    ctx.fillStyle = dunya.tepeYakin;
    for (let i = -1; i < yakinSayi; i++) {
      const tx = i * 260 - yakinOfset;
      ctx.beginPath();
      if (dunya.id === 'col') {
        ctx.moveTo(tx + 20, GROUND_Y);
        ctx.lineTo(tx + 95, GROUND_Y - 76);
        ctx.lineTo(tx + 170, GROUND_Y);
      } else {
        ctx.arc(tx + 90, GROUND_Y + 18, 88, Math.PI, 0);
      }
      ctx.closePath();
      ctx.fill();
    }
  }

  function cizZeminler(dunya) {
    for (let i = 0; i < seviye.zeminler.length; i++) {
      const z = seviye.zeminler[i];
      const sx = z.x - kameraX;
      if (sx + z.w < -20 || sx > CW + 20) continue;

      /* Toprak / Alt katman */
      ctx.fillStyle = dunya.toprak;
      ctx.fillRect(sx, z.y + 16, z.w, z.h - 16);

      /* Toprak içi sevimli çakıl / tuğla dokusu */
      ctx.fillStyle = dunya.toprakKoyu;
      for (let gx = 16; gx < z.w - 16; gx += 44) {
        ctx.beginPath();
        ctx.roundRect(sx + gx, z.y + 30, 18, 10, 4);
        ctx.roundRect(sx + gx + 14, z.y + 50, 14, 9, 4);
        ctx.fill();
      }

      /* Üst çim / kum / bulut şeridi */
      yuvarlakKutu(sx - 2, z.y, z.w + 4, 20, 8);
      ctx.fillStyle = dunya.zeminUst;
      ctx.fill();
      ctx.strokeStyle = dunya.zeminKenar;
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }
  }

  function cizBloklar(dunya) {
    const nabiz = Math.sin(dunyaZaman * 5) * 0.5 + 0.5;
    for (let i = 0; i < seviye.bloklar.length; i++) {
      const b = seviye.bloklar[i];
      const sx = b.x - kameraX;
      const sy = b.y + (b.ziplamaY || 0);
      if (sx + b.w < -20 || sx > CW + 20) continue;

      if (b.tip === 'boru') {
        /* Klasik Mario Borusu */
        const govdeX = sx + 5;
        const govdeW = b.w - 10;
        ctx.fillStyle = dunya.boruAna;
        ctx.fillRect(govdeX, sy + 16, govdeW, b.h - 16);
        ctx.fillStyle = dunya.boruAcik;
        ctx.fillRect(govdeX + 5, sy + 16, 10, b.h - 16);
        ctx.strokeStyle = dunya.boruKoyu;
        ctx.lineWidth = 2.6;
        ctx.strokeRect(govdeX, sy + 16, govdeW, b.h - 16);

        /* Boru üst bileziği */
        yuvarlakKutu(sx, sy, b.w, 18, 5);
        ctx.fillStyle = dunya.boruAna;
        ctx.fill();
        ctx.fillStyle = dunya.boruAcik;
        ctx.fillRect(sx + 6, sy + 3, 12, 12);
        ctx.strokeStyle = dunya.boruKoyu;
        ctx.lineWidth = 2.6;
        ctx.stroke();
      } else if (b.tip === 'soru') {
        /* Altın ? Soru Kutusu */
        yuvarlakKutu(sx, sy, b.w, b.h, 7);
        ctx.fillStyle = b.kullanildi ? '#B59B7D' : (nabiz > 0.5 ? '#FFD43B' : '#FFC425');
        ctx.fill();
        ctx.strokeStyle = b.kullanildi ? '#78634B' : '#B87600';
        ctx.lineWidth = 2.6;
        ctx.stroke();

        /* 4 köşe perçini */
        ctx.fillStyle = b.kullanildi ? '#8C7459' : '#D98E04';
        const r = 2.2;
        ctx.beginPath();
        ctx.arc(sx + 6, sy + 6, r, 0, Math.PI * 2);
        ctx.arc(sx + b.w - 6, sy + 6, r, 0, Math.PI * 2);
        ctx.arc(sx + 6, sy + b.h - 6, r, 0, Math.PI * 2);
        ctx.arc(sx + b.w - 6, sy + b.h - 6, r, 0, Math.PI * 2);
        ctx.fill();

        if (!b.kullanildi) {
          ctx.fillStyle = '#FFFFFF';
          ctx.font = '900 22px ui-rounded, system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('?', sx + b.w / 2, sy + b.h / 2 + 1);
        }
      } else {
        /* Tuğla Blok */
        yuvarlakKutu(sx, sy, b.w, b.h, 5);
        ctx.fillStyle = dunya.tuglaAna;
        ctx.fill();
        ctx.strokeStyle = dunya.tuglaKoyu;
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(sx + 2, sy + b.h / 2);
        ctx.lineTo(sx + b.w - 2, sy + b.h / 2);
        ctx.moveTo(sx + b.w / 2, sy + 2);
        ctx.lineTo(sx + b.w / 2, sy + b.h / 2);
        ctx.stroke();
      }
    }

    /* Hareketli Platformlar */
    for (let i = 0; i < seviye.hareketliler.length; i++) {
      const p = seviye.hareketliler[i];
      const sx = p.x - kameraX;
      if (sx + p.w < -20 || sx > CW + 20) continue;
      yuvarlakKutu(sx, p.y, p.w, p.h, 11);
      ctx.fillStyle = dunya.id === 'bulut' ? '#FFFFFF' : '#FF9F1C';
      ctx.fill();
      ctx.strokeStyle = dunya.id === 'bulut' ? '#6B8CFF' : '#B86200';
      ctx.lineWidth = 2.6;
      ctx.stroke();

      /* Yön noktaları */
      ctx.fillStyle = dunya.id === 'bulut' ? '#8BA6FF' : '#FFF3C4';
      ctx.beginPath();
      ctx.arc(sx + 16, p.y + p.h / 2, 3.2, 0, Math.PI * 2);
      ctx.arc(sx + p.w / 2, p.y + p.h / 2, 3.2, 0, Math.PI * 2);
      ctx.arc(sx + p.w - 16, p.y + p.h / 2, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function cizYaylar() {
    for (let i = 0; i < seviye.yaylar.length; i++) {
      const y = seviye.yaylar[i];
      const sx = y.x - kameraX;
      if (sx + y.w < -20 || sx > CW + 20) continue;
      const sikis = y.sikisma * 6;

      /* Spiral yay telleri */
      ctx.strokeStyle = '#6B7280';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(sx + 8, y.y + y.h);
      ctx.lineTo(sx + y.w - 8, y.y + 12 + sikis);
      ctx.lineTo(sx + 8, y.y + 8 + sikis);
      ctx.stroke();

      /* Kırmızı-sarı zıplama yastığı */
      yuvarlakKutu(sx, y.y + sikis, y.w, 11, 5);
      ctx.fillStyle = '#EF4444';
      ctx.fill();
      ctx.strokeStyle = '#991B1B';
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.fillStyle = '#FFD166';
      ctx.fillRect(sx + 10, y.y + 2 + sikis, y.w - 20, 4);
    }
  }

  function cizAltinlar() {
    for (let i = 0; i < seviye.altinlar.length; i++) {
      const a = seviye.altinlar[i];
      if (a.alindi) continue;
      const sx = a.x - kameraX;
      if (sx < -24 || sx > CW + 24) continue;
      const salinim = Math.sin(dunyaZaman * 4.5 + a.faz) * 4.5;
      cizYildiz(sx, a.y + salinim, a.r + 2, a.r * 0.48, '#FFD43B', '#D98E04');
    }
  }

  function cizDusmanlar() {
    for (let i = 0; i < seviye.dusmanlar.length; i++) {
      const d = seviye.dusmanlar[i];
      if (!d.canli && d.ezilme <= 0) continue;
      const sx = d.x - kameraX;
      if (sx + d.w < -30 || sx > CW + 30) continue;

      ctx.save();
      const cx = sx + d.w / 2;
      const cy = d.y + d.h;
      ctx.translate(cx, cy);
      if (!d.canli) {
        ctx.scale(1.3, 0.35);
      }

      const adim = Math.sin(dunyaZaman * 10 + i) * 3;
      /* Küçük ayaklar */
      ctx.fillStyle = '#3B251B';
      ctx.beginPath();
      ctx.ellipse(-7, -3 + Math.max(0, adim), 5, 3.5, 0, 0, Math.PI * 2);
      ctx.ellipse(7, -3 + Math.max(0, -adim), 5, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();

      if (d.tip === 'mantar') {
        /* Sevimli Mantarcan */
        ctx.fillStyle = '#FFE4C9';
        ctx.strokeStyle = '#5A3E2B';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.roundRect(-10, -17, 20, 14, 6);
        ctx.fill();
        ctx.stroke();

        /* Kahverengi-mor benekli şapka */
        ctx.fillStyle = '#A855F7';
        ctx.beginPath();
        ctx.arc(0, -16, 16, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#F3E8FF';
        ctx.beginPath();
        ctx.arc(-6, -23, 3, 0, Math.PI * 2);
        ctx.arc(6, -22, 2.6, 0, Math.PI * 2);
        ctx.fill();
      } else if (d.tip === 'bocek') {
        /* Sevimli Kum Böceği */
        ctx.fillStyle = '#F59E0B';
        ctx.strokeStyle = '#78350F';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(0, -13, 15, Math.PI, 0);
        ctx.lineTo(15, -5);
        ctx.lineTo(-15, -5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        /* Sevimli Fırtına Puf */
        ctx.fillStyle = '#7C3AED';
        ctx.strokeStyle = '#4C1D95';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(-7, -14, 10, 0, Math.PI * 2);
        ctx.arc(7, -14, 10, 0, Math.PI * 2);
        ctx.arc(0, -20, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      /* Sevimli şaşkın gözler */
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(-5, -12, 3.6, 0, Math.PI * 2);
      ctx.arc(5, -12, 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#2B3044';
      const bak = d.vx >= 0 ? 1 : -1;
      ctx.beginPath();
      ctx.arc(-5 + bak, -12, 1.8, 0, Math.PI * 2);
      ctx.arc(5 + bak, -12, 1.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
  }

  function cizBayrakVeKale() {
    /* Ara Bayrak (Checkpoint) */
    if (seviye.araBayrakX) {
      const ax = seviye.araBayrakX - kameraX;
      if (ax > -40 && ax < CW + 40) {
        ctx.fillStyle = '#4B5563';
        ctx.fillRect(ax - 3, GROUND_Y - 72, 6, 72);
        ctx.beginPath();
        ctx.moveTo(ax + 3, GROUND_Y - 70);
        ctx.lineTo(ax + 34, GROUND_Y - 58);
        ctx.lineTo(ax + 3, GROUND_Y - 44);
        ctx.closePath();
        ctx.fillStyle = seviye.araBayrakAlindi ? '#22C55E' : '#F59E0B';
        ctx.fill();
        ctx.strokeStyle = '#2B3044';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    }

    /* Bitiş Bayrak Direği */
    const bx = seviye.bayrakX - kameraX;
    if (bx > -60 && bx < CW + 180) {
      /* Kaide */
      yuvarlakKutu(bx - 16, GROUND_Y - 16, 32, 16, 4);
      ctx.fillStyle = '#94A3B8';
      ctx.fill();
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      /* Uzun direk */
      ctx.fillStyle = '#E2E8F0';
      ctx.fillRect(bx - 4, seviye.bayrakY, 8, seviye.bayrakH - 14);
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 2;
      ctx.strokeRect(bx - 4, seviye.bayrakY, 8, seviye.bayrakH - 14);

      /* Tepedeki Altın Yıldız */
      cizYildiz(bx, seviye.bayrakY - 6, 16, 7.5, '#FFD43B', '#B87600');

      /* Dalgalanan Halp Bayrağı */
      const bayrakUst = seviye.bayrakY + 14 + seviye.bayrakInis * 110;
      ctx.beginPath();
      ctx.moveTo(bx + 4, bayrakUst);
      ctx.lineTo(bx + 54, bayrakUst + 16);
      ctx.lineTo(bx + 4, bayrakUst + 34);
      ctx.closePath();
      ctx.fillStyle = '#E63946';
      ctx.fill();
      ctx.strokeStyle = '#9B1D26';
      ctx.lineWidth = 2.2;
      ctx.stroke();
      cizYildiz(bx + 20, bayrakUst + 17, 7, 3.3, '#FFE066', null);

      /* Sevimli Halp Kalesi */
      const kx = seviye.kaleX - kameraX;
      ctx.fillStyle = '#FFF3DF';
      ctx.strokeStyle = '#7C5835';
      ctx.lineWidth = 2.6;
      yuvarlakKutu(kx, GROUND_Y - 82, 74, 82, 6);
      ctx.fill();
      ctx.stroke();

      /* Kale burçları */
      for (let b = 0; b < 3; b++) {
        ctx.fillStyle = '#E63946';
        ctx.fillRect(kx + 2 + b * 25, GROUND_Y - 96, 18, 16);
        ctx.strokeRect(kx + 2 + b * 25, GROUND_Y - 96, 18, 16);
      }

      /* Kale kapısı */
      ctx.fillStyle = '#4A3222';
      ctx.beginPath();
      ctx.arc(kx + 37, GROUND_Y - 26, 15, Math.PI, 0);
      ctx.lineTo(kx + 52, GROUND_Y);
      ctx.lineTo(kx + 22, GROUND_Y);
      ctx.closePath();
      ctx.fill();
    }
  }

  /* Kahramanımız HALP'in 2D Mario Platformer Çizimi (ortak/halp.js ile uyumlu!) */
  function cizHalp() {
    if (halp.dokunulmaz > 0 && Math.floor(halp.dokunulmaz * 14) % 2 === 0) return;

    const sx = halp.x - kameraX + halp.w / 2;
    const sy = halp.y + halp.h;

    ctx.save();
    ctx.translate(sx, sy);

    /* Süper Kalkan gökkuşağı halesi */
    if (halp.kalkan) {
      const rNabiz = 27 + Math.sin(dunyaZaman * 8) * 2.5;
      ctx.beginPath();
      ctx.arc(0, -21, rNabiz, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
      ctx.fill();
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 3;
      ctx.stroke();
    }

    /* Gökkuşağı Hız Yıldızı parıltısı */
    if (halp.hizSure > 0) {
      const rHiz = 30 + Math.sin(dunyaZaman * 16) * 3;
      const gRenkler = ['#FF595E', '#FFCA3A', '#8AC926', '#38BDF8', '#A855F7'];
      ctx.beginPath();
      ctx.arc(0, -22, rHiz, 0, Math.PI * 2);
      ctx.strokeStyle = gRenkler[Math.floor(dunyaZaman * 12) % gRenkler.length];
      ctx.lineWidth = 4;
      ctx.stroke();
    }

    if (window.CocukYoldas && typeof window.CocukYoldas.canvasCiz === 'function') {
      window.CocukYoldas.canvasCiz(ctx, -halp.yon * 34, -40, dunyaZaman);
    }

    const boyOlcek = halp.buyuk ? 1.26 : 1;
    ctx.scale(halp.yon * boyOlcek, boyOlcek);

    const kostum = (window.CocukHalp && typeof window.CocukHalp.aktifKostum === 'function')
      ? window.CocukHalp.aktifKostum()
      : 'klasik';
    const parlamaBilgi = (window.CocukHalp && typeof window.CocukHalp.parlamaBilgisi === 'function')
      ? window.CocukHalp.parlamaBilgisi()
      : { maxIsilti: 0, maxPlus: 0 };
    const kosu = halp.yerde && Math.abs(halp.vx) > 20 ? Math.sin(halp.kosuFaz) : 0;
    const havada = !halp.yerde;

    /* Parlatılmış kıyafet ışığı (Yıldız Işıltısı ★1..★5) */
    if (parlamaBilgi.maxIsilti > 0) {
      const i = parlamaBilgi.maxIsilti;
      const renk = i >= 5 ? 'rgba(253,224,71,0.34)' : (i >= 3 ? 'rgba(251,191,36,0.28)' : 'rgba(56,189,248,0.26)');
      ctx.save();
      ctx.fillStyle = renk;
      ctx.beginPath();
      ctx.arc(0, -22, 18 + i * 2 + Math.sin(dunyaZaman * 7) * 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    /* 0. Arka Kostüm Katmanı (Pelerinler / Ejder Kanatları) */
    if (kostum === 'pelerin' || kostum === 'sovalye' || kostum === 'savasci') {
      const dalga = Math.sin(dunyaZaman * 12) * 3 + (havada ? 4 : 0);
      ctx.fillStyle = kostum === 'sovalye' ? '#1D4ED8' : (kostum === 'savasci' ? '#B91C1C' : '#E63946');
      ctx.strokeStyle = kostum === 'sovalye' ? '#1E3A8A' : '#7F1D1D';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-6, -22);
      ctx.quadraticCurveTo(-20, -14 + dalga, -22, -4 + dalga);
      ctx.lineTo(-8, -7);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (kostum === 'kanat' || kostum === 'ejder') {
      const cirp = Math.sin(dunyaZaman * 14) * 5;
      ctx.fillStyle = kostum === 'ejder' ? '#7C3AED' : '#FF9F1C';
      ctx.strokeStyle = kostum === 'ejder' ? '#4C1D95' : '#8F4B00';
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.moveTo(-8, -19);
      ctx.quadraticCurveTo(-24, -30 + cirp, -22, -16 + cirp * 0.5);
      ctx.quadraticCurveTo(-18, -10, -8, -12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    /* 1. Bacaklar ve Ayakkabılar */
    const solBacakAci = havada ? -0.45 : kosu * 0.55;
    const sagBacakAci = havada ? 0.45 : -kosu * 0.55;
    const pantRenk = kostum === 'millitakim' ? '#FFFFFF'
      : (kostum === 'astronot' ? '#E2E8F0'
        : (kostum === 'sovalye' ? '#94A3B8'
          : (kostum === 'ejder' ? '#5B21B6' : '#353A44')));

    ctx.save();
    ctx.translate(-5, -10);
    ctx.rotate(solBacakAci);
    ctx.fillStyle = pantRenk;
    ctx.fillRect(-3.5, 0, 7, 7);
    yuvarlakKutu(-5, 5, 11, 6, 3);
    ctx.fillStyle = kostum === 'ejder' ? '#F59E0B' : (kostum === 'astronot' ? '#38BDF8' : '#E63946');
    ctx.fill();
    ctx.strokeStyle = '#2B3044';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.translate(5, -10);
    ctx.rotate(sagBacakAci);
    ctx.fillStyle = pantRenk;
    ctx.fillRect(-3.5, 0, 7, 7);
    yuvarlakKutu(-4, 5, 11, 6, 3);
    ctx.fillStyle = kostum === 'ejder' ? '#F59E0B' : (kostum === 'astronot' ? '#38BDF8' : '#E63946');
    ctx.fill();
    ctx.strokeStyle = '#2B3044';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();

    /* 2. Üst Kıyafet / Zırh / Milli Forma */
    const govdeRenk = {
      millitakim: '#DC2626', kasif: '#22A559', korsan: '#1E3A8A',
      astronot: '#F8FAFC', sihirbaz: '#3730A3', sovalye: '#CBD5E1',
      savasci: '#991B1B', pelerin: '#2563EB', ejder: '#6D28D9'
    }[kostum] || '#4B525E';

    yuvarlakKutu(-11, -24, 22, 16, 6);
    ctx.fillStyle = govdeRenk;
    ctx.fill();
    ctx.strokeStyle = '#2E333C';
    ctx.lineWidth = 2;
    ctx.stroke();

    if (kostum === 'millitakim') {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(-10, -19, 20, 5);
    } else if (kostum === 'klasik') {
      ctx.fillStyle = '#687282';
      ctx.beginPath();
      ctx.moveTo(-8, -22);
      ctx.lineTo(0, -14);
      ctx.lineTo(-9, -11);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#B5BDC9';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(1, -18);
      ctx.lineTo(1, -9);
      ctx.stroke();
    } else {
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(-4, -24);
      ctx.lineTo(1, -18);
      ctx.lineTo(6, -24);
      ctx.closePath();
      ctx.fill();
    }

    /* Sallanan ön kol */
    ctx.save();
    ctx.translate(8, -21);
    ctx.rotate(havada ? -0.9 : -kosu * 0.6);
    yuvarlakKutu(-3, 0, 6.5, 11, 3);
    ctx.fillStyle = govdeRenk;
    ctx.fill();
    ctx.strokeStyle = '#2E333C';
    ctx.lineWidth = 1.7;
    ctx.stroke();
    ctx.restore();

    /* 3. Chibi Yuvarlak Kafa (Logo Halp ile uyumlu) */
    ctx.beginPath();
    ctx.arc(0, -33, 12.5, 0, Math.PI * 2);
    ctx.fillStyle = '#FFF0DC';
    ctx.fill();
    ctx.strokeStyle = '#5C3419';
    ctx.lineWidth = 2;
    ctx.stroke();

    /* 4. Parlak Altın-Sarı Saçlar (Logo Halp) */
    ctx.beginPath();
    ctx.moveTo(-12.5, -33);
    ctx.quadraticCurveTo(-15, -43, -8, -46);
    ctx.quadraticCurveTo(-2, -50, 7, -47);
    ctx.quadraticCurveTo(15, -45, 13, -34);
    ctx.quadraticCurveTo(9, -38, 5, -36);
    ctx.quadraticCurveTo(0, -39, -4, -36);
    ctx.quadraticCurveTo(-9, -38, -12.5, -33);
    ctx.closePath();
    ctx.fillStyle = '#FBC93D';
    ctx.fill();
    ctx.strokeStyle = '#6B421A';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#FEF08A';
    ctx.beginPath();
    ctx.ellipse(-2, -43, 5.5, 2.2, -0.15, 0, Math.PI * 2);
    ctx.fill();

    /* 5. Büyük Parlak Koyu Kahverengi Logo Gözleri */
    ctx.fillStyle = '#3B2214';
    ctx.beginPath();
    ctx.ellipse(-2.2, -31.5, 2.3, 2.8, 0, 0, Math.PI * 2);
    ctx.ellipse(6.2, -31.5, 2.3, 2.8, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-1.5, -32.6, 1, 0, Math.PI * 2);
    ctx.arc(6.9, -32.6, 1, 0, Math.PI * 2);
    ctx.fill();

    /* Pembe yanak */
    ctx.fillStyle = 'rgba(249, 168, 155, 0.72)';
    ctx.beginPath();
    ctx.ellipse(-6.5, -28.5, 2.4, 1.5, 0, 0, Math.PI * 2);
    ctx.ellipse(9, -28.5, 2.4, 1.5, 0, 0, Math.PI * 2);
    ctx.fill();

    /* Gülümseme veya Zıplama Sevinci */
    if (halp.ifade === 'sevinc' || havada) {
      ctx.fillStyle = '#E87A7A';
      ctx.strokeStyle = '#5C3419';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(2.5, -27.5, 3, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.strokeStyle = '#5C3419';
      ctx.lineWidth = 1.7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(2.5, -28.5, 2.8, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    }

    /* 6. Ön Kostüm & Başlık Katmanı (10 Set Tam Destek) */
    if (kostum === 'gozluk') {
      yuvarlakKutu(-6.5, -34.5, 8.5, 5.5, 2.2);
      ctx.fillStyle = '#18B4C9';
      ctx.fill();
      ctx.strokeStyle = '#2B3044';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      yuvarlakKutu(3, -34.5, 8.5, 5.5, 2.2);
      ctx.fill();
      ctx.stroke();
    } else if (kostum === 'pelerin') {
      cizYildiz(2, -16, 4.2, 2, '#FFD43B', '#B87600');
    } else if (kostum === 'millitakim') {
      yuvarlakKutu(-11.5, -42, 23, 4.5, 2);
      ctx.fillStyle = '#DC2626';
      ctx.fill();
      ctx.strokeStyle = '#881337';
      ctx.lineWidth = 1.3;
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(1, -39.8, 1.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (kostum === 'kasif') {
      ctx.fillStyle = '#D4A373';
      ctx.strokeStyle = '#7F4F24';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(0, -43.5, 16, 3.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, -44, 10, Math.PI, 0);
      ctx.closePath();
      ctx.fillStyle = '#E6BE8A';
      ctx.fill();
      ctx.stroke();
    } else if (kostum === 'sovalye' || kostum === 'savasci') {
      ctx.fillStyle = kostum === 'savasci' ? '#F59E0B' : '#CBD5E1';
      ctx.strokeStyle = kostum === 'savasci' ? '#78350F' : '#334155';
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.arc(0, -37, 13.5, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = kostum === 'savasci' ? '#DC2626' : '#2563EB';
      ctx.beginPath();
      ctx.arc(0, -51, 3.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (kostum === 'tac' || kostum === 'ejder') {
      ctx.fillStyle = '#FFD43B';
      ctx.strokeStyle = '#9C6500';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-9, -45);
      ctx.lineTo(-7, -54);
      ctx.lineTo(-2, -49);
      ctx.lineTo(1, -56);
      ctx.lineTo(4, -49);
      ctx.lineTo(9, -54);
      ctx.lineTo(11, -45);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (kostum === 'korsan') {
      ctx.fillStyle = '#2B3044';
      ctx.strokeStyle = '#151822';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-14, -43);
      ctx.quadraticCurveTo(0, -58, 15, -43);
      ctx.quadraticCurveTo(0, -46, -14, -43);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      cizYildiz(1, -48.5, 3.6, 1.7, '#FFD43B', null);
    } else if (kostum === 'sihirbaz') {
      ctx.fillStyle = '#6D4AFF';
      ctx.strokeStyle = '#3D22A8';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(1, -44, 15, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-9, -44.5);
      ctx.lineTo(0, -61);
      ctx.lineTo(10, -44.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      cizYildiz(1, -51, 3.2, 1.5, '#FFD43B', null);
    } else if (kostum === 'astronot') {
      ctx.beginPath();
      ctx.arc(0, -34, 16.5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(165, 232, 255, 0.25)';
      ctx.fill();
      ctx.strokeStyle = '#4F8CF7';
      ctx.lineWidth = 2.2;
      ctx.stroke();
    }

    ctx.restore();
  }

  function cizEfektler() {
    for (let i = 0; i < parcaciklar.length; i++) {
      const p = parcaciklar[i];
      ctx.globalAlpha = Math.max(0, p.omur / p.maksOmur);
      ctx.fillStyle = p.renk;
      ctx.beginPath();
      ctx.arc(p.x - kameraX, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    ctx.font = '900 17px ui-rounded, system-ui, sans-serif';
    ctx.textAlign = 'center';
    for (let i = 0; i < ucanYazilar.length; i++) {
      const u = ucanYazilar[i];
      ctx.globalAlpha = Math.max(0, u.omur / u.maksOmur);
      ctx.strokeStyle = '#2B3044';
      ctx.lineWidth = 3.5;
      ctx.strokeText(u.metin, u.x - kameraX, u.y);
      ctx.fillStyle = u.renk;
      ctx.fillText(u.metin, u.x - kameraX, u.y);
    }
    ctx.globalAlpha = 1;
  }

  function cizGucler() {
    for (let i = 0; i < seviye.gucler.length; i++) {
      const g = seviye.gucler[i];
      if (g.alindi) continue;
      const sx = g.x - kameraX;
      if (sx + g.w < -20 || sx > CW + 20) continue;

      if (g.tip === 'mantar') {
        /* Klasik Mario Süper Mantarı */
        const cx = sx + g.w / 2;
        const cy = g.y + g.h;
        ctx.fillStyle = '#FFF1D6';
        ctx.strokeStyle = '#5A3E2B';
        ctx.lineWidth = 2;
        yuvarlakKutu(cx - 8, cy - 13, 16, 13, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#E63946';
        ctx.beginPath();
        ctx.arc(cx, cy - 12, 14, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx - 5, cy - 19, 3.2, 0, Math.PI * 2);
        ctx.arc(cx + 5, cy - 18, 2.8, 0, Math.PI * 2);
        ctx.fill();
      } else {
        /* Gökkuşağı Hız Yıldızı */
        const renkler = ['#FFD43B', '#FF6B6B', '#38BDF8', '#32C86D'];
        const renk = renkler[Math.floor(dunyaZaman * 10) % renkler.length];
        cizYildiz(sx + g.w / 2, g.y + g.h / 2, 15, 7, renk, '#2B3044');
      }
    }
  }

  function cizBoss() {
    if (!seviye.boss || !seviye.boss.canli) return;
    const boss = seviye.boss;
    const sx = boss.x - kameraX;
    if (sx + boss.w < -60 || sx > CW + 80) return;

    /* Altın Yıldız Bariyeri (Boss yenilince kaybolur) */
    const barX = boss.bariyerX - kameraX;
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 209, 51, 0.75)';
    ctx.lineWidth = 5;
    ctx.setLineDash([10, 8]);
    ctx.beginPath();
    ctx.moveTo(barX, GROUND_Y);
    ctx.lineTo(barX, GROUND_Y - 190);
    ctx.stroke();
    ctx.restore();

    if (boss.hasarFlaş > 0 && Math.floor(boss.hasarFlaş * 18) % 2 === 0) return;

    ctx.save();
    const cx = sx + boss.w / 2;
    const cy = boss.y + boss.h;
    ctx.translate(cx, cy);

    /* Ayaklar */
    const adim = Math.sin(dunyaZaman * 9) * 4;
    ctx.fillStyle = '#3B251B';
    ctx.beginPath();
    ctx.ellipse(-15, -5 + Math.max(0, adim), 10, 6, 0, 0, Math.PI * 2);
    ctx.ellipse(15, -5 + Math.max(0, -adim), 10, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    /* Gövde (Dünyaya göre Dev Mantar Kralı / Altın Kum Kralı / Fırtına Kralı) */
    if (boss.tip === 'mantar') {
      ctx.fillStyle = '#FFE4C9';
      ctx.strokeStyle = '#4A2B1D';
      ctx.lineWidth = 3;
      yuvarlakKutu(-20, -34, 40, 28, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#9333EA';
      ctx.beginPath();
      ctx.arc(0, -32, 33, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#F3E8FF';
      ctx.beginPath();
      ctx.arc(-13, -46, 5.5, 0, Math.PI * 2);
      ctx.arc(13, -45, 5, 0, Math.PI * 2);
      ctx.fill();
    } else if (boss.tip === 'bocek') {
      ctx.fillStyle = '#F59E0B';
      ctx.strokeStyle = '#78350F';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, -26, 31, Math.PI, 0);
      ctx.lineTo(31, -8);
      ctx.lineTo(-31, -8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.fillStyle = '#6D28D9';
      ctx.strokeStyle = '#3B0764';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(-14, -28, 20, 0, Math.PI * 2);
      ctx.arc(14, -28, 20, 0, Math.PI * 2);
      ctx.arc(0, -40, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    /* Sevimli Boss Gözleri + Altın Taç */
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-10, -24, 6.5, 0, Math.PI * 2);
    ctx.arc(10, -24, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2B3044';
    ctx.beginPath();
    ctx.arc(-10, -24, 3.2, 0, Math.PI * 2);
    ctx.arc(10, -24, 3.2, 0, Math.PI * 2);
    ctx.fill();

    /* Altın Boss Tacı */
    ctx.fillStyle = '#FFD43B';
    ctx.strokeStyle = '#9C6500';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-16, -61);
    ctx.lineTo(-13, -76);
    ctx.lineTo(-5, -67);
    ctx.lineTo(0, -79);
    ctx.lineTo(5, -67);
    ctx.lineTo(13, -76);
    ctx.lineTo(16, -61);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    /* Boss İsim & 3 Kalp Can Barı */
    ctx.font = '900 13px ui-rounded, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#2B3044';
    ctx.fillText(boss.ad, 0, -96);
    let canYazi = '';
    for (let h = 0; h < boss.maksCan; h++) canYazi += h < boss.can ? '❤️' : '🤍';
    ctx.font = '14px sans-serif';
    ctx.fillText(canYazi, 0, -82);

    ctx.restore();
  }

  function cizSahne() {
    if (!seviye) return;
    cizArkaPlan(seviye.dunya);
    cizZeminler(seviye.dunya);
    cizBayrakVeKale();
    cizBloklar(seviye.dunya);
    cizYaylar();
    cizAltinlar();
    cizGucler();
    cizDusmanlar();
    cizBoss();
    cizHalp();
    cizEfektler();
  }

  function rehberAcikMi() {
    const el = document.getElementById('halp-rehber-katman');
    return !!(el && !el.classList.contains('gizli'));
  }

  function oyunDongusu(simdi) {
    if (!oyunCalisiyor) return;
    const dt = Math.min(0.035, Math.max(0.001, (simdi - sonZaman) / 1000));
    sonZaman = simdi;
    if (!rehberAcikMi() && !quizAcik) {
      guncelle(dt);
    }
    cizSahne();
    rafId = requestAnimationFrame(oyunDongusu);
  }

  /* ========================================================================
     DOKUNMATİK KUMANDA + KLAVYE BAĞLANTILARI
     ======================================================================== */
  function kumandaBagla(btn, alan, ziplamaMi) {
    const bas = (e) => {
      e.preventDefault();
      girdi[alan] = true;
      btn.classList.add('basili');
      if (ziplamaMi) halp.jumpBuf = JUMP_BUFFER;
    };
    const birak = (e) => {
      e.preventDefault();
      girdi[alan] = false;
      btn.classList.remove('basili');
    };
    btn.addEventListener('pointerdown', bas);
    btn.addEventListener('pointerup', birak);
    btn.addEventListener('pointercancel', birak);
    btn.addEventListener('pointerleave', birak);
  }

  function olaylariBagla() {
    kumandaBagla(dom.btnSol, 'dokunSol', false);
    kumandaBagla(dom.btnSag, 'dokunSag', false);
    kumandaBagla(dom.btnZipla, 'dokunZipla', true);

    window.addEventListener('keydown', (e) => {
      if (!oyunCalisiyor) return;
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        e.preventDefault();
        girdi.klavyeSol = true;
        dom.btnSol.classList.add('basili');
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        e.preventDefault();
        girdi.klavyeSag = true;
        dom.btnSag.classList.add('basili');
      } else if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') {
        e.preventDefault();
        if (!girdi.klavyeZipla) halp.jumpBuf = JUMP_BUFFER;
        girdi.klavyeZipla = true;
        dom.btnZipla.classList.add('basili');
      }
    });

    window.addEventListener('keyup', (e) => {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        girdi.klavyeSol = false;
        dom.btnSol.classList.remove('basili');
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        girdi.klavyeSag = false;
        dom.btnSag.classList.remove('basili');
      } else if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') {
        girdi.klavyeZipla = false;
        dom.btnZipla.classList.remove('basili');
      }
    });

    /* Süper Kalkan yardımı butonu */
    const kalkanVer = () => {
      if (!oyunCalisiyor || zaferAnimasyon) return;
      halp.kalkan = true;
      if (halp.kalp < 3) halp.kalp = 3;
      sesKalkan();
      parcacikSac(halp.x + halp.w / 2, halp.y + halp.h / 2, '#38BDF8', 14);
      balonGuncelle(`Süper Kalkan ve tam can hazır ${oyuncuAd()}! Haydi bayrağa!`, 'basari', 'sevinc');
      if (window.CocukSes) window.CocukSes.halpKonus('ipucu');
      hudGuncelle();
    };
    dom.btnKalkan.addEventListener('click', kalkanVer);
    if (dom.btnYatayKalkan) dom.btnYatayKalkan.addEventListener('click', kalkanVer);

    dom.btnYeniOyun.addEventListener('click', () => bolumBaslat(aktifBolumNo));
    dom.btnHaritayaDon.addEventListener('click', () => {
      yatayTamEkranKapat();
      haritayaDon();
    });
    if (dom.btnYatayHarita) {
      dom.btnYatayHarita.addEventListener('click', () => {
        yatayTamEkranKapat();
        haritayaDon();
      });
    }

    if (dom.btnYatayTamEkran) {
      dom.btnYatayTamEkran.addEventListener('click', yatayTamEkranAc);
    }
    if (dom.btnYatayCikis) {
      dom.btnYatayCikis.addEventListener('click', yatayTamEkranKapat);
    }

    dom.btnSiradaki.addEventListener('click', () => {
      const dunya = DUNYALAR.find((d) => d.id === seciliDunyaId) || DUNYALAR[0];
      bolumBaslat(siradakiBolumBul(dunya));
    });

    const oyunSesiDegistir = () => {
      if (window.CocukSes) window.CocukSes.degistir();
      sesButonGuncelle();
    };
    dom.btnSes.addEventListener('click', () => setTimeout(sesButonGuncelle, 0));
    dom.btnSesOyun.addEventListener('click', oyunSesiDegistir);
    if (dom.btnYataySes) dom.btnYataySes.addEventListener('click', oyunSesiDegistir);

    window.addEventListener('resize', canvasBoyutPlanla);
    window.addEventListener('orientationchange', () => setTimeout(() => canvasBoyutGuncelle(true), 220));
    document.addEventListener('fullscreenchange', () => {
      if (!document.fullscreenElement && document.body.classList.contains('yatay-tam-ekran')) {
        /* Kullanıcı sistem geri tuşuyla tam ekrandan çıkarsa sınıfı temizle */
        if (window.innerWidth < window.innerHeight || window.innerHeight > 540) {
          document.body.classList.remove('yatay-tam-ekran');
        }
      }
      canvasBoyutGuncelle(true);
    });

    /* İsim girişi senkronizasyonu */
    if (window.CocukOyuncu) {
      dom.isimInput.value = window.CocukOyuncu.isim() || '';
      dom.isimInput.addEventListener('input', () => {
        window.CocukOyuncu.kaydet(dom.isimInput.value);
        dom.haritaSelam.textContent = `Hoş geldin, ${oyuncuAd()}!`;
      });
    }

    /* Zafer modal butonları */
    dom.btnZaferSonraki.addEventListener('click', () => {
      const sonraki = Math.min(TOPLAM_BOLUM, aktifBolumNo + 1);
      if (bolumAcikMi(sonraki)) bolumBaslat(sonraki);
      else {
        yatayTamEkranKapat();
        haritayaDon();
      }
    });
    dom.btnZaferTekrar.addEventListener('click', () => bolumBaslat(aktifBolumNo));
    dom.btnZaferHarita.addEventListener('click', () => {
      yatayTamEkranKapat();
      haritayaDon();
    });
    dom.btnZaferDinle.addEventListener('click', () => {
      if (sonBilgi && sonBilgi.id && window.CocukSes) {
        window.CocukSes.halpKonus(`bilgi_${sonBilgi.id}`, sonBilgi.metin);
      }
    });
  }

  function yatayModAktifMi() {
    return document.body.classList.contains('yatay-tam-ekran') ||
      (window.innerWidth > window.innerHeight && window.innerHeight <= 540);
  }

  let boyutTimer = null;
  function canvasBoyutGuncelle() {
    if (!dom.canvas) return;
    /* Yatay mobil modda sabit 896x420 geniş ekran kullan: adres çubuğu oynasa bile tuval ASLA titreyip sıfırlanmaz */
    const yeniCW = (yatayModAktifMi() && window.innerWidth > window.innerHeight) ? 896 : 720;
    if (CW !== yeniCW || dom.canvas.width !== yeniCW) {
      CW = yeniCW;
      dom.canvas.width = CW;
      dom.canvas.height = CH;
    }
  }

  function canvasBoyutPlanla() {
    if (boyutTimer) clearTimeout(boyutTimer);
    boyutTimer = setTimeout(canvasBoyutGuncelle, 180);
  }

  function yatayTamEkranAc() {
    document.body.classList.add('yatay-tam-ekran');
    const el = document.documentElement;
    const req = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
    const kilitDene = () => {
      try {
        if (screen.orientation && typeof screen.orientation.lock === 'function') {
          screen.orientation.lock('landscape').catch(() => {});
        }
      } catch (_) {}
    };
    if (req) {
      try {
        const res = req.call(el);
        if (res && typeof res.then === 'function') {
          res.then(kilitDene).catch(() => {});
        } else {
          kilitDene();
        }
      } catch (_) {}
    } else if (window.innerWidth < window.innerHeight) {
      balonGuncelle('Telefonunu yan çevir, oyun otomatik yatay tam ekran olur!', 'basari', 'mutlu');
    }
    setTimeout(canvasBoyutGuncelle, 120);
  }

  function yatayTamEkranKapat() {
    document.body.classList.remove('yatay-tam-ekran');
    try {
      if (screen.orientation && typeof screen.orientation.unlock === 'function') {
        screen.orientation.unlock();
      }
    } catch (_) {}
    try {
      const exitFn = document.exitFullscreen || document.webkitExitFullscreen || document.msExitFullscreen;
      if (exitFn && (document.fullscreenElement || document.webkitFullscreenElement)) {
        const res = exitFn.call(document);
        if (res && typeof res.catch === 'function') res.catch(() => {});
      }
    } catch (_) {}
    setTimeout(canvasBoyutGuncelle, 80);
  }

  /* ========================================================================
     BAŞLATMA VE DOĞRULAMA API
     ======================================================================== */
  function baslat() {
    if (window.CocukEkran && typeof window.CocukEkran.baslat === 'function') {
      window.CocukEkran.baslat();
    }
    sesButonGuncelle();
    olaylariBagla();
    canvasBoyutGuncelle();
    haritaCiz();
  }

  /* Otomatik 60-bölüm ulaşılabilirlik & test yardımcısı */
  window.__HALP_MACERA_DEBUG__ = {
    bolumUret,
    bolumBaslat,
    halpDurum: () => ({
      x: halp.x, y: halp.y, kalp: halp.kalp, kalkan: halp.kalkan,
      buyuk: halp.buyuk, hizSure: halp.hizSure,
      altin: alinanAltin, toplamAltin, cw: CW,
      canliYildiz: canliYildizHesapla(), sonZaferKlip,
      bossCan: seviye && seviye.boss ? seviye.boss.can : null
    }),
    bossaGotur: () => {
      if (seviye && seviye.boss && oyunCalisiyor) {
        halp.x = seviye.boss.minX - 20;
        halp.y = GROUND_Y - halp.h;
      }
    },
    quizAcTest: () => {
      if (seviye && oyunCalisiyor) {
        const b = seviye.bloklar.find((x) => x.tip === 'soru' && !x.kullanildi);
        if (b) kutuVuruldu(b);
      }
    },
    bayragaGotur: () => {
      if (seviye && oyunCalisiyor) {
        if (seviye.boss) seviye.boss.canli = false;
        halp.x = seviye.bayrakX - 10;
        halp.y = GROUND_Y - halp.h;
      }
    },
    dogrula60Bolum: () => {
      const sorunlar = [];
      for (let b = 1; b <= TOPLAM_BOLUM; b++) {
        const s = bolumUret(b);
        /* Zemin boşluklarını (hareketli platform yoksa) kontrol et: maks 136px */
        for (let i = 0; i < s.zeminler.length - 1; i++) {
          const z1 = s.zeminler[i];
          const z2 = s.zeminler[i + 1];
          const gap = z2.x - (z1.x + z1.w);
          const kopruVar = s.hareketliler.some((h) => h.basX + h.w > z1.x + z1.w - 20 && h.basX < z2.x + 20);
          if (gap > 140 && !kopruVar) {
            sorunlar.push(`Bölüm ${b}: boşluk=${gap}px köprüsüz`);
          }
        }
        if (s.bayrakX <= 400 || s.bayrakX >= s.toplamGenislik) {
          sorunlar.push(`Bölüm ${b}: geçersiz bayrakX=${s.bayrakX}`);
        }
        if (s.altinlar.length < 5) {
          sorunlar.push(`Bölüm ${b}: az altın=${s.altinlar.length}`);
        }
      }
      return { toplam: TOPLAM_BOLUM, sorunlar };
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', baslat);
  } else {
    baslat();
  }
})();
