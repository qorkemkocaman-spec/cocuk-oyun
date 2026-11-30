/* ==========================================================================
   Halp — Müzik ve Ritim Bahçesi (oyunlar/muzik/game.js)
   - 60 bölümlü (3 dünya × 20 bölüm) renkli ksilofon & kulak eğitimi macerası:
     • Dünya 1 (1–20): Ksilofon Eko (dinle ve renkli ksilofonla melodiyi tekrarla)
     • Dünya 2 (21–40): Enstrüman Orkestrası (8 gerçekçi Web Audio çalgıyı tanı)
     • Dünya 3 (41–60): Renkli Nota Şarkıları (Montessori renkli nota ile şarkı çal)
   - 5 bölümde sonraki dünyayı açma kuralı (DUNYA_ACMA_HEDEF = 5)
   - Ortak yıldız havuzu (CocukYildiz) ve Halp'in onaylı çocuk sesi
   ========================================================================== */
(function () {
  'use strict';

  const PROGRESS_KEY = 'cocuk_oyun_muzik_saga_v1';
  const DUNYA_ACMA_HEDEF = 5;

  const NOTALAR = [
    { id: 0, ad: 'Do', freq: 261.63, renk: '#FF595E', koyu: '#C72E34', boy: 132 },
    { id: 1, ad: 'Re', freq: 293.66, renk: '#FF924C', koyu: '#C9611C', boy: 124 },
    { id: 2, ad: 'Mi', freq: 329.63, renk: '#FFCA3A', koyu: '#C48F00', boy: 116 },
    { id: 3, ad: 'Fa', freq: 349.23, renk: '#2EC982', koyu: '#17945A', boy: 108 },
    { id: 4, ad: 'Sol', freq: 392.00, renk: '#3D8BFF', koyu: '#1D5DC7', boy: 100 },
    { id: 5, ad: 'La', freq: 440.00, renk: '#8A5CF6', koyu: '#5F33C7', boy: 94 }
  ];

  /* Çocukların çok sevdiği tanıdık melodi motifleri (0=Do..5=La) */
  const SARKI_MOTIFLERI = [
    { ad: 'Yıldız Melodisi', notalar: [0, 0, 4, 4, 5, 5, 4] },
    { ad: 'Neşeli Merdiven', notalar: [0, 1, 2, 3, 4] },
    { ad: 'Gökkuşağı İnişi', notalar: [4, 3, 2, 1, 0] },
    { ad: 'Küçük Kurbağa', notalar: [2, 2, 3, 4, 4, 3, 2] },
    { ad: 'Mini Mini Kuş', notalar: [0, 2, 4, 2, 0] },
    { ad: 'Zıplayan Notalar', notalar: [0, 1, 2, 0, 2, 4] },
    { ad: 'Bahçe Şarkısı', notalar: [4, 4, 2, 3, 2, 0] },
    { ad: 'Kırmızı Balık', notalar: [2, 3, 4, 4, 5, 4] },
    { ad: 'Sabah Neşesi', notalar: [0, 2, 3, 4, 3, 2] },
    { ad: 'Ritim Dansı', notalar: [0, 0, 2, 2, 4, 2, 0] }
  ];

  /* ========================================================================
     1. 3 Dünya ve 60 Bölüm Tanımı
     ======================================================================== */
  const DUNYALAR = [
    {
      id: 'dunya-1',
      sinif: 'dunya-eko',
      btnSinif: 'dunya-1',
      ad: 'Ksilofon Eko',
      kisaAd: 'Ksilofon',
      boyutEtiket: 'Melodi',
      altAciklama: 'Halp’in çaldığı notaları dinle ve aynı sırayla çal!',
      ilkBolum: 1,
      sonBolum: 20
    },
    {
      id: 'dunya-2',
      sinif: 'dunya-orkestra',
      btnSinif: 'dunya-2',
      ad: 'Enstrüman Orkestrası',
      kisaAd: 'Çalgılar',
      boyutEtiket: 'Ses Tanı',
      altAciklama: 'Müzik aletinin sesini dinle ve hangisi olduğunu bul!',
      ilkBolum: 21,
      sonBolum: 40
    },
    {
      id: 'dunya-3',
      sinif: 'dunya-sarki',
      btnSinif: 'dunya-3',
      ad: 'Renkli Nota Şarkıları',
      kisaAd: 'Şarkılar',
      boyutEtiket: '6 Tuş',
      altAciklama: 'Renkli notaları takip et ve mini şarkıları kendin çal!',
      ilkBolum: 41,
      sonBolum: 60
    }
  ];

  function bolumleriOlustur() {
    const liste = [];
    for (let i = 0; i < 20; i++) {
      const no = 1 + i;
      const tusAdet = i < 6 ? 4 : i < 13 ? 5 : 6;
      const diziUzunluk = i < 5 ? 2 : i < 11 ? 3 : i < 16 ? 4 : 5;
      const h3 = 38 + Math.floor(i / 2) * 4;
      liste.push({
        no,
        dunyaId: 'dunya-1',
        tip: 'eko',
        konuKisa: `${diziUzunluk} Nota`,
        turSayisi: 4,
        tusAdet,
        diziUzunluk,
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
        tip: 'enstruman',
        konuKisa: 'Orkestra',
        turSayisi: 5,
        secenekAdet: i < 8 ? 3 : 4,
        hedef3: h3,
        hedef2: Math.round(h3 * 1.75)
      });
    }
    for (let i = 0; i < 20; i++) {
      const no = 41 + i;
      const h3 = 48 + Math.floor(i / 2) * 4;
      liste.push({
        no,
        dunyaId: 'dunya-3',
        tip: 'sarki',
        konuKisa: i < 10 ? 'Nota Oku' : 'Gizli Nota',
        turSayisi: 4,
        tusAdet: 6,
        gizliNotaSayisi: i < 10 ? 0 : i < 15 ? 1 : 2,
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
     2. Web Audio API Müzik ve Enstrüman Sentez Motoru (%100 Çevrimdışı)
     ======================================================================== */
  let muzCtx = null;

  function audioCtxAl() {
    if (window.CocukSes && !window.CocukSes.acikMi()) return null;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!muzCtx) muzCtx = new AC();
      if (muzCtx.state === 'suspended') muzCtx.resume().catch(() => {});
      return muzCtx;
    } catch (_) {
      return null;
    }
  }

  function ksilofonCal(notaId, basGecikme) {
    const ctx = audioCtxAl();
    const nota = NOTALAR[notaId];
    if (!ctx || !nota) return;
    const t0 = ctx.currentTime + (basGecikme || 0);

    // Sıcak marimba / ksilofon temel tonu + üst armonik
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const g1 = ctx.createGain();
    const g2 = ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(nota.freq, t0);
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(nota.freq * 2, t0);

    g1.gain.setValueAtTime(0.0001, t0);
    g1.gain.linearRampToValueAtTime(0.28, t0 + 0.01);
    g1.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.55);

    g2.gain.setValueAtTime(0.0001, t0);
    g2.gain.linearRampToValueAtTime(0.09, t0 + 0.008);
    g2.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.22);

    osc1.connect(g1); g1.connect(ctx.destination);
    osc2.connect(g2); g2.connect(ctx.destination);

    osc1.start(t0); osc1.stop(t0 + 0.58);
    osc2.start(t0); osc2.stop(t0 + 0.25);
  }

  function tonCal(ctx, freq, t0, sure, tip, ses, bitisFreq) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = tip || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    if (bitisFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(30, bitisFreq), t0 + sure);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(ses || 0.18, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + sure);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + sure + 0.03);
  }

  function gurultuVurus(ctx, t0, sure, ses) {
    const bufferSize = Math.floor(ctx.sampleRate * sure);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filtre = ctx.createBiquadFilter();
    filtre.type = 'highpass';
    filtre.frequency.value = 1200;
    const g = ctx.createGain();
    g.gain.setValueAtTime(ses || 0.16, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + sure);
    src.connect(filtre);
    filtre.connect(g);
    g.connect(ctx.destination);
    src.start(t0);
  }

  const ENSTRUMANLAR = [
    {
      id: 'piyano', ad: 'Piyano',
      cal: () => {
        const ctx = audioCtxAl(); if (!ctx) return;
        const now = ctx.currentTime;
        [261.63, 329.63, 392.00, 523.25].forEach((f, idx) => {
          tonCal(ctx, f, now + idx * 0.22, 0.55, 'triangle', 0.2);
          tonCal(ctx, f * 2, now + idx * 0.22, 0.28, 'sine', 0.06);
        });
      },
      svg: `<svg viewBox="0 0 80 80" fill="none"><rect x="10" y="20" width="60" height="44" rx="8" fill="#2B3044" stroke="#181C29" stroke-width="2.6"/><rect x="15" y="26" width="12" height="32" rx="2" fill="#FFFFFF"/><rect x="28" y="26" width="12" height="32" rx="2" fill="#FFFFFF"/><rect x="41" y="26" width="12" height="32" rx="2" fill="#FFFFFF"/><rect x="54" y="26" width="11" height="32" rx="2" fill="#FFFFFF"/><rect x="23" y="26" width="8" height="19" rx="2" fill="#2B3044"/><rect x="36" y="26" width="8" height="19" rx="2" fill="#2B3044"/><rect x="49" y="26" width="8" height="19" rx="2" fill="#2B3044"/></svg>`
    },
    {
      id: 'davul', ad: 'Davul',
      cal: () => {
        const ctx = audioCtxAl(); if (!ctx) return;
        const now = ctx.currentTime;
        tonCal(ctx, 130, now, 0.26, 'sine', 0.34, 48);
        gurultuVurus(ctx, now + 0.28, 0.12, 0.2);
        tonCal(ctx, 130, now + 0.48, 0.26, 'sine', 0.34, 48);
        gurultuVurus(ctx, now + 0.76, 0.14, 0.22);
      },
      svg: `<svg viewBox="0 0 80 80" fill="none"><rect x="14" y="28" width="52" height="32" rx="8" fill="#FF595E" stroke="#9E1E24" stroke-width="2.6"/><ellipse cx="40" cy="28" rx="26" ry="9" fill="#FFF7DF" stroke="#C99200" stroke-width="2.6"/><path d="M22 36L32 58L42 36L52 58L60 36" stroke="#FFD133" stroke-width="3" stroke-linejoin="round"/><line x1="20" y1="12" x2="36" y2="25" stroke="#8C5932" stroke-width="3.6" stroke-linecap="round"/><circle cx="36" cy="25" r="4" fill="#FFD166"/><line x1="60" y1="12" x2="44" y2="25" stroke="#8C5932" stroke-width="3.6" stroke-linecap="round"/><circle cx="44" cy="25" r="4" fill="#FFD166"/></svg>`
    },
    {
      id: 'flut', ad: 'Flüt',
      cal: () => {
        const ctx = audioCtxAl(); if (!ctx) return;
        const now = ctx.currentTime;
        [587.33, 659.25, 783.99, 659.25].forEach((f, idx) => {
          tonCal(ctx, f, now + idx * 0.26, 0.34, 'sine', 0.18);
        });
      },
      svg: `<svg viewBox="0 0 80 80" fill="none"><g transform="rotate(-30 40 40)"><rect x="8" y="34" width="64" height="12" rx="6" fill="#FFD166" stroke="#B87E00" stroke-width="2.6"/><rect x="16" y="34" width="6" height="12" fill="#FF9F1C"/><circle cx="32" cy="40" r="2.6" fill="#7A4B2A"/><circle cx="42" cy="40" r="2.6" fill="#7A4B2A"/><circle cx="52" cy="40" r="2.6" fill="#7A4B2A"/><circle cx="62" cy="40" r="2.6" fill="#7A4B2A"/></g></svg>`
    },
    {
      id: 'gitar', ad: 'Gitar',
      cal: () => {
        const ctx = audioCtxAl(); if (!ctx) return;
        const now = ctx.currentTime;
        // Sıcak akor arpeji (Do Majör)
        [196.0, 261.63, 329.63, 392.0].forEach((f, idx) => {
          tonCal(ctx, f, now + idx * 0.07, 0.72, 'sawtooth', 0.08);
          tonCal(ctx, f, now + 0.52 + idx * 0.07, 0.72, 'triangle', 0.14);
        });
      },
      svg: `<svg viewBox="0 0 80 80" fill="none"><g transform="rotate(-35 40 40)"><rect x="36" y="8" width="8" height="32" rx="3" fill="#8C5932" stroke="#5A3619" stroke-width="2.2"/><ellipse cx="40" cy="54" rx="18" ry="15" fill="#FF9F1C" stroke="#9C5500" stroke-width="2.6"/><ellipse cx="40" cy="42" rx="13" ry="10" fill="#FF9F1C" stroke="#9C5500" stroke-width="2.4"/><circle cx="40" cy="49" r="6" fill="#5A3619"/><rect x="33" y="59" width="14" height="4" rx="2" fill="#5A3619"/></g></svg>`
    },
    {
      id: 'ksilofon', ad: 'Ksilofon',
      cal: () => {
        [0, 1, 2, 3, 4].forEach((n, idx) => ksilofonCal(n, idx * 0.15));
      },
      svg: `<svg viewBox="0 0 80 80" fill="none"><rect x="10" y="20" width="10" height="42" rx="4" fill="#FF595E" stroke="#9E1E24" stroke-width="2"/><rect x="23" y="24" width="10" height="38" rx="4" fill="#FF9F1C" stroke="#B86B00" stroke-width="2"/><rect x="36" y="28" width="10" height="34" rx="4" fill="#FFD133" stroke="#B88700" stroke-width="2"/><rect x="49" y="32" width="10" height="30" rx="4" fill="#2EC982" stroke="#147D4B" stroke-width="2"/><rect x="62" y="36" width="10" height="26" rx="4" fill="#3D8BFF" stroke="#1D55B3" stroke-width="2"/></svg>`
    },
    {
      id: 'trompet', ad: 'Trompet',
      cal: () => {
        const ctx = audioCtxAl(); if (!ctx) return;
        const now = ctx.currentTime;
        // Parlak trompet fanfarı
        [[392, 0, 0.18], [523.25, 0.2, 0.18], [659.25, 0.4, 0.45]].forEach(([f, t, d]) => {
          tonCal(ctx, f, now + t, d, 'sawtooth', 0.11);
          tonCal(ctx, f, now + t, d, 'square', 0.05);
        });
      },
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M12 40H48L66 26V54L48 40" fill="#FFD133" stroke="#B87E00" stroke-width="2.6" stroke-linejoin="round"/><rect x="10" y="36" width="10" height="8" rx="3" fill="#FF9F1C"/><rect x="26" y="28" width="5" height="14" rx="2" fill="#FF9F1C" stroke="#B87E00" stroke-width="1.8"/><rect x="34" y="28" width="5" height="14" rx="2" fill="#FF9F1C" stroke="#B87E00" stroke-width="1.8"/></svg>`
    },
    {
      id: 'zil', ad: 'Zil',
      cal: () => {
        const ctx = audioCtxAl(); if (!ctx) return;
        const now = ctx.currentTime;
        [0, 0.45].forEach((dt) => {
          tonCal(ctx, 1318.5, now + dt, 0.65, 'sine', 0.16);
          tonCal(ctx, 2637.0, now + dt, 0.45, 'sine', 0.09);
          tonCal(ctx, 3520.0, now + dt, 0.25, 'triangle', 0.05);
        });
      },
      svg: `<svg viewBox="0 0 80 80" fill="none"><path d="M40 16L64 58H16L40 16Z" stroke="#94A3B8" stroke-width="6" stroke-linejoin="round" fill="none"/><path d="M40 16L64 58H16L40 16Z" stroke="#E2E8F0" stroke-width="2" stroke-linejoin="round" fill="none"/><line x1="48" y1="30" x2="70" y2="20" stroke="#475569" stroke-width="4" stroke-linecap="round"/><circle cx="40" cy="12" r="4" fill="#FFD133"/></svg>`
    },
    {
      id: 'keman', ad: 'Keman',
      cal: () => {
        const ctx = audioCtxAl(); if (!ctx) return;
        const now = ctx.currentTime;
        tonCal(ctx, 440, now, 0.45, 'sawtooth', 0.08, 493.88);
        tonCal(ctx, 493.88, now + 0.46, 0.5, 'sawtooth', 0.08, 523.25);
      },
      svg: `<svg viewBox="0 0 80 80" fill="none"><g transform="rotate(-30 40 40)"><rect x="37" y="10" width="6" height="28" rx="2" fill="#5A3619"/><ellipse cx="40" cy="54" rx="16" ry="13" fill="#D96B27" stroke="#7A3110" stroke-width="2.6"/><ellipse cx="40" cy="40" rx="12" ry="9" fill="#D96B27" stroke="#7A3110" stroke-width="2.4"/><line x1="16" y1="54" x2="66" y2="38" stroke="#5A3619" stroke-width="2.8" stroke-linecap="round"/></g></svg>`
    }
  ];

  /* ========================================================================
     3. Yardımcılar ve İlerleme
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
  let kullaniciGiris = [];
  let melodiCaliyor = false;
  let ipucuKullandi = false;
  let kilitli = false;
  let bitti = false;
  let gecenSaniye = 0;
  let zamanlayiciId = null;
  let melodiTimerlar = [];
  let zaferBilgiKlip = null;

  /* ========================================================================
     4. DOM Referansları
     ======================================================================== */
  const $ = (id) => document.getElementById(id);

  const ekranHarita = $('ekran-harita');
  const ekranOyun = $('ekran-oyun');
  const haritaSelam = $('harita-selam');
  const isimInput = $('muz-isim-input');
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
  const notaSerit = $('nota-serit');
  const sesSahne = $('ses-sahne');
  const sesDalga = $('ses-dalga');
  const btnMelodiDinle = $('btn-melodi-dinle');
  const ksilofonPanel = $('ksilofon-panel');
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

  function melodiTimerTemizle() {
    melodiTimerlar.forEach((id) => clearTimeout(id));
    melodiTimerlar = [];
    melodiCaliyor = false;
    sesDalga.classList.remove('caliyor');
  }

  function zamanlayicilariTemizle() {
    if (zamanlayiciId) { clearInterval(zamanlayiciId); zamanlayiciId = null; }
    melodiTimerTemizle();
  }

  function sesButonGuncelle() {
    const acik = window.CocukSes ? window.CocukSes.acikMi() : true;
    const html = sesIkonu(acik);
    if (btnSes) btnSes.innerHTML = html;
    if (btnSesOyun) btnSesOyun.innerHTML = html;
  }

  function selamGuncelle() {
    const ad = oyuncuAd();
    haritaSelam.textContent = ad === 'Kahraman' ? 'Hoş geldin! Adını yaz:' : `Merhaba ${ad}! Müzik yapmaya hazır mısın?`;
  }

  /* ========================================================================
     5. Dünya ve Bölüm Kilit Kuralları (5 Bölümde Sonraki Dünya Açılır)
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
     6. Ekran 1: 60 Bölümlü Saga Haritası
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
    const yolRenk = dunya.id === 'dunya-1' ? '#FBBF24' : dunya.id === 'dunya-2' ? '#B59EFF' : '#F48FB1';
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
     7. Soru Üretici, Ksilofon Çizimi ve Melodi Oynatıcı
     ======================================================================== */
  function soruUret(bolum) {
    if (bolum.tip === 'eko') {
      const notalar = [];
      for (let i = 0; i < bolum.diziUzunluk; i++) {
        notalar.push(Math.floor(Math.random() * bolum.tusAdet));
      }
      return {
        tip: 'eko',
        tusAdet: bolum.tusAdet,
        notalar,
        gizliler: new Set()
      };
    }

    if (bolum.tip === 'enstruman') {
      let adaylar = ENSTRUMANLAR.filter((e) => !kullanilanlar.has(e.id));
      if (adaylar.length === 0) {
        kullanilanlar.clear();
        adaylar = ENSTRUMANLAR.slice();
      }
      const hedef = adaylar[Math.floor(Math.random() * adaylar.length)];
      kullanilanlar.add(hedef.id);
      const yanlislar = karistir(ENSTRUMANLAR.filter((e) => e.id !== hedef.id)).slice(0, bolum.secenekAdet - 1);
      return {
        tip: 'enstruman',
        hedef,
        dogru: hedef.id,
        secenekler: karistir([hedef].concat(yanlislar))
      };
    }

    // Dünya 3: Renkli Nota Şarkıları
    let adaylar = SARKI_MOTIFLERI.filter((s) => !kullanilanlar.has(s.ad));
    if (adaylar.length === 0) {
      kullanilanlar.clear();
      adaylar = SARKI_MOTIFLERI.slice();
    }
    const sarki = adaylar[Math.floor(Math.random() * adaylar.length)];
    kullanilanlar.add(sarki.ad);

    const gizliler = new Set();
    if (bolum.gizliNotaSayisi > 0) {
      const indeksler = karistir(sarki.notalar.map((_, i) => i));
      indeksler.slice(0, bolum.gizliNotaSayisi).forEach((idx) => gizliler.add(idx));
    }

    return {
      tip: 'sarki',
      ad: sarki.ad,
      tusAdet: 6,
      notalar: sarki.notalar.slice(),
      gizliler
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
    const toplam = aktifBolum.turSayisi;
    for (let i = 0; i < toplam; i++) {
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

  function notaSeridiCiz(aktifOynayanIdx) {
    if (!aktifSoru || aktifSoru.tip === 'enstruman') return;
    notaSerit.innerHTML = '';

    aktifSoru.notalar.forEach((nId, idx) => {
      const n = NOTALAR[nId];
      const b = document.createElement('span');
      const girildi = idx < kullaniciGiris.length;
      const gosterRehber = aktifSoru.tip === 'sarki' && !aktifSoru.gizliler.has(idx);

      b.className = 'nota-boncuk' +
        (idx === aktifOynayanIdx ? ' parla' : '') +
        (girildi ? ' doldu' : '') +
        (gosterRehber ? ' rehber-nota' : '');

      if (girildi || gosterRehber || idx === aktifOynayanIdx) {
        b.style.backgroundColor = n.renk;
        b.style.borderColor = n.koyu;
        b.style.color = '#FFFFFF';
        b.textContent = n.ad;
      } else {
        b.textContent = '?';
      }
      notaSerit.appendChild(b);
    });
  }

  function ksilofonCiz(tusAdet) {
    ksilofonPanel.innerHTML = '';
    ksilofonPanel.style.gridTemplateColumns = `repeat(${tusAdet}, 1fr)`;
    ksilofonPanel.className = 'ksilofon-panel' + (tusAdet >= 5 ? ' alti-tus' : '');

    for (let i = 0; i < tusAdet; i++) {
      const n = NOTALAR[i];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ksilofon-tus';
      btn.dataset.nota = String(n.id);
      btn.style.backgroundColor = n.renk;
      btn.style.boxShadow = `0 6px 0 ${n.koyu}`;
      btn.style.minHeight = `${n.boy}px`;
      btn.setAttribute('aria-label', `${n.ad} notası`);
      btn.innerHTML = `<span class="ksilofon-tus-ad">${n.ad}</span>`;
      btn.addEventListener('click', () => ksilofonTusunaBasildi(n.id, btn));
      ksilofonPanel.appendChild(btn);
    }
  }

  function tusParlat(notaId, sureMs) {
    const el = ksilofonPanel.querySelector(`.ksilofon-tus[data-nota="${notaId}"]`);
    if (!el) return;
    el.classList.add('caliyor');
    const tid = setTimeout(() => el.classList.remove('caliyor'), sureMs || 340);
    melodiTimerlar.push(tid);
  }

  function soruSesiniCal() {
    if (!aktifSoru || bitti) return;
    melodiTimerTemizle();

    if (aktifSoru.tip === 'enstruman') {
      melodiCaliyor = true;
      sesDalga.classList.add('caliyor');
      aktifSoru.hedef.cal();
      const tid = setTimeout(() => {
        melodiCaliyor = false;
        sesDalga.classList.remove('caliyor');
      }, 1150);
      melodiTimerlar.push(tid);
      return;
    }

    // Ksilofon melodisini sırayla çal ve tuşları yak!
    melodiCaliyor = true;
    const aralik = 520;
    aktifSoru.notalar.forEach((nId, idx) => {
      const tid = setTimeout(() => {
        ksilofonCal(nId, 0);
        tusParlat(nId, 360);
        notaSeridiCiz(idx);
      }, idx * aralik);
      melodiTimerlar.push(tid);
    });

    const bitisId = setTimeout(() => {
      melodiCaliyor = false;
      notaSeridiCiz(-1);
    }, aktifSoru.notalar.length * aralik + 180);
    melodiTimerlar.push(bitisId);
  }

  function rehberAcikMi() {
    const r = document.getElementById('halp-rehber-katman');
    return r && !r.classList.contains('gizli');
  }

  function soruyuCiz(otomatikCal) {
    melodiTimerTemizle();
    aktifSoru = soruUret(aktifBolum);
    kullaniciGiris = [];
    ipucuKullandi = false;
    kilitli = false;

    turNoktalariCiz();

    if (aktifSoru.tip === 'enstruman') {
      notaSerit.classList.add('gizli');
      sesSahne.classList.remove('gizli');
      ksilofonPanel.classList.add('gizli');
      secenekIzgara.classList.remove('gizli');
      secenekIzgara.className = 'secenek-izgara' + (aktifSoru.secenekler.length === 3 ? ' uc-kolon' : '');
      soruBaslik.textContent = 'Bu ses hangi müzik aletine ait?';
      btnMelodiDinle.querySelector('span').textContent = '🔊 Sesi Tekrar Dinle';

      secenekIzgara.innerHTML = '';
      aktifSoru.secenekler.forEach((sec) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'secenek-btn';
        btn.dataset.val = sec.id;
        btn.setAttribute('aria-label', sec.ad);
        btn.innerHTML = `${sec.svg}<span class="secenek-etiket">${sec.ad}</span>`;
        btn.addEventListener('click', () => enstrumanSecildi(btn, sec.id));
        secenekIzgara.appendChild(btn);
      });
    } else {
      notaSerit.classList.remove('gizli');
      sesSahne.classList.add('gizli');
      ksilofonPanel.classList.remove('gizli');
      secenekIzgara.classList.add('gizli');

      soruBaslik.textContent = aktifSoru.tip === 'sarki'
        ? `🎵 ${aktifSoru.ad} — Sırayla çal!`
        : 'Melodiyi dinle ve aynı sırayla çal!';
      btnMelodiDinle.querySelector('span').textContent = '🔊 Melodiyi Dinle';

      ksilofonCiz(aktifSoru.tusAdet);
      notaSeridiCiz(-1);
    }

    if (otomatikCal && !rehberAcikMi()) {
      const tid = setTimeout(() => {
        if (!rehberAcikMi() && !bitti) soruSesiniCal();
      }, 360);
      melodiTimerlar.push(tid);
    }
  }

  function turBasarili() {
    kilitli = true;
    seriSayisi += 1;
    if (window.CocukSes) window.CocukSes.yerlestir();
    aktifTur += 1;
    turNoktalariCiz();

    if (aktifTur >= aktifBolum.turSayisi) {
      balonGoster(`Müzik yıldızısın ${oyuncuAd()}! Bölümü tamamladın!`, 'sevinc');
      const tid = setTimeout(() => bolumuTamamla(), 700);
      melodiTimerlar.push(tid);
    } else {
      const ovguler = ['harika_1', 'harika_2', 'harika_3', 'quiz_dogru'];
      const klip = aktifTur === aktifBolum.turSayisi - 1 ? 'az_kaldi' : ovguler[aktifTur % ovguler.length];
      balonGoster(
        aktifTur === aktifBolum.turSayisi - 1
          ? `Az kaldı ${oyuncuAd()}, son bir melodi!`
          : `Harikasın ${oyuncuAd()}, kulağın süper!`,
        'sevinc',
        klip
      );
      const tid = setTimeout(() => soruyuCiz(true), 1250);
      melodiTimerlar.push(tid);
    }
  }

  function ksilofonTusunaBasildi(notaId, btn) {
    if (melodiCaliyor || kilitli || bitti || !aktifSoru) return;
    ksilofonCal(notaId, 0);
    tusParlat(notaId, 260);

    // İpucu parlaklığını temizle
    ksilofonPanel.querySelectorAll('.ipucu-parla').forEach((el) => el.classList.remove('ipucu-parla'));

    const beklenen = aktifSoru.notalar[kullaniciGiris.length];
    if (notaId === beklenen) {
      kullaniciGiris.push(notaId);
      notaSeridiCiz(-1);
      if (kullaniciGiris.length >= aktifSoru.notalar.length) {
        turBasarili();
      }
    } else {
      seriSayisi = 0;
      kullaniciGiris = [];
      turNoktalariCiz();
      notaSeridiCiz(-1);
      if (window.CocukSes) window.CocukSes.nazikUyari();
      balonGoster(`Neredeyse oldu ${oyuncuAd()}! Melodiyi bir daha dinleyip deneyelim!`, 'merakli', 'quiz_tekrar');
    }
  }

  function enstrumanSecildi(btn, id) {
    if (kilitli || bitti || btn.classList.contains('yanlis') || btn.classList.contains('ipucu-elendi')) return;
    if (id === aktifSoru.dogru) {
      btn.classList.add('dogru');
      turBasarili();
    } else {
      seriSayisi = 0;
      turNoktalariCiz();
      btn.classList.add('yanlis');
      if (window.CocukSes) window.CocukSes.nazikUyari();
      balonGoster(`Sesi tekrar dinleyip başka bir çalgı seçelim ${oyuncuAd()}!`, 'merakli', 'quiz_tekrar');
    }
  }

  function ipucuVer() {
    if (melodiCaliyor || kilitli || bitti || !aktifSoru) return;

    if (aktifSoru.tip === 'enstruman') {
      if (ipucuKullandi) return;
      ipucuKullandi = true;
      const yanlislar = Array.from(secenekIzgara.querySelectorAll('.secenek-btn')).filter((b) => {
        return b.dataset.val !== aktifSoru.dogru && !b.classList.contains('yanlis');
      });
      const eleme = Math.min(2, Math.max(1, yanlislar.length - 1));
      karistir(yanlislar).slice(0, eleme).forEach((b) => b.classList.add('ipucu-elendi'));
      if (window.CocukSes) window.CocukSes.ipucu();
      balonGoster(`Yanlış çalgıları eledim ${oyuncuAd()}! Şimdi sesi tekrar dinleyebilirsin!`, 'merakli', 'ipucu');
    } else {
      // Ksilofonda sıradaki doğru tuşu parlat ve çal!
      const siradakiNota = aktifSoru.notalar[kullaniciGiris.length];
      if (typeof siradakiNota !== 'number') return;
      ksilofonPanel.querySelectorAll('.ipucu-parla').forEach((el) => el.classList.remove('ipucu-parla'));
      const tus = ksilofonPanel.querySelector(`.ksilofon-tus[data-nota="${siradakiNota}"]`);
      if (tus) tus.classList.add('ipucu-parla');
      ksilofonCal(siradakiNota, 0);
      balonGoster(`Sıradaki nota ${NOTALAR[siradakiNota].ad}! Parlayan tuşa bas, ${oyuncuAd()}!`, 'merakli', 'ipucu');
    }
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

    balonGoster(`Bölüm ${aktifBolum.no} başlıyor ${oyuncuAd()}! Dinle tuşuna basıp melodiyi keşfet!`, 'mutlu');
    soruyuCiz(false);

    // Eğer rehber kapalıysa kısa gecikmeyle melodiyi çal; rehber açıksa kapanınca çalsın
    const tid = setTimeout(() => {
      if (!rehberAcikMi() && !bitti) {
        soruSesiniCal();
      }
    }, 450);
    melodiTimerlar.push(tid);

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
      window.CocukYildiz.ekle(fark, 'muzik');
    }

    if (window.CocukKonfeti) window.CocukKonfeti.patlat(95);
    if (window.CocukSes) window.CocukSes.kazandin();

    const ad = oyuncuAd();
    zaferYildizlar.innerHTML =
      yildizSvg(kazanilan >= 1) +
      yildizSvg(kazanilan >= 2, 'orta-yildiz') +
      yildizSvg(kazanilan >= 3);

    zaferBaslik.textContent = kazanilan === 3
      ? `Müzik Şampiyonu ${ad}!`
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
     8. Başlatma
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

    btnMelodiDinle.addEventListener('click', soruSesiniCal);
    btnIpucu.addEventListener('click', ipucuVer);
    btnYeniOyun.addEventListener('click', () => {
      if (window.CocukSes) window.CocukSes.tikla();
      bolumBaslat(aktifBolum.no);
    });

    // Rehber "Anladım, Başlayalım!" ile kapandığında mevcut sorunun melodisini otomatik çal
    document.addEventListener('click', (e) => {
      if (e.target && e.target.closest && e.target.closest('#btn-rehber-basla')) {
        if (!ekranOyun.classList.contains('gizli') && !bitti) {
          const tid = setTimeout(() => soruSesiniCal(), 260);
          melodiTimerlar.push(tid);
        }
      }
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

  window.CocukMuzik = {
    get aktifSoru() { return aktifSoru; },
    get melodiCaliyor() { return melodiCaliyor; }
  };

  document.addEventListener('DOMContentLoaded', baslat);
})();
