/* ==========================================================================
   Halp — Saat ve Zaman Kaşifi (oyunlar/saat/game.js)
   - 60 bölümlü (3 dünya × 20 bölüm) analog & dijital saat okuma macerası:
     • Dünya 1 (1–20): Tam Saatler ve Günün Vakitleri (:00 + sabah/öğle/akşam/gece)
     • Dünya 2 (21–40): Buçuk ve Çeyrek Saatler (:30, :15, :45 görsel dilim destekli)
     • Dünya 3 (41–60): Saati Kendin Kur! (Etkileşimli +1 Saat / +15 Dk saat kurma)
   - 5 bölümde sonraki dünyayı açma kuralı (DUNYA_ACMA_HEDEF = 5)
   - Ortak yıldız havuzu (CocukYildiz) ve Halp'in onaylı çocuk sesi
   ========================================================================== */
(function () {
  'use strict';

  const PROGRESS_KEY = 'cocuk_oyun_saat_saga_v1';
  const DUNYA_ACMA_HEDEF = 5;
  const TUR_SAYISI = 5;

  const SAAT_AD = {
    1: 'Bir', 2: 'İki', 3: 'Üç', 4: 'Dört', 5: 'Beş', 6: 'Altı',
    7: 'Yedi', 8: 'Sekiz', 9: 'Dokuz', 10: 'On', 11: 'On Bir', 12: 'On İki'
  };

  const SAAT_BELIRME = {
    1: 'Biri', 2: 'İkiyi', 3: 'Üçü', 4: 'Dördü', 5: 'Beşi', 6: 'Altıyı',
    7: 'Yediyi', 8: 'Sekizi', 9: 'Dokuzu', 10: 'Onu', 11: 'On Biri', 12: 'On İkiyi'
  };

  const SAAT_YONELME = {
    1: 'Bire', 2: 'İkiye', 3: 'Üçe', 4: 'Dörde', 5: 'Beşe', 6: 'Altıya',
    7: 'Yediye', 8: 'Sekize', 9: 'Dokuza', 10: 'Ona', 11: 'On Bire', 12: 'On İkiye'
  };

  const GUNUN_RUTINLERI = [
    { saat: 7, vakit: '🌅 Sabah', etkinlik: 'Uyanma ve Kahvaltı' },
    { saat: 8, vakit: '🌅 Sabah', etkinlik: 'Okula Hazırlık' },
    { saat: 10, vakit: '☀️ Kuşluk', etkinlik: 'Bahçede Oyun' },
    { saat: 12, vakit: '☀️ Öğle', etkinlik: 'Öğle Yemeği' },
    { saat: 3, vakit: '🌤️ İkindi', etkinlik: 'Resim ve Oyun' },
    { saat: 6, vakit: '🌇 Akşam', etkinlik: 'Akşam Yemeği' },
    { saat: 8, vakit: '🌙 Akşam', etkinlik: 'Masal Okuma' },
    { saat: 9, vakit: '🌙 Gece', etkinlik: 'Uyku Vakti' }
  ];

  /* ========================================================================
     1. 3 Dünya ve 60 Bölüm Tanımı
     ======================================================================== */
  const DUNYALAR = [
    {
      id: 'dunya-1',
      sinif: 'dunya-tam',
      btnSinif: 'dunya-1',
      ad: 'Tam Saatler',
      kisaAd: 'Tam Saat',
      boyutEtiket: '12:00',
      altAciklama: 'Tam saatleri ve günün vakitlerini oku!',
      ilkBolum: 1,
      sonBolum: 20
    },
    {
      id: 'dunya-2',
      sinif: 'dunya-bucuk',
      btnSinif: 'dunya-2',
      ad: 'Buçuk ve Çeyrek',
      kisaAd: 'Buçuk/Çeyrek',
      boyutEtiket: ':30 • :15',
      altAciklama: 'Buçuk, çeyrek geçiyor ve çeyrek var saatlerini öğren!',
      ilkBolum: 21,
      sonBolum: 40
    },
    {
      id: 'dunya-3',
      sinif: 'dunya-kurma',
      btnSinif: 'dunya-3',
      ad: 'Saati Kendin Kur',
      kisaAd: 'Saat Kur',
      boyutEtiket: 'Etkileşimli',
      altAciklama: 'Saat ve dakika tuşlarıyla istenen saati kendin ayarla!',
      ilkBolum: 41,
      sonBolum: 60
    }
  ];

  function bolumleriOlustur() {
    const liste = [];
    for (let i = 0; i < 20; i++) {
      const no = 1 + i;
      const h3 = 34 + Math.floor(i / 2) * 3;
      liste.push({
        no,
        dunyaId: 'dunya-1',
        tip: 'oku',
        konuKisa: i < 12 ? 'Tam Saat' : 'Vakitler',
        dakikaHavuz: [0],
        rutinGoster: i >= 12,
        hedef3: h3,
        hedef2: Math.round(h3 * 1.75)
      });
    }
    for (let i = 0; i < 20; i++) {
      const no = 21 + i;
      const h3 = 38 + Math.floor(i / 2) * 3;
      liste.push({
        no,
        dunyaId: 'dunya-2',
        tip: 'oku',
        konuKisa: i < 10 ? 'Buçuk' : 'Çeyrek',
        dakikaHavuz: i < 10 ? [30] : i < 15 ? [15, 45] : [0, 15, 30, 45],
        dilimGoster: true,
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
        tip: 'kur',
        konuKisa: i < 6 ? 'Tam Kur' : i < 13 ? 'Buçuk Kur' : 'Çeyrek Kur',
        dakikaHavuz: i < 6 ? [0] : i < 13 ? [0, 30] : [0, 15, 30, 45],
        dkTusuAcik: i >= 6,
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
     2. Analog Saat SVG ve Türkçe Zaman Formatlama
     ======================================================================== */
  function saatDijital(saat, dakika) {
    return `${String(saat).padStart(2, '0')}:${String(dakika).padStart(2, '0')}`;
  }

  function saatSozel(saat, dakika) {
    if (dakika === 0) return `Saat ${SAAT_AD[saat]}`;
    if (dakika === 30) return `${SAAT_AD[saat]} Buçuk`;
    if (dakika === 15) return `${SAAT_BELIRME[saat]} Çeyrek Geçiyor`;
    if (dakika === 45) {
      const sonraki = saat === 12 ? 1 : saat + 1;
      return `${SAAT_YONELME[sonraki]} Çeyrek Var`;
    }
    return saatDijital(saat, dakika);
  }

  function analogSaatSvg(saat, dakika, dilimGoster) {
    const akrepAci = ((saat % 12) * 30) + (dakika * 0.5);
    const yelkovanAci = dakika * 6;

    // İsteğe bağlı görsel çeyrek / yarım dilim rehberi (Dünya 2)
    let dilimHtml = '';
    if (dilimGoster) {
      if (dakika === 15) {
        dilimHtml = `<path d="M110,110 L110,24 A86,86 0 0,1 196,110 Z" fill="#D8ECFF" opacity="0.72"/>`;
      } else if (dakika === 30) {
        dilimHtml = `<path d="M110,110 L110,24 A86,86 0 0,1 110,196 Z" fill="#FFECC2" opacity="0.65"/>`;
      } else if (dakika === 45) {
        dilimHtml = `<path d="M110,110 L24,110 A86,86 0 0,1 110,24 Z" fill="#E8E0FF" opacity="0.72"/>`;
      }
    }

    let cizgiler = '';
    for (let i = 0; i < 60; i++) {
      const a = (i * 6) * (Math.PI / 180);
      const isSaat = i % 5 === 0;
      const r1 = isSaat ? 80 : 84;
      const r2 = 90;
      const x1 = 110 + r1 * Math.sin(a);
      const y1 = 110 - r1 * Math.cos(a);
      const x2 = 110 + r2 * Math.sin(a);
      const y2 = 110 - r2 * Math.cos(a);
      cizgiler += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${isSaat ? '#4F6DF5' : '#CBD5E1'}" stroke-width="${isSaat ? 3.2 : 1.5}" stroke-linecap="round"/>`;
    }

    let rakamlar = '';
    for (let h = 1; h <= 12; h++) {
      const a = (h * 30) * (Math.PI / 180);
      const x = 110 + 66 * Math.sin(a);
      const y = 110 - 66 * Math.cos(a) + 6;
      const onemli = h === 12 || h === 3 || h === 6 || h === 9;
      rakamlar += `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" font-family="ui-rounded, system-ui, sans-serif" font-size="${onemli ? 18 : 15}" font-weight="900" fill="${onemli ? '#2B3044' : '#5B647A'}">${h}</text>`;
    }

    return `<svg viewBox="0 0 220 220" fill="none" role="img" aria-label="Analog saat">
      <circle cx="110" cy="110" r="102" fill="#4F6DF5" stroke="#314AC7" stroke-width="4"/>
      <circle cx="110" cy="110" r="93" fill="#FFFFFF" stroke="#DCE5FF" stroke-width="3"/>
      ${dilimHtml}
      ${cizgiler}
      ${rakamlar}
      <!-- Uzun Mavi Yelkovan (Dakika) -->
      <g class="saat-kol-anim" style="transform-origin: 110px 110px; transform: rotate(${yelkovanAci}deg);">
        <line x1="110" y1="116" x2="110" y2="38" stroke="#3D8BFF" stroke-width="6.5" stroke-linecap="round"/>
        <circle cx="110" cy="40" r="3.5" fill="#93C5FD"/>
      </g>
      <!-- Kısa Kırmızı Akrep (Saat) -->
      <g class="saat-kol-anim" style="transform-origin: 110px 110px; transform: rotate(${akrepAci}deg);">
        <line x1="110" y1="115" x2="110" y2="62" stroke="#FF595E" stroke-width="8.5" stroke-linecap="round"/>
      </g>
      <!-- Merkez pim -->
      <circle cx="110" cy="110" r="9" fill="#FFD133" stroke="#2B3044" stroke-width="3"/>
    </svg>`;
  }

  /* Yumuşak mekanik tik-tak sesi (Web Audio) */
  let tikCtx = null;
  function tikTakSesi(yuksekMi) {
    if (window.CocukSes && !window.CocukSes.acikMi()) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!tikCtx) tikCtx = new AC();
      if (tikCtx.state === 'suspended') tikCtx.resume().catch(() => {});
      const t0 = tikCtx.currentTime;
      const osc = tikCtx.createOscillator();
      const g = tikCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(yuksekMi ? 880 : 660, t0);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(0.14, t0 + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.065);
      osc.connect(g);
      g.connect(tikCtx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.075);
    } catch (_) {}
  }

  /* ========================================================================
     3. Yardımcılar ve İlerleme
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
  let kullanilanlar = new Set();
  let kurulanSaat = 12;
  let kurulanDakika = 0;
  let ipucuKullandi = false;
  let kilitli = false;
  let bitti = false;
  let gecenSaniye = 0;
  let zamanlayiciId = null;
  let gecisTimerId = null;
  let zaferBilgiKlip = null;

  /* ========================================================================
     4. DOM Referansları
     ======================================================================== */
  const $ = (id) => document.getElementById(id);

  const ekranHarita = $('ekran-harita');
  const ekranOyun = $('ekran-oyun');
  const haritaSelam = $('harita-selam');
  const isimInput = $('saat-isim-input');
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
  const vakitRozet = $('vakit-rozet');
  const saatSahne = $('saat-sahne');
  const secenekIzgara = $('secenek-izgara');
  const kurmaPanel = $('kurma-panel');
  const kurmaAnlikYazi = $('kurma-anlik-yazi');
  const btnSaatEksi = $('btn-saat-eksi');
  const btnSaatArti = $('btn-saat-arti');
  const btnDkEksi = $('btn-dk-eksi');
  const btnDkArti = $('btn-dk-arti');
  const btnSaatKontrol = $('btn-saat-kontrol');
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
    haritaSelam.textContent = ad === 'Kahraman' ? 'Hoş geldin! Adını yaz:' : `Merhaba ${ad}! Saatleri keşfedelim mi?`;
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
    const yolRenk = dunya.id === 'dunya-1' ? '#95AAFF' : dunya.id === 'dunya-2' ? '#FFBE6B' : '#6ADBA7';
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
     7. Soru Üretici ve Etkileşimli Saat Kurma
     ======================================================================== */
  function soruUret(bolum) {
    let saat = 1;
    let dakika = 0;
    let rutin = null;

    if (bolum.rutinGoster) {
      let adaylar = GUNUN_RUTINLERI.filter((r) => !kullanilanlar.has(`r_${r.saat}_${r.etkinlik}`));
      if (adaylar.length === 0) {
        kullanilanlar.clear();
        adaylar = GUNUN_RUTINLERI.slice();
      }
      rutin = adaylar[Math.floor(Math.random() * adaylar.length)];
      kullanilanlar.add(`r_${rutin.saat}_${rutin.etkinlik}`);
      saat = rutin.saat;
      dakika = 0;
    } else {
      for (let d = 0; d < 25; d++) {
        saat = 1 + Math.floor(Math.random() * 12);
        dakika = bolum.dakikaHavuz[Math.floor(Math.random() * bolum.dakikaHavuz.length)];
        if (!kullanilanlar.has(`${saat}:${dakika}`)) break;
      }
      kullanilanlar.add(`${saat}:${dakika}`);
    }

    const dogruKod = saatDijital(saat, dakika);

    if (bolum.tip === 'kur') {
      // Başlangıç saati hedeften farklı olsun
      let basSaat = saat === 12 ? 3 : 12;
      let basDakika = dakika === 0 ? 0 : 0;
      if (basSaat === saat && basDakika === dakika) basSaat = (saat % 12) + 1;
      return {
        tip: 'kur',
        saat,
        dakika,
        dogru: dogruKod,
        basSaat,
        basDakika,
        dkTusuAcik: bolum.dkTusuAcik
      };
    }

    // 4 seçenek üret (gerçekçi ama kafa karıştırmayan)
    const secMap = new Map();
    secMap.set(dogruKod, { kod: dogruKod, saat, dakika });

    let deneme = 0;
    while (secMap.size < 4 && deneme < 60) {
      deneme += 1;
      let ys = saat;
      let yd = dakika;
      if (bolum.dakikaHavuz.length > 1 && Math.random() < 0.45) {
        yd = bolum.dakikaHavuz[Math.floor(Math.random() * bolum.dakikaHavuz.length)];
      } else {
        ys = 1 + Math.floor(Math.random() * 12);
        if (bolum.dakikaHavuz.length > 1 && Math.random() < 0.4) {
          yd = bolum.dakikaHavuz[Math.floor(Math.random() * bolum.dakikaHavuz.length)];
        }
      }
      const k = saatDijital(ys, yd);
      if (!secMap.has(k)) {
        secMap.set(k, { kod: k, saat: ys, dakika: yd });
      }
    }

    return {
      tip: 'oku',
      saat,
      dakika,
      rutin,
      dilimGoster: Boolean(bolum.dilimGoster),
      dogru: dogruKod,
      secenekler: karistir(Array.from(secMap.values()))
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

  function kurulanSaatiCiz() {
    saatSahne.innerHTML = analogSaatSvg(kurulanSaat, kurulanDakika, true);
    kurmaAnlikYazi.textContent = saatDijital(kurulanSaat, kurulanDakika);
  }

  function soruyuCiz() {
    aktifSoru = soruUret(aktifBolum);
    ipucuKullandi = false;
    kilitli = false;

    turNoktalariCiz();
    secenekIzgara.innerHTML = '';

    if (aktifSoru.tip === 'oku') {
      secenekIzgara.classList.remove('gizli');
      kurmaPanel.classList.add('gizli');

      if (aktifSoru.rutin) {
        soruBaslik.textContent = `${aktifSoru.rutin.etkinlik} zamanı! Saat kaç?`;
        vakitRozet.textContent = `${aktifSoru.rutin.vakit} • ${aktifSoru.rutin.etkinlik}`;
        vakitRozet.classList.remove('gizli');
      } else {
        soruBaslik.textContent = 'Bu saat kaçı gösteriyor?';
        vakitRozet.classList.add('gizli');
      }

      saatSahne.innerHTML = analogSaatSvg(aktifSoru.saat, aktifSoru.dakika, aktifSoru.dilimGoster);

      aktifSoru.secenekler.forEach((sec) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'secenek-btn';
        btn.dataset.val = sec.kod;
        btn.setAttribute('aria-label', `${sec.kod} ${saatSozel(sec.saat, sec.dakika)}`);
        btn.innerHTML = `
          <span class="secenek-dijital">${sec.kod}</span>
          <span class="secenek-sozel">${saatSozel(sec.saat, sec.dakika)}</span>
        `;
        btn.addEventListener('click', () => secenekTiklandi(btn, sec.kod));
        secenekIzgara.appendChild(btn);
      });
    } else {
      // Dünya 3: Etkileşimli Saat Kurma
      secenekIzgara.classList.add('gizli');
      kurmaPanel.classList.remove('gizli');
      vakitRozet.textContent = `🎯 Hedef: ${aktifSoru.dogru} (${saatSozel(aktifSoru.saat, aktifSoru.dakika)})`;
      vakitRozet.classList.remove('gizli');
      soruBaslik.textContent = `Saati ${aktifSoru.dogru} olacak şekilde ayarla!`;

      kurulanSaat = aktifSoru.basSaat;
      kurulanDakika = aktifSoru.basDakika;

      btnDkEksi.classList.toggle('gizli', !aktifSoru.dkTusuAcik);
      btnDkArti.classList.toggle('gizli', !aktifSoru.dkTusuAcik);

      kurulanSaatiCiz();
    }
  }

  function dogruCevapVerildi() {
    kilitli = true;
    seriSayisi += 1;
    if (window.CocukSes) window.CocukSes.yerlestir();
    aktifTur += 1;
    turNoktalariCiz();

    if (aktifTur >= TUR_SAYISI) {
      balonGoster(`Zaman ustasısın ${oyuncuAd()}! Bölümü tamamladın!`, 'sevinc');
      gecisTimerId = setTimeout(() => bolumuTamamla(), 680);
    } else {
      const ovguler = ['harika_1', 'harika_2', 'harika_3', 'quiz_dogru'];
      const klip = aktifTur === TUR_SAYISI - 1 ? 'az_kaldi' : ovguler[aktifTur % ovguler.length];
      balonGoster(
        aktifTur === TUR_SAYISI - 1
          ? `Az kaldı ${oyuncuAd()}, son bir saat kaldı!`
          : `Harikasın ${oyuncuAd()}, saat tam doğru!`,
        'sevinc',
        klip
      );
      gecisTimerId = setTimeout(() => soruyuCiz(), 1000);
    }
  }

  function secenekTiklandi(btn, kod) {
    if (kilitli || bitti || btn.classList.contains('yanlis') || btn.classList.contains('ipucu-elendi')) return;
    if (kod === aktifSoru.dogru) {
      btn.classList.add('dogru');
      dogruCevapVerildi();
    } else {
      seriSayisi = 0;
      turNoktalariCiz();
      btn.classList.add('yanlis');
      if (window.CocukSes) window.CocukSes.nazikUyari();
      balonGoster(`Kısa kırmızı akrepe tekrar bakalım ${oyuncuAd()}!`, 'merakli', 'quiz_tekrar');
    }
  }

  function saatKontrolEt() {
    if (kilitli || bitti || !aktifSoru || aktifSoru.tip !== 'kur') return;
    const kurulanKod = saatDijital(kurulanSaat, kurulanDakika);
    if (kurulanKod === aktifSoru.dogru) {
      dogruCevapVerildi();
    } else {
      seriSayisi = 0;
      turNoktalariCiz();
      if (window.CocukSes) window.CocukSes.nazikUyari();
      if (kurulanSaat !== aktifSoru.saat) {
        balonGoster(`Kırmızı saati ${aktifSoru.saat} yapalım ${oyuncuAd()}! (+1 / −1 Saat tuşunu kullan)`, 'merakli', 'quiz_tekrar');
      } else {
        balonGoster(`Saat doğru, şimdi mavi dakikayı ${String(aktifSoru.dakika).padStart(2, '0')} yapalım ${oyuncuAd()}!`, 'merakli', 'quiz_tekrar');
      }
    }
  }

  function ipucuVer() {
    if (kilitli || bitti || ipucuKullandi || !aktifSoru) return;
    ipucuKullandi = true;

    if (aktifSoru.tip === 'oku') {
      const yanlisButonlar = Array.from(secenekIzgara.querySelectorAll('.secenek-btn')).filter((b) => {
        return b.dataset.val !== aktifSoru.dogru && !b.classList.contains('yanlis');
      });
      karistir(yanlisButonlar).slice(0, 2).forEach((b) => b.classList.add('ipucu-elendi'));
      if (window.CocukSes) window.CocukSes.ipucu();
      balonGoster(`İki yanlış şıkkı eledim ${oyuncuAd()}! Kısa kırmızı kol ${aktifSoru.saat} sayısında!`, 'merakli', 'ipucu');
    } else {
      // Dünya 3: Akrep saatini doğruya getirerek yardım et
      kurulanSaat = aktifSoru.saat;
      if (!aktifSoru.dkTusuAcik) kurulanDakika = aktifSoru.dakika;
      kurulanSaatiCiz();
      if (window.CocukSes) window.CocukSes.ipucu();
      balonGoster(
        kurulanDakika === aktifSoru.dakika
          ? `Saati senin için ${aktifSoru.dogru} yaptım ${oyuncuAd()}, şimdi Kontrol Et'e bas!`
          : `Kırmızı saati ${aktifSoru.saat} yaptım ${oyuncuAd()}, şimdi dakikayı ${String(aktifSoru.dakika).padStart(2, '0')} ayarla!`,
        'merakli',
        'ipucu'
      );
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

    balonGoster(`Bölüm ${aktifBolum.no} başlıyor ${oyuncuAd()}! Akrep ve yelkovana dikkatlice bakalım!`, 'mutlu', 'basla');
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
      window.CocukYildiz.ekle(fark, 'saat');
    }

    if (window.CocukKonfeti) window.CocukKonfeti.patlat(95);
    if (window.CocukSes) window.CocukSes.kazandin();

    const ad = oyuncuAd();
    zaferYildizlar.innerHTML =
      yildizSvg(kazanilan >= 1) +
      yildizSvg(kazanilan >= 2, 'orta-yildiz') +
      yildizSvg(kazanilan >= 3);

    zaferBaslik.textContent = kazanilan === 3
      ? `Zaman Şampiyonu ${ad}!`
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

    btnSaatEksi.addEventListener('click', () => {
      if (kilitli || bitti) return;
      kurulanSaat = kurulanSaat === 1 ? 12 : kurulanSaat - 1;
      tikTakSesi(false);
      kurulanSaatiCiz();
    });

    btnSaatArti.addEventListener('click', () => {
      if (kilitli || bitti) return;
      kurulanSaat = kurulanSaat === 12 ? 1 : kurulanSaat + 1;
      tikTakSesi(true);
      kurulanSaatiCiz();
    });

    btnDkEksi.addEventListener('click', () => {
      if (kilitli || bitti) return;
      kurulanDakika = (kurulanDakika + 45) % 60;
      tikTakSesi(false);
      kurulanSaatiCiz();
    });

    btnDkArti.addEventListener('click', () => {
      if (kilitli || bitti) return;
      kurulanDakika = (kurulanDakika + 15) % 60;
      tikTakSesi(true);
      kurulanSaatiCiz();
    });

    btnSaatKontrol.addEventListener('click', saatKontrolEt);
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

  window.CocukSaat = {
    get aktifSoru() { return aktifSoru; },
    get kurulan() { return { saat: kurulanSaat, dakika: kurulanDakika }; }
  };

  document.addEventListener('DOMContentLoaded', baslat);
})();
