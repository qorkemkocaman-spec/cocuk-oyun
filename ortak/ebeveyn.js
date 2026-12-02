/* ==========================================================================
   Halp — Anne-Baba / Ebeveyn Köşesi & Süre Hatırlatıcısı (ortak/ebeveyn.js)
   Basit matematik kilidi, 5 eğitim alanı gelişim raporu ve göz dinlendirme molası!
   ========================================================================== */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'cocuk_oyun_ebeveyn_v1';
  let stilEklendi = false;
  let modalEl = null;
  let molaEl = null;
  let aktifSoru = null;

  const ALANLAR = [
    { id: 'mantik', ikon: '🧮', ad: 'Mantık & Matematik', renk: '#3B82F6', anahtarlar: ['cocuk_oyun_matematik_saga_v1', 'cocuk_oyun_sudoku_saga_v1', 'cocuk_oyun_saat_saga_v1', 'cocuk_oyun_kodlama_saga_v1'], hedef: 240 },
    { id: 'dil', ikon: '📖', ad: 'Dil & Okuma', renk: '#8B5CF6', anahtarlar: ['cocuk_oyun_okuma_ilerleme_v1', 'cocuk_oyun_ingilizce_ilerleme_v1', 'cocuk_oyun_hafiza_saga_v1'], hedef: 240 },
    { id: 'sanat', ikon: '🎨', ad: 'Sanat & Müzik', renk: '#EC4899', anahtarlar: ['cocuk_oyun_boyama_v1', 'cocuk_oyun_muzik_saga_v1', 'cocuk_oyun_atolye_saga_v1', 'cocuk_oyun_yapboz_ilerleme_v1'], hedef: 228 },
    { id: 'kesif', ikon: '🌍', ad: 'Doğa, Uzay & Keşif', renk: '#10B981', anahtarlar: ['cocuk_oyun_doga_saga_v1', 'cocuk_oyun_uzay_ilerleme_v1', 'cocuk_oyun_dinozor_ilerleme_v1', 'cocuk_oyun_harita_ilerleme_v1', 'cocuk_oyun_trafik_ilerleme_v1'], hedef: 300 },
    { id: 'refleks', ikon: '🏃', ad: 'Macera & Aile Yarışı', renk: '#F59E0B', anahtarlar: ['cocuk_oyun_macera_ilerleme_v1', 'cocuk_oyun_ikikisilik_v1'], hedef: 80 }
  ];

  function bugunTarih() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function okuVeri() {
    const bugun = bugunTarih();
    try {
      const ham = localStorage.getItem(STORAGE_KEY);
      if (ham) {
        const p = JSON.parse(ham);
        if (p && typeof p === 'object') {
          const ayniGun = p.tarih === bugun;
          return {
            limitDk: [0, 15, 20, 30, 45].includes(Number(p.limitDk)) ? Number(p.limitDk) : 0,
            tarih: bugun,
            dakika: ayniGun ? Math.max(0, Math.floor(Number(p.dakika) || 0)) : 0,
            ekDk: ayniGun ? Math.max(0, Math.floor(Number(p.ekDk) || 0)) : 0
          };
        }
      }
    } catch (_) {}
    return { limitDk: 0, tarih: bugun, dakika: 0, ekDk: 0 };
  }

  function yazVeri(v) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(v)); } catch (_) {}
  }

  function anahtarBolumSay(k) {
    try {
      const raw = localStorage.getItem(k);
      if (!raw) return 0;
      const p = JSON.parse(raw);
      if (Array.isArray(p)) return p.length;
      if (p && p.bolumler) return Object.values(p.bolumler).filter((b) => b && Number(b.yildiz) > 0).length;
      if (p && p.yildizlar) return Object.values(p.yildizlar).filter((v) => Number(v) > 0).length;
      if (p && Number.isFinite(p.macSayisi)) return Math.max(0, Math.floor(p.macSayisi));
    } catch (_) {}
    return 0;
  }

  function raporHesapla() {
    const alanVeri = ALANLAR.map((a) => {
      const tamam = a.anahtarlar.reduce((s, k) => s + anahtarBolumSay(k), 0);
      const yuzde = Math.min(100, Math.round((tamam / a.hedef) * 100));
      return { ...a, tamam, yuzde };
    });
    const toplamBolum = alanVeri.reduce((s, a) => s + a.tamam, 0);
    const toplamYildiz = global.CocukYildiz ? global.CocukYildiz.toplam() : 0;
    const enGuclu = alanVeri.slice().sort((a, b) => b.tamam - a.tamam)[0];
    const onerilen = alanVeri.slice().sort((a, b) => a.tamam - b.tamam)[0];
    return { alanVeri, toplamBolum, toplamYildiz, enGuclu, onerilen };
  }

  function soruUret() {
    const a = 6 + Math.floor(Math.random() * 8);
    const b = 4 + Math.floor(Math.random() * 7);
    return { metin: `${a} + ${b} = ?`, cevap: a + b };
  }

  function stilleriEkle() {
    if (stilEklendi) return;
    stilEklendi = true;
    const style = document.createElement('style');
    style.id = 'halp-ebeveyn-stilleri';
    style.textContent = `
      .ebeveyn-katman {
        position: fixed; inset: 0; background: rgba(15, 23, 42, 0.72);
        backdrop-filter: blur(5px); display: flex; align-items: center;
        justify-content: center; padding: 12px; z-index: 88;
      }
      .ebeveyn-katman.gizli { display: none; }
      .ebeveyn-kart {
        width: 100%; max-width: 560px; max-height: 92dvh; overflow-y: auto;
        background: #FFFDF7; border: 3px solid #3B82F6; border-radius: 28px;
        box-shadow: 0 18px 42px rgba(15, 23, 42, 0.36); padding: 18px 16px;
        display: flex; flex-direction: column; gap: 12px;
      }
      .ebeveyn-kart > * { flex-shrink: 0; }
      .ebeveyn-ust { display: flex; align-items: center; gap: 10px; }
      .ebeveyn-ust-yazi { flex: 1; min-width: 0; }
      .ebeveyn-ust h2 { margin: 0; font-size: 1.18rem; font-weight: 900; color: #1E293B; }
      .ebeveyn-ust p { margin: 2px 0 0; font-size: 0.82rem; font-weight: 700; color: #64748B; }
      .ebeveyn-kilit-kutu {
        background: #EEF2FF; border: 2px solid #C7D2FE; border-radius: 20px;
        padding: 16px; text-align: center; display: flex; flex-direction: column; gap: 10px;
      }
      .ebeveyn-soru { font-size: 1.65rem; font-weight: 900; color: #1E3A8A; }
      .ebeveyn-girdi-satir { display: flex; gap: 8px; justify-content: center; }
      .ebeveyn-input {
        width: 120px; min-height: 48px; border-radius: 14px; border: 2.5px solid #93C5FD;
        text-align: center; font-size: 1.25rem; font-weight: 900; color: #1E293B;
      }
      .ebeveyn-onay-btn {
        min-height: 48px; padding: 0 18px; border-radius: 14px; border: 2.5px solid #1D4ED8;
        background: #2563EB; color: #FFFFFF; font: inherit; font-weight: 900; cursor: pointer;
      }
      .ebeveyn-hata { color: #DC2626; font-size: 0.84rem; font-weight: 800; min-height: 18px; }
      .ebeveyn-ozet-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
      .ebeveyn-ozet-kutu {
        background: #FFFFFF; border: 2px solid #E2E8F0; border-radius: 16px;
        padding: 10px 8px; text-align: center;
      }
      .ebeveyn-ozet-kutu strong { display: block; font-size: 1.15rem; font-weight: 900; color: #1E293B; }
      .ebeveyn-ozet-kutu span { font-size: 0.74rem; font-weight: 800; color: #64748B; }
      .ebeveyn-alan-liste { display: flex; flex-direction: column; gap: 8px; }
      .ebeveyn-alan-satir { display: flex; flex-direction: column; gap: 4px; }
      .ebeveyn-alan-ust { display: flex; justify-content: space-between; font-size: 0.84rem; font-weight: 900; color: #334155; }
      .ebeveyn-bar { height: 10px; border-radius: 999px; background: #E2E8F0; overflow: hidden; }
      .ebeveyn-dolgu { height: 100%; border-radius: 999px; transition: width 0.3s ease; }
      .ebeveyn-oneri {
        background: #ECFDF5; border: 2px solid #A7F3D0; border-radius: 16px;
        padding: 10px 12px; font-size: 0.84rem; font-weight: 800; color: #065F46;
      }
      .ebeveyn-sure-kutu {
        background: #FFFBEB; border: 2px solid #FDE68A; border-radius: 18px;
        padding: 12px; display: flex; flex-direction: column; gap: 8px;
      }
      .ebeveyn-sure-sec { display: flex; flex-wrap: wrap; gap: 6px; }
      .ebeveyn-sure-btn {
        min-height: 40px; padding: 4px 12px; border-radius: 999px; border: 2px solid #E2E8F0;
        background: #FFFFFF; color: #334155; font: inherit; font-size: 0.82rem; font-weight: 900; cursor: pointer;
      }
      .ebeveyn-sure-btn.aktif { background: #F59E0B; border-color: #B45309; color: #FFFFFF; }
      .mola-kart {
        width: 100%; max-width: 440px; background: #FFFDF7; border: 3px solid #6366F1;
        border-radius: 30px; padding: 22px 18px; text-align: center;
        display: flex; flex-direction: column; align-items: center; gap: 12px;
      }
      .mola-halp { width: 92px; height: 92px; }
      .mola-halp svg { width: 100%; height: 100%; }
      .mola-kart h2 { margin: 0; font-size: 1.35rem; font-weight: 900; color: #1E293B; }
      .mola-kart p { margin: 0; font-size: 0.94rem; font-weight: 700; color: #475569; line-height: 1.4; }
    `;
    document.head.appendChild(style);
  }

  function modalOlustur() {
    if (modalEl) return modalEl;
    stilleriEkle();
    const div = document.createElement('div');
    div.id = 'halp-ebeveyn-katman';
    div.className = 'ebeveyn-katman gizli';
    div.setAttribute('role', 'dialog');
    div.setAttribute('aria-modal', 'true');
    div.setAttribute('aria-labelledby', 'ebeveyn-baslik');
    div.addEventListener('click', (e) => { if (e.target === div) kapat(); });
    document.body.appendChild(div);
    modalEl = div;
    return modalEl;
  }

  function kilitEkraniCiz(onAcildi) {
    const el = modalOlustur();
    aktifSoru = soruUret();
    el.innerHTML = `
      <div class="ebeveyn-kart">
        <div class="ebeveyn-ust">
          <div class="ebeveyn-ust-yazi">
            <h2 id="ebeveyn-baslik">🔒 Ebeveyn Köşesi</h2>
            <p>Anne-Baba doğrulaması için işlemi çözün.</p>
          </div>
          <button type="button" id="btn-ebeveyn-x" class="ikon-btn kare" aria-label="Kapat">✕</button>
        </div>
        <div class="ebeveyn-kilit-kutu">
          <div class="ebeveyn-soru">${aktifSoru.metin}</div>
          <form id="ebeveyn-kilit-form" class="ebeveyn-girdi-satir">
            <input type="number" id="ebeveyn-cevap-input" class="ebeveyn-input" inputmode="numeric" required aria-label="İşlem sonucu">
            <button type="submit" class="ebeveyn-onay-btn">Giriş</button>
          </form>
          <div id="ebeveyn-hata" class="ebeveyn-hata" role="alert"></div>
        </div>
      </div>
    `;
    el.querySelector('#btn-ebeveyn-x').addEventListener('click', kapat);
    el.querySelector('#ebeveyn-kilit-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const val = Number(el.querySelector('#ebeveyn-cevap-input').value);
      if (val === aktifSoru.cevap) {
        if (global.CocukSes) global.CocukSes.tikla();
        onAcildi();
      } else {
        el.querySelector('#ebeveyn-hata').textContent = 'Cevap doğru değil, tekrar deneyin.';
        aktifSoru = soruUret();
        el.querySelector('.ebeveyn-soru').textContent = aktifSoru.metin;
        el.querySelector('#ebeveyn-cevap-input').value = '';
      }
    });
  }

  function raporEkraniCiz() {
    const el = modalOlustur();
    const r = raporHesapla();
    const v = okuVeri();
    const limitSecenekler = [
      { dk: 0, ad: 'Kapalı' },
      { dk: 15, ad: '15 dk' },
      { dk: 20, ad: '20 dk' },
      { dk: 30, ad: '30 dk' },
      { dk: 45, ad: '45 dk' }
    ];

    const alanlarHtml = r.alanVeri.map((a) => `
      <div class="ebeveyn-alan-satir">
        <div class="ebeveyn-alan-ust">
          <span>${a.ikon} ${a.ad}</span>
          <span>${a.tamam} etkinlik (%${a.yuzde})</span>
        </div>
        <div class="ebeveyn-bar">
          <div class="ebeveyn-dolgu" style="width:${Math.max(3, a.yuzde)}%;background:${a.renk};"></div>
        </div>
      </div>
    `).join('');

    const oneriMetin = r.toplamBolum > 0
      ? `🌟 En güçlü alan: <strong>${r.enGuclu.ad}</strong> (${r.enGuclu.tamam} etkinlik). Bugün denge için <strong>${r.onerilen.ad}</strong> oyunlarını deneyebilirsiniz!`
      : '🌟 İlk oyunlar oynandıkça 5 eğitim alanındaki gelişim grafiği burada canlı olarak dolacaktır.';

    el.innerHTML = `
      <div class="ebeveyn-kart">
        <div class="ebeveyn-ust">
          <div class="ebeveyn-ust-yazi">
            <h2 id="ebeveyn-baslik">👨‍👩‍👧 Anne-Baba Gelişim Raporu</h2>
            <p>Reklamsız, güvenli öğrenme özeti ve süre kontrolü</p>
          </div>
          <button type="button" id="btn-ebeveyn-x" class="ikon-btn kare" aria-label="Kapat">✕</button>
        </div>

        <div class="ebeveyn-ozet-grid">
          <div class="ebeveyn-ozet-kutu"><strong>★ ${r.toplamYildiz}</strong><span>Toplam Yıldız</span></div>
          <div class="ebeveyn-ozet-kutu"><strong>${r.toplamBolum}</strong><span>Tamamlanan</span></div>
          <div class="ebeveyn-ozet-kutu"><strong>${v.dakika} dk</strong><span>Bugünkü Süre</span></div>
        </div>

        <div class="ebeveyn-alan-liste">${alanlarHtml}</div>
        <div class="ebeveyn-oneri">${oneriMetin}</div>

        <div class="ebeveyn-sure-kutu">
          <strong style="font-size:0.9rem;color:#92400E;">⏱️ Günlük Göz Dinlendirme Hatırlatıcısı</strong>
          <span style="font-size:0.78rem;font-weight:700;color:#78350F;">Seçilen süre dolunca Halp nazikçe mola önerir:</span>
          <div class="ebeveyn-sure-sec">
            ${limitSecenekler.map((s) => `<button type="button" class="ebeveyn-sure-btn${v.limitDk === s.dk ? ' aktif' : ''}" data-limit-dk="${s.dk}">${s.ad}</button>`).join('')}
          </div>
        </div>
      </div>
    `;

    el.querySelector('#btn-ebeveyn-x').addEventListener('click', kapat);
    el.querySelectorAll('[data-limit-dk]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const guncel = okuVeri();
        guncel.limitDk = Number(btn.dataset.limitDk) || 0;
        guncel.ekDk = 0;
        yazVeri(guncel);
        if (global.CocukSes) global.CocukSes.tikla();
        raporEkraniCiz();
      });
    });
  }

  function molaGoster() {
    stilleriEkle();
    if (!molaEl) {
      const div = document.createElement('div');
      div.id = 'halp-mola-katman';
      div.className = 'ebeveyn-katman gizli';
      div.setAttribute('role', 'dialog');
      div.setAttribute('aria-modal', 'true');
      document.body.appendChild(div);
      molaEl = div;
    }
    const halpHtml = global.CocukHalp ? global.CocukHalp.tamSvg('mutlu') : '🌙';
    molaEl.innerHTML = `
      <div class="mola-kart">
        <div class="mola-halp" aria-hidden="true">${halpHtml}</div>
        <h2>🌙 Gözlerimizi Biraz Dinlendirelim mi?</h2>
        <p>Bugün harika oynadın ve çok şey öğrendin! Şimdi biraz su içip gözlerimizi dinlendirme zamanı.</p>
        <button type="button" id="btn-mola-uzat" class="ebeveyn-sure-btn" style="min-height:46px;">🔒 Ebeveyn: +10 Dakika Uzat</button>
      </div>
    `;
    molaEl.querySelector('#btn-mola-uzat').addEventListener('click', () => {
      molaEl.classList.add('gizli');
      modalOlustur().classList.remove('gizli');
      kilitEkraniCiz(() => {
        const g = okuVeri();
        g.ekDk = (g.ekDk || 0) + 10;
        yazVeri(g);
        kapat();
      });
    });
    molaEl.classList.remove('gizli');
  }

  function sureKontrol() {
    const v = okuVeri();
    if (v.limitDk > 0 && v.dakika >= v.limitDk + (v.ekDk || 0)) {
      molaGoster();
      return true;
    }
    return false;
  }

  function ac() {
    const el = modalOlustur();
    kilitEkraniCiz(raporEkraniCiz);
    el.classList.remove('gizli');
  }

  function kapat() {
    if (modalEl) modalEl.classList.add('gizli');
  }

  function bagla() {
    document.querySelectorAll('[data-ebeveyn-btn]').forEach((btn) => {
      if (btn.dataset.ebeveynBagli) return;
      btn.dataset.ebeveynBagli = '1';
      btn.addEventListener('click', () => {
        if (global.CocukSes) global.CocukSes.tikla();
        ac();
      });
    });

    // Her 60 saniyede aktif oyun süresini 1 dk artır ve süre limitini kontrol et
    sureKontrol();
    setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      const v = okuVeri();
      v.dakika += 1;
      yazVeri(v);
      sureKontrol();
    }, 60000);
  }

  global.CocukEbeveyn = {
    ac,
    kapat,
    ayarOku: okuVeri,
    raporHesapla,
    sureKontrol,
    bagla
  };

  document.addEventListener('DOMContentLoaded', bagla);
})(window);
