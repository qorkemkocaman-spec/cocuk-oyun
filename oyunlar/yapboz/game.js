/* ==========================================================================
   Halp — Yapboz Bahçesi (oyunlar/yapboz/game.js)
   60 Bölümlü, 3 Dünyalı Renkli Yapboz (Puzzle) Oyunu
   - Dünya 1 (1–20): Çiçek Bahçesi (2×2 = 4 parça)
   - Dünya 2 (21–40): Orman Keşfi (3×2 = 6 parça)
   - Dünya 3 (41–60): Gökkuşağı Kalesi (3×3 = 9 parça, B55–60: 4×3 = 12 parça)
   - 12 Özgün Çevrimdışı Canvas Çizimi + Halp'e Sor + Ortak Yıldız Havuzu
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'cocuk_oyun_yapboz_ilerleme_v1';
  const TOPLAM_BOLUM = 60;
  const DUNYA_ACMA_HEDEF = 5;

  const DUNYALAR = [
    { id: 'cicek', ad: 'Çiçek Bahçesi', etiket: '🌸 4 Parça', baslik: 'Çiçek Bahçesi • 4 Parça', alt: 'Bölüm 1–20 • Büyük 2×2 parçalarla neşeli başlangıç!', baslangic: 1, bitis: 20, sinif: 'dunya-cicek', sutun: 2, satir: 2 },
    { id: 'orman', ad: 'Orman Keşfi', etiket: '🌲 6 Parça', baslik: 'Orman Keşfi • 6 Parça', alt: 'Bölüm 21–40 • 3×2 parçalı renkli macera resimleri!', baslangic: 21, bitis: 40, sinif: 'dunya-orman', sutun: 3, satir: 2 },
    { id: 'kale', ad: 'Gökkuşağı Kalesi', etiket: '🌈 9–12 Parça', baslik: 'Gökkuşağı Kalesi • Usta Yapboz', alt: 'Bölüm 41–60 • 9 ve 12 parçalık şampiyon yapbozları!', baslangic: 41, bitis: 60, sinif: 'dunya-kale', sutun: 3, satir: 3 }
  ];

  const SAGA_NOKTALAR = [
    [180, 945], [262, 902], [295, 852], [235, 804], [126, 760],
    [76, 712], [116, 662], [220, 616], [292, 568], [265, 516],
    [164, 470], [80, 422], [96, 372], [198, 326], [290, 278],
    [270, 228], [170, 180], [88, 134], [136, 86], [236, 46]
  ];

  /* 12 Özgün, Yüksek Kontrastlı, Renkli Yapboz Resmi (Canvas 600x450) */
  const RESIMLER = [
    {
      ad: '🦁 Güneşli Savanada Aslan',
      ciz(c, W, H) {
        const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#67D1FF'); g.addColorStop(1, '#D8F5FF');
        c.fillStyle = g; c.fillRect(0, 0, W, H);
        c.fillStyle = '#FFD43B'; c.beginPath(); c.arc(510, 82, 46, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#48C774'; c.fillRect(0, 310, W, 140);
        c.fillStyle = '#2EA85C'; c.beginPath(); c.arc(140, 320, 130, Math.PI, 0); c.arc(460, 320, 150, Math.PI, 0); c.fill();
        /* Aslan */
        c.fillStyle = '#E67700'; c.beginPath(); c.arc(300, 210, 108, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#FFA94D'; c.beginPath(); c.ellipse(300, 330, 82, 68, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#FFD43B'; c.beginPath(); c.arc(300, 210, 74, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#2B3044'; c.beginPath(); c.arc(274, 198, 9, 0, Math.PI * 2); c.arc(326, 198, 9, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#E63946'; c.beginPath(); c.moveTo(300, 232); c.lineTo(286, 216); c.lineTo(314, 216); c.closePath(); c.fill();
        c.strokeStyle = '#2B3044'; c.lineWidth = 5; c.beginPath(); c.arc(300, 232, 22, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
      }
    },
    {
      ad: '🚀 Uzayda Roket Yolculuğu',
      ciz(c, W, H) {
        const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1B2559'); g.addColorStop(1, '#4C3B99');
        c.fillStyle = g; c.fillRect(0, 0, W, H);
        c.fillStyle = '#FFE066';
        [[70,70],[170,110],[470,75],[530,190],[110,360],[490,370],[390,110]].forEach(([x,y]) => {
          c.beginPath(); c.arc(x, y, 7, 0, Math.PI * 2); c.fill();
        });
        /* Satürn */
        c.fillStyle = '#FF9F1C'; c.beginPath(); c.arc(115, 225, 48, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#FFD43B'; c.lineWidth = 10; c.beginPath(); c.ellipse(115, 225, 84, 18, -0.3, 0, Math.PI * 2); c.stroke();
        /* Dünya */
        c.fillStyle = '#38BDF8'; c.beginPath(); c.arc(495, 295, 52, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#32C86D'; c.beginPath(); c.arc(482, 284, 20, 0, Math.PI * 2); c.arc(514, 310, 16, 0, Math.PI * 2); c.fill();
        /* Roket */
        c.fillStyle = '#FF922B'; c.beginPath(); c.moveTo(275, 330); c.quadraticCurveTo(300, 425, 325, 330); c.fill();
        c.fillStyle = '#E63946'; c.beginPath(); c.moveTo(255, 270); c.lineTo(205, 340); c.lineTo(265, 325); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(345, 270); c.lineTo(395, 340); c.lineTo(335, 325); c.closePath(); c.fill();
        c.fillStyle = '#FFFFFF'; c.beginPath(); c.moveTo(300, 75); c.quadraticCurveTo(242, 165, 255, 330); c.lineTo(345, 330); c.quadraticCurveTo(358, 165, 300, 75); c.fill();
        c.fillStyle = '#E63946'; c.beginPath(); c.moveTo(300, 75); c.quadraticCurveTo(270, 118, 263, 148); c.lineTo(337, 148); c.quadraticCurveTo(330, 118, 300, 75); c.fill();
        c.fillStyle = '#38BDF8'; c.strokeStyle = '#1D4FB8'; c.lineWidth = 8; c.beginPath(); c.arc(300, 215, 32, 0, Math.PI * 2); c.fill(); c.stroke();
      }
    },
    {
      ad: '🏠 Gökkuşağının Altında Ev',
      ciz(c, W, H) {
        c.fillStyle = '#8CE0FF'; c.fillRect(0, 0, W, H);
        ['#FF595E','#FF922B','#FFD43B','#32C86D','#339AF0','#9775FA'].forEach((r, i) => {
          c.strokeStyle = r; c.lineWidth = 14; c.beginPath(); c.arc(300, 330, 250 - i * 14, Math.PI, 0); c.stroke();
        });
        c.fillStyle = '#37C871'; c.fillRect(0, 320, W, 130);
        c.fillStyle = '#FFF3BF'; c.fillRect(190, 210, 220, 145);
        c.fillStyle = '#E63946'; c.beginPath(); c.moveTo(160, 215); c.lineTo(300, 110); c.lineTo(440, 215); c.closePath(); c.fill();
        c.fillStyle = '#A66A38'; c.fillRect(274, 275, 52, 80);
        c.fillStyle = '#74C0FC'; c.fillRect(212, 238, 44, 44); c.fillRect(344, 238, 44, 44);
        c.fillStyle = '#8B5A2B'; c.fillRect(495, 255, 28, 85);
        c.fillStyle = '#22A559'; c.beginPath(); c.arc(509, 225, 50, 0, Math.PI * 2); c.fill();
      }
    },
    {
      ad: '🐳 Okyanusta Mutlu Balina',
      ciz(c, W, H) {
        c.fillStyle = '#99E9F2'; c.fillRect(0, 0, W, 180);
        c.fillStyle = '#228BE6'; c.fillRect(0, 180, W, 270);
        c.fillStyle = '#FFE066'; c.beginPath(); c.arc(90, 78, 40, 0, Math.PI * 2); c.fill();
        /* Balina */
        c.fillStyle = '#4DABF7'; c.strokeStyle = '#1864AB'; c.lineWidth = 6;
        c.beginPath(); c.ellipse(270, 280, 145, 86, 0, 0, Math.PI * 2); c.fill(); c.stroke();
        c.beginPath(); c.moveTo(395, 280); c.lineTo(495, 215); c.lineTo(475, 280); c.lineTo(505, 345); c.closePath(); c.fill(); c.stroke();
        c.fillStyle = '#E7F5FF'; c.beginPath(); c.ellipse(240, 326, 95, 34, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#2B3044'; c.beginPath(); c.arc(192, 260, 10, 0, Math.PI * 2); c.fill();
        /* Su fıskiyesi */
        c.strokeStyle = '#E3FAFC'; c.lineWidth = 10; c.lineCap = 'round';
        c.beginPath(); c.moveTo(260, 195); c.quadraticCurveTo(230, 110, 190, 130); c.moveTo(270, 195); c.quadraticCurveTo(300, 110, 340, 130); c.stroke();
        /* Küçük kırmızı balık */
        c.fillStyle = '#FF6B6B'; c.beginPath(); c.ellipse(480, 395, 32, 18, 0, 0, Math.PI * 2); c.fill();
      }
    },
    {
      ad: '🦋 Çiçekler ve Kelebek',
      ciz(c, W, H) {
        c.fillStyle = '#FFF0F6'; c.fillRect(0, 0, W, H);
        c.fillStyle = '#51CF66'; c.fillRect(0, 345, W, 105);
        /* Kelebek */
        c.fillStyle = '#FF6B9D'; c.beginPath(); c.ellipse(220, 175, 92, 68, -0.35, 0, Math.PI * 2); c.ellipse(380, 175, 92, 68, 0.35, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#FFD43B'; c.beginPath(); c.ellipse(235, 275, 68, 52, 0.3, 0, Math.PI * 2); c.ellipse(365, 275, 68, 52, -0.3, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#38BDF8'; c.beginPath(); c.arc(205, 165, 26, 0, Math.PI * 2); c.arc(395, 165, 26, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#5F3DC4'; c.beginPath(); c.ellipse(300, 235, 20, 82, 0, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.arc(300, 138, 28, 0, Math.PI * 2); c.fill();
        /* Çiçekler */
        [95, 505].forEach((fx) => {
          c.fillStyle = '#FF922B'; c.beginPath(); c.arc(fx, 355, 26, 0, Math.PI * 2); c.fill();
          c.fillStyle = '#FFE066'; c.beginPath(); c.arc(fx, 355, 12, 0, Math.PI * 2); c.fill();
        });
      }
    },
    {
      ad: '🚂 Renkli Çufçuf Tren',
      ciz(c, W, H) {
        c.fillStyle = '#C5F6FA'; c.fillRect(0, 0, W, 345);
        c.fillStyle = '#69DB7C'; c.fillRect(0, 345, W, 105);
        c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(430, 88, 30, 0, Math.PI * 2); c.arc(380, 74, 34, 0, Math.PI * 2); c.arc(325, 66, 26, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#E63946'; c.fillRect(140, 155, 135, 165);
        c.fillStyle = '#FFF3BF'; c.fillRect(168, 182, 78, 62);
        c.fillStyle = '#339AF0'; c.fillRect(275, 210, 200, 110);
        c.fillStyle = '#FF922B'; c.fillRect(410, 135, 40, 78);
        c.fillStyle = '#2B3044';
        [205, 330, 425].forEach((tx) => {
          c.beginPath(); c.arc(tx, 330, 40, 0, Math.PI * 2); c.fill();
          c.fillStyle = '#FFD43B'; c.beginPath(); c.arc(tx, 330, 16, 0, Math.PI * 2); c.fill();
          c.fillStyle = '#2B3044';
        });
      }
    },
    {
      ad: '⛄ Karlı Günde Kardan Adam',
      ciz(c, W, H) {
        c.fillStyle = '#74C0FC'; c.fillRect(0, 0, W, 320);
        c.fillStyle = '#F8F9FA'; c.fillRect(0, 320, W, 130);
        c.fillStyle = '#FFFFFF'; c.strokeStyle = '#A5D8FF'; c.lineWidth = 5;
        c.beginPath(); c.arc(300, 315, 78, 0, Math.PI * 2); c.fill(); c.stroke();
        c.beginPath(); c.arc(300, 202, 54, 0, Math.PI * 2); c.fill(); c.stroke();
        /* Atkı & Şapka */
        c.fillStyle = '#E63946'; c.fillRect(256, 240, 88, 22); c.fillRect(322, 244, 22, 68);
        c.fillStyle = '#2B3044'; c.fillRect(252, 140, 96, 16); c.fillRect(268, 92, 64, 52);
        /* Havuç burun */
        c.fillStyle = '#FF922B'; c.beginPath(); c.moveTo(300, 198); c.lineTo(352, 208); c.lineTo(300, 216); c.closePath(); c.fill();
        c.fillStyle = '#2B3044'; c.beginPath(); c.arc(282, 188, 7, 0, Math.PI * 2); c.arc(316, 188, 7, 0, Math.PI * 2); c.fill();
        /* Çam ağacı */
        c.fillStyle = '#2B8A3E'; c.beginPath(); c.moveTo(105, 165); c.lineTo(50, 325); c.lineTo(160, 325); c.closePath(); c.fill();
      }
    },
    {
      ad: '⛵ Mavi Denizde Yelkenli',
      ciz(c, W, H) {
        c.fillStyle = '#FFE8CC'; c.fillRect(0, 0, W, 290);
        c.fillStyle = '#FF922B'; c.beginPath(); c.arc(495, 120, 56, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#1C7ED6'; c.fillRect(0, 290, W, 160);
        c.fillStyle = '#8B5A2B'; c.fillRect(292, 72, 14, 210);
        c.fillStyle = '#FFFFFF'; c.beginPath(); c.moveTo(290, 88); c.lineTo(158, 262); c.lineTo(290, 262); c.closePath(); c.fill();
        c.fillStyle = '#FFD43B'; c.beginPath(); c.moveTo(310, 114); c.lineTo(445, 262); c.lineTo(310, 262); c.closePath(); c.fill();
        c.fillStyle = '#E63946'; c.beginPath(); c.moveTo(135, 278); c.lineTo(465, 278); c.lineTo(420, 355); c.lineTo(180, 355); c.closePath(); c.fill();
      }
    },
    {
      ad: '🦕 Ormanda Şirin Dinozor',
      ciz(c, W, H) {
        c.fillStyle = '#D3F9D8'; c.fillRect(0, 0, W, 330);
        c.fillStyle = '#40C057'; c.fillRect(0, 330, W, 120);
        c.fillStyle = '#22B8CF'; c.beginPath(); c.ellipse(320, 285, 115, 76, 0, 0, Math.PI * 2); c.fill();
        c.fillRect(195, 130, 52, 160);
        c.beginPath(); c.arc(218, 125, 42, 0, Math.PI * 2); c.fill();
        c.fillRect(238, 330, 44, 68); c.fillRect(346, 330, 44, 68);
        c.beginPath(); c.moveTo(415, 285); c.lineTo(525, 265); c.lineTo(420, 330); c.closePath(); c.fill();
        c.fillStyle = '#FFD43B'; c.beginPath(); c.arc(315, 275, 24, 0, Math.PI * 2); c.arc(375, 295, 18, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#2B3044'; c.beginPath(); c.arc(204, 118, 8, 0, Math.PI * 2); c.fill();
      }
    },
    {
      ad: '🎂 Kutlama Pastası',
      ciz(c, W, H) {
        c.fillStyle = '#F3F0FF'; c.fillRect(0, 0, W, H);
        c.fillStyle = '#FF8787'; c.fillRect(130, 260, 340, 120);
        c.fillStyle = '#FFD43B'; c.fillRect(185, 165, 230, 96);
        c.fillStyle = '#FFFFFF';
        for (let x = 150; x <= 450; x += 50) { c.beginPath(); c.arc(x, 262, 22, 0, Math.PI); c.fill(); }
        [235, 300, 365].forEach((mx) => {
          c.fillStyle = '#339AF0'; c.fillRect(mx - 10, 96, 20, 70);
          c.fillStyle = '#FF922B'; c.beginPath(); c.arc(mx, 80, 16, 0, Math.PI * 2); c.fill();
        });
      }
    },
    {
      ad: '🏕️ Yıldızlı Kamp Gecesi',
      ciz(c, W, H) {
        c.fillStyle = '#1E293B'; c.fillRect(0, 0, W, 330);
        c.fillStyle = '#15803D'; c.fillRect(0, 330, W, 120);
        c.fillStyle = '#FEF08A'; c.beginPath(); c.arc(495, 86, 40, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#F97316'; c.beginPath(); c.moveTo(300, 165); c.lineTo(140, 355); c.lineTo(460, 355); c.closePath(); c.fill();
        c.fillStyle = '#FACC15'; c.beginPath(); c.moveTo(300, 235); c.lineTo(245, 355); c.lineTo(355, 355); c.closePath(); c.fill();
        c.fillStyle = '#EF4444'; c.beginPath(); c.arc(510, 348, 28, Math.PI, 0); c.fill();
      }
    },
    {
      ad: '👦 Süper Kahraman Halp',
      ciz(c, W, H) {
        c.fillStyle = '#D0EBFF'; c.fillRect(0, 0, W, H);
        c.fillStyle = '#FFE066'; c.beginPath(); c.arc(300, 225, 185, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#E63946'; c.beginPath(); c.moveTo(215, 290); c.lineTo(150, 435); c.lineTo(450, 435); c.lineTo(385, 290); c.closePath(); c.fill();
        c.fillStyle = '#4B525E'; c.beginPath(); c.roundRect(212, 280, 176, 145, 36); c.fill();
        c.fillStyle = '#FFD43B'; c.beginPath(); c.arc(300, 348, 26, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#FFE4C9'; c.beginPath(); c.arc(300, 195, 92, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#EDBE45'; c.beginPath(); c.arc(300, 168, 94, Math.PI, 0); c.fill();
        c.fillStyle = '#3B251B'; c.beginPath(); c.arc(266, 202, 12, 0, Math.PI * 2); c.arc(334, 202, 12, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#5A3E2B'; c.lineWidth = 6; c.beginPath(); c.arc(300, 226, 26, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
      }
    }
  ];

  const dom = {
    ekranHarita: document.getElementById('ekran-harita'),
    ekranOyun: document.getElementById('ekran-oyun'),
    btnSes: document.getElementById('btn-ses'),
    btnSesOyun: document.getElementById('btn-ses-oyun'),
    haritaSelam: document.getElementById('harita-selam'),
    isimInput: document.getElementById('yap-isim-input'),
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
    resimAd: document.getElementById('resim-ad'),
    parcaSayac: document.getElementById('parca-sayac'),
    tahta: document.getElementById('yapboz-tahta'),
    tepsi: document.getElementById('parca-tepsi'),
    btnIpucu: document.getElementById('btn-ipucu'),
    btnYeniOyun: document.getElementById('btn-yeni-oyun'),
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
    btnZaferHarita: document.getElementById('btn-zafer-harita')
  };

  let ilerleme = ilerlemeYukle();
  let seciliDunyaId = 'cicek';
  let aktifBolumNo = 1;
  let sutun = 2;
  let satir = 2;
  let parcaDataUrller = [];
  let yerlesenler = new Set();
  let seciliParcaIdx = null;
  let hataSayisi = 0;
  let gecenSaniye = 0;
  let sureTimer = null;
  let sonBilgi = null;

  function oyuncuAd() {
    const ad = window.CocukOyuncu ? window.CocukOyuncu.isim() : '';
    return (ad && ad.trim()) ? ad.trim() : 'Kahraman';
  }

  function ilerlemeYukle() {
    try {
      const ham = localStorage.getItem(STORAGE_KEY);
      if (ham) {
        const p = JSON.parse(ham);
        if (p && p.yildizlar) return p;
      }
    } catch (_) {}
    return { yildizlar: {} };
  }

  function ilerlemeKaydet() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(ilerleme)); } catch (_) {}
  }

  function bolumDunyasi(no) { return DUNYALAR.find((d) => no >= d.baslangic && no <= d.bitis) || DUNYALAR[0]; }
  function bolumYildiz(no) { return Number(ilerleme.yildizlar[String(no)] || 0); }
  function dunyaTamam(d) { let s = 0; for (let i = d.baslangic; i <= d.bitis; i++) if (bolumYildiz(i) > 0) s++; return s; }
  function dunyaYildiz(d) { let t = 0; for (let i = d.baslangic; i <= d.bitis; i++) t += bolumYildiz(i); return t; }
  function dunyaAcikMi(d) { const idx = DUNYALAR.indexOf(d); return idx <= 0 ? true : dunyaTamam(DUNYALAR[idx - 1]) >= DUNYA_ACMA_HEDEF; }
  function bolumAcikMi(no) { const d = bolumDunyasi(no); return dunyaAcikMi(d) && (no === d.baslangic || bolumYildiz(no - 1) > 0); }
  function siradakiBolumBul(d) { for (let i = d.baslangic; i <= d.bitis; i++) if (bolumYildiz(i) === 0 && bolumAcikMi(i)) return i; return d.bitis; }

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

  function balonGuncelle(metin, basariMi) {
    dom.balonMetin.textContent = metin;
    dom.balon.classList.toggle('basari', Boolean(basariMi));
    if (window.CocukHalp) dom.balonMaskot.innerHTML = window.CocukHalp.yuzSvg(basariMi ? 'sevinc' : 'mutlu');
  }

  function sureBicimle(sn) {
    return `${String(Math.floor(sn / 60)).padStart(2, '0')}:${String(sn % 60).padStart(2, '0')}`;
  }

  function yildizHesapla() {
    if (hataSayisi <= 1) return 3;
    if (hataSayisi <= 4) return 2;
    return 1;
  }

  function canliYildizGuncelle() {
    const y = yildizHesapla();
    dom.canliYildizlar.innerHTML = yildizSvg(y >= 1) + yildizSvg(y >= 2) + yildizSvg(y >= 3);
  }

  function haritaCiz() {
    dom.haritaSelam.textContent = `Hoş geldin, ${oyuncuAd()}!`;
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
          dom.haritaUyari.textContent = `🔒 ${d.ad} dünyasını açmak için ${DUNYALAR[idx - 1].ad} dünyasından ${kalan} bölüm daha tamamla!`;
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
    dom.sagaSvg.innerHTML = `<path d="${yolD}" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="18" stroke-linecap="round"/><path d="${yolD}" fill="none" stroke="#A78BFA" stroke-width="7" stroke-dasharray="10 12" stroke-linecap="round"/>`;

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
        const rozet = bNo === siradaki ? '<span class="dugum-rozet">Şimdi!</span>' : '';
        btn.innerHTML = `${rozet}<span class="dugum-no">${bNo}</span><span class="dugum-yildiz">${'★'.repeat(y) + '☆'.repeat(3 - y)}</span>`;
        btn.addEventListener('click', () => bolumBaslat(bNo));
      } else {
        btn.innerHTML = `<span class="dugum-no">${bNo}</span><span>🔒</span>`;
      }
      dom.sagaDugumler.appendChild(btn);
    }
  }

  function resmiParcala(resimObj, cSayi, rSayi) {
    const W = 600;
    const H = 450;
    const anaCanvas = document.createElement('canvas');
    anaCanvas.width = W;
    anaCanvas.height = H;
    const actx = anaCanvas.getContext('2d');
    resimObj.ciz(actx, W, H);
    const tamUrl = anaCanvas.toDataURL('image/png');

    const pw = W / cSayi;
    const ph = H / rSayi;
    const parcalar = [];
    for (let r = 0; r < rSayi; r++) {
      for (let col = 0; col < cSayi; col++) {
        const pc = document.createElement('canvas');
        pc.width = pw;
        pc.height = ph;
        pc.getContext('2d').drawImage(anaCanvas, col * pw, r * ph, pw, ph, 0, 0, pw, ph);
        parcalar.push(pc.toDataURL('image/png'));
      }
    }
    return { tamUrl, parcalar };
  }

  function bolumBaslat(no) {
    aktifBolumNo = Math.max(1, Math.min(TOPLAM_BOLUM, no));
    const dunya = bolumDunyasi(aktifBolumNo);
    sutun = aktifBolumNo >= 55 ? 4 : dunya.sutun;
    satir = dunya.satir;

    const resim = RESIMLER[(aktifBolumNo - 1) % RESIMLER.length];
    const { tamUrl, parcalar } = resmiParcala(resim, sutun, satir);
    parcaDataUrller = parcalar;
    yerlesenler = new Set();
    seciliParcaIdx = null;
    hataSayisi = 0;
    gecenSaniye = 0;

    dom.ekranHarita.classList.add('gizli');
    dom.ekranOyun.classList.remove('gizli');
    dom.zaferKatman.classList.add('gizli');
    dom.bolumRozet.textContent = `Bölüm ${aktifBolumNo}`;
    dom.resimAd.textContent = resim.ad;
    dom.sureMetin.textContent = '00:00';
    dom.tahta.style.backgroundImage = `url(${tamUrl})`;
    dom.tahta.style.gridTemplateColumns = `repeat(${sutun}, 1fr)`;
    dom.tahta.style.gridTemplateRows = `repeat(${satir}, 1fr)`;

    if (sureTimer) clearInterval(sureTimer);
    sureTimer = setInterval(() => {
      gecenSaniye++;
      dom.sureMetin.textContent = sureBicimle(gecenSaniye);
    }, 1000);

    tahtaVeTepsiCiz();
    canliYildizGuncelle();
    balonGuncelle(`Bölüm ${aktifBolumNo} başlıyor ${oyuncuAd()}! Aşağıdan bir parça seç, yukarıdaki kutuya koy!`);
    if (window.CocukSes) window.CocukSes.halpKonus('basla');
  }

  function tahtaVeTepsiCiz() {
    const toplam = sutun * satir;
    dom.parcaSayac.textContent = `${yerlesenler.size} / ${toplam} Parça`;

    dom.tahta.innerHTML = '';
    for (let i = 0; i < toplam; i++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      const dolu = yerlesenler.has(i);
      btn.className = 'yapboz-hucre' + (dolu ? ' dolu' : (seciliParcaIdx !== null ? ' hedef-hazir' : ''));
      btn.dataset.slot = String(i);
      btn.setAttribute('aria-label', `Kutu ${i + 1}`);
      if (dolu) {
        btn.innerHTML = `<img src="${parcaDataUrller[i]}" alt="">`;
      } else {
        btn.addEventListener('click', () => kutuyaDokun(i, btn));
      }
      dom.tahta.appendChild(btn);
    }

    const kalanlar = [];
    for (let i = 0; i < toplam; i++) {
      if (!yerlesenler.has(i)) kalanlar.push(i);
    }
    /* Deterministik karıştırma */
    kalanlar.sort((a, b) => ((a * 37 + aktifBolumNo * 13) % 19) - ((b * 37 + aktifBolumNo * 13) % 19));

    dom.tepsi.innerHTML = '';
    kalanlar.forEach((idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'parca-btn' + (seciliParcaIdx === idx ? ' secili' : '');
      btn.dataset.parca = String(idx);
      btn.setAttribute('aria-label', `Yapboz parçası ${idx + 1}`);
      btn.innerHTML = `<img src="${parcaDataUrller[idx]}" alt="">`;
      btn.addEventListener('click', () => {
        seciliParcaIdx = idx;
        if (window.CocukSes) window.CocukSes.tikla();
        tahtaVeTepsiCiz();
        balonGuncelle('Harika! Şimdi yukarıda bu parçanın ait olduğu kutuya dokun!');
      });
      dom.tepsi.appendChild(btn);
    });
  }

  function kutuyaDokun(slotIdx, btnEl) {
    if (seciliParcaIdx === null) {
      balonGuncelle('Önce aşağıdan bir yapboz parçası seç!');
      if (window.CocukSes) window.CocukSes.halpKonus('bos_sec');
      return;
    }

    if (seciliParcaIdx === slotIdx) {
      yerlesenler.add(slotIdx);
      seciliParcaIdx = null;
      if (window.CocukSes) window.CocukSes.yerlestir();
      tahtaVeTepsiCiz();
      balonGuncelle('Süper! Tam yerine oturdu!', true);
      if (yerlesenler.size >= sutun * satir) {
        setTimeout(bolumuTamamla, 320);
      }
    } else {
      hataSayisi++;
      canliYildizGuncelle();
      btnEl.classList.remove('salla');
      void btnEl.offsetWidth;
      btnEl.classList.add('salla');
      if (window.CocukSes) window.CocukSes.nazikUyari();
      balonGuncelle('Neredeyse! Resmin arkadaki ipucuna bakıp başka bir kutu dene!');
    }
  }

  function ipucuVer() {
    const toplam = sutun * satir;
    for (let i = 0; i < toplam; i++) {
      if (!yerlesenler.has(i)) {
        yerlesenler.add(i);
        seciliParcaIdx = null;
        if (window.CocukSes) window.CocukSes.halpKonus('ipucu');
        tahtaVeTepsiCiz();
        balonGuncelle('İşte bir parça senin için yerine kondu!', true);
        if (yerlesenler.size >= toplam) setTimeout(bolumuTamamla, 320);
        return;
      }
    }
  }

  function bolumuTamamla() {
    if (sureTimer) clearInterval(sureTimer);
    const kazanilan = yildizHesapla();
    const eski = bolumYildiz(aktifBolumNo);
    const fark = Math.max(0, kazanilan - eski);
    const oncekiAcik = DUNYALAR.map((d) => dunyaAcikMi(d));

    if (kazanilan > eski) {
      ilerleme.yildizlar[String(aktifBolumNo)] = kazanilan;
      ilerlemeKaydet();
    }
    if (fark > 0 && window.CocukYildiz) window.CocukYildiz.ekle(fark, 'yapboz');

    let yeniAcilan = null;
    DUNYALAR.forEach((d, idx) => { if (!oncekiAcik[idx] && dunyaAcikMi(d)) yeniAcilan = d; });

    dom.zaferYildizlar.innerHTML = yildizSvg(kazanilan >= 1) + yildizSvg(kazanilan >= 2) + yildizSvg(kazanilan >= 3);
    dom.zaferBaslik.textContent = `Harikasın, ${oyuncuAd()}!`;
    dom.zaferSureOzet.textContent = `⏱ ${sureBicimle(gecenSaniye)}`;
    dom.zaferAlt.textContent = yeniAcilan
      ? `🎉 Yeni Dünya Açıldı: ${yeniAcilan.ad}! (+${kazanilan} Yıldız)`
      : `${kazanilan} Yıldız Kazandın!`;

    if (window.CocukHalp) dom.zaferHalpAvatar.innerHTML = window.CocukHalp.yuzSvg('sevinc');
    if (window.CocukBilgi && typeof window.CocukBilgi.yeniBilgi === 'function') {
      sonBilgi = window.CocukBilgi.yeniBilgi();
      dom.zaferBilgiMetin.textContent = (sonBilgi && sonBilgi.metin) || '';
    }

    dom.btnZaferSonraki.classList.toggle('gizli', aktifBolumNo >= TOPLAM_BOLUM);
    dom.zaferKatman.classList.remove('gizli');
    if (window.CocukKonfeti) window.CocukKonfeti.patlat(95);

    const zKlip = kazanilan === 3 ? 'zafer_3' : (kazanilan === 2 ? 'zafer_2' : 'zafer_1');
    if (window.CocukSes) {
      if (sonBilgi && sonBilgi.id && typeof window.CocukSes.halpSiraliKonus === 'function') {
        window.CocukSes.halpSiraliKonus([zKlip, `bilgi_${sonBilgi.id}`]);
      } else {
        window.CocukSes.halpKonus(zKlip);
      }
    }
  }

  function haritayaDon() {
    if (sureTimer) clearInterval(sureTimer);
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
    dom.btnHaritayaDon.addEventListener('click', haritayaDon);
    dom.btnIpucu.addEventListener('click', ipucuVer);
    dom.btnYeniOyun.addEventListener('click', () => bolumBaslat(aktifBolumNo));
    dom.btnZaferSonraki.addEventListener('click', () => bolumBaslat(Math.min(TOPLAM_BOLUM, aktifBolumNo + 1)));
    dom.btnZaferTekrar.addEventListener('click', () => bolumBaslat(aktifBolumNo));
    dom.btnZaferHarita.addEventListener('click', haritayaDon);
    dom.btnZaferDinle.addEventListener('click', () => {
      if (sonBilgi && sonBilgi.id && window.CocukSes) window.CocukSes.halpKonus(`bilgi_${sonBilgi.id}`);
    });
    dom.btnSes.addEventListener('click', () => setTimeout(sesButonGuncelle, 0));
    dom.btnSesOyun.addEventListener('click', () => { if (window.CocukSes) window.CocukSes.degistir(); sesButonGuncelle(); });
    if (window.CocukOyuncu) {
      dom.isimInput.value = window.CocukOyuncu.isim() || '';
      dom.isimInput.addEventListener('input', () => { window.CocukOyuncu.kaydet(dom.isimInput.value); dom.haritaSelam.textContent = `Hoş geldin, ${oyuncuAd()}!`; });
    }
    haritaCiz();
  }

  document.addEventListener('DOMContentLoaded', baslat);
})();
