/* ==========================================================================
   Halp — Halp ile Uzay Macerası (oyunlar/uzay/game.js)
   60 Bölümlü Güneş Sistemi Roket Macerası + 8 Gezegen + Yatay Tam Ekran
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'cocuk_oyun_uzay_ilerleme_v1';
  const TOPLAM_BOLUM = 60;
  const DUNYA_ACMA_HEDEF = 5;
  let CW = 720;
  const CH = 420;

  const DUNYALAR = [
    { id: 'ay', ad: 'Yakın Gezegenler', etiket: '🌕 Ay • Merkür', baslik: 'Ay ve Yakın Gezegenler', alt: 'Bölüm 1–20 • Ay, Merkür ve Venüs’e keyifli roket yolculuğu!', baslangic: 1, bitis: 20, sinif: 'dunya-ay', arka1: '#11183D', arka2: '#23327A' },
    { id: 'mars', ad: 'Mars & Jüpiter', etiket: '🔴 Mars • Jüpiter', baslik: 'Kızıl Mars ve Dev Jüpiter', alt: 'Bölüm 21–40 • Göktaşı kuşağından geç, dev gezegenleri keşfet!', baslangic: 21, bitis: 40, sinif: 'dunya-mars', arka1: '#281330', arka2: '#5B2042' },
    { id: 'saturn', ad: 'Derin Uzay', etiket: '🪐 Satürn • Neptün', baslik: 'Halkalı Satürn ve Derin Uzay', alt: 'Bölüm 41–60 • Satürn, Uranüs ve Neptün şampiyon uçuşu!', baslangic: 41, bitis: 60, sinif: 'dunya-saturn', arka1: '#120E30', arka2: '#3B1E75' }
  ];

  const GEZEGENLER = [
    { ad: 'Ay', ikon: '🌕', renk: '#E2E8F0', halka: false, bilgi: 'Ay, Dünya’mızın en yakın uzay komşusudur ve Güneş’ten aldığı ışığı parlatır!' },
    { ad: 'Merkür', ikon: '🪨', renk: '#CBD5E1', halka: false, bilgi: 'Merkür, Güneş’e en yakın ve Güneş Sistemi’nin en küçük gezegenidir!' },
    { ad: 'Venüs', ikon: '💛', renk: '#FDE047', halka: false, bilgi: 'Venüs gökyüzünde çok parlak görünür ve bulutlarla kaplı çok sıcak bir gezegendir!' },
    { ad: 'Mars', ikon: '🔴', renk: '#EF4444', halka: false, bilgi: 'Mars’ın toprağı kırmızı renkte olduğu için ona Kızıl Gezegen denir!' },
    { ad: 'Jüpiter', ikon: '🟠', renk: '#FB923C', halka: false, bilgi: 'Jüpiter Güneş Sistemi’ndeki en dev gezegendir; içine binden fazla Dünya sığar!' },
    { ad: 'Satürn', ikon: '🪐', renk: '#FACC15', halka: true, bilgi: 'Satürn’ün etrafında buz ve taşlardan oluşan harika parlak halkalar vardır!' },
    { ad: 'Uranüs', ikon: '🩵', renk: '#67E8F9', halka: true, bilgi: 'Uranüs buz gibi mavi-turkuaz bir gezegendir ve uzayda yan yatmış gibi döner!' },
    { ad: 'Neptün', ikon: '🔵', renk: '#3B82F6', halka: false, bilgi: 'Neptün Güneş’e en uzak, masmavi ve çok rüzgarlı dev bir gezegendir!' }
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
    isimInput: document.getElementById('uz-isim-input'),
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
    hedefGezegenRozet: document.getElementById('hedef-gezegen-rozet'),
    balonMaskot: document.getElementById('balon-maskot'),
    balonMetin: document.getElementById('geri-bildirim-metin'),
    hudKalpler: document.getElementById('hud-kalpler'),
    hudYolDolgu: document.getElementById('hud-yol-dolgu'),
    hudGezegenIkon: document.getElementById('hud-gezegen-ikon'),
    hudAltinMetin: document.getElementById('hud-altin-metin'),
    canvas: document.getElementById('uzay-canvas'),
    btnYukari: document.getElementById('btn-yukari'),
    btnAsagi: document.getElementById('btn-asagi'),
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
    zaferAlt: document.getElementById('zafer-alt'),
    zaferHalpAvatar: document.getElementById('zafer-halp-avatar'),
    zaferBilgiBaslik: document.getElementById('zafer-bilgi-baslik'),
    zaferBilgiMetin: document.getElementById('zafer-bilgi-metin'),
    btnZaferSonraki: document.getElementById('btn-zafer-sonraki'),
    btnZaferTekrar: document.getElementById('btn-zafer-tekrar'),
    btnZaferHarita: document.getElementById('btn-zafer-harita')
  };

  const ctx = dom.canvas.getContext('2d');
  let ilerleme = ilerlemeYukle();
  let seciliDunyaId = 'ay';
  let aktifBolumNo = 1;
  let hedefGezegen = GEZEGENLER[0];
  let oyunCalisiyor = false;
  let rafId = null;
  let sonZaman = 0;
  let zaman = 0;

  let hedefMesafe = 2600;
  let mesafe = 0;
  let ucusHizi = 220;
  let toplananYildiz = 0;
  let arkaYildizlar = [];
  let nesneler = []; // { tip: 'yildiz'|'meteor', x, y, r, faz }
  let parcaciklar = [];
  let spawnSayac = 0;

  const roket = { x: 130, y: 210, vy: 0, kalp: 3, kalkan: false, dokunulmaz: 0 };
  const girdi = { yukari: false, asagi: false, kYukari: false, kAsagi: false };

  function oyuncuAd() {
    const ad = window.CocukOyuncu ? window.CocukOyuncu.isim() : '';
    return (ad && ad.trim()) ? ad.trim() : 'Astronot';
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

  function sesButonGuncelle() {
    const acik = window.CocukSes ? window.CocukSes.acikMi() : true;
    const html = acik
      ? `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M6 12.5H11.5L18.5 7V25L11.5 19.5H6V12.5Z" fill="#2EC4B6" stroke="#2B3044" stroke-width="2.4" stroke-linejoin="round"/><path d="M22.5 11.5C24.5 13.5 24.5 18.5 22.5 20.5" stroke="#2B3044" stroke-width="2.5" stroke-linecap="round"/></svg>`
      : `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M6 12.5H11.5L18.5 7V25L11.5 19.5H6V12.5Z" fill="#CBD2E0" stroke="#2B3044" stroke-width="2.4" stroke-linejoin="round"/><path d="M22 12L28 20M28 12L22 20" stroke="#E63946" stroke-width="2.6" stroke-linecap="round"/></svg>`;
    if (dom.btnSes) dom.btnSes.innerHTML = html;
    if (dom.btnSesOyun) dom.btnSesOyun.innerHTML = html;
    if (dom.btnYataySes) dom.btnYataySes.innerHTML = html;
  }

  function balonGuncelle(metin, ifade) {
    dom.balonMetin.textContent = metin;
    if (window.CocukHalp) dom.balonMaskot.innerHTML = window.CocukHalp.yuzSvg(ifade || 'mutlu');
  }

  function hudGuncelle() {
    let k = '';
    for (let i = 0; i < 3; i++) k += i < roket.kalp ? '❤️' : '🤍';
    dom.hudKalpler.textContent = k;
    dom.hudAltinMetin.textContent = String(toplananYildiz);
    const oran = Math.max(0, Math.min(100, Math.round((mesafe / hedefMesafe) * 100)));
    dom.hudYolDolgu.style.width = `${oran}%`;
    if (dom.yatayBolum) dom.yatayBolum.textContent = `B${aktifBolumNo}`;
    if (dom.yatayKalpler) dom.yatayKalpler.textContent = k;
    if (dom.yatayAltin) dom.yatayAltin.textContent = `⭐ ${toplananYildiz}${roket.kalkan ? ' 🛡️' : ''}`;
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
          dom.haritaUyari.textContent = `🔒 ${d.ad} için önceki bölgeden ${kalan} görev daha tamamla!`;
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
    dom.sagaSvg.innerHTML = `<path d="${yolD}" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="18" stroke-linecap="round"/><path d="${yolD}" fill="none" stroke="#FFD43B" stroke-width="6" stroke-dasharray="10 12" stroke-linecap="round"/>`;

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
        const rozet = bNo === siradaki ? '<span class="dugum-rozet">Uçuş!</span>' : '';
        btn.innerHTML = `${rozet}<span class="dugum-no">${bNo}</span><span class="dugum-yildiz">${'★'.repeat(y) + '☆'.repeat(3 - y)}</span>`;
        btn.addEventListener('click', () => bolumBaslat(bNo));
      } else {
        btn.innerHTML = `<span class="dugum-no">${bNo}</span><span>🔒</span>`;
      }
      dom.sagaDugumler.appendChild(btn);
    }
  }

  let boyutTimer = null;
  function canvasBoyutGuncelle() {
    const yatay = document.body.classList.contains('yatay-tam-ekran') || (window.innerWidth > window.innerHeight && window.innerHeight <= 540);
    /* Yatay mobil modda sabit 896x420 geniş ekran kullan: adres çubuğu oynasa bile tuval ASLA titreyip sıfırlanmaz */
    const yeniCW = (yatay && window.innerWidth > window.innerHeight) ? 896 : 720;
    if (CW !== yeniCW || dom.canvas.width !== yeniCW) {
      CW = yeniCW;
      dom.canvas.width = CW;
      dom.canvas.height = CH;
      roket.x = Math.max(145, Math.round(CW * 0.24));
    }
  }
  function canvasBoyutPlanla() {
    if (boyutTimer) clearTimeout(boyutTimer);
    boyutTimer = setTimeout(canvasBoyutGuncelle, 180);
  }

  function bolumBaslat(no) {
    if (zaferSesTimer) { clearTimeout(zaferSesTimer); zaferSesTimer = null; }
    aktifBolumNo = Math.max(1, Math.min(TOPLAM_BOLUM, no));
    const dIdx = DUNYALAR.indexOf(bolumDunyasi(aktifBolumNo));
    hedefGezegen = GEZEGENLER[(aktifBolumNo - 1) % GEZEGENLER.length];
    hedefMesafe = 2200 + dIdx * 450 + ((aktifBolumNo - 1) % 20) * 45;
    ucusHizi = 215 + dIdx * 32 + Math.min(40, ((aktifBolumNo - 1) % 20) * 2);
    mesafe = 0;
    toplananYildiz = 0;
    nesneler = [];
    parcaciklar = [];
    spawnSayac = 0.5;
    zaman = 0;

    roket.x = 135;
    roket.y = CH / 2;
    roket.vy = 0;
    roket.kalp = 3;
    roket.kalkan = false;
    roket.dokunulmaz = 0;
    girdi.yukari = girdi.asagi = girdi.kYukari = girdi.kAsagi = false;

    arkaYildizlar = Array.from({ length: 42 }, () => ({
      x: Math.random() * 960, y: Math.random() * CH, r: 1.2 + Math.random() * 2.2, hiz: 40 + Math.random() * 90
    }));

    document.body.classList.add('oyun-aktif');
    dom.ekranHarita.classList.add('gizli');
    dom.ekranOyun.classList.remove('gizli');
    dom.zaferKatman.classList.add('gizli');
    dom.bolumRozet.textContent = `Bölüm ${aktifBolumNo}`;
    dom.hedefGezegenRozet.textContent = `${hedefGezegen.ikon} ${hedefGezegen.ad}`;
    dom.hudGezegenIkon.textContent = hedefGezegen.ikon;

    balonGuncelle(`Hedefimiz ${hedefGezegen.ad} ${oyuncuAd()}! Göktaşlarından kaç, yıldızları topla!`);
    if (window.CocukSes) window.CocukSes.halpKonus('basla');

    canvasBoyutGuncelle(true);
    hudGuncelle();
    oyunCalisiyor = true;
    sonZaman = performance.now();
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(dongu);
  }

  function rehberAcikMi() {
    const el = document.getElementById('halp-rehber-katman');
    return !!(el && !el.classList.contains('gizli'));
  }

  function parcacikSac(x, y, renk, adet) {
    for (let i = 0; i < (adet || 10); i++) {
      const a = Math.random() * Math.PI * 2;
      const v = 50 + Math.random() * 130;
      parcaciklar.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 3 + Math.random() * 3.5, renk, omur: 0.55 });
    }
  }

  function guncelle(dt) {
    zaman += dt;
    mesafe += ucusHizi * dt;

    /* Roket hareketi */
    const yuk = girdi.yukari || girdi.kYukari;
    const asa = girdi.asagi || girdi.kAsagi;
    if (yuk && !asa) roket.vy = -270;
    else if (asa && !yuk) roket.vy = 270;
    else roket.vy *= Math.max(0, 1 - dt * 10);

    roket.y = Math.max(46, Math.min(CH - 46, roket.y + roket.vy * dt));
    if (roket.dokunulmaz > 0) roket.dokunulmaz = Math.max(0, roket.dokunulmaz - dt);

    /* Arka plan yıldızları */
    arkaYildizlar.forEach((y) => {
      y.x -= y.hiz * dt;
      if (y.x < -5) { y.x = CW + 5; y.y = Math.random() * CH; }
    });

    /* Yıldız ve göktaşı üretimi (gezegen gelmeden biraz önce durur) */
    if (mesafe < hedefMesafe - 380) {
      spawnSayac -= dt;
      if (spawnSayac <= 0) {
        const dIdx = DUNYALAR.indexOf(bolumDunyasi(aktifBolumNo));
        spawnSayac = Math.max(0.52, 0.92 - dIdx * 0.14);
        const meteorMu = Math.random() < (0.36 + dIdx * 0.08);
        const yPos = 58 + Math.random() * (CH - 116);
        if (meteorMu) {
          nesneler.push({ tip: 'meteor', x: CW + 36, y: yPos, r: 22 + Math.random() * 7, faz: Math.random() * 6 });
        } else {
          /* 2 veya 3 yıldızlı neşeli sıra */
          for (let k = 0; k < 2; k++) {
            nesneler.push({ tip: 'yildiz', x: CW + 30 + k * 42, y: yPos, r: 15, faz: k * 0.7 });
          }
        }
      }
    }

    /* Nesneleri güncelle & çarpışma */
    for (let i = nesneler.length - 1; i >= 0; i--) {
      const n = nesneler[i];
      n.x -= (ucusHizi + (n.tip === 'meteor' ? 40 : 0)) * dt;
      if (n.x < -60) { nesneler.splice(i, 1); continue; }

      const dist = Math.hypot(roket.x - n.x, roket.y - n.y);
      if (n.tip === 'yildiz' && dist < n.r + 32) {
        nesneler.splice(i, 1);
        toplananYildiz++;
        if (window.CocukSes) window.CocukSes.yerlestir();
        parcacikSac(n.x, n.y, '#FFD43B', 8);
      } else if (n.tip === 'meteor' && dist < n.r + 22 && roket.dokunulmaz <= 0) {
        nesneler.splice(i, 1);
        if (roket.kalkan) {
          roket.kalkan = false;
          roket.dokunulmaz = 1.2;
          parcacikSac(roket.x + 20, roket.y, '#38BDF8', 14);
          balonGuncelle('Uzay Kalkanı göktaşını parçaladı! Yola devam!', 'sevinc');
        } else {
          roket.kalp = Math.max(1, roket.kalp - 1);
          roket.dokunulmaz = 1.4;
          if (window.CocukSes) window.CocukSes.nazikUyari();
          parcacikSac(roket.x, roket.y, '#FF6B6B', 12);
          balonGuncelle('Ayy! Göktaşından sıyrıldık, dikkatli uç!');
        }
      }
    }

    for (let i = parcaciklar.length - 1; i >= 0; i--) {
      const p = parcaciklar[i];
      p.x += p.vx * dt; p.y += p.vy * dt; p.omur -= dt;
      if (p.omur <= 0) parcaciklar.splice(i, 1);
    }

    hudGuncelle();
    if (mesafe >= hedefMesafe) {
      bolumuTamamla();
    }
  }

  function ciz() {
    const dunya = bolumDunyasi(aktifBolumNo);
    const grad = ctx.createLinearGradient(0, 0, 0, CH);
    grad.addColorStop(0, dunya.arka1);
    grad.addColorStop(1, dunya.arka2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, CW, CH);

    /* Arka yıldızlar */
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    arkaYildizlar.forEach((y) => { ctx.beginPath(); ctx.arc(y.x, y.y, y.r, 0, Math.PI * 2); ctx.fill(); });

    /* Hedef Gezegen (yaklaşınca sağdan belirir!) */
    const kalan = hedefMesafe - mesafe;
    if (kalan < 520) {
      const gx = CW - (520 - kalan) * 0.72 + 120;
      const gy = CH / 2;
      if (hedefGezegen.halka) {
        ctx.strokeStyle = 'rgba(255, 224, 102, 0.75)';
        ctx.lineWidth = 12;
        ctx.beginPath(); ctx.ellipse(gx, gy, 118, 28, -0.25, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.fillStyle = hedefGezegen.renk;
      ctx.beginPath(); ctx.arc(gx, gy, 72, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 18px ui-rounded, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(hedefGezegen.ad, gx, gy + 98);
    }

    /* Yıldızlar & Göktaşları */
    nesneler.forEach((n) => {
      if (n.tip === 'yildiz') {
        ctx.save();
        ctx.translate(n.x, n.y + Math.sin(zaman * 5 + n.faz) * 5);
        ctx.fillStyle = '#FFD43B';
        ctx.strokeStyle = '#B87600';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const r = i % 2 === 0 ? 15 : 7;
          const a = (Math.PI * i) / 5 - Math.PI / 2;
          if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      } else {
        ctx.save();
        ctx.translate(n.x, n.y);
        ctx.rotate(zaman * 1.8 + n.faz);
        ctx.fillStyle = '#78716C';
        ctx.strokeStyle = '#44403C';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(0, 0, n.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#57534E';
        ctx.beginPath(); ctx.arc(-6, -5, 5, 0, Math.PI * 2); ctx.arc(7, 6, 4, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    });

    /* Halp'in Uzay Roketi */
    if (!(roket.dokunulmaz > 0 && Math.floor(roket.dokunulmaz * 14) % 2 === 0)) {
      ctx.save();
      ctx.translate(roket.x, roket.y);
      ctx.rotate(roket.vy * 0.0005);

      if (roket.kalkan) {
        ctx.beginPath(); ctx.arc(0, 0, 44, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(56, 189, 248, 0.22)'; ctx.fill();
        ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 3.5; ctx.stroke();
      }

      /* Alev */
      const alevU = 22 + Math.sin(zaman * 28) * 7;
      ctx.fillStyle = '#FF922B';
      ctx.beginPath(); ctx.moveTo(-26, -10); ctx.lineTo(-26 - alevU, 0); ctx.lineTo(-26, 10); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#FFE066';
      ctx.beginPath(); ctx.moveTo(-26, -5); ctx.lineTo(-26 - alevU * 0.6, 0); ctx.lineTo(-26, 5); ctx.closePath(); ctx.fill();

      /* Kanatçıklar */
      ctx.fillStyle = '#E63946';
      ctx.beginPath(); ctx.moveTo(-20, -14); ctx.lineTo(-32, -26); ctx.lineTo(-8, -14); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-20, 14); ctx.lineTo(-32, 26); ctx.lineTo(-8, 14); ctx.closePath(); ctx.fill();

      /* Gövde */
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#2B3044';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(36, 0);
      ctx.quadraticCurveTo(18, -20, -26, -15);
      ctx.lineTo(-26, 15);
      ctx.quadraticCurveTo(18, 20, 36, 0);
      ctx.closePath();
      ctx.fill(); ctx.stroke();

      /* Kırmızı burun */
      ctx.fillStyle = '#E63946';
      ctx.beginPath(); ctx.moveTo(36, 0); ctx.quadraticCurveTo(25, -11, 16, -13); ctx.lineTo(16, 13); ctx.quadraticCurveTo(25, 11, 36, 0); ctx.closePath(); ctx.fill();

      /* Kokpit penceresinde gülümseyen HALP! */
      ctx.fillStyle = '#74C0FC';
      ctx.strokeStyle = '#1D4FB8';
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(-1, 0, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FFE4C9'; ctx.beginPath(); ctx.arc(-1, 2, 7.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#EDBE45'; ctx.beginPath(); ctx.arc(-1, -1, 7.8, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#2B3044'; ctx.beginPath(); ctx.arc(-3.5, 2, 1.4, 0, Math.PI * 2); ctx.arc(1.5, 2, 1.4, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    parcaciklar.forEach((p) => {
      ctx.globalAlpha = Math.max(0, p.omur * 1.8);
      ctx.fillStyle = p.renk;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    });
    ctx.globalAlpha = 1;
  }

  function dongu(simdi) {
    if (!oyunCalisiyor) return;
    const dt = Math.min(0.035, Math.max(0.001, (simdi - sonZaman) / 1000));
    sonZaman = simdi;
    if (!rehberAcikMi()) guncelle(dt);
    ciz();
    rafId = requestAnimationFrame(dongu);
  }

  let zaferSesTimer = null;

  function bolumuTamamla() {
    oyunCalisiyor = false;
    if (rafId) cancelAnimationFrame(rafId);
    if (zaferSesTimer) { clearTimeout(zaferSesTimer); zaferSesTimer = null; }

    const kazanilan = (roket.kalp >= 3 && toplananYildiz >= 5) ? 3 : (roket.kalp >= 2 ? 2 : 1);
    const eski = bolumYildiz(aktifBolumNo);
    const fark = Math.max(0, kazanilan - eski);
    const oncekiAcik = DUNYALAR.map((d) => dunyaAcikMi(d));

    if (kazanilan > eski) { ilerleme.yildizlar[String(aktifBolumNo)] = kazanilan; ilerlemeKaydet(); }
    if (fark > 0 && window.CocukYildiz) window.CocukYildiz.ekle(fark, 'uzay');

    let yeniAcilan = null;
    DUNYALAR.forEach((d, idx) => { if (!oncekiAcik[idx] && dunyaAcikMi(d)) yeniAcilan = d; });

    dom.zaferYildizlar.innerHTML = yildizSvg(kazanilan >= 1) + yildizSvg(kazanilan >= 2) + yildizSvg(kazanilan >= 3);
    dom.zaferBaslik.textContent = `${hedefGezegen.ikon} ${hedefGezegen.ad} Keşfedildi!`;
    dom.zaferAlt.textContent = yeniAcilan
      ? `🎉 Yeni Uzay Bölgesi Açıldı: ${yeniAcilan.ad}! (+${kazanilan} Yıldız)`
      : `⭐ ${toplananYildiz} Uzay Yıldızı • ${kazanilan} Yıldız Kazandın!`;
    dom.zaferBilgiBaslik.textContent = `🚀 ${hedefGezegen.ad} Hakkında`;
    dom.zaferBilgiMetin.textContent = hedefGezegen.bilgi;
    if (window.CocukHalp) dom.zaferHalpAvatar.innerHTML = window.CocukHalp.yuzSvg('sevinc');

    dom.btnZaferSonraki.classList.toggle('gizli', aktifBolumNo >= TOPLAM_BOLUM);
    dom.zaferKatman.classList.remove('gizli');
    const gezegenIdx = (aktifBolumNo - 1) % GEZEGENLER.length;
    const uzayKlip = `uzay_${gezegenIdx + 1}`;
    const dinleBtn = document.getElementById('btn-zafer-bilgi-dinle');
    if (dinleBtn) {
      dinleBtn.onclick = () => {
        if (zaferSesTimer) { clearTimeout(zaferSesTimer); zaferSesTimer = null; }
        if (window.CocukSes) window.CocukSes.halpKonus(uzayKlip, hedefGezegen.bilgi);
      };
    }

    if (window.CocukKonfeti) window.CocukKonfeti.patlat(95);
    const zKlip = kazanilan === 3 ? 'zafer_3' : (kazanilan === 2 ? 'zafer_2' : 'zafer_1');
    if (window.CocukSes) {
      window.CocukSes.kazandin();
      zaferSesTimer = setTimeout(() => {
        zaferSesTimer = null;
        if (dom.zaferKatman.classList.contains('gizli')) return;
        if (typeof window.CocukSes.halpSiraliKonus === 'function') {
          window.CocukSes.halpSiraliKonus([zKlip, { klip: uzayKlip, metin: hedefGezegen.bilgi }]);
        } else {
          window.CocukSes.halpKonus(zKlip);
        }
      }, 450);
    }
  }

  function yatayAc() {
    document.body.classList.add('yatay-tam-ekran');
    const el = document.documentElement;
    const req = el.requestFullscreen || el.webkitRequestFullscreen;
    if (req) {
      try {
        const res = req.call(el);
        const lock = () => { if (screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(() => {}); };
        if (res && res.then) res.then(lock).catch(() => {}); else lock();
      } catch (_) {}
    }
    setTimeout(canvasBoyutGuncelle, 120);
  }

  function yatayKapat() {
    document.body.classList.remove('yatay-tam-ekran');
    try { if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock(); } catch (_) {}
    try { if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {}); } catch (_) {}
    setTimeout(canvasBoyutGuncelle, 80);
  }

  function haritayaDon() {
    oyunCalisiyor = false;
    if (rafId) cancelAnimationFrame(rafId);
    if (zaferSesTimer) { clearTimeout(zaferSesTimer); zaferSesTimer = null; }
    if (window.CocukSes) window.CocukSes.sustur();
    yatayKapat();
    document.body.classList.remove('oyun-aktif');
    dom.zaferKatman.classList.add('gizli');
    dom.ekranOyun.classList.add('gizli');
    dom.ekranHarita.classList.remove('gizli');
    seciliDunyaId = bolumDunyasi(aktifBolumNo).id;
    haritaCiz();
  }

  function kumandaBagla(btn, alan) {
    const bas = (e) => { e.preventDefault(); girdi[alan] = true; btn.classList.add('basili'); };
    const birak = (e) => { e.preventDefault(); girdi[alan] = false; btn.classList.remove('basili'); };
    btn.addEventListener('pointerdown', bas);
    btn.addEventListener('pointerup', birak);
    btn.addEventListener('pointercancel', birak);
    btn.addEventListener('pointerleave', birak);
  }

  function baslat() {
    if (window.CocukEkran && typeof window.CocukEkran.baslat === 'function') window.CocukEkran.baslat();
    sesButonGuncelle();
    kumandaBagla(dom.btnYukari, 'yukari');
    kumandaBagla(dom.btnAsagi, 'asagi');

    window.addEventListener('keydown', (e) => {
      if (!oyunCalisiyor) return;
      if (e.code === 'ArrowUp' || e.code === 'KeyW') { e.preventDefault(); girdi.kYukari = true; }
      if (e.code === 'ArrowDown' || e.code === 'KeyS') { e.preventDefault(); girdi.kAsagi = true; }
    });
    window.addEventListener('keyup', (e) => {
      if (e.code === 'ArrowUp' || e.code === 'KeyW') girdi.kYukari = false;
      if (e.code === 'ArrowDown' || e.code === 'KeyS') girdi.kAsagi = false;
    });

    const kalkanVer = () => {
      if (!oyunCalisiyor) return;
      roket.kalkan = true; roket.kalp = 3;
      if (window.CocukSes) window.CocukSes.halpKonus('ipucu');
      balonGuncelle('Uzay Kalkanı açıldı! Artık göktaşlarından korunuyorsun!', 'sevinc');
      hudGuncelle();
    };
    dom.btnKalkan.addEventListener('click', kalkanVer);
    if (dom.btnYatayKalkan) dom.btnYatayKalkan.addEventListener('click', kalkanVer);

    dom.btnSiradaki.addEventListener('click', () => {
      const d = DUNYALAR.find((x) => x.id === seciliDunyaId) || DUNYALAR[0];
      bolumBaslat(siradakiBolumBul(d));
    });
    dom.btnHaritayaDon.addEventListener('click', haritayaDon);
    dom.btnYatayHarita.addEventListener('click', haritayaDon);
    dom.btnYeniOyun.addEventListener('click', () => bolumBaslat(aktifBolumNo));
    dom.btnYatayTamEkran.addEventListener('click', yatayAc);
    dom.btnYatayCikis.addEventListener('click', yatayKapat);
    dom.btnZaferSonraki.addEventListener('click', () => bolumBaslat(Math.min(TOPLAM_BOLUM, aktifBolumNo + 1)));
    dom.btnZaferTekrar.addEventListener('click', () => bolumBaslat(aktifBolumNo));
    dom.btnZaferHarita.addEventListener('click', haritayaDon);

    const sesDeg = () => { if (window.CocukSes) window.CocukSes.degistir(); sesButonGuncelle(); };
    dom.btnSes.addEventListener('click', () => setTimeout(sesButonGuncelle, 0));
    dom.btnSesOyun.addEventListener('click', sesDeg);
    dom.btnYataySes.addEventListener('click', sesDeg);
    window.addEventListener('resize', canvasBoyutPlanla);
    window.addEventListener('orientationchange', () => setTimeout(() => canvasBoyutGuncelle(true), 220));
    if (window.CocukOyuncu) {
      dom.isimInput.value = window.CocukOyuncu.isim() || '';
      dom.isimInput.addEventListener('input', () => { window.CocukOyuncu.kaydet(dom.isimInput.value); dom.haritaSelam.textContent = `Hoş geldin, ${oyuncuAd()}!`; });
    }
    haritaCiz();
  }

  window.__HALP_UZAY_DEBUG__ = {
    gezegeneGotur: () => { mesafe = hedefMesafe - 10; }
  };

  document.addEventListener('DOMContentLoaded', baslat);
})();
