/* ==========================================================================
   Halp — 60 Bölümlü Türkiye & Dünya Haritası Kaşifi (oyunlar/harita/game.js)
   3 Dünya: 🇹🇷 Güzel Türkiyem • 🌍 Kıtalar & Hayvanlar • 🚩 Dünya Bayrakları
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'cocuk_oyun_harita_ilerleme_v1';
  const TOPLAM_BOLUM = 60;
  const DUNYA_ACMA_HEDEF = 5;

  const DUNYALAR = [
    { id: 'tr', etiket: '🇹🇷 Türkiye', baslik: '🇹🇷 Güzel Türkiyem', alt: 'Bölüm 1–20 • Şehirler, ünlü simgeler ve yöresel lezzetler!', baslangic: 1, bitis: 20, sinif: 'dunya-tr' },
    { id: 'kita', etiket: '🌍 Kıtalar', baslik: '🌍 Kıtalar & Hayvanlar', alt: 'Bölüm 21–40 • Hangi sevimli hayvan hangi kıtada yaşar?', baslangic: 21, bitis: 40, sinif: 'dunya-kita' },
    { id: 'bayrak', etiket: '🚩 Bayraklar', baslik: '🚩 Dünya Bayrakları', alt: 'Bölüm 41–60 • Dünya ülkelerini, bayraklarını ve simgelerini tanı!', baslangic: 41, bitis: 60, sinif: 'dunya-bayrak' }
  ];

  const TR_SEHIRLER = [
    { id: 'istanbul', ad: 'İstanbul', ikon: '🌉', x: 108, y: 52, soru: 'İki kıtayı birleştiren büyük Boğaz Köprüsü hangi şehrimizdedir?', bilgi: 'İstanbul hem Asya hem Avrupa kıtasında toprağı olan eşsiz bir şehrimizdir!' },
    { id: 'ankara', ad: 'Ankara', ikon: '🏛️', x: 175, y: 76, soru: 'Türkiye’nin başkenti ve Anıtkabir’in bulunduğu şehir hangisidir?', bilgi: 'Ankara, Türkiye Cumhuriyetimizin başkentidir ve Anıtkabir burada yer alır!' },
    { id: 'izmir', ad: 'İzmir', ikon: '🕰️', x: 64, y: 102, soru: 'Ege kıyısında güzel Saat Kulesi ile ünlü şehrimiz hangisidir?', bilgi: 'İzmir, Ege Denizi kıyısında güneşi ve tarihi Saat Kulesi ile tanınır!' },
    { id: 'antalya', ad: 'Antalya', ikon: '🏖️', x: 152, y: 138, soru: 'Turkuaz denizleri ve güneşli plajlarıyla ünlü güney şehrimiz hangisidir?', bilgi: 'Antalya, Akdeniz’in masmavi denizi ve şelaleleriyle ünlüdür!' },
    { id: 'nevsehir', ad: 'Kapadokya', ikon: '🎈', x: 212, y: 106, soru: 'Gökyüzünde rengârenk balonların uçtuğu Peri Bacaları nerededir?', bilgi: 'Kapadokya’daki Peri Bacaları rüzgar ve yağmurun milyonlarca yılda şekillendirdiği harikalardır!' },
    { id: 'trabzon', ad: 'Trabzon', ikon: '🌲', x: 288, y: 46, soru: 'Karadeniz’in yemyeşil yaylaları ve fındığıyla ünlü şehrimiz hangisidir?', bilgi: 'Trabzon, Karadeniz kıyısında yemyeşil dağları ve Sümela Manastırı ile tanınır!' },
    { id: 'erzurum', ad: 'Erzurum', ikon: '⛷️', x: 325, y: 74, soru: 'Karlı Palandöken dağları ve kayak merkezleriyle ünlü şehrimiz hangisidir?', bilgi: 'Erzurum, Doğu Anadolu’da yüksek dağları ve temiz kar havasıyla bilinir!' },
    { id: 'gaziantep', ad: 'Gaziantep', ikon: '🥧', x: 266, y: 136, soru: 'Meşhur yeşil fıstıklı baklavasıyla dünyaca ünlü şehrimiz hangisidir?', bilgi: 'Gaziantep mutfağı ve Zeugma mozaikleri tüm dünyada çok ünlüdür!' },
    { id: 'van', ad: 'Van', ikon: '🐱', x: 368, y: 104, soru: 'Biri mavi biri kehribar gözlü bembeyaz kedisiyle ünlü şehrimiz hangisidir?', bilgi: 'Van Gölü Türkiye’nin en büyük gölüdür ve Van kedileri yüzmeyi çok sever!' },
    { id: 'canakkale', ad: 'Çanakkale', ikon: '🐴', x: 56, y: 68, soru: 'Tarihi Truva Atı heykelinin bulunduğu boğaz şehrimiz hangisidir?', bilgi: 'Çanakkale, Marmara ve Ege denizlerini bağlayan çok önemli tarihi bir şehrimizdir!' }
  ];

  const KITALAR = [
    { id: 'asya', ad: 'Asya', ikon: '🐼', x: 295, y: 66, soru: 'Sevimli Pandaların bambu yiyerek yaşadığı en büyük kıta hangisidir?', bilgi: 'Asya dünyanın en büyük kıtasıdır; pandalar ve kar leoparları burada yaşar!' },
    { id: 'afrika', ad: 'Afrika', ikon: '🦁', x: 214, y: 112, soru: 'Aslanların, zürafaların ve fillerin savanlarda yaşadığı kıta hangisidir?', bilgi: 'Afrika sıcak savanları, Nil Nehri ve görkemli canlılarıyla ünlüdür!' },
    { id: 'avrupa', ad: 'Avrupa', ikon: '🦊', x: 210, y: 54, soru: 'Kızıl tilkilerin ve yemyeşil ormanların bulunduğu kuzeybatı kıtası hangisidir?', bilgi: 'Avrupa kıtası birçok tarihi şehri ve güzel ormanları barındırır!' },
    { id: 'avustralya', ad: 'Avustralya', ikon: '🦘', x: 344, y: 138, soru: 'Zıplayan kanguruların ve okaliptüs yiyen koalaların kıtası hangisidir?', bilgi: 'Avustralya hem bir ülke hem bir kıtadır; kangurular yavrularını kesesinde taşır!' },
    { id: 'antarktika', ad: 'Antarktika', ikon: '🐧', x: 215, y: 168, soru: 'Buzulların üstünde penguenlerin yaşadığı en soğuk güney kıtası hangisidir?', bilgi: 'Antarktika tamamen buzlarla kaplıdır ve sevimli penguenlerin evidir!' },
    { id: 'k_amerika', ad: 'Kuzey Amerika', ikon: '🐻', x: 96, y: 60, soru: 'Boz ayıların ve dev sekoya ağaçlarının yaşadığı kıta hangisidir?', bilgi: 'Kuzey Amerika’da gökyüzüne uzanan dev sekoya ormanları bulunur!' },
    { id: 'g_amerika', ad: 'Güney Amerika', ikon: '🦙', x: 128, y: 128, soru: 'Amazon Ormanı ve sevimli lamaların yaşadığı kıta hangisidir?', bilgi: 'Güney Amerika’daki Amazon Ormanı Dünya’mızın en büyük yağmur ormanıdır!' }
  ];

  const ULKELER = [
    { id: 'turkiye', ad: 'Türkiye', ikon: '🇹🇷', soru: 'Kırmızı zemin üstünde beyaz ay ve yıldız hangi güzel ülkemizin bayrağıdır?', bilgi: 'Ay-yıldızlı al bayrağımız Türkiye Cumhuriyetimizin gurur simgesidir!' },
    { id: 'azerbaycan', ad: 'Azerbaycan', ikon: '🇦🇿', soru: 'Mavi, kırmızı ve yeşil şeritli ay-yıldızlı bayrak hangi kardeş ülkenindir?', bilgi: 'Azerbaycan kardeş ülkemizdir; başkenti Hazar kıyısındaki Bakü’dür!' },
    { id: 'japonya', ad: 'Japonya', ikon: '🇯🇵', soru: 'Beyaz zemin ortasında kırmızı güneş dairesi hangi ülkenin bayrağıdır?', bilgi: 'Japonya "Doğan Güneşin Ülkesi" olarak bilinir ve kiraz çiçekleriyle ünlüdür!' },
    { id: 'italya', ad: 'İtalya', ikon: '🇮🇹', soru: 'Yeşil, beyaz ve kırmızı bayraklı, pizza ve makarnasıyla ünlü ülke hangisidir?', bilgi: 'İtalya haritada çizmeye benzer; ünlü Pisa Kulesi ve Roma buradadır!' },
    { id: 'misir', ad: 'Mısır', ikon: '🇪🇬', soru: 'Büyük piramitlerin ve Nil Nehri’nin bulunduğu ülke hangisidir?', bilgi: 'Mısır’daki dev piramitler binlerce yıl önce yapılmış dünya harikalarıdır!' },
    { id: 'fransa', ad: 'Fransa', ikon: '🇫🇷', soru: 'Mavi, beyaz, kırmızı bayraklı ve Eyfel Kulesi’yle ünlü ülke hangisidir?', bilgi: 'Fransa’nın başkenti Paris’teki demir Eyfel Kulesi çok yüksek ve meşhurdur!' },
    { id: 'brezilya', ad: 'Brezilya', ikon: '🇧🇷', soru: 'Yeşil-sarı bayraklı, futbolu ve Amazon ormanıyla ünlü ülke hangisidir?', bilgi: 'Brezilya Güney Amerika’nın en büyük ülkesidir ve rengârenk papağanlarıyla bilinir!' },
    { id: 'ingiltere', ad: 'Birleşik Krallık', ikon: '🇬🇧', soru: 'Kırmızı iki katlı otobüsleri ve Big Ben saat kulesiyle ünlü ülke hangisidir?', bilgi: 'Londra’daki dev Big Ben saat kulesi tüm dünyada çok tanınır!' },
    { id: 'kore', ad: 'Güney Kore', ikon: '🇰🇷', soru: 'Beyaz zeminde kırmızı-mavi daireli bayrak hangi Asya ülkesinindir?', bilgi: 'Güney Kore teknolojisi, robotları ve geleneksel hanbok kıyafetleriyle ünlüdür!' },
    { id: 'almanya', ad: 'Almanya', ikon: '🇩🇪', soru: 'Siyah, kırmızı ve sarı yatay şeritli bayrak hangi Avrupa ülkesinindir?', bilgi: 'Almanya masalsı şatoları ve büyük müzeleriyle tanınır!' }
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
    soruSayac: document.getElementById('soru-sayac'),
    balonMaskot: document.getElementById('balon-maskot'),
    balonMetin: document.getElementById('balon-metin'),
    soruGorsel: document.getElementById('soru-gorsel'),
    soruBaslik: document.getElementById('soru-baslik'),
    secenekIzgara: document.getElementById('secenek-izgara'),
    btnIpucu: document.getElementById('btn-ipucu'),
    zaferKatman: document.getElementById('zafer-katman'),
    zaferIkon: document.getElementById('zafer-ikon'),
    zaferYildizlar: document.getElementById('zafer-yildizlar'),
    zaferBaslik: document.getElementById('zafer-baslik'),
    zaferAlt: document.getElementById('zafer-alt'),
    zaferBilgiBaslik: document.getElementById('zafer-bilgi-baslik'),
    zaferBilgiMetin: document.getElementById('zafer-bilgi-metin'),
    btnZaferSonraki: document.getElementById('btn-zafer-sonraki'),
    btnZaferTekrar: document.getElementById('btn-zafer-tekrar'),
    btnZaferHarita: document.getElementById('btn-zafer-harita')
  };

  let ilerleme = ilerlemeYukle();
  let seciliDunyaId = 'tr';
  let aktifBolumNo = 1;
  let sorular = [];
  let soruIdx = 0;
  let hataSayisi = 0;
  let kilitli = false;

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

  function karistir(dizi) {
    const a = dizi.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function yildizSvg(dolu) {
    return `<svg viewBox="0 0 24 24" fill="none" class="${dolu ? '' : 'sonuk'}" aria-hidden="true"><path d="M12 2.5L14.9 8.6L21.6 9.5L16.7 14.2L17.9 20.9L12 17.7L6.1 20.9L7.3 14.2L2.4 9.5L9.1 8.6L12 2.5Z" fill="#FFC933" stroke="#D69B00" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
  }

  function haritaSvgCiz(tip, hedef) {
    if (tip === 'tr') {
      return `<svg viewBox="0 0 420 185" fill="none" aria-hidden="true">
        <rect width="420" height="185" rx="20" fill="#BAE6FD"/>
        <path d="M40 58L95 40L185 38L295 36L378 52L394 102L362 146L260 152L150 154L58 134L36 96Z" fill="#FDE68A" stroke="#D97706" stroke-width="3.5" stroke-linejoin="round"/>
        <circle cx="${hedef.x}" cy="${hedef.y}" r="18" fill="rgba(239,68,68,0.28)"/>
        <circle cx="${hedef.x}" cy="${hedef.y}" r="8" fill="#EF4444" stroke="#FFFFFF" stroke-width="2.5"/>
        <text x="${hedef.x}" y="${hedef.y - 14}" text-anchor="middle" font-size="22">${hedef.ikon}</text>
      </svg>`;
    }
    if (tip === 'kita') {
      return `<svg viewBox="0 0 420 185" fill="none" aria-hidden="true">
        <rect width="420" height="185" rx="20" fill="#BAE6FD"/>
        <ellipse cx="96" cy="60" rx="44" ry="28" fill="#86EFAC" stroke="#16A34A" stroke-width="2.5"/>
        <ellipse cx="128" cy="128" rx="30" ry="34" fill="#86EFAC" stroke="#16A34A" stroke-width="2.5"/>
        <ellipse cx="210" cy="54" rx="34" ry="22" fill="#86EFAC" stroke="#16A34A" stroke-width="2.5"/>
        <ellipse cx="214" cy="112" rx="34" ry="34" fill="#FDE68A" stroke="#D97706" stroke-width="2.5"/>
        <ellipse cx="295" cy="66" rx="56" ry="32" fill="#86EFAC" stroke="#16A34A" stroke-width="2.5"/>
        <ellipse cx="344" cy="138" rx="32" ry="20" fill="#FDBA74" stroke="#EA580C" stroke-width="2.5"/>
        <ellipse cx="215" cy="168" rx="72" ry="11" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2"/>
        <circle cx="${hedef.x}" cy="${hedef.y}" r="18" fill="rgba(14,165,233,0.3)"/>
        <text x="${hedef.x}" y="${hedef.y + 8}" text-anchor="middle" font-size="24">${hedef.ikon}</text>
      </svg>`;
    }
    return `<div class="soru-emoji-buyuk">${hedef.ikon}</div>`;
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
          dom.haritaUyari.textContent = `🔒 ${d.baslik} için önceki rotadan ${Math.max(1, DUNYA_ACMA_HEDEF - dunyaTamam(DUNYALAR[idx - 1]))} bölüm daha tamamla!`;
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
    dom.siradakiYazi.textContent = `🌍 Bölüm ${siradaki} Başla`;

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

  function soruCiz() {
    kilitli = false;
    const s = sorular[soruIdx];
    const d = bolumDunyasi(aktifBolumNo);
    const havuz = d.id === 'tr' ? TR_SEHIRLER : (d.id === 'kita' ? KITALAR : ULKELER);

    dom.soruSayac.textContent = `Soru ${soruIdx + 1}/${sorular.length}`;
    dom.soruGorsel.innerHTML = haritaSvgCiz(d.id, s);
    dom.soruBaslik.textContent = s.soru;

    const yanlislar = karistir(havuz.filter((x) => x.id !== s.id)).slice(0, 3);
    const secenekler = karistir([s].concat(yanlislar));
    dom.secenekIzgara.innerHTML = '';

    secenekler.forEach((sec) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'secenek-btn';
      btn.dataset.secId = sec.id;
      btn.innerHTML = `<span>${sec.ikon}</span><span>${sec.ad}</span>`;
      btn.addEventListener('click', () => {
        if (kilitli) return;
        if (sec.id === s.id) {
          kilitli = true;
          btn.classList.add('dogru');
          if (window.CocukSes) window.CocukSes.yerlestir();
          balonGuncelle(`Süpersin ${oyuncuAd()}! ${s.ad}: ${s.bilgi}`, 'sevinc');
          setTimeout(() => {
            soruIdx += 1;
            if (soruIdx >= sorular.length) bolumuTamamla(s);
            else soruCiz();
          }, 850);
        } else {
          hataSayisi += 1;
          btn.classList.add('yanlis');
          btn.disabled = true;
          if (window.CocukSes) window.CocukSes.nazikUyari();
          balonGuncelle('Bir daha bakalım! Haritadaki işarete dikkat et.');
        }
      });
      dom.secenekIzgara.appendChild(btn);
    });
  }

  let zaferSesTimer = null;

  function bolumuTamamla(sonSoru) {
    if (zaferSesTimer) { clearTimeout(zaferSesTimer); zaferSesTimer = null; }
    const kazanilan = hataSayisi === 0 ? 3 : (hataSayisi <= 2 ? 2 : 1);
    const eski = bolumYildiz(aktifBolumNo);
    const fark = Math.max(0, kazanilan - eski);
    if (kazanilan > eski) {
      ilerleme.yildizlar[String(aktifBolumNo)] = kazanilan;
      ilerlemeKaydet();
    }
    if (fark > 0 && window.CocukYildiz) window.CocukYildiz.ekle(fark, 'harita');

    const haritaKlip = `harita_${sonSoru.id}`;
    const zKlip = kazanilan === 3 ? 'zafer_3' : (kazanilan === 2 ? 'zafer_2' : 'zafer_1');

    dom.zaferIkon.textContent = sonSoru.ikon;
    dom.zaferYildizlar.innerHTML = yildizSvg(kazanilan >= 1) + yildizSvg(kazanilan >= 2) + yildizSvg(kazanilan >= 3);
    dom.zaferBaslik.textContent = `Bölüm ${aktifBolumNo} Keşfedildi!`;
    dom.zaferAlt.textContent = `🌍 ${kazanilan} Yıldız Kazandın!`;
    dom.zaferBilgiBaslik.textContent = `${sonSoru.ikon} ${sonSoru.ad}`;
    dom.zaferBilgiMetin.textContent = sonSoru.bilgi;
    dom.btnZaferSonraki.classList.toggle('gizli', aktifBolumNo >= TOPLAM_BOLUM);
    dom.zaferKatman.classList.remove('gizli');

    const dinleBtn = document.getElementById('btn-zafer-bilgi-dinle');
    if (dinleBtn) {
      dinleBtn.onclick = () => {
        if (zaferSesTimer) { clearTimeout(zaferSesTimer); zaferSesTimer = null; }
        if (window.CocukSes) window.CocukSes.halpKonus(haritaKlip, sonSoru.bilgi);
      };
    }

    if (window.CocukKonfeti) window.CocukKonfeti.patlat(95);
    if (window.CocukSes) {
      window.CocukSes.kazandin();
      zaferSesTimer = setTimeout(() => {
        zaferSesTimer = null;
        if (dom.zaferKatman.classList.contains('gizli')) return;
        if (typeof window.CocukSes.halpSiraliKonus === 'function') {
          window.CocukSes.halpSiraliKonus([zKlip, { klip: haritaKlip, metin: sonSoru.bilgi }]);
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
    const havuz = d.id === 'tr' ? TR_SEHIRLER : (d.id === 'kita' ? KITALAR : ULKELER);
    const bas = (aktifBolumNo - 1) % havuz.length;
    sorular = [
      havuz[bas % havuz.length],
      havuz[(bas + 3) % havuz.length],
      havuz[(bas + 6) % havuz.length]
    ];
    soruIdx = 0;
    hataSayisi = 0;

    dom.ekranHarita.classList.add('gizli');
    dom.ekranOyun.classList.remove('gizli');
    dom.zaferKatman.classList.add('gizli');
    dom.bolumRozet.textContent = `Bölüm ${aktifBolumNo}`;
    balonGuncelle(`Haydi ${oyuncuAd()}, ${d.baslik} rotasında doğru yerleri bulalım!`);
    soruCiz();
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
    if (kilitli) return;
    const s = sorular[soruIdx];
    const btn = dom.secenekIzgara.querySelector(`[data-sec-id="${s.id}"]`);
    if (btn) btn.classList.add('ipucu-parla');
    balonGuncelle(`💡 Halp İpucu: Parlayan kartı seçebilirsin — ${s.ad}!`, 'sevinc');
    if (window.CocukSes) window.CocukSes.halpKonus('ipucu');
  }

  function baslat() {
    if (window.CocukEkran && typeof window.CocukEkran.baslat === 'function') window.CocukEkran.baslat();
    dom.btnSiradaki.addEventListener('click', () => {
      const d = DUNYALAR.find((x) => x.id === seciliDunyaId) || DUNYALAR[0];
      bolumBaslat(siradakiBolumBul(d));
    });
    dom.btnHaritayaDon.addEventListener('click', haritayaDon);
    dom.btnIpucu.addEventListener('click', ipucuKullan);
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
