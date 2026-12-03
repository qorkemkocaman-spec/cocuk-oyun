/* ==========================================================================
   Halp — 60 Bölümlü Dinozor Kazı & Fosil Müzesi (oyunlar/dinozor/game.js)
   Parmak/fareyle kum kazma (Canvas) + 12 dinozor fosili + Türkçe bilim bilgisi
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'cocuk_oyun_dinozor_ilerleme_v1';
  const TOPLAM_BOLUM = 60;
  const DUNYA_ACMA_HEDEF = 5;
  const CW = 640;
  const CH = 400;

  const DUNYALAR = [
    { id: 'kanyon', etiket: '🏜️ Kızıl Kanyon', baslik: '🏜️ Kızıl Kanyon', alt: 'Bölüm 1–20 • Kumların altındaki dev dinozor kemiklerini kaz!', baslangic: 1, bitis: 20, sinif: 'dunya-kanyon', kum1: '#D97706', kum2: '#B45309', zemin: '#FEF3C7' },
    { id: 'orman', etiket: '🌿 Dev Orman', baslik: '🌿 Dev Orman', alt: 'Bölüm 21–40 • Yosunlu kayaların altındaki fosilleri keşfet!', baslangic: 21, bitis: 40, sinif: 'dunya-orman', kum1: '#15803D', kum2: '#166534', zemin: '#DCFCE7' },
    { id: 'volkan', etiket: '🌋 Volkan & Buzul', baslik: '🌋 Volkan & Buzul', alt: 'Bölüm 41–60 • Uçan dinozorlar ve buzul çağı devlerini bul!', baslangic: 41, bitis: 60, sinif: 'dunya-volkan', kum1: '#991B1B', kum2: '#7F1D1D', zemin: '#FEE2E2' }
  ];

  const DINOZORLAR = [
    { ad: 'T-Rex', ikon: '🦖', bilgi: 'T-Rex, kocaman çenesi ve güçlü bacaklarıyla dinozorların en ünlü kralıdır!' },
    { ad: 'Triceratops', ikon: '🦕', bilgi: 'Triceratops’un başında üç sağlam boynuz ve onu koruyan geniş bir kalkan vardır!' },
    { ad: 'Stegosaurus', ikon: '🦕', bilgi: 'Stegosaurus’un sırtındaki kemik plakalar güneşten ısınmasına yardımcı olurdu!' },
    { ad: 'Brontosaurus', ikon: '🦕', bilgi: 'Brontosaurus çok uzun boynuyla en yüksek ağaçların yapraklarını rahatça yerdi!' },
    { ad: 'Velociraptor', ikon: '🦖', bilgi: 'Velociraptor çok hızlı koşan, tüylü ve son derece akıllı küçük bir dinozordu!' },
    { ad: 'Ankylosaurus', ikon: '🐢', bilgi: 'Ankylosaurus sırtındaki sert zırhı ve güçlü kuyruğuyla kendini koruyan barışçıl bir dinozordu!' },
    { ad: 'Parasaurolophus', ikon: '🦕', bilgi: 'Başındaki uzun ibik sayesinde arkadaşlarına müzik gibi sesler çıkararak haber verirdi!' },
    { ad: 'Spinosaurus', ikon: '🦖', bilgi: 'Spinosaurus sırtındaki yelken şeklindeki yüzgeciyle harika yüzebilen dev bir dinozordu!' },
    { ad: 'Pteranodon', ikon: '🦅', bilgi: 'Pteranodon dev kanatlarıyla antik gökyüzünde rüzgarla süzülen uçan bir sürüngendi!' },
    { ad: 'Plesiosaurus', ikon: '🐋', bilgi: 'Plesiosaurus uzun boynu ve dört paletiyle derin denizlerde yüzen dost canlısı bir devdi!' },
    { ad: 'Tüylü Mamut', ikon: '🐘', bilgi: 'Tüylü Mamut kalın kürkü ve uzun kıvrık dişleriyle Buzul Çağı’nın soğuğunda yaşardı!' },
    { ad: 'Kılıç Dişli Kaplan', ikon: '🐯', bilgi: 'Buzul Çağı’nda yaşamış çok çevik ve güçlü büyük bir tarih öncesi kedisiydi!' }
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
    kemikRozet: document.getElementById('kemik-sayac-rozet'),
    balonMaskot: document.getElementById('balon-maskot'),
    balonMetin: document.getElementById('balon-metin'),
    canvas: document.getElementById('kazi-canvas'),
    btnIpucu: document.getElementById('btn-ipucu'),
    btnYenile: document.getElementById('btn-yenile'),
    zaferKatman: document.getElementById('zafer-katman'),
    zaferDinoIkon: document.getElementById('zafer-dino-ikon'),
    zaferYildizlar: document.getElementById('zafer-yildizlar'),
    zaferBaslik: document.getElementById('zafer-baslik'),
    zaferAlt: document.getElementById('zafer-alt'),
    zaferBilgiBaslik: document.getElementById('zafer-bilgi-baslik'),
    zaferBilgiMetin: document.getElementById('zafer-bilgi-metin'),
    btnZaferSonraki: document.getElementById('btn-zafer-sonraki'),
    btnZaferTekrar: document.getElementById('btn-zafer-tekrar'),
    btnZaferHarita: document.getElementById('btn-zafer-harita')
  };

  const ctx = dom.canvas.getContext('2d');
  // Üst kum tabakası için ayrı bellek tuvali
  const kumCanvas = document.createElement('canvas');
  kumCanvas.width = CW;
  kumCanvas.height = CH;
  const kumCtx = kumCanvas.getContext('2d');

  let ilerleme = ilerlemeYukle();
  let seciliDunyaId = 'kanyon';
  let aktifBolumNo = 1;
  let aktifDino = DINOZORLAR[0];
  let kemikler = []; // { x, y, r, aci, bulundu, kazilma }
  let tozlar = [];
  let kaziyor = false;
  let ipucuSayisi = 0;
  let tamamlandi = false;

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

  function yildizSvg(dolu) {
    return `<svg viewBox="0 0 24 24" fill="none" class="${dolu ? '' : 'sonuk'}" aria-hidden="true"><path d="M12 2.5L14.9 8.6L21.6 9.5L16.7 14.2L17.9 20.9L12 17.7L6.1 20.9L7.3 14.2L2.4 9.5L9.1 8.6L12 2.5Z" fill="#FFC933" stroke="#D69B00" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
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
          dom.haritaUyari.textContent = `🔒 ${d.baslik} için önceki bölgeden ${Math.max(1, DUNYA_ACMA_HEDEF - dunyaTamam(DUNYALAR[idx - 1]))} kazı daha tamamla!`;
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
    dom.siradakiYazi.textContent = `⛏️ Bölüm ${siradaki} Kaz!`;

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

  function kumTabakasiniHazirla(dunya) {
    kumCtx.globalCompositeOperation = 'source-over';
    const g = kumCtx.createLinearGradient(0, 0, CW, CH);
    g.addColorStop(0, dunya.kum1);
    g.addColorStop(1, dunya.kum2);
    kumCtx.fillStyle = g;
    kumCtx.fillRect(0, 0, CW, CH);
    // Doğal kum/çakıl dokusu
    for (let i = 0; i < 160; i++) {
      kumCtx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.14)';
      kumCtx.beginPath();
      kumCtx.arc((i * 73) % CW, (i * 47) % CH, 2 + (i % 5), 0, Math.PI * 2);
      kumCtx.fill();
    }
  }

  function sahneCiz() {
    const dunya = bolumDunyasi(aktifBolumNo);
    // 1. Alt fosil yatağı
    ctx.fillStyle = dunya.zemin;
    ctx.fillRect(0, 0, CW, CH);

    // 2. Gömülü fosil kemikleri
    kemikler.forEach((k) => {
      ctx.save();
      ctx.translate(k.x, k.y);
      ctx.rotate(k.aci);
      if (k.bulundu) {
        ctx.fillStyle = 'rgba(250, 204, 21, 0.35)';
        ctx.beginPath();
        ctx.arc(0, 0, 44, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = k.bulundu ? '#FFFDF7' : '#F1E7D2';
      ctx.strokeStyle = k.bulundu ? '#D97706' : '#78350F';
      ctx.lineWidth = 3;
      // Klasik sevimli kemik şekli
      ctx.beginPath();
      ctx.roundRect(-26, -8, 52, 16, 6);
      ctx.fill();
      ctx.stroke();
      [[-26, -8], [-26, 8], [26, -8], [26, 8]].forEach(([bx, by]) => {
        ctx.beginPath();
        ctx.arc(bx, by, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });
      ctx.restore();
    });

    // 3. Üstteki kazınmamış kum katmanı
    ctx.drawImage(kumCanvas, 0, 0);

    // 4. Bulunan kemiklerde yıldız parıltısı
    kemikler.forEach((k) => {
      if (!k.bulundu) return;
      ctx.fillStyle = '#F59E0B';
      ctx.font = '900 22px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('✨', k.x, k.y - 26);
    });

    // 5. Toz parçacıkları
    for (let i = tozlar.length - 1; i >= 0; i--) {
      const t = tozlar[i];
      ctx.fillStyle = `rgba(254, 240, 138, ${t.omur})`;
      ctx.beginPath();
      ctx.arc(t.x, t.y, t.r, 0, Math.PI * 2);
      ctx.fill();
      t.x += t.vx;
      t.y += t.vy;
      t.omur -= 0.08;
      if (t.omur <= 0) tozlar.splice(i, 1);
    }
  }

  function sayacGuncelle() {
    const bulunan = kemikler.filter((k) => k.bulundu).length;
    dom.kemikRozet.textContent = `🦴 ${bulunan} / ${kemikler.length}`;
  }

  function kaziNoktasi(x, y, yaricap) {
    if (tamamlandi) return;
    kumCtx.globalCompositeOperation = 'destination-out';
    kumCtx.beginPath();
    kumCtx.arc(x, y, yaricap || 36, 0, Math.PI * 2);
    kumCtx.fill();

    for (let i = 0; i < 4; i++) {
      tozlar.push({ x, y, vx: (Math.random() - 0.5) * 6, vy: (Math.random() - 0.5) * 6, r: 3 + Math.random() * 4, omur: 0.9 });
    }

    let yeniBulundu = false;
    kemikler.forEach((k) => {
      if (k.bulundu) return;
      if (Math.hypot(x - k.x, y - k.y) < 48) {
        k.kazilma += 1;
        if (k.kazilma >= 2) {
          k.bulundu = true;
          yeniBulundu = true;
          // Kemiğin etrafındaki kumu tamamen temizle
          kumCtx.beginPath();
          kumCtx.arc(k.x, k.y, 54, 0, Math.PI * 2);
          kumCtx.fill();
        }
      }
    });

    if (yeniBulundu) {
      sayacGuncelle();
      if (window.CocukSes) window.CocukSes.yerlestir();
      const kalan = kemikler.filter((k) => !k.bulundu).length;
      if (kalan > 0) {
        balonGuncelle(`Harika ${oyuncuAd()}! Bir fosil kemiği buldun, ${kalan} kemik kaldı!`, 'sevinc');
      } else {
        bolumuTamamla();
      }
    }
    sahneCiz();
  }

  let zaferSesTimer = null;

  function bolumuTamamla() {
    if (tamamlandi) return;
    tamamlandi = true;
    if (zaferSesTimer) { clearTimeout(zaferSesTimer); zaferSesTimer = null; }
    const kazanilan = ipucuSayisi === 0 ? 3 : (ipucuSayisi === 1 ? 2 : 1);
    const eski = bolumYildiz(aktifBolumNo);
    const fark = Math.max(0, kazanilan - eski);
    if (kazanilan > eski) {
      ilerleme.yildizlar[String(aktifBolumNo)] = kazanilan;
      ilerlemeKaydet();
    }
    if (fark > 0 && window.CocukYildiz) window.CocukYildiz.ekle(fark, 'dinozor');

    const dinoIdx = (aktifBolumNo - 1) % DINOZORLAR.length;
    const dinoKlip = `dino_${dinoIdx + 1}`;
    const zKlip = kazanilan === 3 ? 'zafer_3' : (kazanilan === 2 ? 'zafer_2' : 'zafer_1');

    dom.zaferDinoIkon.textContent = aktifDino.ikon;
    dom.zaferYildizlar.innerHTML = yildizSvg(kazanilan >= 1) + yildizSvg(kazanilan >= 2) + yildizSvg(kazanilan >= 3);
    dom.zaferBaslik.textContent = `${aktifDino.ad} Fosili Tamamlandı!`;
    dom.zaferAlt.textContent = `🦴 Tüm kemikler bulundu • ${kazanilan} Yıldız Kazandın!`;
    dom.zaferBilgiBaslik.textContent = `${aktifDino.ikon} ${aktifDino.ad} Hakkında`;
    dom.zaferBilgiMetin.textContent = aktifDino.bilgi;
    dom.btnZaferSonraki.classList.toggle('gizli', aktifBolumNo >= TOPLAM_BOLUM);
    dom.zaferKatman.classList.remove('gizli');

    const dinleBtn = document.getElementById('btn-zafer-bilgi-dinle');
    if (dinleBtn) {
      dinleBtn.onclick = () => {
        if (zaferSesTimer) { clearTimeout(zaferSesTimer); zaferSesTimer = null; }
        if (window.CocukSes) window.CocukSes.halpKonus(dinoKlip, aktifDino.bilgi);
      };
    }

    if (window.CocukKonfeti) window.CocukKonfeti.patlat(95);
    if (window.CocukSes) {
      window.CocukSes.kazandin();
      zaferSesTimer = setTimeout(() => {
        zaferSesTimer = null;
        if (dom.zaferKatman.classList.contains('gizli')) return;
        if (typeof window.CocukSes.halpSiraliKonus === 'function') {
          window.CocukSes.halpSiraliKonus([zKlip, { klip: dinoKlip, metin: aktifDino.bilgi }]);
        } else {
          window.CocukSes.halpKonus(zKlip);
        }
      }, 450);
    }
  }

  function bolumBaslat(no) {
    if (zaferSesTimer) { clearTimeout(zaferSesTimer); zaferSesTimer = null; }
    aktifBolumNo = Math.max(1, Math.min(TOPLAM_BOLUM, no));
    const dunya = bolumDunyasi(aktifBolumNo);
    aktifDino = DINOZORLAR[(aktifBolumNo - 1) % DINOZORLAR.length];
    ipucuSayisi = 0;
    tamamlandi = false;
    tozlar = [];

    const adet = aktifBolumNo <= 20 ? 3 : (aktifBolumNo <= 40 ? 4 : 5);
    const noktalar = [
      [145, 130], [495, 135], [320, 225], [160, 295], [485, 295]
    ];
    kemikler = noktalar.slice(0, adet).map(([x, y], idx) => ({
      x: x + ((aktifBolumNo * 19 + idx * 31) % 36) - 18,
      y: y + ((aktifBolumNo * 13 + idx * 23) % 28) - 14,
      aci: ((aktifBolumNo + idx * 2) % 6) * 0.4 - 0.8,
      bulundu: false,
      kazilma: 0
    }));

    kumTabakasiniHazirla(dunya);
    dom.ekranHarita.classList.add('gizli');
    dom.ekranOyun.classList.remove('gizli');
    dom.zaferKatman.classList.add('gizli');
    dom.bolumRozet.textContent = `Bölüm ${aktifBolumNo}`;
    sayacGuncelle();
    balonGuncelle(`${aktifDino.ikon} ${aktifDino.ad} fosilini arıyoruz! Parmağınla kumu kaz!`);
    sahneCiz();
    if (window.CocukSes) window.CocukSes.halpKonus('basla');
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
    if (tamamlandi) return;
    const hedef = kemikler.find((k) => !k.bulundu);
    if (!hedef) return;
    ipucuSayisi += 1;
    hedef.kazilma = 3;
    kaziNoktasi(hedef.x, hedef.y, 54);
  }

  function canvasKoord(e) {
    const r = dom.canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * CW,
      y: ((e.clientY - r.top) / r.height) * CH
    };
  }

  function baslat() {
    if (window.CocukEkran && typeof window.CocukEkran.baslat === 'function') window.CocukEkran.baslat();

    let sonNokta = null;
    dom.canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      try { if (dom.canvas.setPointerCapture) dom.canvas.setPointerCapture(e.pointerId); } catch (_) {}
      kaziyor = true;
      const p = canvasKoord(e);
      sonNokta = p;
      kaziNoktasi(p.x, p.y, 40);
    });
    dom.canvas.addEventListener('pointermove', (e) => {
      if (!kaziyor) return;
      e.preventDefault();
      const p = canvasKoord(e);
      if (sonNokta) {
        const mes = Math.hypot(p.x - sonNokta.x, p.y - sonNokta.y);
        if (mes > 22) {
          const adim = Math.min(8, Math.ceil(mes / 20));
          for (let i = 1; i < adim; i++) {
            const t = i / adim;
            kaziNoktasi(sonNokta.x + (p.x - sonNokta.x) * t, sonNokta.y + (p.y - sonNokta.y) * t, 38);
          }
        }
      }
      sonNokta = p;
      kaziNoktasi(p.x, p.y, 38);
    });
    const birak = () => { kaziyor = false; sonNokta = null; };
    window.addEventListener('pointerup', birak);
    window.addEventListener('pointercancel', birak);
    window.addEventListener('blur', birak);

    dom.btnSiradaki.addEventListener('click', () => {
      const d = DUNYALAR.find((x) => x.id === seciliDunyaId) || DUNYALAR[0];
      bolumBaslat(siradakiBolumBul(d));
    });
    dom.btnHaritayaDon.addEventListener('click', haritayaDon);
    dom.btnIpucu.addEventListener('click', ipucuKullan);
    dom.btnYenile.addEventListener('click', () => bolumBaslat(aktifBolumNo));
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
