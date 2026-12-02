/* ==========================================================================
   Halp — Üyelik (Kullanıcı Adı + Şifre), Misafir Girişi, Sıralama Tablosu,
   Kayıt Kodu Aktarımı & İsteğe Bağlı Bulut Senkronizasyonu (ortak/hesap.js)
   ========================================================================== */
(function (global) {
  'use strict';

  const HESAPLAR_KEY = 'cocuk_oyun_hesaplar_v1';
  const AKTIF_KEY = 'cocuk_oyun_aktif_hesap_v1';
  const MISAFIR_YEDEK_KEY = 'cocuk_oyun_misafir_yedek_v1';

  /* Yerleşik Tam Yetkili Test Hesabı (HalpAdmin — yalnızca tuzlu SHA-256 özeti saklanır) */
  const ADMIN_NORM = 'halpadmin';
  const ADMIN_AD = 'HalpAdmin';
  const ADMIN_HASH = '48c0cbc2f57df0cf73251578dbbe1b877e30fba161c08edaabd90f9bfb42b4a7';

  /* Hesap bazlı izole edilen tüm ilerleme anahtarları */
  const ILERLEME_ANAHTARLARI = [
    'cocuk_oyun_yildiz_v1',
    'cocuk_oyun_haftalik_v1',
    'cocuk_oyun_oyuncu_isim_v1',
    'cocuk_oyun_halp_ekipman_v2',
    'cocuk_oyun_halp_kostum_v1',
    'cocuk_oyun_mitoloji_kartlar_v1',
    'cocuk_oyun_halp_bilgi_v1',
    'cocuk_oyun_gunluk_gorev_v1',
    'cocuk_oyun_takvim_v1',
    'cocuk_oyun_yoldas_v1',
    'cocuk_oyun_basarim_v1',
    'cocuk_oyun_ebeveyn_v1',
    'cocuk_oyun_sudoku_saga_v1',
    'cocuk_oyun_hafiza_saga_v1',
    'cocuk_oyun_matematik_saga_v1',
    'cocuk_oyun_okuma_ilerleme_v1',
    'cocuk_oyun_kodlama_saga_v1',
    'cocuk_oyun_atolye_saga_v1',
    'cocuk_oyun_saat_saga_v1',
    'cocuk_oyun_muzik_saga_v1',
    'cocuk_oyun_doga_saga_v1',
    'cocuk_oyun_macera_ilerleme_v1',
    'cocuk_oyun_boyama_v1',
    'cocuk_oyun_yapboz_ilerleme_v1',
    'cocuk_oyun_uzay_ilerleme_v1',
    'cocuk_oyun_ingilizce_ilerleme_v1',
    'cocuk_oyun_dinozor_ilerleme_v1',
    'cocuk_oyun_harita_ilerleme_v1',
    'cocuk_oyun_trafik_ilerleme_v1',
    'cocuk_oyun_ikikisilik_v1'
  ];

  const SAGA_60_ANAHTARLAR = [
    'cocuk_oyun_sudoku_saga_v1',
    'cocuk_oyun_hafiza_saga_v1',
    'cocuk_oyun_matematik_saga_v1',
    'cocuk_oyun_kodlama_saga_v1',
    'cocuk_oyun_atolye_saga_v1',
    'cocuk_oyun_saat_saga_v1',
    'cocuk_oyun_muzik_saga_v1',
    'cocuk_oyun_doga_saga_v1',
    'cocuk_oyun_macera_ilerleme_v1',
    'cocuk_oyun_yapboz_ilerleme_v1',
    'cocuk_oyun_uzay_ilerleme_v1',
    'cocuk_oyun_ingilizce_ilerleme_v1',
    'cocuk_oyun_dinozor_ilerleme_v1',
    'cocuk_oyun_harita_ilerleme_v1',
    'cocuk_oyun_trafik_ilerleme_v1'
  ];

  const TUM_KART_IDLER = [
    'asena', 'tulpar', 'umay', 'tepegoz', 'anka', 'sahmeran', 'keloglan', 'ayata',
    'gunana', 'alageyik', 'merkut', 'bayterek', 'trex', 'triceratops', 'stegosaurus',
    'brontosaurus', 'mavi_balina', 'cita', 'penguen', 'panda', 'kar_leopari', 'deniz_ati',
    'kral_kelebek', 'sekoya', 'gunes', 'saturn', 'jupiter', 'mars', 'samanyolu',
    'kuyruklu_yildiz', 'kara_delik', 'uzay_istasyonu', 'ay_yuruyusu', 'teleskop',
    'pusula', 'gokkusagi'
  ];

  const TUM_EKIPMAN_IDLER = [
    'baslik_klasik', 'baslik_kasif', 'baslik_millitakim', 'baslik_korsan', 'baslik_astronot',
    'baslik_buyucu', 'baslik_sovalye', 'baslik_savasci', 'baslik_kahraman', 'baslik_ejder',
    'ust_klasik', 'ust_kasif', 'ust_millitakim', 'ust_korsan', 'ust_uzay',
    'ust_buyucu', 'ust_sovalye', 'ust_savasci', 'ust_kahraman', 'ust_ejder',
    'pantolon_klasik', 'pantolon_kasif', 'pantolon_millitakim', 'pantolon_korsan', 'pantolon_uzay',
    'pantolon_buyucu', 'pantolon_sovalye', 'pantolon_savasci', 'pantolon_kahraman', 'pantolon_ejder',
    'kolluk_klasik', 'kolluk_kasif', 'kolluk_millitakim', 'kolluk_korsan', 'kolluk_uzay',
    'kolluk_buyucu', 'kolluk_sovalye', 'kolluk_savasci', 'kolluk_kahraman', 'kolluk_ejder',
    'ayakkabi_klasik', 'ayakkabi_kasif', 'ayakkabi_millitakim', 'ayakkabi_korsan', 'ayakkabi_uzay',
    'ayakkabi_buyucu', 'ayakkabi_sovalye', 'ayakkabi_savasci', 'ayakkabi_kahraman', 'ayakkabi_ejder',
    'aksesuar_klasik', 'aksesuar_buyutec', 'aksesuar_millitakim', 'aksesuar_korsan', 'aksesuar_fener',
    'aksesuar_buyucu', 'aksesuar_sovalye', 'aksesuar_savasci', 'aksesuar_ruzgargulu', 'aksesuar_asa'
  ];

  const TUM_BOYAMA_IDLER = [
    'sato', 'tekboynuz', 'korsan', 'denizalti', 'lunapark', 'kamp', 'yanardag', 'ekspres',
    'aslan', 'kelebek', 'roket', 'ev', 'araba', 'dinozor', 'gemi', 'cicek', 'tren',
    'balina', 'pasta', 'halp', 'sayili_kelebek', 'sayili_uzay', 'sayili_baykus',
    'sayili_kaplumbaga', 'sayili_sato', 'sayili_dino', 'itfaiye', 'fil', 'denizkizi',
    'helikopter', 'sayili_tren', 'sayili_aslan', 'sayili_gemi', 'sayili_cicek',
    'sayili_panda', 'sayili_balon', 'piksel_kalp', 'piksel_yildiz', 'piksel_elma',
    'piksel_roket', 'piksel_kelebek', 'piksel_kedi', 'islem_kelebek', 'islem_uzay',
    'islem_sato', 'islem_dino', 'islem_baykus', 'islem_kaplumbaga'
  ];

  const RUTBELER = [
    { yildiz: 0, ikon: '🌱', ad: 'Minik Kaşif' },
    { yildiz: 15, ikon: '⭐', ad: 'Yıldız Toplayıcı' },
    { yildiz: 40, ikon: '🧭', ad: 'Meraklı Gezgin' },
    { yildiz: 80, ikon: '🎨', ad: 'Sanat Ustası' },
    { yildiz: 140, ikon: '🦕', ad: 'Doğa Bilgini' },
    { yildiz: 220, ikon: '🚀', ad: 'Uzay Yolcusu' },
    { yildiz: 340, ikon: '🦉', ad: 'Bilge Baykuş' },
    { yildiz: 500, ikon: '🛡️', ad: 'Altın Kahraman' },
    { yildiz: 700, ikon: '👑', ad: 'Süper Şampiyon' },
    { yildiz: 1000, ikon: '🌟', ad: 'Efsane Halp Ustası' }
  ];

  let stilEklendi = false;
  let hesapModalEl = null;
  let siralamaModalEl = null;
  let aktifSekme = 'giris';
  let bulutKayitTimer = null;
  let bulutUygulaniyor = false;
  let bulutKirli = false;
  let sonBulutImza = '';

  /* ========================================================================
     Saf JavaScript SHA-256 (HTTP & HTTPS uyumlu, sıfır dış bağımlılık)
     ======================================================================== */
  function sha256Hex(metin) {
    const bytes = new TextEncoder().encode(String(metin));
    const K = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
    ];
    let H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    const bitLen = bytes.length * 8;
    const padLen = ((bytes.length + 9 + 63) >> 6) << 6;
    const buf = new Uint8Array(padLen);
    buf.set(bytes);
    buf[bytes.length] = 0x80;
    const view = new DataView(buf.buffer);
    view.setUint32(padLen - 8, Math.floor(bitLen / 0x100000000), false);
    view.setUint32(padLen - 4, bitLen >>> 0, false);

    const W = new Uint32Array(64);
    for (let off = 0; off < padLen; off += 64) {
      for (let i = 0; i < 16; i++) W[i] = view.getUint32(off + i * 4, false);
      for (let i = 16; i < 64; i++) {
        const s0 = ((W[i - 15] >>> 7) | (W[i - 15] << 25)) ^ ((W[i - 15] >>> 18) | (W[i - 15] << 14)) ^ (W[i - 15] >>> 3);
        const s1 = ((W[i - 2] >>> 17) | (W[i - 2] << 15)) ^ ((W[i - 2] >>> 19) | (W[i - 2] << 13)) ^ (W[i - 2] >>> 10);
        W[i] = (W[i - 16] + s0 + W[i - 7] + s1) >>> 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let i = 0; i < 64; i++) {
        const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
        const ch = (e & f) ^ (~e & g);
        const t1 = (h + S1 + ch + K[i] + W[i]) >>> 0;
        const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0;
        d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      H = [
        (H[0] + a) >>> 0, (H[1] + b) >>> 0, (H[2] + c) >>> 0, (H[3] + d) >>> 0,
        (H[4] + e) >>> 0, (H[5] + f) >>> 0, (H[6] + g) >>> 0, (H[7] + h) >>> 0
      ];
    }
    return H.map((x) => x.toString(16).padStart(8, '0')).join('');
  }

  function sifreOzetle(normAd, sifre) {
    return sha256Hex(`halp-v1:${normAd}:${sifre}`);
  }

  function kullaniciNormalize(ad) {
    return String(ad || '').trim().toLowerCase().replace(/\s+/g, '');
  }

  function guvenliYazi(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function rutbeBul(yildiz) {
    let r = RUTBELER[0];
    for (let i = 0; i < RUTBELER.length; i++) {
      if (yildiz >= RUTBELER[i].yildiz) r = RUTBELER[i];
    }
    return r;
  }

  /* ========================================================================
     Bulut (İsteğe Bağlı Supabase REST) Yardımcıları
     ======================================================================== */
  function bulutAyarGetir() {
    const a = global.HALP_BULUT_AYAR || {};
    const url = String(a.supabaseUrl || '').trim().replace(/\/+$/, '');
    const key = String(a.supabaseAnonKey || '').trim();
    return (url && key) ? { url, key } : null;
  }

  function bulutAktifMi() {
    return Boolean(bulutAyarGetir());
  }

  async function bulutRpc(fnAdi, govde, keepalive) {
    const ayar = bulutAyarGetir();
    if (!ayar) return null;
    try {
      const headers = {
        'Content-Type': 'application/json',
        apikey: ayar.key
      };
      if (ayar.key.startsWith('eyJ')) {
        headers.Authorization = `Bearer ${ayar.key}`;
      }
      const opts = {
        method: 'POST',
        headers,
        body: JSON.stringify(govde || {})
      };
      if (keepalive) opts.keepalive = true;
      const resp = await fetch(`${ayar.url}/rest/v1/rpc/${fnAdi}`, opts);
      if (!resp.ok) return null;
      return await resp.json();
    } catch (_) {
      return null;
    }
  }

  /* ========================================================================
     Tam Yetkili Admin (HalpAdmin) — %100 Açık Test Verisi Üreticisi
     ======================================================================== */
  function adminVerisiUret() {
    const veri = {};
    veri.cocuk_oyun_oyuncu_isim_v1 = ADMIN_AD;
    veri.cocuk_oyun_yildiz_v1 = JSON.stringify({
      toplam: 9999,
      harcanan: 0,
      oyunlar: {
        sudoku: 180, hafiza: 180, matematik: 180, okuma: 360, kodlama: 180,
        atolye: 180, saat: 180, muzik: 180, doga: 180, macera: 180,
        boyama: 144, yapboz: 180, uzay: 180, ingilizce: 180
      }
    });

    veri.cocuk_oyun_mitoloji_kartlar_v1 = JSON.stringify({
      aciklar: TUM_KART_IDLER.slice(),
      arkadas: 'tulpar'
    });

    const seviyeler = {};
    TUM_EKIPMAN_IDLER.forEach((id) => {
      if (!id.endsWith('_klasik')) seviyeler[id] = { plus: 7, isilti: 5, reb: 5 };
    }); // Yalnızca kostüm setleri ★5 Yıldız Işıltısı; normal kıyafetler sade (0 parlama)!
    veri.cocuk_oyun_halp_ekipman_v2 = JSON.stringify({
      aciklar: TUM_EKIPMAN_IDLER.slice(),
      giyilen: {
        baslik: 'baslik_ejder',
        ust: 'ust_ejder',
        pantolon: 'pantolon_ejder',
        kolluk: 'kolluk_ejder',
        ayakkabi: 'ayakkabi_ejder',
        aksesuar: 'aksesuar_asa'
      },
      seviyeler
    });

    const yildiz60 = {};
    for (let i = 1; i <= 60; i++) yildiz60[String(i)] = 3;
    SAGA_60_ANAHTARLAR.forEach((key) => {
      veri[key] = JSON.stringify({ enYuksekAcik: 60, yildizlar: yildiz60, enIyiSure: {} });
    });

    const okumaBolumler = {};
    for (let i = 1; i <= 120; i++) okumaBolumler[String(i)] = { yildiz: 3 };
    veri.cocuk_oyun_okuma_ilerleme_v1 = JSON.stringify({ v120: true, bolumler: okumaBolumler });

    veri.cocuk_oyun_boyama_v1 = JSON.stringify(TUM_BOYAMA_IDLER.slice());

    const d = new Date();
    const bugun = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const pztGun = (d.getDay() + 6) % 7;
    const pzt = new Date(d.getFullYear(), d.getMonth(), d.getDate() - pztGun);
    const buHafta = `${pzt.getFullYear()}-${String(pzt.getMonth() + 1).padStart(2, '0')}-${String(pzt.getDate()).padStart(2, '0')}`;

    veri.cocuk_oyun_gunluk_gorev_v1 = JSON.stringify({
      tarih: bugun,
      bolum: 1,
      yildiz: 3,
      bilgi: 1,
      alinan: {}
    });

    veri.cocuk_oyun_haftalik_v1 = JSON.stringify({
      hafta: buHafta,
      yildiz: 888
    });

    veri.cocuk_oyun_yoldas_v1 = JSON.stringify({
      aciklar: ['kedi', 'baykus', 'yunus', 'robot', 'yildiz', 'ejder'],
      aktif: 'ejder',
      seviyeler: { kedi: 5, baykus: 5, yunus: 5, robot: 5, yildiz: 5, ejder: 5 }
    });

    veri.cocuk_oyun_takvim_v1 = JSON.stringify({
      sonTarih: '',
      gun: 6,
      seri: 6,
      toplamAlinan: 6
    });

    return veri;
  }

  /* ========================================================================
     Yerel Depo & Anlık Görüntü (Snapshot) Yönetimi
     ======================================================================== */
  function hesaplariOku() {
    try {
      const raw = localStorage.getItem(HESAPLAR_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (p && typeof p === 'object') return p;
      }
    } catch (_) {}
    return {};
  }

  function hesaplariYaz(harita) {
    try { localStorage.setItem(HESAPLAR_KEY, JSON.stringify(harita)); } catch (_) {}
  }

  function aktifOturumOku() {
    try {
      const raw = localStorage.getItem(AKTIF_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (p && (p.mod === 'uye' || p.mod === 'misafir')) return p;
      }
    } catch (_) {}
    return null;
  }

  function aktifOturumYaz(oturum) {
    try { localStorage.setItem(AKTIF_KEY, JSON.stringify(oturum)); } catch (_) {}
  }

  function anlikVeriTopla() {
    const veri = {};
    ILERLEME_ANAHTARLARI.forEach((k) => {
      try {
        const v = localStorage.getItem(k);
        if (v !== null) veri[k] = v;
      } catch (_) {}
    });
    return veri;
  }

  function anlikVeriUygula(veri) {
    const kaynak = veri && typeof veri === 'object' ? veri : {};
    ILERLEME_ANAHTARLARI.forEach((k) => {
      try {
        if (typeof kaynak[k] === 'string') {
          localStorage.setItem(k, kaynak[k]);
        } else {
          localStorage.removeItem(k);
        }
      } catch (_) {}
    });
  }

  function ozetHesapla(veri) {
    const kaynak = veri || anlikVeriTopla();
    let yildiz = 0;
    let kartSayisi = 0;
    let maxReb = 0;
    let bolumSayisi = 0;

    try {
      const y = JSON.parse(kaynak.cocuk_oyun_yildiz_v1 || '{}');
      yildiz = Math.max(0, Number(y.toplam) || 0);
    } catch (_) {}

    try {
      const k = JSON.parse(kaynak.cocuk_oyun_mitoloji_kartlar_v1 || '{}');
      kartSayisi = Array.isArray(k.aciklar) ? k.aciklar.length : 0;
    } catch (_) {}

    try {
      const eq = JSON.parse(kaynak.cocuk_oyun_halp_ekipman_v2 || '{}');
      const sev = eq.seviyeler || {};
      Object.keys(sev).forEach((id) => {
        const s = sev[id];
        if (s && typeof s === 'object') {
          const v = Number.isFinite(s.isilti) ? s.isilti : (Number.isFinite(s.reb) ? s.reb : 0);
          maxReb = Math.max(maxReb, Math.min(5, Math.max(0, v)));
        }
      });
    } catch (_) {}

    SAGA_60_ANAHTARLAR.forEach((key) => {
      try {
        const p = JSON.parse(kaynak[key] || '{}');
        if (p && p.yildizlar && typeof p.yildizlar === 'object') {
          Object.values(p.yildizlar).forEach((v) => {
            if (Number(v) > 0) bolumSayisi += 1;
          });
        }
      } catch (_) {}
    });

    try {
      const ok = JSON.parse(kaynak.cocuk_oyun_okuma_ilerleme_v1 || '{}');
      if (ok && ok.bolumler) {
        Object.values(ok.bolumler).forEach((b) => {
          if (b && Number(b.yildiz) > 0) bolumSayisi += 1;
        });
      }
    } catch (_) {}

    try {
      const boy = JSON.parse(kaynak.cocuk_oyun_boyama_v1 || '[]');
      if (Array.isArray(boy)) bolumSayisi += boy.length;
    } catch (_) {}

    return { yildiz, kartSayisi, bolumSayisi, maxReb };
  }

  function mevcutIlerlemeyiKaydet(bulutaGonder, hemen) {
    if (bulutUygulaniyor) return null;
    const oturum = aktifOturumOku();
    const veri = anlikVeriTopla();
    const ozet = ozetHesapla(veri);

    if (!oturum || oturum.mod === 'misafir') {
      try { localStorage.setItem(MISAFIR_YEDEK_KEY, JSON.stringify(veri)); } catch (_) {}
      return null;
    }

    const norm = oturum.kullanici;
    const hesaplar = hesaplariOku();
    if (!hesaplar[norm]) return null;

    const imza = JSON.stringify(veri);
    const degisti = imza !== sonBulutImza;

    hesaplar[norm].veri = veri;
    hesaplar[norm].ozet = ozet;
    hesaplar[norm].guncelleme = Date.now();
    hesaplariYaz(hesaplar);

    if (bulutaGonder && bulutAktifMi() && !hesaplar[norm].admin) {
      if (degisti) bulutKirli = true;
      const gonder = (keepalive) => {
        if (!bulutKirli && !degisti) return Promise.resolve(null);
        bulutKirli = false;
        sonBulutImza = imza;
        return bulutRpc('halp_kaydet', {
          p_norm: norm,
          p_hash: hesaplar[norm].sifreHash,
          p_veri: veri,
          p_yildiz: ozet.yildiz,
          p_kart: ozet.kartSayisi,
          p_bolum: ozet.bolumSayisi,
          p_reb: ozet.maxReb
        }, keepalive);
      };

      if (hemen) {
        if (bulutKayitTimer) {
          clearTimeout(bulutKayitTimer);
          bulutKayitTimer = null;
        }
        return gonder(true);
      }

      if (bulutKayitTimer) clearTimeout(bulutKayitTimer);
      bulutKayitTimer = setTimeout(() => {
        bulutKayitTimer = null;
        gonder(false);
      }, 900);
    }
    return null;
  }

  /* ========================================================================
     Kayıt Ol / Giriş Yap / Misafir / Çıkış / Kayıt Kodu İşlemleri
     ======================================================================== */
  async function kayitOl(kullaniciAdi, sifre) {
    const temizAd = String(kullaniciAdi || '').trim().replace(/\s+/g, ' ');
    const norm = kullaniciNormalize(temizAd);
    const sifreStr = String(sifre || '');

    if (norm.length < 3 || temizAd.length > 20) {
      return { ok: false, hata: 'Kullanıcı adı 3 ile 20 karakter arasında olmalı.' };
    }
    if (sifreStr.length < 4) {
      return { ok: false, hata: 'Şifre en az 4 karakter olmalı.' };
    }
    if (norm === ADMIN_NORM) {
      return { ok: false, hata: 'Bu kullanıcı adı özel olarak ayrılmıştır.' };
    }

    const hesaplar = hesaplariOku();
    if (hesaplar[norm]) {
      return { ok: false, hata: 'Bu kullanıcı adı zaten kayıtlı. Giriş yapabilirsin!' };
    }

    // Misafir olarak biriktirilen ilerleme varsa yeni hesaba aktaralım ki çocuk emeğini kaybetmesin!
    const oturum = aktifOturumOku();
    let baslangicVeri = {};
    if (!oturum || oturum.mod === 'misafir') {
      baslangicVeri = anlikVeriTopla();
    }
    baslangicVeri.cocuk_oyun_oyuncu_isim_v1 = temizAd;

    const hash = sifreOzetle(norm, sifreStr);
    const ozet = ozetHesapla(baslangicVeri);

    if (bulutAktifMi()) {
      const sonuc = await bulutRpc('halp_kayit', {
        p_norm: norm,
        p_ad: temizAd,
        p_hash: hash,
        p_veri: baslangicVeri,
        p_yildiz: ozet.yildiz,
        p_kart: ozet.kartSayisi,
        p_bolum: ozet.bolumSayisi,
        p_reb: ozet.maxReb
      });
      if (sonuc && sonuc.ok === false) {
        return { ok: false, hata: sonuc.hata || 'Bu kullanıcı adı bulutta zaten alınmış.' };
      }
    }

    mevcutIlerlemeyiKaydet(false);
    hesaplar[norm] = {
      kullaniciAdi: temizAd,
      sifreHash: hash,
      admin: false,
      veri: baslangicVeri,
      ozet,
      guncelleme: Date.now()
    };
    hesaplariYaz(hesaplar);
    anlikVeriUygula(baslangicVeri);
    aktifOturumYaz({ mod: 'uye', kullanici: norm });
    return { ok: true, kullaniciAdi: temizAd, admin: false };
  }

  async function girisYap(kullaniciAdi, sifre) {
    const norm = kullaniciNormalize(kullaniciAdi);
    const sifreStr = String(sifre || '');
    if (!norm || !sifreStr) {
      return { ok: false, hata: 'Lütfen kullanıcı adı ve şifreni yaz.' };
    }

    const hash = sifreOzetle(norm, sifreStr);

    // 1. Yerleşik HalpAdmin tam yetkili test hesabı (her cihazda anında çalışır!)
    if (norm === ADMIN_NORM) {
      if (hash !== ADMIN_HASH) {
        return { ok: false, hata: 'Şifre hatalı. Tekrar dene!' };
      }
      mevcutIlerlemeyiKaydet(false);
      const hesaplar = hesaplariOku();
      let adminVeri = (hesaplar[ADMIN_NORM] && hesaplar[ADMIN_NORM].veri)
        ? hesaplar[ADMIN_NORM].veri
        : null;
      try {
        const eq = adminVeri ? JSON.parse(adminVeri.cocuk_oyun_halp_ekipman_v2 || '{}') : null;
        if (!eq || !Array.isArray(eq.aciklar) || eq.aciklar.length < TUM_EKIPMAN_IDLER.length) {
          adminVeri = adminVerisiUret();
        }
      } catch (_) {
        adminVeri = adminVerisiUret();
      }
      hesaplar[ADMIN_NORM] = {
        kullaniciAdi: ADMIN_AD,
        sifreHash: ADMIN_HASH,
        admin: true,
        veri: adminVeri,
        ozet: ozetHesapla(adminVeri),
        guncelleme: Date.now()
      };
      hesaplariYaz(hesaplar);
      anlikVeriUygula(adminVeri);
      aktifOturumYaz({ mod: 'uye', kullanici: ADMIN_NORM });
      return { ok: true, kullaniciAdi: ADMIN_AD, admin: true };
    }

    // 2. Bulut açıksa önce buluttan kontrol et (başka cihazdaki en güncel ilerlemeyi çeker!)
    const hesaplar = hesaplariOku();
    if (bulutAktifMi()) {
      const bulutSonuc = await bulutRpc('halp_giris', { p_norm: norm, p_hash: hash });
      if (bulutSonuc && bulutSonuc.ok) {
        mevcutIlerlemeyiKaydet(false);
        const veri = bulutSonuc.veri && typeof bulutSonuc.veri === 'object' ? bulutSonuc.veri : {};
        hesaplar[norm] = {
          kullaniciAdi: bulutSonuc.kullaniciAdi || kullaniciAdi.trim(),
          sifreHash: hash,
          admin: Boolean(bulutSonuc.admin),
          veri,
          ozet: ozetHesapla(veri),
          guncelleme: Date.now()
        };
        hesaplariYaz(hesaplar);
        anlikVeriUygula(veri);
        aktifOturumYaz({ mod: 'uye', kullanici: norm });
        return { ok: true, kullaniciAdi: hesaplar[norm].kullaniciAdi, admin: hesaplar[norm].admin };
      }
      if (bulutSonuc && bulutSonuc.ok === false && !hesaplar[norm]) {
        return { ok: false, hata: bulutSonuc.hata || 'Kullanıcı adı veya şifre hatalı.' };
      }
    }

    // 3. Yerel hesap kontrolü
    const kayit = hesaplar[norm];
    if (!kayit) {
      return { ok: false, hata: 'Bu kullanıcı bulunamadı. Önce Kayıt Ol sekmesinden hesap açabilirsin!' };
    }
    if (kayit.sifreHash !== hash) {
      return { ok: false, hata: 'Şifre hatalı. Tekrar dene!' };
    }

    mevcutIlerlemeyiKaydet(false);
    anlikVeriUygula(kayit.veri || {});
    aktifOturumYaz({ mod: 'uye', kullanici: norm });
    return { ok: true, kullaniciAdi: kayit.kullaniciAdi, admin: Boolean(kayit.admin) };
  }

  function misafirGiris() {
    const onceki = aktifOturumOku();
    if (onceki && onceki.mod === 'uye') {
      mevcutIlerlemeyiKaydet(true, true);
      let misafirVeri = {};
      try {
        const raw = localStorage.getItem(MISAFIR_YEDEK_KEY);
        if (raw) misafirVeri = JSON.parse(raw) || {};
      } catch (_) {}
      anlikVeriUygula(misafirVeri);
    }
    aktifOturumYaz({ mod: 'misafir', kullanici: null });
  }

  function adminYenile() {
    const oturum = aktifOturumOku();
    if (!oturum || oturum.kullanici !== ADMIN_NORM) return false;
    const taze = adminVerisiUret();
    const hesaplar = hesaplariOku();
    hesaplar[ADMIN_NORM] = {
      kullaniciAdi: ADMIN_AD,
      sifreHash: ADMIN_HASH,
      admin: true,
      veri: taze,
      ozet: ozetHesapla(taze),
      guncelleme: Date.now()
    };
    hesaplariYaz(hesaplar);
    anlikVeriUygula(taze);
    return true;
  }

  function kayitKoduUret() {
    mevcutIlerlemeyiKaydet(false);
    const oturum = aktifOturumOku();
    const hesaplar = hesaplariOku();
    const paket = {
      v: 1,
      ad: (oturum && oturum.mod === 'uye' && hesaplar[oturum.kullanici])
        ? hesaplar[oturum.kullanici].kullaniciAdi
        : (localStorage.getItem('cocuk_oyun_oyuncu_isim_v1') || 'Kaşif'),
      veri: anlikVeriTopla()
    };
    const json = JSON.stringify(paket);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return 'HALP1:' + btoa(bin);
  }

  function kayitKoduYukle(kod) {
    try {
      const temiz = String(kod || '').trim();
      if (!temiz.startsWith('HALP1:')) {
        return { ok: false, hata: 'Geçersiz kayıt kodu. Kod "HALP1:" ile başlamalıdır.' };
      }
      const bin = atob(temiz.slice(6));
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const paket = JSON.parse(new TextDecoder().decode(bytes));
      if (!paket || !paket.veri || typeof paket.veri !== 'object') {
        return { ok: false, hata: 'Kayıt kodu okunamadı.' };
      }
      anlikVeriUygula(paket.veri);
      mevcutIlerlemeyiKaydet(true, true);
      return { ok: true, ad: paket.ad || 'Kaşif' };
    } catch (_) {
      return { ok: false, hata: 'Kayıt kodu eksik veya hatalı kopyalanmış.' };
    }
  }

  /* ========================================================================
     Sıralama Tablosu Verisi (Bulut + Yerel)
     ======================================================================== */
  function haftaKoduHesapla() {
    if (global.CocukYildiz && typeof global.CocukYildiz.haftaKodu === 'function') {
      return global.CocukYildiz.haftaKodu();
    }
    const d = new Date();
    const gun = (d.getDay() + 6) % 7;
    const pzt = new Date(d.getFullYear(), d.getMonth(), d.getDate() - gun);
    return `${pzt.getFullYear()}-${String(pzt.getMonth() + 1).padStart(2, '0')}-${String(pzt.getDate()).padStart(2, '0')}`;
  }

  function ekipmanCoz(kaynak) {
    try {
      if (!kaynak) return null;
      if (typeof kaynak === 'object' && kaynak.giyilen) return kaynak;
      if (typeof kaynak === 'string') {
        const p = JSON.parse(kaynak);
        if (p && p.giyilen) return p;
      }
      if (kaynak.cocuk_oyun_halp_ekipman_v2) {
        const p = typeof kaynak.cocuk_oyun_halp_ekipman_v2 === 'string'
          ? JSON.parse(kaynak.cocuk_oyun_halp_ekipman_v2)
          : kaynak.cocuk_oyun_halp_ekipman_v2;
        if (p && p.giyilen) return p;
      }
    } catch (_) {}
    return null;
  }

  function haftalikCoz(kaynak, hafta) {
    try {
      const ham = kaynak && kaynak.cocuk_oyun_haftalik_v1;
      if (!ham) return 0;
      const p = typeof ham === 'string' ? JSON.parse(ham) : ham;
      if (p && p.hafta === hafta) return Math.max(0, Math.floor(Number(p.yildiz) || 0));
    } catch (_) {}
    return 0;
  }

  async function siralamaGetir(mod) {
    const sekme = mod === 'haftalik' ? 'haftalik' : 'genel';
    const buHafta = haftaKoduHesapla();
    if (bulutKirli || bulutKayitTimer) {
      await mevcutIlerlemeyiKaydet(true, true);
    } else {
      mevcutIlerlemeyiKaydet(false);
    }
    const oturum = aktifOturumOku();
    const aktifNorm = oturum && oturum.mod === 'uye' ? oturum.kullanici : null;
    const benimEkipman = ekipmanCoz(anlikVeriTopla());
    const benimHaftalik = haftalikCoz(anlikVeriTopla(), buHafta);

    if (bulutAktifMi()) {
      let bulutListe = await bulutRpc('halp_siralama_v2', {});
      if (!Array.isArray(bulutListe)) {
        bulutListe = await bulutRpc('halp_siralama', {});
      }
      if (Array.isArray(bulutListe)) {
        const liste = bulutListe.map((r) => {
          const benMi = aktifNorm === kullaniciNormalize(r.kullanici_adi);
          const rHafta = (r.hafta_kodu === buHafta) ? Math.max(0, Number(r.haftalik_yildiz) || 0) : 0;
          return {
            ad: r.kullanici_adi,
            admin: Boolean(r.admin),
            yildiz: Number(r.yildiz) || 0,
            haftalik: benMi ? Math.max(rHafta, benimHaftalik) : rHafta,
            kart: Number(r.kart_sayisi) || 0,
            bolum: Number(r.bolum_sayisi) || 0,
            reb: Number(r.max_reb) || 0,
            ekipman: benMi ? (benimEkipman || ekipmanCoz(r.ekipman)) : ekipmanCoz(r.ekipman),
            ben: benMi
          };
        });
        if (sekme === 'haftalik') {
          liste.sort((a, b) => (b.haftalik - a.haftalik) || (b.yildiz - a.yildiz));
        } else {
          liste.sort((a, b) => (b.yildiz - a.yildiz) || (b.bolum - a.bolum));
        }
        return { kaynak: 'bulut', mod: sekme, liste };
      }
    }

    const hesaplar = hesaplariOku();
    const liste = [];
    Object.keys(hesaplar).forEach((norm) => {
      const h = hesaplar[norm];
      if (!h) return;
      const o = h.ozet || ozetHesapla(h.veri || {});
      liste.push({
        ad: h.kullaniciAdi || norm,
        admin: Boolean(h.admin),
        yildiz: o.yildiz,
        haftalik: haftalikCoz(h.veri || {}, buHafta),
        kart: o.kartSayisi,
        bolum: o.bolumSayisi,
        reb: o.maxReb,
        ekipman: ekipmanCoz(h.veri || {}),
        ben: aktifNorm === norm
      });
    });

    // Misafir oturumu aktifse onu da tabloda göster
    if (!aktifNorm) {
      const misVeri = anlikVeriTopla();
      const misOzet = ozetHesapla(misVeri);
      const misAd = (localStorage.getItem('cocuk_oyun_oyuncu_isim_v1') || '').trim() || 'Misafir Kaşif';
      liste.push({
        ad: `${misAd} (Misafir)`,
        admin: false,
        misafir: true,
        yildiz: misOzet.yildiz,
        haftalik: haftalikCoz(misVeri, buHafta),
        kart: misOzet.kartSayisi,
        bolum: misOzet.bolumSayisi,
        reb: misOzet.maxReb,
        ekipman: ekipmanCoz(misVeri),
        ben: true
      });
    }

    if (sekme === 'haftalik') {
      liste.sort((a, b) => (b.haftalik - a.haftalik) || (b.yildiz - a.yildiz));
    } else {
      liste.sort((a, b) => (b.yildiz - a.yildiz) || (b.bolum - a.bolum));
    }
    return { kaynak: 'yerel', mod: sekme, liste };
  }

  /* ========================================================================
     Stiller (Mobil 360px, Dikey, Yatay 844x390 & Masaüstü Uyumlu)
     ======================================================================== */
  function stilleriEkle() {
    if (stilEklendi) return;
    stilEklendi = true;
    const style = document.createElement('style');
    style.id = 'halp-hesap-stilleri';
    style.textContent = `
      .hesap-katman {
        position: fixed;
        inset: 0;
        background: rgba(35, 40, 62, 0.58);
        backdrop-filter: blur(5px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 12px;
        z-index: 80;
      }
      .hesap-katman.gizli { display: none; }
      .hesap-kart {
        width: 100%;
        max-width: 480px;
        max-height: 92dvh;
        overflow-y: auto;
        background: #FFFDF7;
        border: 3px solid #6366F1;
        border-radius: 28px;
        box-shadow: 0 18px 42px rgba(35, 40, 62, 0.32);
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .siralama-kart {
        border-color: #F59E0B;
        max-width: 540px;
      }
      .hesap-ust {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .hesap-maskot {
        width: 56px;
        height: 56px;
        flex-shrink: 0;
      }
      .hesap-maskot svg { width: 100%; height: 100%; }
      .hesap-ust-yazi { flex: 1; min-width: 0; }
      .hesap-ust-yazi h2 {
        margin: 0;
        font-size: 1.24rem;
        font-weight: 900;
        color: #1E293B;
      }
      .hesap-ust-yazi p {
        margin: 2px 0 0;
        font-size: 0.84rem;
        font-weight: 700;
        color: #5B647A;
      }
      .hesap-x-btn {
        flex-shrink: 0;
        width: 46px;
        height: 46px;
        min-width: 46px;
        min-height: 46px;
        font-size: 1.2rem;
        font-weight: 900;
        color: #334155;
        background: #F1F5F9;
        border-color: #CBD5E1;
        box-shadow: 0 3px 0 #CBD5E1;
      }
      .hesap-sekmeler {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
      }
      .hesap-sekme {
        min-height: 48px;
        border-radius: 16px;
        border: 2.5px solid #CBD5E1;
        background: #FFFFFF;
        color: #475569;
        font: inherit;
        font-size: 0.94rem;
        font-weight: 900;
        cursor: pointer;
        box-shadow: 0 3px 0 #CBD5E1;
      }
      .hesap-sekme.aktif {
        background: #EEF2FF;
        border-color: #6366F1;
        color: #3730A3;
        box-shadow: 0 3px 0 #6366F1;
      }
      .hesap-form {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .hesap-alan label {
        display: block;
        font-size: 0.84rem;
        font-weight: 800;
        color: #334155;
        margin-bottom: 4px;
      }
      .hesap-input {
        width: 100%;
        min-height: 50px;
        padding: 0 14px;
        border-radius: 16px;
        border: 2.5px solid #CBD5E1;
        background: #FFFFFF;
        color: #1E293B;
        font: inherit;
        font-size: 1rem;
        font-weight: 800;
        user-select: text;
        -webkit-user-select: text;
      }
      .hesap-input:focus {
        border-color: #6366F1;
        outline: none;
      }
      .hesap-mesaj {
        padding: 9px 12px;
        border-radius: 14px;
        font-size: 0.86rem;
        font-weight: 800;
      }
      .hesap-mesaj.gizli { display: none; }
      .hesap-mesaj.hata { background: #FEF2F2; border: 2px solid #FCA5A5; color: #991B1B; }
      .hesap-mesaj.tamam { background: #ECFDF5; border: 2px solid #6EE7B7; color: #065F46; }
      .hesap-ana-btn {
        min-height: 54px;
        width: 100%;
        font-size: 1rem;
        background: linear-gradient(180deg, #6366F1 0%, #4F46E5 100%);
        border-color: #3730A3;
        box-shadow: 0 4px 0 #3730A3;
        color: #FFFFFF;
      }
      .hesap-misafir-btn {
        min-height: 50px;
        width: 100%;
        font-size: 0.94rem;
        background: #FFF9E6;
        border-color: #F4C45D;
        box-shadow: 0 4px 0 #DFB64C;
        color: #7D4F00;
      }
      .hesap-ayirici {
        display: flex;
        align-items: center;
        gap: 8px;
        color: #94A3B8;
        font-size: 0.78rem;
        font-weight: 800;
      }
      .hesap-ayirici::before, .hesap-ayirici::after {
        content: '';
        flex: 1;
        height: 2px;
        background: #E2E8F0;
        border-radius: 999px;
      }
      .hesap-ozet-izgara {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
      }
      .hesap-ozet-kutu {
        background: #FFFFFF;
        border: 2px solid #E2E8F0;
        border-radius: 16px;
        padding: 8px 10px;
        text-align: center;
      }
      .hesap-ozet-kutu strong {
        display: block;
        font-size: 1.12rem;
        font-weight: 900;
        color: #1E293B;
      }
      .hesap-ozet-kutu span {
        font-size: 0.76rem;
        font-weight: 800;
        color: #64748B;
      }
      .hesap-kod-kutu {
        background: #F8FAFC;
        border: 2px dashed #CBD5E1;
        border-radius: 16px;
        padding: 10px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .hesap-kod-kutu small {
        font-size: 0.78rem;
        font-weight: 700;
        color: #475569;
      }
      .hesap-kod-satir {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
      }
      .hesap-kod-input {
        width: 100%;
        min-height: 44px;
        padding: 6px 10px;
        border-radius: 12px;
        border: 2px solid #CBD5E1;
        font-family: monospace;
        font-size: 0.8rem;
        user-select: text;
        -webkit-user-select: text;
      }
      .hesap-kod-input.gizli { display: none; }
      .hesap-kucuk-btn {
        min-height: 46px;
        font-size: 0.84rem;
        padding: 0 10px;
        width: 100%;
      }
      .hesap-admin-rozet {
        display: inline-block;
        padding: 2px 9px;
        border-radius: 999px;
        background: linear-gradient(90deg, #F59E0B, #EC4899);
        color: #FFFFFF;
        font-size: 0.72rem;
        font-weight: 900;
        margin-left: 6px;
      }
      .hesap-bulut-durum {
        font-size: 0.76rem;
        font-weight: 800;
        padding: 5px 10px;
        border-radius: 999px;
        align-self: flex-start;
        background: #EEF2FF;
        color: #3730A3;
        border: 1.5px solid #C7D2FE;
      }
      .hesap-bulut-durum.canli {
        background: #ECFDF5;
        color: #065F46;
        border-color: #6EE7B7;
      }
      .siralama-liste {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .siralama-satir {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 12px;
        background: #FFFFFF;
        border: 2.5px solid #EFE4CC;
        border-radius: 18px;
      }
      .siralama-satir.ben {
        background: #FFF9E6;
        border-color: #F59E0B;
        box-shadow: 0 3px 0 #F59E0B;
      }
      .siralama-sira {
        width: 30px;
        text-align: center;
        font-size: 1.15rem;
        font-weight: 900;
        color: #475569;
        flex-shrink: 0;
      }
      .siralama-avatar {
        width: 42px;
        height: 46px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 14px;
        background: #FFF9EB;
        border: 1.5px solid #EFE4CC;
        overflow: visible;
      }
      .siralama-avatar svg {
        width: 42px;
        height: 46px;
      }
      .siralama-bilgi {
        flex: 1;
        min-width: 0;
      }
      .siralama-bilgi strong {
        display: block;
        font-size: 0.96rem;
        font-weight: 900;
        color: #1E293B;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .siralama-bilgi span {
        font-size: 0.76rem;
        font-weight: 700;
        color: #64748B;
      }
      .siralama-puan {
        background: #FFF3C4;
        border: 2px solid #F4C45D;
        color: #8A4B00;
        border-radius: 999px;
        padding: 4px 10px;
        font-size: 0.9rem;
        font-weight: 900;
        white-space: nowrap;
      }
      @media (max-height: 500px) and (min-width: 560px) {
        .hesap-kart { max-width: 680px; padding: 12px 14px; gap: 8px; }
        .hesap-maskot { width: 42px; height: 42px; }
        .hesap-ust-yazi h2 { font-size: 1.05rem; }
        .hesap-form { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
        .hesap-mesaj, .hesap-ana-btn { grid-column: 1 / -1; }
        .hesap-ozet-izgara { grid-template-columns: repeat(4, minmax(0, 1fr)); }
      }
    `;
    document.head.appendChild(style);
  }

  /* ========================================================================
     Arayüz Rozetleri & Modallar
     ======================================================================== */
  function rozetleriGuncelle() {
    const oturum = aktifOturumOku();
    const hesaplar = hesaplariOku();
    let etiket = 'Misafir';
    let alt = 'Kayıt ol veya giriş yap, ilerlemeni koru!';

    if (oturum && oturum.mod === 'uye' && hesaplar[oturum.kullanici]) {
      const h = hesaplar[oturum.kullanici];
      etiket = h.admin ? `👑 ${h.kullaniciAdi}` : `👤 ${h.kullaniciAdi}`;
      alt = h.admin ? 'Tam yetkili test hesabı — her şey açık!' : 'Hesabın aktif • İlerlemen otomatik kaydediliyor!';
    }

    document.querySelectorAll('[data-hesap-sayac]').forEach((el) => {
      el.textContent = etiket;
    });
    document.querySelectorAll('[data-hesap-alt]').forEach((el) => {
      el.textContent = alt;
    });

    // Sıralama rozeti
    const ozet = ozetHesapla();
    document.querySelectorAll('[data-siralama-sayac]').forEach((el) => {
      el.textContent = `★ ${ozet.yildiz}`;
    });
  }

  function hesapModalOlustur() {
    if (hesapModalEl) return hesapModalEl;
    stilleriEkle();
    const div = document.createElement('div');
    div.id = 'halp-hesap-katman';
    div.className = 'hesap-katman gizli';
    div.setAttribute('role', 'dialog');
    div.setAttribute('aria-modal', 'true');
    div.setAttribute('aria-labelledby', 'hesap-baslik');
    div.addEventListener('click', (e) => {
      if (e.target === div) {
        if (!aktifOturumOku()) misafirGiris();
        hesapKapat();
      }
    });
    document.body.appendChild(div);
    hesapModalEl = div;
    return div;
  }

  function hesapModalCiz(ilkAcilis) {
    const el = hesapModalOlustur();
    const oturum = aktifOturumOku();
    const hesaplar = hesaplariOku();
    const uyeAktif = Boolean(oturum && oturum.mod === 'uye' && hesaplar[oturum.kullanici]);
    const halpHtml = global.CocukHalp ? global.CocukHalp.yuzSvg('sevinc') : '👦';
    const bulutEtiket = bulutAktifMi()
      ? '<span class="hesap-bulut-durum canli">🌍 Bulut Kayıt Aktif (Her Cihazdan Devam)</span>'
      : '<span class="hesap-bulut-durum">💾 Cihaz İçi Kayıt + Kayıt Kodu ile Cihazlar Arası Taşıma</span>';

    if (uyeAktif) {
      const h = hesaplar[oturum.kullanici];
      const ozet = ozetHesapla();
      const rutbe = rutbeBul(ozet.yildiz);
      const adminBtn = h.admin
        ? `<button type="button" id="btn-admin-yenile" class="ikon-btn renkli-turuncu hesap-kucuk-btn">🔄 9999 ★ & Tüm Bölümleri Yenile</button>`
        : '';

      el.innerHTML = `
        <div class="hesap-kart">
          <div class="hesap-ust">
            <div class="hesap-maskot" aria-hidden="true">${halpHtml}</div>
            <div class="hesap-ust-yazi">
              <h2 id="hesap-baslik">${guvenliYazi(h.kullaniciAdi)}${h.admin ? '<span class="hesap-admin-rozet">FULL ADMIN</span>' : ''}</h2>
              <p>${rutbe.ikon} ${rutbe.ad}</p>
            </div>
            <button type="button" id="btn-hesap-x" class="ikon-btn kare hesap-x-btn" aria-label="Kapat">✕</button>
          </div>
          ${bulutEtiket}
          <div class="hesap-ozet-izgara">
            <div class="hesap-ozet-kutu"><strong>★ ${ozet.yildiz}</strong><span>Toplam Yıldız</span></div>
            <div class="hesap-ozet-kutu"><strong>🎮 ${ozet.bolumSayisi}</strong><span>Tamamlanan</span></div>
            <div class="hesap-ozet-kutu"><strong>🃏 ${ozet.kartSayisi}/36</strong><span>Kart Albümü</span></div>
            <div class="hesap-ozet-kutu"><strong>✨ ${ozet.maxReb > 0 ? '★' + ozet.maxReb + ' Işıltı' : 'Normal'}</strong><span>En Yüksek Parıltı</span></div>
          </div>
          <div class="hesap-kod-kutu">
            <small>📦 Başka telefon veya bilgisayardan devam etmek için Kayıt Kodunu kopyalayıp oraya yapıştırabilirsin:</small>
            <div class="hesap-kod-satir">
              <button type="button" id="btn-kod-kopyala" class="ikon-btn hesap-kucuk-btn">📋 Kodu Kopyala</button>
              <button type="button" id="btn-kod-yukle-ac" class="ikon-btn hesap-kucuk-btn">📥 Kodu Yapıştır</button>
            </div>
            <input type="text" id="input-kayit-kodu" class="hesap-kod-input gizli" placeholder="HALP1:... kodunu buraya yapıştır">
            <button type="button" id="btn-kod-uygula" class="ikon-btn renkli-turkuaz hesap-kucuk-btn gizli">✓ Kodu Uygula ve Devam Et</button>
          </div>
          <div id="hesap-mesaj" class="hesap-mesaj gizli" role="alert"></div>
          ${adminBtn}
          <button type="button" id="btn-hesap-cikis" class="ikon-btn hesap-misafir-btn">🚪 Çıkış Yap / Hesap Değiştir</button>
        </div>
      `;

      const mesajEl = el.querySelector('#hesap-mesaj');
      function gosterMesaj(txt, tip) {
        mesajEl.textContent = txt;
        mesajEl.className = `hesap-mesaj ${tip}`;
      }

      el.querySelector('#btn-hesap-x').addEventListener('click', () => {
        if (global.CocukSes) global.CocukSes.tikla();
        hesapKapat();
      });

      const kodInput = el.querySelector('#input-kayit-kodu');
      const kodUygulaBtn = el.querySelector('#btn-kod-uygula');
      el.querySelector('#btn-kod-kopyala').addEventListener('click', async () => {
        const kod = kayitKoduUret();
        kodInput.value = kod;
        kodInput.classList.remove('gizli');
        kodInput.select();
        try {
          await navigator.clipboard.writeText(kod);
          gosterMesaj('Kayıt kodu panoya kopyalandı! Diğer cihazda yapıştırabilirsin.', 'tamam');
        } catch (_) {
          gosterMesaj('Kayıt kodu oluşturuldu! Kutudaki metni kopyalayabilirsin.', 'tamam');
        }
      });

      el.querySelector('#btn-kod-yukle-ac').addEventListener('click', () => {
        kodInput.value = '';
        kodInput.classList.remove('gizli');
        kodUygulaBtn.classList.remove('gizli');
        kodInput.focus();
      });

      kodUygulaBtn.addEventListener('click', () => {
        const r = kayitKoduYukle(kodInput.value);
        if (!r.ok) {
          gosterMesaj(r.hata, 'hata');
        } else {
          gosterMesaj('İlerleme başarıyla yüklendi! Sayfa yenileniyor...', 'tamam');
          setTimeout(() => window.location.reload(), 650);
        }
      });

      const adminBtnEl = el.querySelector('#btn-admin-yenile');
      if (adminBtnEl) {
        adminBtnEl.addEventListener('click', () => {
          adminYenile();
          gosterMesaj('HalpAdmin tam yetkili 9999 ★ ve tüm kilitler yenilendi!', 'tamam');
          setTimeout(() => window.location.reload(), 650);
        });
      }

      el.querySelector('#btn-hesap-cikis').addEventListener('click', () => {
        if (global.CocukSes) global.CocukSes.tikla();
        misafirGiris();
        window.location.reload();
      });
      return;
    }

    // Giriş / Kayıt / Misafir Görünümü
    const baslikMetin = ilkAcilis ? "Halp'e Hoş Geldin!" : 'Üyelik & Giriş';
    const altMetin = ilkAcilis
      ? 'İlerlemeni kaydetmek için giriş yapabilir veya misafir olarak hemen oynayabilirsin!'
      : 'Kullanıcı adı ve şifrenle kaldığın yerden devam et!';

    el.innerHTML = `
      <div class="hesap-kart">
        <div class="hesap-ust">
          <div class="hesap-maskot" aria-hidden="true">${halpHtml}</div>
          <div class="hesap-ust-yazi">
            <h2 id="hesap-baslik">${baslikMetin}</h2>
            <p>${altMetin}</p>
          </div>
          <button type="button" id="btn-hesap-x" class="ikon-btn kare hesap-x-btn" aria-label="Kapat">✕</button>
        </div>
        ${bulutEtiket}
        <div class="hesap-sekmeler" role="tablist">
          <button type="button" id="tab-hesap-giris" class="hesap-sekme${aktifSekme === 'giris' ? ' aktif' : ''}" role="tab" aria-selected="${aktifSekme === 'giris'}">🔑 Giriş Yap</button>
          <button type="button" id="tab-hesap-kayit" class="hesap-sekme${aktifSekme === 'kayit' ? ' aktif' : ''}" role="tab" aria-selected="${aktifSekme === 'kayit'}">✨ Kayıt Ol</button>
        </div>
        <form id="hesap-form" class="hesap-form" autocomplete="on">
          <div class="hesap-alan">
            <label for="hesap-kadi">Kullanıcı Adı</label>
            <input type="text" id="hesap-kadi" class="hesap-input" maxlength="20" placeholder="Örn: AslanAli" autocomplete="username" required>
          </div>
          <div class="hesap-alan">
            <label for="hesap-sifre">Şifre</label>
            <input type="password" id="hesap-sifre" class="hesap-input" maxlength="32" placeholder="En az 4 karakter" autocomplete="${aktifSekme === 'kayit' ? 'new-password' : 'current-password'}" required>
          </div>
          <div id="hesap-mesaj" class="hesap-mesaj gizli" role="alert"></div>
          <button type="submit" id="btn-hesap-gonder" class="ikon-btn hesap-ana-btn">
            <span>${aktifSekme === 'kayit' ? '✨ Kayıt Ol ve Oyuna Başla' : '🔑 Giriş Yap ve Devam Et'}</span>
          </button>
        </form>
        <div class="hesap-ayirici"><span>veya</span></div>
        <button type="button" id="btn-hesap-misafir" class="ikon-btn hesap-misafir-btn">
          <span>🎮 Misafir Olarak Devam Et</span>
        </button>
      </div>
    `;

    el.querySelector('#btn-hesap-x').addEventListener('click', () => {
      if (global.CocukSes) global.CocukSes.tikla();
      if (!aktifOturumOku()) misafirGiris();
      rozetleriGuncelle();
      hesapKapat();
    });

    el.querySelector('#tab-hesap-giris').addEventListener('click', () => {
      aktifSekme = 'giris';
      hesapModalCiz(ilkAcilis);
    });

    el.querySelector('#tab-hesap-kayit').addEventListener('click', () => {
      aktifSekme = 'kayit';
      hesapModalCiz(ilkAcilis);
    });

    el.querySelector('#btn-hesap-misafir').addEventListener('click', () => {
      if (global.CocukSes) global.CocukSes.tikla();
      misafirGiris();
      rozetleriGuncelle();
      hesapKapat();
    });

    const form = el.querySelector('#hesap-form');
    const mesajEl = el.querySelector('#hesap-mesaj');
    const gonderBtn = el.querySelector('#btn-hesap-gonder');
    form.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const kadi = el.querySelector('#hesap-kadi').value;
      const sifre = el.querySelector('#hesap-sifre').value;
      gonderBtn.disabled = true;
      mesajEl.className = 'hesap-mesaj gizli';

      const sonuc = aktifSekme === 'kayit'
        ? await kayitOl(kadi, sifre)
        : await girisYap(kadi, sifre);

      if (!sonuc.ok) {
        gonderBtn.disabled = false;
        mesajEl.textContent = sonuc.hata;
        mesajEl.className = 'hesap-mesaj hata';
        return;
      }

      if (global.CocukSes) global.CocukSes.kazandin();
      mesajEl.textContent = sonuc.admin
        ? '👑 HalpAdmin girişi başarılı! Tüm bölümler, kartlar, 60 kıyafet (★5 Işıltı) ve 9999 ★ açıldı!'
        : `🎉 Hoş geldin ${sonuc.kullaniciAdi}! İlerlemen yükleniyor...`;
      mesajEl.className = 'hesap-mesaj tamam';
      setTimeout(() => window.location.reload(), 550);
    });
  }

  function hesapAc(ilkAcilis) {
    hesapModalOlustur();
    hesapModalCiz(Boolean(ilkAcilis));
    hesapModalEl.classList.remove('gizli');
  }

  function hesapKapat() {
    if (hesapModalEl) hesapModalEl.classList.add('gizli');
  }

  /* ========================================================================
     Sıralama Tablosu Modalı
     ======================================================================== */
  function siralamaModalOlustur() {
    if (siralamaModalEl) return siralamaModalEl;
    stilleriEkle();
    const div = document.createElement('div');
    div.id = 'halp-siralama-katman';
    div.className = 'hesap-katman gizli';
    div.setAttribute('role', 'dialog');
    div.setAttribute('aria-modal', 'true');
    div.setAttribute('aria-labelledby', 'siralama-baslik');
    div.addEventListener('click', (e) => {
      if (e.target === div) siralamaKapat();
    });
    document.body.appendChild(div);
    siralamaModalEl = div;
    return div;
  }

  let siralamaAktifMod = 'genel';

  async function siralamaAc(mod) {
    if (mod === 'genel' || mod === 'haftalik') siralamaAktifMod = mod;
    const el = siralamaModalOlustur();
    el.classList.remove('gizli');
    const halpHtml = global.CocukHalp ? global.CocukHalp.yuzSvg('sevinc') : '🏆';

    el.innerHTML = `
      <div class="hesap-kart siralama-kart">
        <div class="hesap-ust">
          <div class="hesap-maskot" aria-hidden="true">${halpHtml}</div>
          <div class="hesap-ust-yazi">
            <h2 id="siralama-baslik">🏆 Kaşif Sıralaması</h2>
            <p>Kostümün ve yıldızlarınla dünya liderlik tablosunda yüksel!</p>
          </div>
          <button type="button" id="btn-siralama-x" class="ikon-btn kare hesap-x-btn" aria-label="Sıralamayı kapat">✕</button>
        </div>
        <div class="hesap-sekmeler" role="tablist" aria-label="Sıralama türü">
          <button type="button" class="hesap-sekme${siralamaAktifMod === 'genel' ? ' aktif' : ''}" data-sr-mod="genel">🌍 Genel Sıralama</button>
          <button type="button" class="hesap-sekme${siralamaAktifMod === 'haftalik' ? ' aktif' : ''}" data-sr-mod="haftalik">⚡ Haftalık Şampiyonlar</button>
        </div>
        <div id="siralama-icerik" class="siralama-liste"><p style="text-align:center;font-weight:800;">Yükleniyor...</p></div>
      </div>
    `;
    el.querySelector('#btn-siralama-x').addEventListener('click', () => {
      if (global.CocukSes) global.CocukSes.tikla();
      siralamaKapat();
    });
    el.querySelectorAll('[data-sr-mod]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (global.CocukSes) global.CocukSes.tikla();
        siralamaAc(btn.dataset.srMod);
      });
    });

    const { kaynak, liste } = await siralamaGetir(siralamaAktifMod);
    const icerik = el.querySelector('#siralama-icerik');
    if (!icerik) return;

    const kaynakRozet = kaynak === 'bulut'
      ? (siralamaAktifMod === 'haftalik'
        ? '<span class="hesap-bulut-durum canli">⚡ Bu Haftanın Dünya Şampiyonları (Her Pazartesi Yenilenir)</span>'
        : '<span class="hesap-bulut-durum canli">🌍 Canlı Dünya Sıralaması</span>')
      : '<span class="hesap-bulut-durum">📱 Bu Cihazdaki Oyuncular (Üye olup yıldız topla!)</span>';

    if (!liste.length) {
      icerik.innerHTML = `${kaynakRozet}<p style="text-align:center;font-weight:800;color:#64748B;">Henüz kayıtlı oyuncu yok. İlk kahraman sen ol!</p>`;
      return;
    }

    const madalya = (idx) => (idx === 0 ? '🥇' : (idx === 1 ? '🥈' : (idx === 2 ? '🥉' : `#${idx + 1}`)));
    const varsayilanEq = {
      giyilen: {
        baslik: 'baslik_klasik', ust: 'ust_klasik', pantolon: 'pantolon_klasik',
        kolluk: 'kolluk_klasik', ayakkabi: 'ayakkabi_klasik', aksesuar: 'aksesuar_klasik'
      },
      seviyeler: {}
    };
    const satirlar = liste.map((u, idx) => {
      const r = rutbeBul(u.yildiz);
      const rebYazi = u.reb > 0 ? ` • ✨★${u.reb}` : '';
      const puan = siralamaAktifMod === 'haftalik' ? u.haftalik : u.yildiz;
      const puanEtiket = siralamaAktifMod === 'haftalik' ? `⚡ ${puan} ★` : `★ ${puan}`;
      const avatarSvg = global.CocukHalp
        ? global.CocukHalp.tamSvg('mutlu', u.ekipman || varsayilanEq)
        : '';
      return `
        <div class="siralama-satir${u.ben ? ' ben' : ''}">
          <span class="siralama-sira">${madalya(idx)}</span>
          <span class="siralama-avatar" aria-hidden="true">${avatarSvg}</span>
          <div class="siralama-bilgi">
            <strong>${u.admin ? '👑 ' : ''}${guvenliYazi(u.ad)}${u.ben ? ' (Sen)' : ''}</strong>
            <span>${r.ikon} ${r.ad} • 🎮 ${u.bolum} • 🃏 ${u.kart}/36${rebYazi}</span>
          </div>
          <span class="siralama-puan">${puanEtiket}</span>
        </div>
      `;
    }).join('');

    const oturum = aktifOturumOku();
    const misafirCta = (!oturum || oturum.mod === 'misafir')
      ? `<button type="button" id="btn-siralama-kayit" class="ikon-btn hesap-ana-btn" style="margin-top:4px;">✨ Kayıt Ol ve Sıralamaya Gir!</button>`
      : '';

    icerik.innerHTML = kaynakRozet + satirlar + misafirCta;

    const cta = icerik.querySelector('#btn-siralama-kayit');
    if (cta) {
      cta.addEventListener('click', () => {
        siralamaKapat();
        aktifSekme = 'kayit';
        hesapAc(false);
      });
    }
  }

  function siralamaKapat() {
    if (siralamaModalEl) siralamaModalEl.classList.add('gizli');
  }

  /* ========================================================================
     Başlatma & Otomatik Kayıt Kancaları
     ======================================================================== */
  function bagla() {
    document.querySelectorAll('[data-hesap-btn]').forEach((btn) => {
      if (btn.dataset.hesapBagli) return;
      btn.dataset.hesapBagli = '1';
      btn.addEventListener('click', () => {
        if (global.CocukSes) global.CocukSes.tikla();
        hesapAc(false);
      });
    });

    document.querySelectorAll('[data-siralama-btn]').forEach((btn) => {
      if (btn.dataset.siralamaBagli) return;
      btn.dataset.siralamaBagli = '1';
      btn.addEventListener('click', () => {
        if (global.CocukSes) global.CocukSes.tikla();
        siralamaAc();
      });
    });

    rozetleriGuncelle();

    // Otomatik ilerleme kaydı (yıldız, ödül, ekipman, takvim, yoldaş, başarım değişince ve sayfadan çıkarken)
    if (global.CocukYildiz && typeof global.CocukYildiz.dinle === 'function') {
      global.CocukYildiz.dinle(() => {
        mevcutIlerlemeyiKaydet(true);
        rozetleriGuncelle();
      });
    }
    if (global.CocukOdul && typeof global.CocukOdul.dinle === 'function') {
      global.CocukOdul.dinle(() => mevcutIlerlemeyiKaydet(true));
    }
    if (global.CocukKostum && typeof global.CocukKostum.dinle === 'function') {
      global.CocukKostum.dinle(() => mevcutIlerlemeyiKaydet(true));
    }
    if (global.CocukTakvim && typeof global.CocukTakvim.dinle === 'function') {
      global.CocukTakvim.dinle(() => mevcutIlerlemeyiKaydet(true));
    }
    if (global.CocukYoldas && typeof global.CocukYoldas.dinle === 'function') {
      global.CocukYoldas.dinle(() => mevcutIlerlemeyiKaydet(true));
    }
    if (global.CocukBasarim && typeof global.CocukBasarim.dinle === 'function') {
      global.CocukBasarim.dinle(() => mevcutIlerlemeyiKaydet(true));
    }

    sonBulutImza = JSON.stringify(anlikVeriTopla());

    window.addEventListener('pagehide', () => mevcutIlerlemeyiKaydet(true, true));
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') mevcutIlerlemeyiKaydet(true, true);
    });

    // Ana sayfada oturumu açık üyeler için sessiz iki yönlü bulut eşitleme
    const oyunSayfasiMi = Boolean(document.body && document.body.dataset && document.body.dataset.oyunId);
    if (!oyunSayfasiMi && bulutAktifMi()) {
      const oturum = aktifOturumOku();
      if (oturum && oturum.mod === 'uye') {
        const hesaplar = hesaplariOku();
        const kayit = hesaplar[oturum.kullanici];
        if (kayit && !kayit.admin && kayit.sifreHash) {
          bulutRpc('halp_giris', { p_norm: oturum.kullanici, p_hash: kayit.sifreHash }).then((r) => {
            if (!r || !r.ok || !r.veri) return;
            const yerelOzet = ozetHesapla();
            const bulutOzet = ozetHesapla(r.veri);
            const bulutZaman = r.guncelleme ? Date.parse(r.guncelleme) : 0;
            const yerelZaman = Number(kayit.guncelleme) || 0;
            if (bulutOzet.yildiz > yerelOzet.yildiz || (bulutOzet.yildiz === yerelOzet.yildiz && bulutOzet.bolumSayisi > yerelOzet.bolumSayisi) || (bulutZaman > yerelZaman + 5000 && bulutOzet.yildiz >= yerelOzet.yildiz)) {
              bulutUygulaniyor = true;
              try {
                anlikVeriUygula(r.veri);
                hesaplar[oturum.kullanici].veri = r.veri;
                hesaplar[oturum.kullanici].ozet = bulutOzet;
                hesaplar[oturum.kullanici].guncelleme = Date.now();
                hesaplariYaz(hesaplar);
                sonBulutImza = JSON.stringify(anlikVeriTopla());
                bulutKirli = false;
                rozetleriGuncelle();
                if (global.CocukYildiz && typeof global.CocukYildiz.yenile === 'function') global.CocukYildiz.yenile();
                if (global.CocukKostum && typeof global.CocukKostum.yenile === 'function') global.CocukKostum.yenile();
                if (global.CocukOdul && typeof global.CocukOdul.yenile === 'function') global.CocukOdul.yenile();
                if (global.CocukGorev && typeof global.CocukGorev.guncelle === 'function') global.CocukGorev.guncelle();
                if (global.CocukTakvim && typeof global.CocukTakvim.yenile === 'function') global.CocukTakvim.yenile();
                if (global.CocukYoldas && typeof global.CocukYoldas.yenile === 'function') global.CocukYoldas.yenile();
                if (global.CocukBasarim && typeof global.CocukBasarim.yenile === 'function') global.CocukBasarim.yenile();
                if (global.CocukOyuncu && typeof global.CocukOyuncu.isim === 'function') {
                  const ad = global.CocukOyuncu.isim();
                  const inp = document.getElementById('ana-isim-input');
                  const bas = document.getElementById('ana-baslik');
                  if (inp && document.activeElement !== inp) inp.value = ad;
                  if (bas) bas.textContent = ad ? `Merhaba ${ad}, ben Halp!` : 'Merhaba, ben Halp!';
                }
              } finally {
                bulutUygulaniyor = false;
              }
            } else if (yerelOzet.yildiz > bulutOzet.yildiz || yerelOzet.bolumSayisi > bulutOzet.bolumSayisi) {
              bulutKirli = true;
              mevcutIlerlemeyiKaydet(true);
            }
          });
        }
      }
    }

    // Ana sayfaya ilk kez gelen ziyaretçiye nazik giriş/kayıt/misafir seçimi göster
    if (!oyunSayfasiMi && !aktifOturumOku() && document.querySelector('[data-hesap-btn]')) {
      setTimeout(() => {
        if (!aktifOturumOku()) hesapAc(true);
      }, 220);
    }
  }

  global.CocukHesap = {
    kayitOl,
    girisYap,
    misafirGiris,
    adminYenile,
    kayitKoduUret,
    kayitKoduYukle,
    siralamaGetir,
    aktifOturum: aktifOturumOku,
    kaydet: () => mevcutIlerlemeyiKaydet(true),
    bulutAktifMi,
    hesapAc,
    hesapKapat,
    siralamaAc,
    siralamaKapat,
    bagla
  };

  document.addEventListener('DOMContentLoaded', bagla);
})(window);
