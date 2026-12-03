/* ==========================================================================
   Halp — 60 Bölümlü Trafik & Güvenli Şehir (oyunlar/trafik/game.js)
   Kırmızı ışıkta DUR, yeşil ışıkta GİT, yaya geçidinde yol ver!
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'cocuk_oyun_trafik_ilerleme_v1';
  const TOPLAM_BOLUM = 60;
  const DUNYA_ACMA_HEDEF = 5;
  const CW = 680;
  const CH = 340;

  const DUNYALAR = [
    { id: 'mahalle', etiket: '🚦 Mahalle', baslik: '🚦 Mahalle & Işıklar', alt: 'Bölüm 1–20 • Kırmızı ışıkta DUR, yeşil ışıkta GİT!', baslangic: 1, bitis: 20, sinif: 'dunya-mahalle', gok: '#BAE6FD' },
    { id: 'okul', etiket: '🚸 Okul Yolu', baslik: '🚸 Okul Yolu & Yaya Geçidi', alt: 'Bölüm 21–40 • Yaya geçidinde çocuklara nazikçe yol ver!', baslangic: 21, bitis: 40, sinif: 'dunya-okul', gok: '#FEF3C7' },
    { id: 'sehir', etiket: '🏙️ Büyük Şehir', baslik: '🏙️ Büyük Şehir Şampiyonu', alt: 'Bölüm 41–60 • Işıklar, yayalar ve Altın Sürüş Ehliyeti!', baslangic: 41, bitis: 60, sinif: 'dunya-sehir', gok: '#DBEAFE' }
  ];

  const KURALLAR = [
    'Kırmızı ışık her zaman DUR demektir; yeşil ışık yanana kadar sabırla bekleriz!',
    'Yaya geçidinden geçen çocuklar ve büyükler her zaman geçiş önceliğine sahiptir!',
    'Sarı ışık "Hazırlan ve yavaşla" demektir; acele etmeden dikkatlice bakarız!',
    'Arabaya binince önce emniyet kemerimizi bağlar ve arka koltukta otururuz!',
    'Karşıdan karşıya geçerken önce SOLA, sonra SAĞA, tekrar SOLA bakarak geçeriz!',
    'Okul geçidi levhasını görünce sürücüler her zaman yavaşlar ve dikkat eder!'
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
    hudKalp: document.getElementById('hud-kalp'),
    hudYolDolgu: document.getElementById('hud-yol-dolgu'),
    balonMaskot: document.getElementById('balon-maskot'),
    balonMetin: document.getElementById('balon-metin'),
    canvas: document.getElementById('trafik-canvas'),
    btnDur: document.getElementById('btn-dur'),
    btnGit: document.getElementById('btn-git'),
    zaferKatman: document.getElementById('zafer-katman'),
    zaferYildizlar: document.getElementById('zafer-yildizlar'),
    zaferBaslik: document.getElementById('zafer-baslik'),
    zaferAlt: document.getElementById('zafer-alt'),
    zaferBilgiMetin: document.getElementById('zafer-bilgi-metin'),
    btnZaferSonraki: document.getElementById('btn-zafer-sonraki'),
    btnZaferTekrar: document.getElementById('btn-zafer-tekrar'),
    btnZaferHarita: document.getElementById('btn-zafer-harita')
  };

  const ctx = dom.canvas.getContext('2d');
  let ilerleme = ilerlemeYukle();
  let seciliDunyaId = 'mahalle';
  let aktifBolumNo = 1;
  let oyunCalisiyor = false;
  let rafId = null;
  let sonZaman = 0;

  let yolX = 0;
  let hedefX = 1600;
  let hiz = 0;
  let kalp = 3;
  let gazBasili = false;
  let frenBasili = false;
  let noktalar = []; // { x, tip: 'isik'|'yaya', kirmizi, bekleme, gecildi }

  function oyuncuAd() {
    const ad = window.CocukOyuncu ? window.CocukOyuncu.isim() : '';
    return (ad && ad.trim()) ? ad.trim() : 'Sürücü';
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

  function hudGuncelle() {
    let k = '';
    for (let i = 0; i < 3; i++) k += i < kalp ? '❤️' : '🤍';
    dom.hudKalp.textContent = k;
    dom.hudYolDolgu.style.width = `${Math.max(0, Math.min(100, Math.round((yolX / hedefX) * 100)))}%`;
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
          dom.haritaUyari.textContent = `🔒 ${d.baslik} için önceki şehirden ${Math.max(1, DUNYA_ACMA_HEDEF - dunyaTamam(DUNYALAR[idx - 1]))} yol daha tamamla!`;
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
    dom.siradakiYazi.textContent = `🚗 Bölüm ${siradaki} Sür!`;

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

  function guncelle(dt) {
    if (frenBasili) {
      hiz = Math.max(0, hiz - 460 * dt);
    } else if (gazBasili) {
      hiz = Math.min(230, hiz + 320 * dt);
    } else {
      hiz = Math.max(0, hiz - 200 * dt);
    }

    yolX += hiz * dt;

    // Kontrol noktaları (kırmızı ışık & yaya geçidi)
    noktalar.forEach((n) => {
      const mesafe = n.x - yolX;
      if (n.kirmizi && mesafe < 185 && mesafe > 10 && hiz < 15) {
        n.bekleme += dt;
        if (n.bekleme >= 1.15) {
          n.kirmizi = false;
          n.gecildi = true;
          if (window.CocukSes) window.CocukSes.yerlestir();
          balonGuncelle(
            n.tip === 'yaya'
              ? `Aferin ${oyuncuAd()}! Yayaya yol verdin, şimdi güvenle geçebilirsin!`
              : `Harika ${oyuncuAd()}! Yeşil ışık yandı, 🟢 GİT pedalına bas!`,
            'sevinc'
          );
        }
      } else if (n.kirmizi && !n.gecildi && mesafe <= 10 && mesafe > -40) {
        // Kırmızıda geçti — nazikçe geri çek & uyar
        yolX = n.x - 105;
        hiz = 0;
        kalp = Math.max(1, kalp - 1);
        if (window.CocukSes) window.CocukSes.nazikUyari();
        balonGuncelle(
          n.tip === 'yaya'
            ? '🔴 Dikkat! Yaya geçidinde yürüyen arkadaşımıza yol vermek için DUR!'
            : '🔴 Dikkat! Kırmızı ışıkta DUR pedalına basıp yeşili beklemeliyiz!'
        );
      }
    });

    hudGuncelle();
    if (yolX >= hedefX) bolumuTamamla();
  }

  function ciz() {
    const dunya = bolumDunyasi(aktifBolumNo);
    // Gökyüzü
    ctx.fillStyle = dunya.gok;
    ctx.fillRect(0, 0, CW, 195);
    // Çimen
    ctx.fillStyle = '#86EFAC';
    ctx.fillRect(0, 185, CW, 35);
    // Asfalt yol
    ctx.fillStyle = '#334155';
    ctx.fillRect(0, 215, CW, 125);
    // Kesikli yol şeridi
    ctx.fillStyle = '#FACC15';
    const kay = -(yolX % 68);
    for (let x = kay; x < CW + 68; x += 68) {
      ctx.fillRect(x, 274, 36, 8);
    }

    // Arka plan evler & ağaçlar
    const evKay = -((yolX * 0.4) % 240);
    for (let x = evKay - 100; x < CW + 240; x += 240) {
      ctx.fillStyle = '#FDE68A';
      ctx.fillRect(x + 20, 125, 68, 62);
      ctx.fillStyle = '#EF4444';
      ctx.beginPath(); ctx.moveTo(x + 12, 125); ctx.lineTo(x + 54, 92); ctx.lineTo(x + 96, 125); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#38BDF8';
      ctx.fillRect(x + 34, 142, 16, 16);
      ctx.fillRect(x + 58, 142, 16, 16);
      // Ağaç
      ctx.fillStyle = '#92400E';
      ctx.fillRect(x + 152, 152, 12, 36);
      ctx.fillStyle = '#22C55E';
      ctx.beginPath(); ctx.arc(x + 158, 138, 24, 0, Math.PI * 2); ctx.fill();
    }

    // Kontrol noktaları (ışık & yaya geçidi)
    noktalar.forEach((n) => {
      const sx = 170 + (n.x - yolX);
      if (sx < -80 || sx > CW + 120) return;

      // Zebra yaya geçidi çizgileri
      ctx.fillStyle = '#FFFFFF';
      for (let zy = 224; zy <= 316; zy += 20) {
        ctx.fillRect(sx - 18, zy, 36, 11);
      }

      if (n.tip === 'isik') {
        // Trafik lambası direği
        ctx.fillStyle = '#475569';
        ctx.fillRect(sx - 4, 112, 8, 102);
        ctx.fillStyle = '#1E293B';
        ctx.beginPath(); ctx.roundRect(sx - 18, 72, 36, 66, 10); ctx.fill();
        ctx.fillStyle = n.kirmizi ? '#EF4444' : '#450A0A';
        ctx.beginPath(); ctx.arc(sx, 91, 10, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = n.kirmizi ? '#14532D' : '#22C55E';
        ctx.beginPath(); ctx.arc(sx, 119, 10, 0, Math.PI * 2); ctx.fill();
      } else {
        // Okul/Yaya geçidi tabelası + sevimli yaya
        ctx.fillStyle = '#475569';
        ctx.fillRect(sx - 3, 128, 6, 86);
        ctx.fillStyle = '#FACC15';
        ctx.strokeStyle = '#1E293B';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(sx, 86); ctx.lineTo(sx + 24, 128); ctx.lineTo(sx - 24, 128); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.font = '24px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('🚶', sx, 121);
        if (n.kirmizi) {
          const yayaY = 232 + Math.sin(performance.now() / 220) * 18;
          ctx.font = '34px system-ui, sans-serif';
          ctx.fillText('🧒', sx, yayaY + 26);
        }
      }

      /* Çocuk kırmızıda/yayada durduğunda yeşile dönüş ilerleme çubuğu göster */
      if (n.kirmizi && n.bekleme > 0) {
        const oran = Math.min(1, n.bekleme / 1.15);
        ctx.fillStyle = 'rgba(15, 23, 42, 0.8)';
        ctx.beginPath(); ctx.roundRect(sx - 34, 42, 68, 16, 8); ctx.fill();
        ctx.fillStyle = '#22C55E';
        ctx.beginPath(); ctx.roundRect(sx - 31, 45, Math.max(8, Math.round(62 * oran)), 10, 5); ctx.fill();
      }
    });

    // Bitiş bayrağı
    const fx = 170 + (hedefX - yolX);
    if (fx < CW + 80) {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(fx, 130, 8, 90);
      ctx.font = '40px system-ui, sans-serif';
      ctx.fillText('🏁', fx + 18, 162);
    }

    // Halp'in sevimli kırmızı arabası (x = 130)
    ctx.save();
    ctx.translate(130, 266);
    ctx.fillStyle = '#EF4444';
    ctx.strokeStyle = '#991B1B';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(-48, -14, 96, 32, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FCA5A5';
    ctx.beginPath(); ctx.roundRect(-26, -34, 52, 24, 10); ctx.fill(); ctx.stroke();
    // Pencere içinde Halp
    ctx.fillStyle = '#FFE4C9';
    ctx.beginPath(); ctx.arc(4, -22, 8.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FBC93D';
    ctx.beginPath(); ctx.arc(4, -25, 8.5, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#3B2214';
    ctx.beginPath(); ctx.arc(7, -22, 1.8, 0, Math.PI * 2); ctx.fill();
    // Tekerlekler
    ctx.fillStyle = '#1E293B';
    ctx.beginPath(); ctx.arc(-26, 20, 13, 0, Math.PI * 2); ctx.arc(26, 20, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#E2E8F0';
    ctx.beginPath(); ctx.arc(-26, 20, 5, 0, Math.PI * 2); ctx.arc(26, 20, 5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function dongu(simdi) {
    if (!oyunCalisiyor) return;
    const dt = Math.min(0.04, Math.max(0.001, (simdi - sonZaman) / 1000));
    sonZaman = simdi;
    const rehberEl = document.getElementById('halp-rehber-katman');
    if (!(rehberEl && !rehberEl.classList.contains('gizli'))) {
      guncelle(dt);
    }
    ciz();
    rafId = requestAnimationFrame(dongu);
  }

  let zaferSesTimer = null;

  function bolumuTamamla() {
    oyunCalisiyor = false;
    if (rafId) cancelAnimationFrame(rafId);
    if (zaferSesTimer) { clearTimeout(zaferSesTimer); zaferSesTimer = null; }
    const kazanilan = kalp >= 3 ? 3 : (kalp === 2 ? 2 : 1);
    const eski = bolumYildiz(aktifBolumNo);
    const fark = Math.max(0, kazanilan - eski);
    if (kazanilan > eski) {
      ilerleme.yildizlar[String(aktifBolumNo)] = kazanilan;
      ilerlemeKaydet();
    }
    if (fark > 0 && window.CocukYildiz) window.CocukYildiz.ekle(fark, 'trafik');

    const kuralIdx = (aktifBolumNo - 1) % KURALLAR.length;
    const kuralMetin = KURALLAR[kuralIdx];
    const trafikKlip = `trafik_${kuralIdx + 1}`;
    const zKlip = kazanilan === 3 ? 'zafer_3' : (kazanilan === 2 ? 'zafer_2' : 'zafer_1');

    dom.zaferYildizlar.innerHTML = yildizSvg(kazanilan >= 1) + yildizSvg(kazanilan >= 2) + yildizSvg(kazanilan >= 3);
    dom.zaferBaslik.textContent = `Bölüm ${aktifBolumNo} Güvenle Tamamlandı!`;
    dom.zaferAlt.textContent = `🚗 Harika Sürücü! ${kazanilan} Yıldız Kazandın!`;
    dom.zaferBilgiMetin.textContent = kuralMetin;
    dom.btnZaferSonraki.classList.toggle('gizli', aktifBolumNo >= TOPLAM_BOLUM);
    dom.zaferKatman.classList.remove('gizli');

    const dinleBtn = document.getElementById('btn-zafer-bilgi-dinle');
    if (dinleBtn) {
      dinleBtn.onclick = () => {
        if (zaferSesTimer) { clearTimeout(zaferSesTimer); zaferSesTimer = null; }
        if (window.CocukSes) window.CocukSes.halpKonus(trafikKlip, kuralMetin);
      };
    }

    if (window.CocukKonfeti) window.CocukKonfeti.patlat(95);
    if (window.CocukSes) {
      window.CocukSes.kazandin();
      zaferSesTimer = setTimeout(() => {
        zaferSesTimer = null;
        if (dom.zaferKatman.classList.contains('gizli')) return;
        if (typeof window.CocukSes.halpSiraliKonus === 'function') {
          window.CocukSes.halpSiraliKonus([zKlip, { klip: trafikKlip, metin: kuralMetin }]);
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
    yolX = 0;
    hiz = 0;
    kalp = 3;
    gazBasili = false;
    frenBasili = false;
    hedefX = 1300 + Math.min(600, aktifBolumNo * 15);

    const adet = aktifBolumNo <= 20 ? 2 : 3;
    noktalar = [];
    for (let i = 0; i < adet; i++) {
      const tip = d.id === 'mahalle' ? 'isik' : (d.id === 'okul' ? (i % 2 === 0 ? 'yaya' : 'isik') : (i % 2 === 0 ? 'isik' : 'yaya'));
      noktalar.push({
        x: Math.round((hedefX / (adet + 1)) * (i + 1)),
        tip,
        kirmizi: true,
        bekleme: 0,
        gecildi: false
      });
    }

    dom.ekranHarita.classList.add('gizli');
    dom.ekranOyun.classList.remove('gizli');
    dom.zaferKatman.classList.add('gizli');
    dom.bolumRozet.textContent = `Bölüm ${aktifBolumNo}`;
    hudGuncelle();
    balonGuncelle(`Haydi ${oyuncuAd()}! 🟢 GİT ile sür, kırmızı ışık ve yayada 🔴 DUR!`);
    if (window.CocukSes) window.CocukSes.halpKonus('basla');

    oyunCalisiyor = true;
    sonZaman = performance.now();
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(dongu);
  }

  function haritayaDon() {
    oyunCalisiyor = false;
    if (rafId) cancelAnimationFrame(rafId);
    if (zaferSesTimer) { clearTimeout(zaferSesTimer); zaferSesTimer = null; }
    if (window.CocukSes) window.CocukSes.sustur();
    dom.zaferKatman.classList.add('gizli');
    dom.ekranOyun.classList.add('gizli');
    dom.ekranHarita.classList.remove('gizli');
    seciliDunyaId = bolumDunyasi(aktifBolumNo).id;
    haritaCiz();
  }

  function pedalBagla(btn, tip) {
    const bas = (e) => {
      e.preventDefault();
      try { if (btn.setPointerCapture) btn.setPointerCapture(e.pointerId); } catch (_) {}
      if (tip === 'git') gazBasili = true;
      else frenBasili = true;
      btn.classList.add('basili');
    };
    const birak = (e) => {
      if (e && e.preventDefault) e.preventDefault();
      if (tip === 'git') gazBasili = false;
      else frenBasili = false;
      btn.classList.remove('basili');
    };
    btn.addEventListener('pointerdown', bas);
    btn.addEventListener('pointerup', birak);
    btn.addEventListener('pointercancel', birak);
    window.addEventListener('blur', () => birak());
  }

  function baslat() {
    if (window.CocukEkran && typeof window.CocukEkran.baslat === 'function') window.CocukEkran.baslat();
    pedalBagla(dom.btnGit, 'git');
    pedalBagla(dom.btnDur, 'dur');

    window.addEventListener('keydown', (e) => {
      if (!oyunCalisiyor) return;
      if (e.code === 'ArrowRight' || e.code === 'ArrowUp' || e.code === 'KeyD') { e.preventDefault(); gazBasili = true; }
      if (e.code === 'ArrowLeft' || e.code === 'Space' || e.code === 'KeyA') { e.preventDefault(); frenBasili = true; }
    });
    window.addEventListener('keyup', (e) => {
      if (e.code === 'ArrowRight' || e.code === 'ArrowUp' || e.code === 'KeyD') gazBasili = false;
      if (e.code === 'ArrowLeft' || e.code === 'Space' || e.code === 'KeyA') frenBasili = false;
    });

    dom.btnSiradaki.addEventListener('click', () => {
      const d = DUNYALAR.find((x) => x.id === seciliDunyaId) || DUNYALAR[0];
      bolumBaslat(siradakiBolumBul(d));
    });
    dom.btnHaritayaDon.addEventListener('click', haritayaDon);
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

  window.__HALP_TRAFIK_DEBUG__ = {
    bitiseGotur: () => { noktalar.forEach((n) => { n.kirmizi = false; n.gecildi = true; }); yolX = hedefX + 5; }
  };

  document.addEventListener('DOMContentLoaded', baslat);
})();
