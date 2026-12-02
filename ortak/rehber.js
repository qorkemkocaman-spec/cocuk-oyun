/* ==========================================================================
   Halp — Evrensel Oyun Rehberi / Nasıl Oynanır? (ortak/rehber.js)
   - Kural: Her oyuna girildiğinde Halp, oyunda ne yapılacağını kısa görsel
     adımlarla ve kendi onaylı 6 yaş erkek çocuk sesiyle anlatır.
   - Hem kurulum ekranında ("Nasıl Oynanır?") hem de oyun içi Halp balonunda
     ("?") istendiği zaman tekrar açılıp dinlenebilir.
   ========================================================================== */
(function (global) {
  'use strict';

  const REHBERLER = {
    sudoku: {
      baslik: 'Çocuk Sudokusu Nasıl Oynanır?',
      alt: 'Halp sana kısaca anlatıyor:',
      klip: 'nasil_sudoku',
      temaRenk: '#2EC4B6',
      adimlar: [
        { ikon: '⬜', baslik: 'Boş kutuya dokun', metin: 'Tahtada doldurmak istediğin boş bir kare seç.' },
        { ikon: '🦁', baslik: 'Aşağıdan şekil seç', metin: 'Her satırda ve sütunda aynı şekil yalnızca bir kez olmalı!' },
        { ikon: '⭐', baslik: 'Tüm kareleri tamamla', metin: 'Takılırsan Halp’e Sor tuşuna bas, yıldızları topla!' }
      ]
    },
    hafiza: {
      baslik: 'Hafıza ve Bilgi Nasıl Oynanır?',
      alt: 'Halp sana kısaca anlatıyor:',
      klip: 'nasil_hafiza',
      temaRenk: '#7B61FF',
      adimlar: [
        { ikon: '🃏', baslik: 'İki kart aç', metin: 'Kapalı kartlara dokun, resimlerini gör ve yerlerini aklında tut.' },
        { ikon: '✨', baslik: 'Aynı çifti eşleştir', metin: 'Aynı iki resmi bulunca kartlar açılır ve Halp sana bilgi anlatır!' },
        { ikon: '🏆', baslik: 'Tüm çiftleri bul', metin: 'Bütün kartları eşleştir, yıldızları ve kartları kazan!' }
      ]
    },
    matematik: {
      baslik: 'Matematik ve Örüntü Nasıl Oynanır?',
      alt: 'Halp sana kısaca anlatıyor:',
      klip: 'nasil_matematik',
      temaRenk: '#FF7B54',
      adimlar: [
        { ikon: '👆', baslik: 'Dokunarak say', metin: 'Nesnelere tek tek dokunup sayabilir ya da örüntü sırasına bakabilirsin.' },
        { ikon: '🔢', baslik: 'Doğru cevabı seç', metin: 'Aşağıdaki büyük kartlardan doğru sayıyı veya sıradaki şekli seç!' },
        { ikon: '💡', baslik: 'Yardım isteyebilirsin', metin: 'Zorlanırsan Halp’e Sor tuşuna bas, iki yanlış şıkkı eleyelim!' }
      ]
    },
    okuma: {
      baslik: 'Hece ve Harf Bahçesi Nasıl Oynanır?',
      alt: 'Halp sana kısaca anlatıyor:',
      klip: 'nasil_okuma',
      temaRenk: '#20A4F3',
      adimlar: [
        { ikon: '🔊', baslik: 'Kelimeyi dinle', metin: 'Resme veya Dinle tuşuna bas, Halp kelimeyi senin için söylesin.' },
        { ikon: '👏', baslik: 'Heceleri ve harfleri bul', metin: 'Alkışla hecele, ilk sesi bul, hece trenini kur veya kelimeyi oku!' },
        { ikon: '🔤', baslik: 'Harf tipini seç', metin: 'BÜYÜK, Büyük+küçük ya da küçük harf görünümüyle rahatça oyna!' }
      ]
    },
    kodlama: {
      baslik: 'Kodlama Labirenti Nasıl Oynanır?',
      alt: 'Halp sana kısaca anlatıyor:',
      klip: 'nasil_kodlama',
      temaRenk: '#19B87A',
      adimlar: [
        { ikon: '⬆️➡️', baslik: 'Yön oklarına sırayla bas', metin: 'Aşağıdaki renkli oklara dokunarak Halp’in gideceği adımları şeride diz.' },
        { ikon: '▶️', baslik: 'Başlat tuşuna bas', metin: 'Adımların hazır olunca yeşil Başlat! tuşuna bas, Halp yürüsün!' },
        { ikon: '🔑⭐', baslik: 'Yıldıza ve hazineye ulaş', metin: 'Engellere çarpmadan hedefe ulaş! İleri dünyalarda önce anahtarı al.' }
      ]
    },
    atolye: {
      baslik: 'Renk ve Şekil Atölyesi Nasıl Oynanır?',
      alt: 'Halp sana kısaca anlatıyor:',
      klip: 'nasil_atolye',
      temaRenk: '#E85D9E',
      adimlar: [
        { ikon: '🦋', baslik: 'Gölgelerin eşini bul', metin: 'Üstteki koyu gölgeye bak, aşağıdan aynı resmi seç!' },
        { ikon: '🎨', baslik: 'Renkleri karıştır', metin: 'İki boya kavanozunu karıştırınca hangi yeni renk çıkar, keşfet!' },
        { ikon: '🔺', baslik: 'Eksik şekli tamamla', metin: 'Resimdeki kesikli boşluğa uyan geometrik parçayı seçip yerine koy!' }
      ]
    },
    saat: {
      baslik: 'Saat ve Zaman Kaşifi Nasıl Oynanır?',
      alt: 'Halp sana kısaca anlatıyor:',
      klip: 'nasil_saat',
      temaRenk: '#4F6DF5',
      adimlar: [
        { ikon: '🔴', baslik: 'Kısa kırmızı kol = Saat', metin: 'Kısa kırmızı akrep hangi sayıyı gösteriyorsa saat odur!' },
        { ikon: '🔵', baslik: 'Uzun mavi kol = Dakika', metin: '12’de tam saat, 6’da buçuk, 3 ve 9’da çeyrek olur!' },
        { ikon: '⏰', baslik: 'Oku veya kendin kur', metin: 'Doğru saat kartını seç; ileri dünyalarda +1 Saat ve +15 Dk ile saati kendin ayarla!' }
      ]
    },
    muzik: {
      baslik: 'Müzik ve Ritim Bahçesi Nasıl Oynanır?',
      alt: 'Halp sana kısaca anlatıyor:',
      klip: 'nasil_muzik',
      temaRenk: '#F59E0B',
      adimlar: [
        { ikon: '🔊', baslik: 'Melodiyi veya sesi dinle', metin: 'Önce çalan notaları ya da müzik aletinin sesini dikkatlice dinle.' },
        { ikon: '🎹', baslik: 'Renkli ksilofonla çal', metin: 'Ksilofon tuşlarına aynı sırayla bas veya doğru müzik aletini seç!' },
        { ikon: '🎵', baslik: 'İstersen tekrar dinle', metin: 'Mavi Dinle tuşuna basıp melodiyi istediğin kadar tekrar dinleyebilirsin!' }
      ]
    },
    doga: {
      baslik: 'Doğa ve Bilim Kaşifi Nasıl Oynanır?',
      alt: 'Halp sana kısaca anlatıyor:',
      klip: 'nasil_doga',
      temaRenk: '#22A559',
      adimlar: [
        { ikon: '🦁🌊', baslik: 'Yaşam alanını bul', metin: 'Üstteki hayvan kara, su ya da hava dünyasından hangisinde yaşar?' },
        { ikon: '🌸❄️', baslik: 'Mevsimleri tanı', metin: 'İlkbahar, yaz, sonbahar ve kış resimlerini doğru mevsime yerleştir!' },
        { ikon: '♻️🥗', baslik: 'Doğa dostu ol', metin: 'Kağıt, plastik, cam ve organik atıkları doğru geri dönüşüm kutusuna at!' }
      ]
    },
    macera: {
      baslik: 'Halp’in Macerası Nasıl Oynanır?',
      alt: 'Halp sana kısaca anlatıyor:',
      klip: 'nasil_macera',
      temaRenk: '#E63946',
      adimlar: [
        { ikon: '⬅️➡️', baslik: 'Sol ve sağ tuşlarla koş', metin: 'Alttaki mavi ok tuşlarıyla ya da klavyeyle Halp’i yürüt ve koştur!' },
        { ikon: '⬆️❓', baslik: 'Zıpla ve kutulara vur', metin: 'Yeşil Zıpla tuşuyla engellerden atla, altın ? kutularına alttan vur!' },
        { ikon: '⭐🚩', baslik: 'Yıldızları topla, bayrağa ulaş', metin: 'Sevimli düşmanların üstünden zıplayıp geç, yıldızlı bayrağa varınca kazan!' }
      ]
    },
    boyama: {
      baslik: 'Boyama ve Çizim Defteri Nasıl Oynanır?',
      alt: 'Halp sana kısaca anlatıyor:',
      klip: 'nasil_boyama',
      temaRenk: '#FF5C93',
      adimlar: [
        { ikon: '🎨', baslik: 'Renk seç ve dokunarak boya', metin: 'Aşağıdan sevdiğin rengi seç, resmin parçalarına dokunup renklendir!' },
        { ikon: '🖌️✨', baslik: 'Fırça ve çıkartmalar kullan', metin: 'Fırçayla özgürce çizim yap, yıldız ve gökkuşağı çıkartmaları yapıştır!' },
        { ikon: '📸⭐', baslik: 'Kaydet ve yıldız kazan', metin: 'Resmin bitince Resmi Tamamladım tuşuna bas, istersen telefona kaydet!' }
      ]
    },
    yapboz: {
      baslik: 'Yapboz Bahçesi Nasıl Oynanır?',
      alt: 'Halp sana kısaca anlatıyor:',
      klip: 'nasil_yapboz',
      temaRenk: '#8B5CF6',
      adimlar: [
        { ikon: '🧩', baslik: 'Aşağıdan parça seç', metin: 'Tepsideki renkli yapboz parçalarından birine dokun!' },
        { ikon: '👆', baslik: 'Boş kutuya yerleştir', metin: 'Yukarıdaki silik ipucu resmine bak ve parçayı doğru kutuya koy!' },
        { ikon: '⭐', baslik: 'Resmi tamamla, yıldız kap', metin: 'Takılırsan Halp’e Sor tuşuna bas; tüm parçalar bitince yıldız kazan!' }
      ]
    },
    uzay: {
      baslik: 'Uzay Macerası Nasıl Oynanır?',
      alt: 'Halp sana kısaca anlatıyor:',
      klip: 'nasil_uzay',
      temaRenk: '#3B49DF',
      adimlar: [
        { ikon: '⬆️⬇️', baslik: 'Yukarı ve Aşağı uç', metin: 'Büyük Yukarı ve Aşağı tuşlarıyla ya da klavyeyle Halp’in roketini yönlendir!' },
        { ikon: '⭐☄️', baslik: 'Yıldız topla, göktaşından kaç', metin: 'Altın uzay yıldızlarını topla, dönen göktaşlarına çarpmamaya çalış!' },
        { ikon: '🪐🛡️', baslik: 'Gezegenlere ulaş ve kalkan aç', metin: 'Zorlanırsan Uzay Kalkanı’nı aç; gezegene ulaşınca yeni uzay bilgisi kazan!' }
      ]
    },
    ingilizce: {
      baslik: 'İlk İngilizce Kelimeler Nasıl Oynanır?',
      alt: 'Halp sana kısaca anlatıyor:',
      klip: 'nasil_ingilizce',
      temaRenk: '#0EA5E9',
      adimlar: [
        { ikon: '🔊', baslik: 'İngilizce kelimeyi dinle', metin: 'Mavi Dinle tuşuna bas, Halp sana İngilizce kelimeyi söylesin!' },
        { ikon: '🍎🐱', baslik: 'Doğru resmi seç', metin: 'Duyduğun kelimenin resmine dokun; renkler, hayvanlar ve meyveleri öğren!' },
        { ikon: '💡⭐', baslik: 'İpucu al, yıldızları topla', metin: 'Takılırsan Halp’e Sor tuşuna bas, Türkçesini görelim ve 3 yıldız kazanalım!' }
      ]
    },
    ikikisilik: {
      baslik: '2 Kişilik Yarış Nasıl Oynanır?',
      alt: 'Halp hakemlik yapıyor:',
      klip: 'nasil_ikikisilik',
      temaRenk: '#F97316',
      adimlar: [
        { ikon: '👥', baslik: 'İki oyuncu aynı ekranda', metin: 'Kardeşinle ya da anne-babanla adlarınızı yazıp yarış türünü seçin!' },
        { ikon: '⚡', baslik: 'Ortadaki hedefe bak', metin: 'İstenen rengi, hayvanı, toplamı veya yıldızı ilk bulan puanı kapar!' },
        { ikon: '🏆', baslik: 'Kupayı ve yıldızları kap', metin: 'Turlar bitince şampiyon kutlanır ve ortak havuza +3 ★ eklenir!' }
      ]
    },
    dinozor: {
      baslik: 'Dinozor Kazı Nasıl Oynanır?',
      alt: 'Halp sana kısaca anlatıyor:',
      klip: 'nasil_dinozor',
      temaRenk: '#D97706',
      adimlar: [
        { ikon: '⛏️', baslik: 'Parmağınla kumu kaz', metin: 'Toprak alanın üzerinde parmağını veya fareyi gezdirerek kumu temizle!' },
        { ikon: '🦴', baslik: 'Fosil kemiklerini bul', metin: 'Gömülü tüm kemikleri ortaya çıkarınca dinozor fosili tamamlanır!' },
        { ikon: '🖌️🦕', baslik: 'Takılırsan Halp yardım eder', metin: 'Halp Fırça İpucu tuşuna basıp bir kemiği anında ortaya çıkarabilirsin!' }
      ]
    },
    harita: {
      baslik: 'Harita Kaşifi Nasıl Oynanır?',
      alt: 'Halp sana kısaca anlatıyor:',
      klip: 'nasil_harita',
      temaRenk: '#0D9488',
      adimlar: [
        { ikon: '🗺️', baslik: 'Haritadaki işarete bak', metin: 'Türkiye şehirleri, dünya kıtaları veya bayrak simgesine dikkatlice bak!' },
        { ikon: '👆', baslik: 'Doğru yeri seç', metin: '4 seçenekten doğru şehir, kıta ya da ülkeye dokun!' },
        { ikon: '💡⭐', baslik: 'Yeni bilgiler ve yıldızlar', metin: 'Takılırsan Halp İpucu’na bas; her bölümde yepyeni coğrafya bilgileri öğren!' }
      ]
    },
    trafik: {
      baslik: 'Trafik & Güvenli Şehir Nasıl Oynanır?',
      alt: 'Halp sana kısaca anlatıyor:',
      klip: 'nasil_trafik',
      temaRenk: '#16A34A',
      adimlar: [
        { ikon: '🟢', baslik: 'Yeşil pedalla ilerle', metin: 'Yol açıkken ve ışık yeşilken büyük 🟢 GİT pedalına basarak sür!' },
        { ikon: '🔴', baslik: 'Kırmızıda ve yayada DUR', metin: 'Kırmızı ışıkta ya da yaya geçidinde arkadaşımız geçerken 🔴 DUR pedalına bas!' },
        { ikon: '🏁⭐', baslik: 'Bitiş bayrağına güvenle ulaş', metin: 'Tüm kurallara uyup hedefe ulaşınca 3 yıldız ve trafik kuralı kazanırsın!' }
      ]
    }
  };

  let aktifOyunId = null;
  let katmanEl = null;
  let otomatikGosterildi = false;
  let otomatikTimer = null;

  function oyunIdTespitEt() {
    if (document.body && document.body.dataset && document.body.dataset.oyunId) {
      return document.body.dataset.oyunId;
    }
    try {
      const m = window.location.pathname.match(/\/oyunlar\/([^/]+)\//);
      if (m && m[1]) return m[1];
    } catch (_) {}
    return null;
  }

  function rehberSoruIkonSvg() {
    return `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="13" fill="#FFF1C2" stroke="#D98A00" stroke-width="2.4"/>
      <path d="M12.5 12.2C12.5 10.2 14.1 8.8 16.2 8.8C18.3 8.8 19.8 10.1 19.8 12C19.8 13.5 18.9 14.3 17.5 15.1C16.5 15.7 16 16.3 16 17.6V18.2" stroke="#9C5800" stroke-width="2.7" stroke-linecap="round"/>
      <circle cx="16" cy="22.4" r="1.7" fill="#9C5800"/>
    </svg>`;
  }

  function sesCal(klip) {
    if (!klip || !global.CocukSes) return;
    global.CocukSes.halpKonus(klip);
  }

  function rehberKilitGuncelle() {
    if (!katmanEl || katmanEl.classList.contains('gizli')) return;
    const sesAcik = !!(global.CocukSes && global.CocukSes.acikMi());
    const konusuyor = !!(global.CocukSes && typeof global.CocukSes.konusuyorMu === 'function' && global.CocukSes.konusuyorMu());
    const kilitli = sesAcik && konusuyor;

    const baslaBtn = katmanEl.querySelector('#btn-rehber-basla');
    const dinleBtn = katmanEl.querySelector('#btn-rehber-dinle');
    const durumEl = katmanEl.querySelector('#halp-rehber-durum');

    if (baslaBtn) {
      baslaBtn.disabled = kilitli;
      baslaBtn.classList.toggle('ses-kilitli', kilitli);
      const sp = baslaBtn.querySelector('span');
      if (sp) sp.textContent = kilitli ? '🎧 Halp anlatıyor...' : '▶ Anladım, Başlayalım!';
    }
    if (dinleBtn) {
      dinleBtn.disabled = kilitli;
      dinleBtn.classList.toggle('ses-kilitli', kilitli);
    }
    if (durumEl) {
      durumEl.classList.toggle('gizli', !kilitli);
    }
  }

  function modalOlustur() {
    if (katmanEl) return katmanEl;
    const div = document.createElement('div');
    div.id = 'halp-rehber-katman';
    div.className = 'rehber-katman gizli';
    div.setAttribute('role', 'dialog');
    div.setAttribute('aria-modal', 'true');
    div.setAttribute('aria-labelledby', 'halp-rehber-baslik');

    div.innerHTML = `
      <div class="rehber-kart">
        <div class="rehber-ust">
          <div id="halp-rehber-maskot" class="rehber-maskot" aria-hidden="true"></div>
          <div class="rehber-baslik-sarici">
            <span id="halp-rehber-alt" class="rehber-alt">Halp sana kısaca anlatıyor:</span>
            <h2 id="halp-rehber-baslik" class="rehber-baslik">Nasıl Oynanır?</h2>
          </div>
        </div>
        <ol id="halp-rehber-adimlar" class="rehber-adimlar"></ol>
        <div id="halp-rehber-durum" class="halp-dinle-durum gizli" aria-live="polite">
          <span class="halp-dinle-ikon" aria-hidden="true">🎧</span>
          <span>Halp anlatıyor... Bitince oyuna başlayabilirsin!</span>
        </div>
        <div class="rehber-butonlar">
          <button type="button" id="btn-rehber-dinle" class="ikon-btn rehber-dinle-btn" aria-label="Halp'in anlatımını tekrar dinle">
            <span>🔊 Tekrar Dinle</span>
          </button>
          <button type="button" id="btn-rehber-basla" class="ikon-btn renkli-turkuaz rehber-basla-btn">
            <span>▶ Anladım, Başlayalım!</span>
          </button>
        </div>
      </div>
    `;

    div.addEventListener('click', (e) => {
      if (e.target === div) {
        const kilitli = !!(global.CocukSes && global.CocukSes.acikMi() && typeof global.CocukSes.konusuyorMu === 'function' && global.CocukSes.konusuyorMu());
        if (!kilitli) kapat();
      }
    });

    document.body.appendChild(div);

    div.querySelector('#btn-rehber-dinle').addEventListener('click', () => {
      const veri = REHBERLER[aktifOyunId];
      if (veri) {
        sesCal(veri.klip);
        rehberKilitGuncelle();
      }
    });

    div.querySelector('#btn-rehber-basla').addEventListener('click', () => {
      if (div.querySelector('#btn-rehber-basla').disabled) return;
      if (global.CocukSes) global.CocukSes.tikla();
      kapat();
    });

    if (global.CocukSes && typeof global.CocukSes.konusmaDinle === 'function') {
      global.CocukSes.konusmaDinle(rehberKilitGuncelle);
    }

    katmanEl = div;
    return katmanEl;
  }

  function ac(oyunId, sesliOynat) {
    const id = oyunId || aktifOyunId || oyunIdTespitEt();
    const veri = id ? REHBERLER[id] : null;
    if (!veri) return;

    aktifOyunId = id;
    const modal = modalOlustur();

    const maskotEl = modal.querySelector('#halp-rehber-maskot');
    if (maskotEl && global.CocukHalp) {
      maskotEl.innerHTML = global.CocukHalp.tamSvg('mutlu');
    }

    modal.querySelector('#halp-rehber-alt').textContent = veri.alt || 'Halp sana kısaca anlatıyor:';
    modal.querySelector('#halp-rehber-baslik').textContent = veri.baslik;

    const kart = modal.querySelector('.rehber-kart');
    if (kart && veri.temaRenk) {
      kart.style.setProperty('--rehber-renk', veri.temaRenk);
    }

    const liste = modal.querySelector('#halp-rehber-adimlar');
    liste.innerHTML = '';
    veri.adimlar.forEach((adim, idx) => {
      const li = document.createElement('li');
      li.className = 'rehber-adim';
      li.innerHTML = `
        <span class="rehber-adim-no" aria-hidden="true">${idx + 1}</span>
        <span class="rehber-adim-ikon" aria-hidden="true">${adim.ikon}</span>
        <div class="rehber-adim-yazi">
          <strong>${adim.baslik}</strong>
          <p>${adim.metin}</p>
        </div>
      `;
      liste.appendChild(li);
    });

    modal.classList.remove('gizli');

    if (sesliOynat !== false) {
      sesCal(veri.klip);
    }
    rehberKilitGuncelle();
  }

  function acikMi() {
    return Boolean(katmanEl && !katmanEl.classList.contains('gizli'));
  }

  function kapat() {
    const acikti = acikMi();
    if (otomatikTimer) {
      clearTimeout(otomatikTimer);
      otomatikTimer = null;
    }
    if (katmanEl) {
      katmanEl.classList.add('gizli');
    }
    if (global.CocukSes) {
      global.CocukSes.sustur();
    }
    if (acikti) {
      try {
        document.dispatchEvent(new CustomEvent('halp:rehber-kapandi', { detail: { oyunId: aktifOyunId } }));
      } catch (_) {}
    }
  }

  function butonlariYerlestir() {
    // 1. Harita veya kurulum ekranındaki kurulum kartına "Nasıl Oynanır?" butonu ekle
    const kurulumKart = document.querySelector('#ekran-harita .kurulum-kart, #ekran-kurulum .kurulum-kart');
    if (kurulumKart && !document.getElementById('btn-rehber-harita')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'btn-rehber-harita';
      btn.className = 'ikon-btn rehber-harita-btn';
      btn.setAttribute('aria-label', 'Nasıl oynanır? Halp anlatsın');
      btn.innerHTML = `${rehberSoruIkonSvg()}<span>Nasıl Oynanır? (Halp Anlatsın)</span>`;
      btn.addEventListener('click', () => {
        ac(aktifOyunId, true);
      });
      kurulumKart.appendChild(btn);
    }

    // 2. Oyun ekranındaki Halp balonunun sağ köşesine "?" butonu ekle
    const balon = document.getElementById('geri-bildirim-balon');
    if (balon && !document.getElementById('btn-rehber-oyun')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'btn-rehber-oyun';
      btn.className = 'ikon-btn kare rehber-balon-btn';
      btn.setAttribute('aria-label', 'Nasıl oynanır? Halp tekrar anlatsın');
      btn.innerHTML = rehberSoruIkonSvg();
      btn.addEventListener('click', () => {
        ac(aktifOyunId, true);
      });
      balon.appendChild(btn);
    }
  }

  function oyunGirisiniIzle() {
    const ekranOyun = document.getElementById('ekran-oyun') || document.getElementById('ekran-arena');
    if (!ekranOyun) return;

    function kontrolEt() {
      if (ekranOyun.classList.contains('gizli')) {
        if (otomatikTimer) {
          clearTimeout(otomatikTimer);
          otomatikTimer = null;
        }
        return;
      }
      if (otomatikGosterildi) return;
      otomatikGosterildi = true;
      // Oyun açılışındaki genel "basla" klibini ezip doğrudan Halp'in anlatımını oynat
      otomatikTimer = setTimeout(() => {
        otomatikTimer = null;
        if (ekranOyun.classList.contains('gizli')) return;
        ac(aktifOyunId, true);
      }, 120);
    }

    const observer = new MutationObserver(kontrolEt);
    observer.observe(ekranOyun, { attributes: true, attributeFilter: ['class'] });
    kontrolEt();
  }

  function baslat(ozelOyunId) {
    aktifOyunId = ozelOyunId || oyunIdTespitEt();
    if (!aktifOyunId || !REHBERLER[aktifOyunId]) return;
    butonlariYerlestir();
    oyunGirisiniIzle();
  }

  const CocukRehber = {
    baslat,
    ac,
    kapat,
    acikMi,
    ekle(oyunId, tanim) {
      if (oyunId && tanim) {
        REHBERLER[oyunId] = tanim;
      }
    },
    bilgi(oyunId) {
      return REHBERLER[oyunId || aktifOyunId] || null;
    }
  };

  global.CocukRehber = CocukRehber;

  document.addEventListener('DOMContentLoaded', () => {
    baslat();
  });
})(window);
