/* ==========================================================================
   Halp — 2 Kişilik Kardeş & Ebeveyn Yarışı (oyunlar/ikikisilik/game.js)
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'cocuk_oyun_ikikisilik_v1';

  const RENKLER = [
    { id: 'kirmizi', ad: 'Kırmızı', hex: '#EF4444' },
    { id: 'mavi', ad: 'Mavi', hex: '#3B82F6' },
    { id: 'yesil', ad: 'Yeşil', hex: '#22C55E' },
    { id: 'sari', ad: 'Sarı', hex: '#FACC15' },
    { id: 'mor', ad: 'Mor', hex: '#A855F7' },
    { id: 'turuncu', ad: 'Turuncu', hex: '#F97316' }
  ];

  const HAYVANLAR = [
    { id: 'aslan', ad: 'Aslan', ikon: '🦁' },
    { id: 'fil', ad: 'Fil', ikon: '🐘' },
    { id: 'panda', ad: 'Panda', ikon: '🐼' },
    { id: 'penguen', ad: 'Penguen', ikon: '🐧' },
    { id: 'kedi', ad: 'Kedi', ikon: '🐱' },
    { id: 'kopek', ad: 'Köpek', ikon: '🐶' },
    { id: 'kurbaga', ad: 'Kurbağa', ikon: '🐸' },
    { id: 'kelebek', ad: 'Kelebek', ikon: '🦋' },
    { id: 'tavsan', ad: 'Tavşan', ikon: '🐰' },
    { id: 'baykus', ad: 'Baykuş', ikon: '🦉' }
  ];

  const dom = {
    ekranKurulum: document.getElementById('ekran-kurulum'),
    ekranArena: document.getElementById('ekran-arena'),
    halpIkon: document.getElementById('ik-halp-ikon'),
    inputO1: document.getElementById('input-o1'),
    inputO2: document.getElementById('input-o2'),
    modSecici: document.getElementById('mod-secici'),
    chkTers: document.getElementById('chk-ters'),
    btnBaslat: document.getElementById('btn-baslat'),
    bolgeO1: document.getElementById('bolge-o1'),
    bolgeO2: document.getElementById('bolge-o2'),
    adO1: document.getElementById('ad-o1'),
    adO2: document.getElementById('ad-o2'),
    puanO1: document.getElementById('puan-o1'),
    puanO2: document.getElementById('puan-o2'),
    seceneklerO1: document.getElementById('secenekler-o1'),
    seceneklerO2: document.getElementById('secenekler-o2'),
    turEtiket: document.getElementById('tur-etiket'),
    hedefGosterge: document.getElementById('hedef-gosterge'),
    btnArenaGeri: document.getElementById('btn-arena-geri'),
    btnArenaSes: document.getElementById('btn-arena-ses'),
    zaferKatman: document.getElementById('zafer-katman'),
    zaferBaslik: document.getElementById('zafer-baslik'),
    zaferSkor: document.getElementById('zafer-skor'),
    btnTekrar: document.getElementById('btn-tekrar'),
    btnKurulum: document.getElementById('btn-kurulum')
  };

  let seciliMod = 'renk';
  let toplamTur = 5;
  let mevcutTur = 0;
  let puan1 = 0;
  let puan2 = 0;
  let turKilitli = false;
  let refleksHazir = false;
  let refleksTimer = null;
  let turTimer = null;

  function karistir(dizi) {
    const a = dizi.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function timerTemizle() {
    if (refleksTimer) { clearTimeout(refleksTimer); refleksTimer = null; }
    if (turTimer) { clearTimeout(turTimer); turTimer = null; }
  }

  function macKaydet() {
    try {
      const ham = localStorage.getItem(STORAGE_KEY);
      const v = ham ? JSON.parse(ham) : { macSayisi: 0 };
      v.macSayisi = (Number(v.macSayisi) || 0) + 1;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(v));
    } catch (_) {}
  }

  function skorGuncelle() {
    dom.puanO1.textContent = String(puan1);
    dom.puanO2.textContent = String(puan2);
  }

  function turKazan(oyuncuNo, btnEl) {
    if (turKilitli) return;
    turKilitli = true;
    timerTemizle();
    if (btnEl) btnEl.classList.add('dogru');
    if (oyuncuNo === 1) puan1 += 1;
    else puan2 += 1;
    skorGuncelle();

    const kazananAd = oyuncuNo === 1 ? (dom.inputO1.value.trim() || '1. Oyuncu') : (dom.inputO2.value.trim() || '2. Oyuncu');
    dom.hedefGosterge.textContent = `🎉 ${kazananAd} Puanı Kaptı!`;
    if (window.CocukSes) window.CocukSes.yerlestir();

    turTimer = setTimeout(() => {
      if (mevcutTur >= toplamTur) macBitir();
      else sonrakiTur();
    }, 950);
  }

  function macBitir() {
    timerTemizle();
    macKaydet();
    if (window.CocukYildiz) window.CocukYildiz.ekle(3, 'ikikisilik');
    if (window.CocukKonfeti) window.CocukKonfeti.patlat(100);
    if (window.CocukSes) {
      window.CocukSes.kazandin();
      window.CocukSes.halpKonus('zafer_3');
    }

    const ad1 = dom.inputO1.value.trim() || '1. Oyuncu';
    const ad2 = dom.inputO2.value.trim() || '2. Oyuncu';
    if (puan1 > puan2) dom.zaferBaslik.textContent = `🏆 Şampiyon: ${ad1}!`;
    else if (puan2 > puan1) dom.zaferBaslik.textContent = `🏆 Şampiyon: ${ad2}!`;
    else dom.zaferBaslik.textContent = '🤝 Dostluk Kazandı (Berabere)!';
    dom.zaferSkor.textContent = `${ad1} ${puan1} – ${puan2} ${ad2}`;
    dom.zaferKatman.classList.remove('gizli');
  }

  function secenekleriDoldur(secenekler, hedefId, tip) {
    const doldur = (kapsayici, oyuncuNo) => {
      kapsayici.className = 'secenek-izgara' + (tip === 'yildiz' ? ' tek' : '');
      kapsayici.innerHTML = '';
      if (tip === 'yildiz') {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'yarisma-btn refleks-bekle';
        btn.textContent = '⏳ Yıldızı Bekle...';
        btn.addEventListener('click', () => {
          if (turKilitli) return;
          if (!refleksHazir) {
            if (window.CocukSes) window.CocukSes.nazikUyari();
            btn.textContent = '⏳ Çok erken! Bekle...';
            return;
          }
          turKazan(oyuncuNo, btn);
        });
        kapsayici.appendChild(btn);
        return;
      }

      karistir(secenekler).forEach((s) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'yarisma-btn';
        btn.dataset.secenekId = String(s.id);
        if (tip === 'renk') {
          btn.style.background = s.hex;
          btn.style.color = s.id === 'sari' ? '#451A03' : '#FFFFFF';
          btn.textContent = s.ad;
        } else if (tip === 'hayvan') {
          btn.textContent = s.ikon;
          btn.setAttribute('aria-label', s.ad);
        } else {
          btn.textContent = String(s.etiket);
        }
        btn.addEventListener('click', () => {
          if (turKilitli) return;
          if (String(s.id) === String(hedefId)) {
            turKazan(oyuncuNo, btn);
          } else {
            btn.classList.add('yanlis');
            btn.disabled = true;
            if (window.CocukSes) window.CocukSes.nazikUyari();
          }
        });
        kapsayici.appendChild(btn);
      });
    };

    doldur(dom.seceneklerO1, 1);
    doldur(dom.seceneklerO2, 2);
  }

  let sonHedefSes = { metin: '', klip: '' };
  let refleksBekliyorRehber = false;

  function rehberAcikMi() {
    const r = document.getElementById('halp-rehber-katman');
    return Boolean(r && !r.classList.contains('gizli'));
  }

  function hedefiSeslendir(metin, klip, hemen) {
    sonHedefSes = { metin: metin || '', klip: klip || '' };
    if (window.CocukSes && typeof window.CocukSes.soruOku === 'function') {
      window.CocukSes.soruOku(metin, klip, Boolean(hemen));
    } else if (window.CocukSes) {
      if (klip) window.CocukSes.halpKonus(klip, metin);
      else if (metin) window.CocukSes.metinOku(metin);
    }
  }

  function refleksSayaciniBaslat() {
    if (refleksTimer) clearTimeout(refleksTimer);
    const bekleMs = 1400 + Math.floor(Math.random() * 1400);
    refleksTimer = setTimeout(() => {
      if (dom.ekranArena.classList.contains('gizli') || turKilitli) return;
      refleksHazir = true;
      dom.hedefGosterge.textContent = '⭐ ŞİMDİ BAS!';
      [dom.seceneklerO1, dom.seceneklerO2].forEach((k) => {
        const b = k.querySelector('.yarisma-btn');
        if (b) {
          b.className = 'yarisma-btn refleks-hazir';
          b.textContent = '⭐ BAS!';
        }
      });
      if (window.CocukSes) {
        window.CocukSes.tikla();
        window.CocukSes.halpKonus('ik_yildiz_bas', 'Şimdi bas!');
      }
    }, bekleMs);
  }

  function sonrakiTur() {
    timerTemizle();
    turKilitli = false;
    refleksHazir = false;
    refleksBekliyorRehber = false;
    mevcutTur += 1;
    dom.turEtiket.textContent = `Tur ${mevcutTur} / ${toplamTur}`;

    if (seciliMod === 'renk') {
      const sec = karistir(RENKLER).slice(0, 4);
      const hedef = sec[Math.floor(Math.random() * sec.length)];
      dom.hedefGosterge.innerHTML = `<span class="hedef-renk-kutu" style="background:${hedef.hex}"></span><span>${hedef.ad} Rengi Bul!</span>`;
      secenekleriDoldur(sec, hedef.id, 'renk');
      hedefiSeslendir(`${hedef.ad} rengi bul!`, `ik_renk_${hedef.id}`, false);
    } else if (seciliMod === 'hayvan') {
      const sec = karistir(HAYVANLAR).slice(0, 4);
      const hedef = sec[Math.floor(Math.random() * sec.length)];
      dom.hedefGosterge.textContent = `${hedef.ikon} ${hedef.ad} Nerede?`;
      secenekleriDoldur(sec, hedef.id, 'hayvan');
      hedefiSeslendir(`${hedef.ad} nerede? Bul bakalım!`, `ik_hayvan_${hedef.id}`, false);
    } else if (seciliMod === 'toplama') {
      const a = 1 + Math.floor(Math.random() * 6);
      const b = 1 + Math.floor(Math.random() * 5);
      const c = a + b;
      const havuz = new Set([c]);
      while (havuz.size < 4) {
        const aday = Math.max(2, c + Math.floor(Math.random() * 5) - 2);
        havuz.add(aday);
      }
      const sec = Array.from(havuz).map((n) => ({ id: n, etiket: n }));
      const noktalar = `<span class="hedef-noktalar" aria-hidden="true">${'🔵'.repeat(a)} + ${'🟠'.repeat(b)}</span>`;
      dom.hedefGosterge.innerHTML = `<span class="hedef-toplama-sarici"><span>🔢 ${a} + ${b} = ?</span>${noktalar}</span>`;
      secenekleriDoldur(sec, c, 'toplama');
      hedefiSeslendir(`${a} artı ${b} kaç eder?`, '', false);
    } else {
      dom.hedefGosterge.textContent = '⏳ Bekle... Yıldız Çıkınca Bas!';
      secenekleriDoldur([], 'yildiz', 'yildiz');
      hedefiSeslendir('Bekle, yıldız çıkınca hemen bas!', 'ik_yildiz_bekle', false);
      if (rehberAcikMi()) {
        refleksBekliyorRehber = true;
      } else {
        refleksSayaciniBaslat();
      }
    }
  }

  function yarisiBaslat() {
    timerTemizle();
    puan1 = 0;
    puan2 = 0;
    mevcutTur = 0;
    skorGuncelle();

    const ad1 = dom.inputO1.value.trim() || '1. Oyuncu';
    const ad2 = dom.inputO2.value.trim() || '2. Oyuncu';
    dom.adO1.textContent = `🔵 ${ad1}`;
    dom.adO2.textContent = `🟠 ${ad2}`;
    dom.bolgeO2.classList.toggle('ters', Boolean(dom.chkTers.checked));

    dom.zaferKatman.classList.add('gizli');
    dom.ekranKurulum.classList.add('gizli');
    dom.ekranArena.classList.remove('gizli');
    /* Rehberin otomatik açılmasına (120ms) fırsat tanı: ilk açılışta rehber kapanınca 1. tur okunur */
    setTimeout(() => {
      if (!dom.ekranArena.classList.contains('gizli')) sonrakiTur();
    }, 180);
  }

  function kurulumaDon() {
    timerTemizle();
    refleksBekliyorRehber = false;
    if (window.CocukSes) window.CocukSes.sustur();
    dom.zaferKatman.classList.add('gizli');
    dom.ekranArena.classList.add('gizli');
    dom.ekranKurulum.classList.remove('gizli');
  }

  function baslat() {
    if (window.CocukEkran && typeof window.CocukEkran.baslat === 'function') window.CocukEkran.baslat();
    if (window.CocukHalp && dom.halpIkon) dom.halpIkon.innerHTML = window.CocukHalp.tamSvg('sevinc');
    if (window.CocukOyuncu && window.CocukOyuncu.isim()) {
      dom.inputO1.value = window.CocukOyuncu.isim();
    }

    dom.modSecici.querySelectorAll('.mod-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        seciliMod = btn.dataset.mod;
        dom.modSecici.querySelectorAll('.mod-btn').forEach((b) => b.classList.toggle('secili', b === btn));
        if (window.CocukSes) window.CocukSes.tikla();
      });
    });

    document.querySelectorAll('.tur-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        toplamTur = Number(btn.dataset.tur) || 5;
        document.querySelectorAll('.tur-btn').forEach((b) => b.classList.toggle('secili', b === btn));
        if (window.CocukSes) window.CocukSes.tikla();
      });
    });

    dom.btnBaslat.addEventListener('click', yarisiBaslat);
    dom.btnArenaGeri.addEventListener('click', kurulumaDon);
    const btnOku = document.getElementById('btn-arena-oku');
    if (btnOku) {
      btnOku.addEventListener('click', () => {
        if (sonHedefSes.metin || sonHedefSes.klip) {
          hedefiSeslendir(sonHedefSes.metin, sonHedefSes.klip, true);
        }
      });
    }
    document.addEventListener('halp:rehber-kapandi', () => {
      if (refleksBekliyorRehber && !dom.ekranArena.classList.contains('gizli')) {
        refleksBekliyorRehber = false;
        refleksSayaciniBaslat();
      }
    });
    dom.btnArenaSes.addEventListener('click', () => {
      if (window.CocukSes) window.CocukSes.degistir();
      dom.btnArenaSes.textContent = (window.CocukSes && !window.CocukSes.acikMi()) ? '🔇' : '🔊';
    });
    dom.btnTekrar.addEventListener('click', yarisiBaslat);
    dom.btnKurulum.addEventListener('click', kurulumaDon);
  }

  document.addEventListener('DOMContentLoaded', baslat);
})();
