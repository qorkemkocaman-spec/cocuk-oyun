/* ==========================================================================
   Çocuk Oyun — Halp'in Bilgi Dünyası (ortak/bilgi.js)
   4–8 yaş çocukların hafızasında kalacak gerçek dünya bilgileri (doğa, hayvanlar,
   meyveler/sağlık, uzay, insan vücudu, Türkiye) + Halp'in sesli mini quiz'i!
   ========================================================================== */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'cocuk_oyun_halp_bilgi_v1';

  const KATEGORI_IKON = {
    hayvanlar: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#FFF1CC"/><circle cx="16" cy="18" r="4.5" fill="#FF9F1C"/><circle cx="32" cy="18" r="4.5" fill="#FF9F1C"/><circle cx="11" cy="26" r="4" fill="#FF9F1C"/><circle cx="37" cy="26" r="4" fill="#FF9F1C"/><ellipse cx="24" cy="31" rx="10" ry="8" fill="#FF9F1C"/></svg>`,
    meyveler: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#FFE8EC"/><path d="M24 14C27 9 33 10 34 14C31 17 27 17 24 14Z" fill="#2EC982"/><circle cx="24" cy="28" r="12" fill="#FF595E"/><circle cx="20" cy="24" r="2.5" fill="#FFFFFF" opacity="0.5"/></svg>`,
    uzay: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#EAE4FF"/><circle cx="24" cy="24" r="10" fill="#FFC933"/><ellipse cx="24" cy="24" rx="18" ry="5" transform="rotate(-18 24 24)" stroke="#8A6CE8" stroke-width="3" fill="none"/></svg>`,
    doga: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#E4FAEE"/><circle cx="24" cy="20" r="11" fill="#2EC982"/><rect x="21" y="28" width="6" height="11" rx="2" fill="#A66B43"/></svg>`,
    vucut: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#FFEBF0"/><path d="M24 36C24 36 12 28.5 12 20.5C12 16 15.5 13 19.5 13C21.8 13 23.2 14.3 24 16C24.8 14.3 26.2 13 28.5 13C32.5 13 36 16 36 20.5C36 28.5 24 36 24 36Z" fill="#FF5C77"/></svg>`,
    turkiye: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#FFE6E6"/><circle cx="24" cy="24" r="16" fill="#E63946"/><circle cx="21" cy="24" r="7.5" fill="#FFFFFF"/><circle cx="23.2" cy="24" r="6" fill="#E63946"/><path d="M30 20L31.2 22.8L34.2 23.1L31.9 25.1L32.6 28L30 26.5L27.4 28L28.1 25.1L25.8 23.1L28.8 22.8Z" fill="#FFFFFF"/></svg>`
  };

  /* 30 kısa, şaşırtıcı, 4–8 yaş çocukların hafızasında yer edecek gerçek bilgi */
  const BILGILER = [
    /* Hayvanlar (8) */
    { id: 'h1', kategori: 'hayvanlar', baslik: 'Ahtapotun 3 Kalbi', metin: 'Ahtapotların tam üç tane kalbi ve sekiz tane kolu vardır!' },
    { id: 'h2', kategori: 'hayvanlar', baslik: 'Arıların Dansı', metin: 'Arılar dans ederek arkadaşlarına en güzel çiçeklerin yerini anlatır!' },
    { id: 'h3', kategori: 'hayvanlar', baslik: 'Baykuşun Boynu', metin: 'Baykuşlar gözlerini oynatamaz ama başlarını neredeyse tam daire kadar çevirebilir!' },
    { id: 'h4', kategori: 'hayvanlar', baslik: 'Fillerin Kulakları', metin: 'Filler kocaman kulaklarını yelpaze gibi sallayarak sıcak havalarda serinler!' },
    { id: 'h5', kategori: 'hayvanlar', baslik: 'Penguenler Yüzücüdür', metin: 'Penguenler uçamaz ama kanatlarıyla suda çok hızlı yüzebilirler!' },
    { id: 'h6', kategori: 'hayvanlar', baslik: 'Kurbağalar Nasıl Su İçer?', metin: 'Kurbağalar suyu ağızlarıyla içmez, derilerinden sünger gibi emerler!' },
    { id: 'h7', kategori: 'hayvanlar', baslik: 'Zürafanın Dili', metin: 'Zürafaların dili mosmordur; bu renk güneşten yanmasını önler!' },
    { id: 'h8', kategori: 'hayvanlar', baslik: 'Kelebeklerin Ayakları', metin: 'Kelebekler çiçeklerin tadını dilleriyle değil, minik ayaklarıyla alırlar!' },

    /* Meyveler ve Sağlık (6) */
    { id: 'm1', kategori: 'meyveler', baslik: 'Yüzen Elma', metin: 'Elmaların içi biraz hava doludur; bu yüzden suya atılınca batmaz, yüzerler!' },
    { id: 'm2', kategori: 'meyveler', baslik: 'Çileğin Çekirdekleri', metin: 'Çilek, çekirdekleri içinde değil dış yüzeyinde olan çok özel bir meyvedir!' },
    { id: 'm3', kategori: 'meyveler', baslik: 'C Vitamini Deposu', metin: 'Portakal ve mandalina C vitamini doludur, bizi kışın hastalıklardan korur!' },
    { id: 'm4', kategori: 'meyveler', baslik: 'Karpuzun Sırrı', metin: 'Karpuzun neredeyse tamamı sudur; sıcak yaz günlerinde bizi ferahlatır!' },
    { id: 'm5', kategori: 'meyveler', baslik: 'Enerji Veren Muz', metin: 'Muz, koşup oyun oynamamız için vücudumuza hızlı enerji verir!' },
    { id: 'm6', kategori: 'meyveler', baslik: 'Havuç ve Gözlerimiz', metin: 'Havuçtaki A vitamini gözlerimizin sağlıklı ve keskin görmesine yardım eder!' },

    /* Uzay ve Gökyüzü (5) */
    { id: 'u1', kategori: 'uzay', baslik: 'Dev Güneşimiz', metin: 'Güneş o kadar büyüktür ki içine bir milyondan fazla Dünya sığabilir!' },
    { id: 'u2', kategori: 'uzay', baslik: 'Gece ve Gündüz', metin: 'Dünyamız kendi etrafında döndüğü için her gün gece ve gündüz oluşur!' },
    { id: 'u3', kategori: 'uzay', baslik: 'Ay Işığı Nereden Gelir?', metin: "Ay kendi ışığını üretmez, Güneş'ten aldığı ışığı ayna gibi bize yansıtır!" },
    { id: 'u4', kategori: 'uzay', baslik: 'Gökkuşağının 7 Rengi', metin: 'Gökkuşağı yağmurdan sonra güneş açınca oluşur ve tam yedi rengi vardır!' },
    { id: 'u5', kategori: 'uzay', baslik: 'Kızıl Gezegen Mars', metin: 'Mars gezegeninin toprağı pas renginde olduğu için ona Kızıl Gezegen denir!' },

    /* Doğa ve Bilim (4) */
    { id: 'd1', kategori: 'doga', baslik: 'Ağaçlar Nefesimizdir', metin: 'Ağaçlar yapraklarıyla havayı temizler ve bize nefes almamız için oksijen verir!' },
    { id: 'd2', kategori: 'doga', baslik: 'Suyun 3 Hâli', metin: 'Su çok soğuyunca buza, çok ısınınca gökyüzüne yükselen buhara dönüşür!' },
    { id: 'd3', kategori: 'doga', baslik: 'Kar Taneleri Eşsizdir', metin: 'Gökyüzünden yağan her kar tanesinin şekli altı köşelidir ve birbirinden farklıdır!' },
    { id: 'd4', kategori: 'doga', baslik: 'Bulutlar Nasıl Oluşur?', metin: 'Bulutlar gökyüzünde bir araya toplanmış milyonlarca minik su damlacığından oluşur!' },

    /* İnsan Vücudu (3) */
    { id: 'v1', kategori: 'vucut', baslik: 'Yumruğun Kadar Kalp', metin: 'Kalbin kendi yumruğun kadardır ve sen uyurken bile hiç durmadan çalışır!' },
    { id: 'v2', kategori: 'vucut', baslik: 'Eşsiz Parmak İzi', metin: 'Parmak izin dünyada sadece sana özeldir; başka hiç kimsede aynısı yoktur!' },
    { id: 'v3', kategori: 'vucut', baslik: 'Gülümsemenin Gücü', metin: 'Gülümsediğinde yüzünde onlarca minik kas aynı anda mutlu bir dans yapar!' },

    /* Türkiye ve Kültürümüz (4) */
    { id: 't1', kategori: 'turkiye', baslik: 'Başkentimiz Ankara', metin: "Güzel ülkemiz Türkiye'nin başkenti Ankara'dır ve tam ortasındadır!" },
    { id: 't2', kategori: 'turkiye', baslik: 'En Büyük Gölümüz', metin: "Van Gölü, Türkiye'nin en büyük gölüdür ve suyu biraz sodalıdır!" },
    { id: 't3', kategori: 'turkiye', baslik: 'En Yüksek Dağımız', metin: "Ağrı Dağı, Türkiye'nin en yüksek dağıdır; tepesinde yazın bile kar vardır!" },
    { id: 't4', kategori: 'turkiye', baslik: 'İki Kıtalı Şehir', metin: 'İstanbul, hem Asya hem Avrupa kıtasında toprağı olan eşsiz bir şehirdir!' }
  ];

  /* Aktif Hatırlama (Active Recall) için 12 eğlenceli sesli mini soru */
  const SORULAR = [
    {
      bilgiId: 'h1',
      soru: 'Hangi hayvanın tam üç tane kalbi vardır?',
      secenekler: ['Ahtapot', 'Aslan', 'Kurbağa'],
      dogru: 0
    },
    {
      bilgiId: 'h2',
      soru: 'Arılar çiçeklerin yerini arkadaşlarına nasıl anlatır?',
      secenekler: ['Şarkı söyleyerek', 'Dans ederek', 'Zıplayarak'],
      dogru: 1
    },
    {
      bilgiId: 'h4',
      soru: 'Filler sıcak havalarda nasıl serinler?',
      secenekler: ['Kulaklarını sallayarak', 'Zıplayarak', 'Uçarak'],
      dogru: 0
    },
    {
      bilgiId: 'h8',
      soru: 'Kelebekler çiçeklerin tadını neresiyle alır?',
      secenekler: ['Kulaklarıyla', 'Kanatlarıyla', 'Ayaklarıyla'],
      dogru: 2
    },
    {
      bilgiId: 'm1',
      soru: 'Elmayı suya atarsak ne olur?',
      secenekler: ['Batar', 'Yüzer', 'Erir'],
      dogru: 1
    },
    {
      bilgiId: 'm2',
      soru: 'Çekirdekleri dış yüzeyinde olan meyve hangisidir?',
      secenekler: ['Elma', 'Muz', 'Çilek'],
      dogru: 2
    },
    {
      bilgiId: 'u2',
      soru: 'Gece ve gündüz nasıl oluşur?',
      secenekler: ['Dünya kendi etrafında dönünce', 'Rüzgar esince', 'Bulutlar geçince'],
      dogru: 0
    },
    {
      bilgiId: 'u4',
      soru: 'Gökkuşağında kaç tane renk vardır?',
      secenekler: ['3 renk', '7 renk', '2 renk'],
      dogru: 1
    },
    {
      bilgiId: 'd1',
      soru: 'Ağaçlar bize nefes almamız için ne verir?',
      secenekler: ['Oksijen', 'Tuz', 'Kum'],
      dogru: 0
    },
    {
      bilgiId: 'v1',
      soru: 'Kalbin yaklaşık ne kadar büyüklüktedir?',
      secenekler: ['Bir ev kadar', 'Kendi yumruğun kadar', 'Bir araba kadar'],
      dogru: 1
    },
    {
      bilgiId: 't1',
      soru: "Türkiye'nin başkenti hangi şehirdir?",
      secenekler: ['Ankara', 'İzmir', 'Antalya'],
      dogru: 0
    },
    {
      bilgiId: 't3',
      soru: "Türkiye'nin en yüksek dağı hangisidir?",
      secenekler: ['Uludağ', 'Ağrı Dağı', 'Erciyes'],
      dogru: 1
    }
  ];

  function okuDurum() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ogrenilen: [], cozulenSorular: [] };
      const p = JSON.parse(raw);
      return {
        ogrenilen: Array.isArray(p.ogrenilen) ? p.ogrenilen : [],
        cozulenSorular: Array.isArray(p.cozulenSorular) ? p.cozulenSorular : []
      };
    } catch (_) {
      return { ogrenilen: [], cozulenSorular: [] };
    }
  }

  function yazDurum(d) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(d));
    } catch (_) {}
  }

  function bilgiIsaretle(id) {
    const d = okuDurum();
    if (!d.ogrenilen.includes(id)) {
      d.ogrenilen.push(id);
      yazDurum(d);
    }
    sayaclariGuncelle();
  }

  function sonrakiBilgiGetir(tercihKategori) {
    const d = okuDurum();
    const yeniHavuz = BILGILER.filter((b) => !d.ogrenilen.includes(b.id));
    const havuz = yeniHavuz.length > 0 ? yeniHavuz : BILGILER;

    if (tercihKategori) {
      const katHavuz = havuz.filter((b) => b.kategori === tercihKategori);
      if (katHavuz.length > 0) {
        const secilen = katHavuz[Math.floor(Math.random() * katHavuz.length)];
        bilgiIsaretle(secilen.id);
        return secilen;
      }
    }

    const secilen = havuz[Math.floor(Math.random() * havuz.length)];
    bilgiIsaretle(secilen.id);
    return secilen;
  }

  function sonrakiSoruGetir() {
    const d = okuDurum();
    /* Önce çocuğun yeni öğrendiği bilgilerden henüz bilmediği soruyu sor (aktif hatırlama!) */
    const ogrenilmisCozulmemis = SORULAR.filter(
      (s) => d.ogrenilen.includes(s.bilgiId) && !d.cozulenSorular.includes(s.bilgiId)
    );
    if (ogrenilmisCozulmemis.length > 0) {
      return ogrenilmisCozulmemis[Math.floor(Math.random() * ogrenilmisCozulmemis.length)];
    }
    const cozulmemis = SORULAR.filter((s) => !d.cozulenSorular.includes(s.bilgiId));
    const havuz = cozulmemis.length > 0 ? cozulmemis : SORULAR;
    return havuz[Math.floor(Math.random() * havuz.length)];
  }

  function sayaclariGuncelle() {
    const d = okuDurum();
    document.querySelectorAll('[data-bilgi-sayac]').forEach((el) => {
      el.textContent = `${d.ogrenilen.length}/${BILGILER.length}`;
    });
  }

  /* ========================================================================
     Halp ile Öğren Modalı (Bilgi Dinle + Mini Bilgi Sorusu)
     ======================================================================== */
  let modalEl = null;
  let aktifSekme = 'bilgi'; // 'bilgi' | 'soru'
  let aktifBilgi = null;
  let aktifSoru = null;
  let soruCevaplandi = false;

  function modalOlustur() {
    if (modalEl) return modalEl;

    modalEl = document.createElement('div');
    modalEl.id = 'bilgi-katman';
    modalEl.className = 'odul-katman gizli';
    modalEl.setAttribute('role', 'dialog');
    modalEl.setAttribute('aria-modal', 'true');
    modalEl.setAttribute('aria-labelledby', 'bilgi-modal-baslik');

    modalEl.innerHTML = `
      <div class="odul-pencere bilgi-pencere">
        <div class="odul-ust">
          <div>
            <h2 id="bilgi-modal-baslik" class="odul-baslik">Halp ile Öğren!</h2>
            <p id="bilgi-modal-alt" class="odul-alt">Her gün yeni bir bilgi öğren, soruları bilip bonus yıldız kazan!</p>
          </div>
          <button type="button" id="btn-bilgi-kapat" class="ikon-btn kare" aria-label="Kapat">
            <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <path d="M8 8L20 20M20 8L8 20" stroke="#2B3044" stroke-width="3" stroke-linecap="round"/>
            </svg>
          </button>
        </div>

        <div class="bilgi-sekmeler" role="tablist">
          <button type="button" id="tab-bilgi-kart" class="ikon-btn bilgi-tab aktif" role="tab" aria-selected="true">
            <span>💡 Yeni Bilgi</span>
          </button>
          <button type="button" id="tab-bilgi-soru" class="ikon-btn bilgi-tab" role="tab" aria-selected="false">
            <span>❓ Halp Soruyor (+1 ★)</span>
          </button>
        </div>

        <div id="bilgi-icerik" class="bilgi-icerik"></div>
      </div>
    `;

    document.body.appendChild(modalEl);

    modalEl.addEventListener('click', (e) => {
      if (e.target === modalEl) CocukBilgi.kapat();
    });
    modalEl.querySelector('#btn-bilgi-kapat').addEventListener('click', () => {
      if (global.CocukSes) global.CocukSes.tikla();
      CocukBilgi.kapat();
    });
    modalEl.querySelector('#tab-bilgi-kart').addEventListener('click', () => {
      if (global.CocukSes) global.CocukSes.tikla();
      aktifSekme = 'bilgi';
      sekmeGuncelle();
      bilgiKartiniCiz(true);
    });
    modalEl.querySelector('#tab-bilgi-soru').addEventListener('click', () => {
      if (global.CocukSes) global.CocukSes.tikla();
      aktifSekme = 'soru';
      sekmeGuncelle();
      soruyuCiz(true);
    });

    return modalEl;
  }

  function sekmeGuncelle() {
    if (!modalEl) return;
    const t1 = modalEl.querySelector('#tab-bilgi-kart');
    const t2 = modalEl.querySelector('#tab-bilgi-soru');
    t1.classList.toggle('aktif', aktifSekme === 'bilgi');
    t2.classList.toggle('aktif', aktifSekme === 'soru');
    t1.setAttribute('aria-selected', String(aktifSekme === 'bilgi'));
    t2.setAttribute('aria-selected', String(aktifSekme === 'soru'));
  }

  function bilgiKartiniCiz(yeniAl) {
    const el = modalOlustur();
    const d = okuDurum();
    const ad = global.CocukOyuncu ? global.CocukOyuncu.hitap() : 'Şampiyon';
    if (yeniAl || !aktifBilgi) {
      aktifBilgi = sonrakiBilgiGetir();
    }
    const guncelD = okuDurum();
    el.querySelector('#bilgi-modal-alt').textContent = `${guncelD.ogrenilen.length}/${BILGILER.length} harika bilgi öğrenildi!`;

    const halpSvg = global.CocukHalp ? global.CocukHalp.tamSvg('mutlu') : '';
    const katIkon = KATEGORI_IKON[aktifBilgi.kategori] || KATEGORI_IKON.doga;

    const icerik = el.querySelector('#bilgi-icerik');
    icerik.innerHTML = `
      <div class="halp-bilgi-sahne">
        <div class="halp-bilgi-karakter">${halpSvg}</div>
        <div class="halp-bilgi-balon">
          <div class="halp-bilgi-ust">
            <span class="halp-kat-ikon">${katIkon}</span>
            <strong>${aktifBilgi.baslik}</strong>
          </div>
          <p class="halp-bilgi-metin">${aktifBilgi.metin}</p>
        </div>
      </div>
      <div class="halp-bilgi-butonlar">
        <button type="button" id="btn-bilgi-dinle" class="ikon-btn renkli-turkuaz">
          <span>🔊 Halp'i Dinle</span>
        </button>
        <button type="button" id="btn-bilgi-sonraki" class="ikon-btn renkli-turuncu">
          <span>Başka Bilgi 💡</span>
        </button>
      </div>
    `;

    if (global.CocukSes) global.CocukSes.halpKonus(`bilgi_${aktifBilgi.id}`);

    icerik.querySelector('#btn-bilgi-dinle').addEventListener('click', () => {
      if (global.CocukSes) {
        global.CocukSes.tikla();
        global.CocukSes.halpKonus(`bilgi_${aktifBilgi.id}`);
      }
    });
    icerik.querySelector('#btn-bilgi-sonraki').addEventListener('click', () => {
      if (global.CocukSes) global.CocukSes.tikla();
      bilgiKartiniCiz(true);
    });
  }

  function soruyuCiz(yeniSoru) {
    const el = modalOlustur();
    const ad = global.CocukOyuncu ? global.CocukOyuncu.hitap() : 'Şampiyon';
    if (yeniSoru || !aktifSoru) {
      aktifSoru = sonrakiSoruGetir();
      soruCevaplandi = false;
    }

    const halpSvg = global.CocukHalp ? global.CocukHalp.tamSvg('merakli') : '';
    const icerik = el.querySelector('#bilgi-icerik');

    let secenekHtml = '';
    aktifSoru.secenekler.forEach((sec, idx) => {
      secenekHtml += `<button type="button" class="ikon-btn quiz-secenek-btn" data-idx="${idx}">${sec}</button>`;
    });

    icerik.innerHTML = `
      <div class="halp-bilgi-sahne">
        <div class="halp-bilgi-karakter" id="quiz-halp">${halpSvg}</div>
        <div class="halp-bilgi-balon">
          <strong class="quiz-etiket">Halp Soruyor!</strong>
          <p class="halp-bilgi-metin">${aktifSoru.soru}</p>
          <p id="quiz-sonuc" class="quiz-sonuc gizli"></p>
        </div>
      </div>
      <div class="quiz-secenekler">${secenekHtml}</div>
      <div class="halp-bilgi-butonlar">
        <button type="button" id="btn-quiz-oku" class="ikon-btn">
          <span>🔊 Soruyu Dinle</span>
        </button>
        <button type="button" id="btn-quiz-sonraki" class="ikon-btn renkli-turuncu">
          <span>Yeni Soru ❓</span>
        </button>
      </div>
    `;

    if (global.CocukSes) global.CocukSes.halpKonus(`soru_${aktifSoru.bilgiId}`);

    icerik.querySelector('#btn-quiz-oku').addEventListener('click', () => {
      if (global.CocukSes) {
        global.CocukSes.tikla();
        global.CocukSes.halpKonus(`soru_${aktifSoru.bilgiId}`);
      }
    });

    icerik.querySelector('#btn-quiz-sonraki').addEventListener('click', () => {
      if (global.CocukSes) global.CocukSes.tikla();
      soruyuCiz(true);
    });

    icerik.querySelectorAll('.quiz-secenek-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (soruCevaplandi) return;
        const idx = Number(btn.dataset.idx);
        const sonucEl = icerik.querySelector('#quiz-sonuc');

        if (idx === aktifSoru.dogru) {
          soruCevaplandi = true;
          btn.classList.add('quiz-dogru');
          const halpEl = icerik.querySelector('#quiz-halp');
          if (halpEl && global.CocukHalp) halpEl.innerHTML = global.CocukHalp.tamSvg('sevinc');

          const d = okuDurum();
          const ilkKez = !d.cozulenSorular.includes(aktifSoru.bilgiId);
          if (ilkKez) {
            d.cozulenSorular.push(aktifSoru.bilgiId);
            if (!d.ogrenilen.includes(aktifSoru.bilgiId)) d.ogrenilen.push(aktifSoru.bilgiId);
            yazDurum(d);
            sayaclariGuncelle();
            if (global.CocukYildiz) global.CocukYildiz.ekle(1, 'bilgi');
          }

          const cevap = aktifSoru.secenekler[aktifSoru.dogru];
          const kutlama = ilkKez
            ? `Bravo ${ad}! Doğru cevap ${cevap}! +1 Bonus Yıldız kazandın!`
            : `Harikasın ${ad}! Doğru cevap ${cevap}!`;

          sonucEl.textContent = kutlama;
          sonucEl.className = 'quiz-sonuc dogru';
          if (global.CocukSes) {
            global.CocukSes.kazandin();
            setTimeout(() => global.CocukSes.halpKonus('quiz_dogru'), 380);
          }
          if (global.CocukKonfeti) global.CocukKonfeti.patlat(70);
        } else {
          btn.classList.add('quiz-tekrar');
          const tesvik = `Neredeyse ${ad}! Hadi bir daha düşünelim!`;
          sonucEl.textContent = tesvik;
          sonucEl.className = 'quiz-sonuc tekrar';
          if (global.CocukSes) {
            global.CocukSes.nazikUyari();
            global.CocukSes.halpKonus('quiz_tekrar');
          }
        }
      });
    });
  }

  const CocukBilgi = {
    BILGILER,
    SORULAR,
    KATEGORI_IKON,

    yeniBilgi(tercihKategori) {
      try {
        const d = new Date();
        const tarih = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        const ham = localStorage.getItem('cocuk_oyun_gunluk_gorev_v1');
        let g = ham ? JSON.parse(ham) : null;
        if (!g || g.tarih !== tarih) g = { tarih, bolum: 0, yildiz: 0, bilgi: 0, alinan: {} };
        g.bilgi = (Number(g.bilgi) || 0) + 1;
        localStorage.setItem('cocuk_oyun_gunluk_gorev_v1', JSON.stringify(g));
        if (global.CocukGorev && typeof global.CocukGorev.guncelle === 'function') global.CocukGorev.guncelle();
      } catch (_) {}
      return sonrakiBilgiGetir(tercihKategori);
    },

    ac(sekme) {
      const el = modalOlustur();
      aktifSekme = sekme === 'soru' ? 'soru' : 'bilgi';
      sekmeGuncelle();
      el.classList.remove('gizli');
      if (aktifSekme === 'soru') {
        soruyuCiz(true);
      } else {
        bilgiKartiniCiz(true);
        try {
          const d = new Date();
          const tarih = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
          const ham = localStorage.getItem('cocuk_oyun_gunluk_gorev_v1');
          let g = ham ? JSON.parse(ham) : null;
          if (!g || g.tarih !== tarih) g = { tarih, bolum: 0, yildiz: 0, bilgi: 0, alinan: {} };
          g.bilgi = (Number(g.bilgi) || 0) + 1;
          localStorage.setItem('cocuk_oyun_gunluk_gorev_v1', JSON.stringify(g));
          if (global.CocukGorev && typeof global.CocukGorev.guncelle === 'function') global.CocukGorev.guncelle();
        } catch (_) {}
      }
    },

    kapat() {
      if (modalEl) modalEl.classList.add('gizli');
      if (global.CocukSes) global.CocukSes.sustur();
    },

    bagla() {
      document.querySelectorAll('[data-bilgi-btn]').forEach((btn) => {
        if (btn.dataset.bilgiBagli) return;
        btn.dataset.bilgiBagli = '1';
        btn.addEventListener('click', () => {
          if (global.CocukSes) global.CocukSes.tikla();
          CocukBilgi.ac(btn.dataset.bilgiBtn === 'soru' ? 'soru' : 'bilgi');
        });
      });
      sayaclariGuncelle();
    }
  };

  global.CocukBilgi = CocukBilgi;
})(window);
