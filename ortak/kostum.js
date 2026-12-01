/* ==========================================================================
   Halp — Knight Online Tarzı Ekipman Giydirme + Seviye (+1..+7) & Rebirth (+1..+5 Reb)
   6 Yuva (Başlık, Üst, Pantolon, Kolluk, Ayakkabı, El Aksesuarı) • 30 Parça
   %100 Çocuk Dostu: Eşyalar asla yanmaz/kırılmaz, her basışta güvenle parlar!
   ========================================================================== */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'cocuk_oyun_halp_ekipman_v2';

  const YUVALAR = [
    { id: 'baslik', ad: 'Başlık', ikon: '👑', taraf: 'sol' },
    { id: 'ust', ad: 'Üst', ikon: '👕', taraf: 'sol' },
    { id: 'pantolon', ad: 'Pantolon', ikon: '👖', taraf: 'sol' },
    { id: 'kolluk', ad: 'Kolluk', ikon: '🧤', taraf: 'sag' },
    { id: 'ayakkabi', ad: 'Ayakkabı', ikon: '👟', taraf: 'sag' },
    { id: 'aksesuar', ad: 'Aksesuar', ikon: '🪄', taraf: 'sag' }
  ];

  const EKIPMANLAR = [
    /* 1. BAŞLIK (5) */
    { id: 'baslik_klasik', yuva: 'baslik', set: 'Klasik', ad: 'Klasik Saç', ikon: '👦', fiyat: 0, aciklama: 'Halp’in sevilen altın saçlı klasik görünümü.' },
    { id: 'baslik_kasif', yuva: 'baslik', set: 'Kaşif', ad: 'Kaşif Şapkası', ikon: '👒', fiyat: 4, aciklama: 'Orman ve dağ keşifleri için macera şapkası!' },
    { id: 'baslik_astronot', yuva: 'baslik', set: 'Uzay', ad: 'Astronot Kaskı', ikon: '👨‍🚀', fiyat: 12, aciklama: 'Parlak camlı ve antenli uzay kaşifi kaskı!' },
    { id: 'baslik_kahraman', yuva: 'baslik', set: 'Kahraman', ad: 'Kahraman Tacı', ikon: '🦸', fiyat: 24, aciklama: 'Altın yıldızlı süper kahraman alın bandı!' },
    { id: 'baslik_ejder', yuva: 'baslik', set: 'Ejder', ad: 'Altın Ejder Tacı', ikon: '👑', fiyat: 42, aciklama: 'Renkli taşlarla ışıldayan efsane kral tacı!' },

    /* 2. ÜST (5) */
    { id: 'ust_klasik', yuva: 'ust', set: 'Klasik', ad: 'Klasik Mont', ikon: '🧥', fiyat: 0, aciklama: 'Halp’in rahat kapüşonlu günlük montu.' },
    { id: 'ust_kasif', yuva: 'ust', set: 'Kaşif', ad: 'Kaşif Yeleği', ikon: '🦺', fiyat: 5, aciklama: 'Doğa rozetli yemyeşil orman kaşifi yeleği!' },
    { id: 'ust_uzay', yuva: 'ust', set: 'Uzay', ad: 'Uzay Kıyafeti', ikon: '🚀', fiyat: 14, aciklama: 'Göğsünde ışıklı kontrol paneli olan uzay giysisi!' },
    { id: 'ust_kahraman', yuva: 'ust', set: 'Kahraman', ad: 'Süper Pelerin', ikon: '🦸', fiyat: 28, aciklama: 'Kırmızı pelerinli ve altın yıldızlı kahraman üstü!' },
    { id: 'ust_ejder', yuva: 'ust', set: 'Ejder', ad: 'Ejder Cübbesi', ikon: '🐉', fiyat: 48, aciklama: 'Mor kanatlı ve altın nişanlı efsane sihir cübbesi!' },

    /* 3. PANTOLON (5) */
    { id: 'pantolon_klasik', yuva: 'pantolon', set: 'Klasik', ad: 'Klasik Pantolon', ikon: '👖', fiyat: 0, aciklama: 'Oyun oynamak için yumuşacık günlük pantolon.' },
    { id: 'pantolon_kasif', yuva: 'pantolon', set: 'Kaşif', ad: 'Doğa Pantolonu', ikon: '🥾', fiyat: 4, aciklama: 'Bol cepli sağlam orman kaşifi pantolonu!' },
    { id: 'pantolon_uzay', yuva: 'pantolon', set: 'Uzay', ad: 'Uzay Pantolonu', ikon: '🛰️', fiyat: 12, aciklama: 'Mavi şeritli hafif astronot pantolonu!' },
    { id: 'pantolon_kahraman', yuva: 'pantolon', set: 'Kahraman', ad: 'Şimşek Pantolon', ikon: '⚡', fiyat: 22, aciklama: 'Süper hızlı koşular için mavi-altın kahraman pantolonu!' },
    { id: 'pantolon_ejder', yuva: 'pantolon', set: 'Ejder', ad: 'Efsane Pantolon', ikon: '✨', fiyat: 38, aciklama: 'Mor ve altın işlemeli büyülü ejder pantolonu!' },

    /* 4. KOLLUK (5) */
    { id: 'kolluk_klasik', yuva: 'kolluk', set: 'Klasik', ad: 'Klasik Bileklik', ikon: '🖐️', fiyat: 0, aciklama: 'Rahat günlük bilek manşetleri.' },
    { id: 'kolluk_kasif', yuva: 'kolluk', set: 'Kaşif', ad: 'Yaprak Kolluk', ikon: '🌿', fiyat: 4, aciklama: 'Tırmanırken elleri koruyan yeşil doğa kolluğu!' },
    { id: 'kolluk_uzay', yuva: 'kolluk', set: 'Uzay', ad: 'Roket Kolluğu', ikon: '🧤', fiyat: 12, aciklama: 'Turkuaz ışıklı uzay yürüyüşü eldiveni!' },
    { id: 'kolluk_kahraman', yuva: 'kolluk', set: 'Kahraman', ad: 'Güç Kolluğu', ikon: '💪', fiyat: 24, aciklama: 'Kırmızı-altın süper kahraman güç kolluğu!' },
    { id: 'kolluk_ejder', yuva: 'kolluk', set: 'Ejder', ad: 'Işık Kolluğu', ikon: '🌟', fiyat: 40, aciklama: 'Yıldız kıvılcımları saçan altın efsane kolluk!' },

    /* 5. AYAKKABI (5) */
    { id: 'ayakkabi_klasik', yuva: 'ayakkabi', set: 'Klasik', ad: 'Spor Ayakkabı', ikon: '👟', fiyat: 0, aciklama: 'Kırmızı-beyaz rahat koşu ayakkabısı.' },
    { id: 'ayakkabi_kasif', yuva: 'ayakkabi', set: 'Kaşif', ad: 'Tırmanış Botu', ikon: '🥾', fiyat: 5, aciklama: 'Dağ ve orman yolları için sağlam kaşif botu!' },
    { id: 'ayakkabi_uzay', yuva: 'ayakkabi', set: 'Uzay', ad: 'Ay Çizmesi', ikon: '🌕', fiyat: 14, aciklama: 'Ay’da zıp zıp zıplatan mavi uzay çizmesi!' },
    { id: 'ayakkabi_kahraman', yuva: 'ayakkabi', set: 'Kahraman', ad: 'Hız Botu', ikon: '⚡', fiyat: 26, aciklama: 'Rüzgar gibi koşturan kırmızı-altın hız botu!' },
    { id: 'ayakkabi_ejder', yuva: 'ayakkabi', set: 'Ejder', ad: 'Kanatlı Bot', ikon: '🪽', fiyat: 44, aciklama: 'Yanında minik altın kanatları olan uçan efsane bot!' },

    /* 6. EL AKSESUARI (5 — Çocuklara uygun, kılıçsız büyülü aksesuarlar) */
    { id: 'aksesuar_klasik', yuva: 'aksesuar', set: 'Klasik', ad: 'Kaşif Bayrağı', ikon: '🚩', fiyat: 0, aciklama: 'Halp’in neşeli turuncu yıldızlı kaşif bayrağı!' },
    { id: 'aksesuar_buyutec', yuva: 'aksesuar', set: 'Kaşif', ad: 'Altın Büyüteç', ikon: '🔍', fiyat: 6, aciklama: 'Böcekleri ve yaprakları inceleyen sihirli büyüteç!' },
    { id: 'aksesuar_fener', yuva: 'aksesuar', set: 'Uzay', ad: 'Uzay Feneri', ikon: '🔦', fiyat: 16, aciklama: 'Karanlık gezegenleri aydınlatan ışın feneri!' },
    { id: 'aksesuar_ruzgargulu', yuva: 'aksesuar', set: 'Kahraman', ad: 'Rüzgar Gülü', ikon: '🌈', fiyat: 30, aciklama: 'Rüzgarla dönen 4 renkli neşeli gökkuşağı gülü!' },
    { id: 'aksesuar_asa', yuva: 'aksesuar', set: 'Ejder', ad: 'Yıldız Asası', ikon: '🪄', fiyat: 55, aciklama: 'İyilik ve neşe saçan efsane altın dilek asası!' }
  ];

  const VARSAYILAN_ACIKLAR = EKIPMANLAR.filter((e) => e.fiyat === 0).map((e) => e.id);
  const VARSAYILAN_GIYILEN = {
    baslik: 'baslik_klasik',
    ust: 'ust_klasik',
    pantolon: 'pantolon_klasik',
    kolluk: 'kolluk_klasik',
    ayakkabi: 'ayakkabi_klasik',
    aksesuar: 'aksesuar_klasik'
  };

  /* +1..+7 normal seviye maliyetleri (100% güvenli, asla yanmaz!) */
  const NORMAL_MALIYET = [0, 2, 3, 4, 5, 6, 8, 10];
  /* +7 -> +1 Reb .. +5 Reb parlama maliyetleri */
  const REBIRTH_MALIYET = [0, 12, 16, 22, 28, 36];

  const dinleyiciler = [];
  let modalEl = null;
  let stilEklendi = false;
  let seciliYuva = 'aksesuar';

  function okuVeri() {
    try {
      const ham = localStorage.getItem(STORAGE_KEY);
      if (ham) {
        const p = JSON.parse(ham);
        if (p && typeof p === 'object') {
          const aciklar = Array.isArray(p.aciklar) ? p.aciklar.slice() : VARSAYILAN_ACIKLAR.slice();
          VARSAYILAN_ACIKLAR.forEach((id) => {
            if (!aciklar.includes(id)) aciklar.push(id);
          });
          return {
            giyilen: Object.assign({}, VARSAYILAN_GIYILEN, p.giyilen || {}),
            aciklar,
            seviyeler: p.seviyeler && typeof p.seviyeler === 'object' ? p.seviyeler : {}
          };
        }
      }
    } catch (_) {}
    return {
      giyilen: Object.assign({}, VARSAYILAN_GIYILEN),
      aciklar: VARSAYILAN_ACIKLAR.slice(),
      seviyeler: {}
    };
  }

  function yazVeri(veri) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(veri)); } catch (_) {}
  }

  function seviyeAl(veri, itemId) {
    const s = veri.seviyeler && veri.seviyeler[itemId];
    return {
      plus: s && Number.isFinite(s.plus) ? Math.max(0, Math.min(7, s.plus)) : 0,
      reb: s && Number.isFinite(s.reb) ? Math.max(0, Math.min(5, s.reb)) : 0
    };
  }

  function seviyeEtiketi(s) {
    if (s.reb > 0) return `+${s.reb} Reb ✨`;
    if (s.plus > 0) return `+${s.plus}`;
    return '+0';
  }

  function bildir() {
    sayaclariGuncelle();
    const aktif = global.CocukHalp ? global.CocukHalp.aktifKostum() : 'klasik';
    dinleyiciler.forEach((fn) => {
      try { fn(aktif); } catch (_) {}
    });
  }

  function stilleriEkle() {
    if (stilEklendi) return;
    stilEklendi = true;
    const style = document.createElement('style');
    style.id = 'halp-kostum-stilleri';
    style.textContent = `
      .kostum-katman {
        position: fixed; inset: 0; background: rgba(24, 30, 52, 0.62);
        backdrop-filter: blur(4px); display: flex; align-items: center;
        justify-content: center; padding: 10px; z-index: 70; overflow: hidden;
      }
      .kostum-katman.gizli { display: none; }
      .kostum-kart {
        width: 100%; max-width: 640px; max-height: 94dvh; overflow-y: auto; overflow-x: hidden;
        background: #FFFDF7; border: 3px solid #FFB74D; border-radius: 26px;
        box-shadow: 0 18px 42px rgba(24, 30, 52, 0.34); padding: 14px;
        display: flex; flex-direction: column; gap: 10px; box-sizing: border-box;
      }
      .kostum-ust {
        position: sticky; top: -14px; z-index: 6;
        background: #FFFDF7; padding: 10px 0 6px; margin-top: -10px;
        display: flex; align-items: center; justify-content: space-between; gap: 8px;
      }
      .kostum-ust h2 { margin: 0; font-size: 1.08rem; font-weight: 900; color: #2B3044; min-width: 0; }
      .kostum-bakiye {
        display: inline-flex; align-items: center; gap: 4px; white-space: nowrap;
        background: #FFF4CC; border: 2px solid #F4C45D; border-radius: 999px;
        padding: 4px 10px; font-size: 0.92rem; font-weight: 900; color: #9A5B00;
      }

      /* Knight Online Paperdoll Düzeni (Sol 3 Yuva + Orta Halp + Sağ 3 Yuva) */
      .ko-sahne {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(108px, 1.3fr) minmax(0, 1fr);
        gap: 6px;
        align-items: center;
        background: radial-gradient(circle at 50% 45%, #FFF8E1 0%, #FDEBC4 100%);
        border: 2.5px solid #F3C463;
        border-radius: 22px;
        padding: 10px 6px;
        overflow: hidden;
      }
      .ko-sutun { display: flex; flex-direction: column; gap: 7px; min-width: 0; }
      .ko-merkez {
        display: flex; flex-direction: column; align-items: center; justify-content: center;
        gap: 4px; text-align: center; min-width: 0;
      }
      .ko-halp-vitrin {
        width: 118px; max-width: 100%; height: 138px; display: flex; align-items: center; justify-content: center;
      }
      .ko-halp-vitrin svg { width: 100%; height: 100%; }
      .ko-halp-vitrin.zipla { animation: kostumZipla 0.45s ease; }
      @keyframes kostumZipla { 0%, 100% { transform: translateY(0) scale(1); } 45% { transform: translateY(-9px) scale(1.07); } }
      .ko-aura-etiket {
        font-size: 0.7rem; font-weight: 900; padding: 3px 8px; border-radius: 999px;
        background: #FFFFFF; border: 2px solid #E5D4AA; color: #5C4924; max-width: 100%;
      }
      .ko-aura-etiket.parlak {
        background: linear-gradient(90deg, #6366F1, #EC4899, #F59E0B);
        border-color: #FFFFFF; color: #FFFFFF;
        box-shadow: 0 2px 10px rgba(236, 72, 153, 0.45);
      }

      .ko-yuva-btn {
        position: relative; width: 100%; min-width: 0;
        min-height: 60px; padding: 5px 3px; border-radius: 14px;
        border: 2.5px solid #DFC99B; background: #FFFFFF;
        display: flex; flex-direction: column; align-items: center; justify-content: center;
        gap: 1px; cursor: pointer; font: inherit; text-align: center;
        box-shadow: 0 3px 0 #DFC99B; transition: transform 0.1s ease, box-shadow 0.2s ease;
      }
      .ko-yuva-btn:active { transform: translateY(2px); }
      .ko-yuva-btn.secili {
        border-color: #FF9F1C; background: #FFF8E6;
        box-shadow: 0 0 0 3px rgba(255, 159, 28, 0.35), 0 3px 0 #D97E00;
      }
      .ko-yuva-ikon { font-size: 1.35rem; line-height: 1.05; }
      .ko-yuva-ad { font-size: 0.66rem; font-weight: 900; color: #475569; line-height: 1.1; }
      .ko-yuva-sev {
        font-size: 0.66rem; font-weight: 900; padding: 1px 6px; border-radius: 999px;
        background: #F1F5F9; color: #475569; margin-top: 1px;
      }
      .ko-yuva-sev.arti { background: #FEF3C7; color: #B45309; }
      .ko-yuva-sev.yedi { background: #F59E0B; color: #FFFFFF; }

      /* REBIRTH (+1..+5 Reb) KATLANARAK ARTAN PARLAMA EFEKTLERİ */
      .ko-yuva-btn.reb-1 {
        border-color: #38BDF8;
        box-shadow: 0 0 10px rgba(56, 189, 248, 0.7), 0 3px 0 #0284C7;
        animation: rebPulse1 2.2s ease-in-out infinite;
      }
      .ko-yuva-btn.reb-1 .ko-yuva-sev { background: #0284C7; color: #FFFFFF; }

      .ko-yuva-btn.reb-2 {
        border-color: #A855F7;
        box-shadow: 0 0 14px rgba(168, 85, 247, 0.8), 0 3px 0 #7E22CE;
        animation: rebPulse2 1.8s ease-in-out infinite;
      }
      .ko-yuva-btn.reb-2 .ko-yuva-sev { background: #7E22CE; color: #FFFFFF; }

      .ko-yuva-btn.reb-3 {
        border-color: #F59E0B; background: #FFFBEB;
        box-shadow: 0 0 18px rgba(245, 158, 11, 0.9), 0 3px 0 #B45309;
        animation: rebPulse3 1.5s ease-in-out infinite;
      }
      .ko-yuva-btn.reb-3 .ko-yuva-sev { background: linear-gradient(90deg, #F59E0B, #EF4444); color: #FFFFFF; }

      .ko-yuva-btn.reb-4 {
        border-color: #10B981; background: #ECFDF5;
        box-shadow: 0 0 22px rgba(16, 185, 129, 0.95), 0 3px 0 #047857;
        animation: rebPulse4 1.3s ease-in-out infinite;
      }
      .ko-yuva-btn.reb-4 .ko-yuva-sev { background: linear-gradient(90deg, #10B981, #06B6D4); color: #FFFFFF; }

      .ko-yuva-btn.reb-5 {
        border-color: #EC4899;
        background: linear-gradient(135deg, #FFF1F2, #FEF9C3, #E0F2FE);
        box-shadow: 0 0 26px rgba(236, 72, 153, 0.95), 0 0 12px rgba(250, 204, 21, 0.9);
        animation: rebPulse5 1.1s ease-in-out infinite;
      }
      .ko-yuva-btn.reb-5 .ko-yuva-sev { background: linear-gradient(90deg, #EC4899, #8B5CF6, #F59E0B); color: #FFFFFF; }

      @keyframes rebPulse1 { 0%,100% { box-shadow: 0 0 8px rgba(56,189,248,0.55), 0 3px 0 #0284C7; } 50% { box-shadow: 0 0 16px rgba(56,189,248,0.95), 0 3px 0 #0284C7; } }
      @keyframes rebPulse2 { 0%,100% { box-shadow: 0 0 10px rgba(168,85,247,0.6), 0 3px 0 #7E22CE; } 50% { box-shadow: 0 0 20px rgba(192,132,252,1), 0 3px 0 #7E22CE; } }
      @keyframes rebPulse3 { 0%,100% { box-shadow: 0 0 12px rgba(245,158,11,0.7), 0 3px 0 #B45309; } 50% { box-shadow: 0 0 24px rgba(250,204,21,1), 0 3px 0 #B45309; } }
      @keyframes rebPulse4 { 0%,100% { box-shadow: 0 0 14px rgba(16,185,129,0.75), 0 3px 0 #047857; } 50% { box-shadow: 0 0 26px rgba(52,211,153,1), 0 3px 0 #047857; } }
      @keyframes rebPulse5 { 0%,100% { box-shadow: 0 0 18px rgba(236,72,153,0.85), 0 0 10px rgba(56,189,248,0.8); } 50% { box-shadow: 0 0 30px rgba(250,204,21,1), 0 0 18px rgba(236,72,153,1); } }

      /* Sihirli Yıldız Örsü (Seviye Atlat + Rebirth Paneli) */
      .ko-ors-panel {
        background: linear-gradient(135deg, #EEF6FF 0%, #F5ECFF 100%);
        border: 2.5px solid #B7CCF8;
        border-radius: 20px;
        padding: 10px 12px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .ko-ors-ust {
        display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;
      }
      .ko-ors-baslik { font-size: 0.94rem; font-weight: 900; color: #1E3A8A; }
      .ko-ors-alt { font-size: 0.78rem; font-weight: 800; color: #475569; }
      .ko-sev-cubuk {
        display: flex; gap: 3px; width: 100%;
      }
      .ko-sev-adim {
        flex: 1; height: 8px; border-radius: 999px; background: #E2E8F0;
      }
      .ko-sev-adim.dolu { background: #F59E0B; }
      .ko-sev-adim.reb-dolu { background: linear-gradient(90deg, #EC4899, #8B5CF6, #38BDF8); }

      .ko-ors-btn {
        width: 100%; min-height: 52px; border-radius: 16px; border: 2.5px solid #D97706;
        background: linear-gradient(180deg, #FFB703 0%, #F59E0B 100%);
        color: #FFFFFF; font: inherit; font-size: 0.96rem; font-weight: 900;
        cursor: pointer; box-shadow: 0 4px 0 #B45309;
        transition: transform 0.1s ease;
      }
      .ko-ors-btn:active { transform: translateY(2px); }
      .ko-ors-btn.rebirth-hazir {
        border-color: #7E22CE;
        background: linear-gradient(90deg, #8B5CF6 0%, #EC4899 50%, #F59E0B 100%);
        box-shadow: 0 4px 0 #6B21A8, 0 0 16px rgba(236, 72, 153, 0.55);
      }
      .ko-ors-btn.max-reb {
        border-color: #10B981;
        background: linear-gradient(90deg, #10B981, #06B6D4);
        box-shadow: 0 3px 0 #047857;
        cursor: default;
      }

      /* Alt Seçili Yuva Parçaları Listesi */
      .ko-liste-baslik {
        font-size: 0.86rem; font-weight: 900; color: #334155;
        display: flex; align-items: center; justify-content: space-between;
      }
      .kostum-izgara {
        display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px;
      }
      @media (min-width: 560px) {
        .kostum-izgara { grid-template-columns: repeat(5, minmax(0, 1fr)); }
      }
      .kostum-oge {
        min-height: 88px; border-radius: 16px; border: 2.5px solid #E8DEC9;
        background: #FFFFFF; padding: 8px 6px;
        display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px;
        cursor: pointer; text-align: center; font: inherit;
        box-shadow: 0 3px 0 #E8DEC9; transition: transform 0.1s ease;
      }
      .kostum-oge:active { transform: translateY(2px); }
      .kostum-oge.secili {
        border-color: #22A559; background: #E9FBF0; box-shadow: 0 3px 0 #1B8747;
      }
      .kostum-oge.kilitli { background: #FAF7F0; }
      .kostum-oge-ikon { font-size: 1.55rem; line-height: 1; }
      .kostum-oge-ad { font-size: 0.76rem; font-weight: 900; color: #2B3044; line-height: 1.15; }
      .kostum-oge-durum {
        font-size: 0.7rem; font-weight: 900; padding: 2px 7px; border-radius: 999px;
      }
      .kostum-oge.secili .kostum-oge-durum { background: #22A559; color: #FFFFFF; }
      .kostum-oge.acik .kostum-oge-durum { background: #E8F4FF; color: #1E5BB8; }
      .kostum-oge.kilitli .kostum-oge-durum { background: #FFF2CC; color: #9A5B00; }

      .kostum-mesaj {
        text-align: center; font-size: 0.86rem; font-weight: 900; color: #9A5B00;
        background: #FFF6DC; border: 2px solid #F4C45D; border-radius: 14px; padding: 7px 10px;
      }
      .kostum-mesaj.gizli { display: none; }
    `;
    document.head.appendChild(style);
  }

  function modalOlustur() {
    if (modalEl) return modalEl;
    stilleriEkle();

    const div = document.createElement('div');
    div.id = 'kostum-katman';
    div.className = 'kostum-katman gizli';
    div.setAttribute('role', 'dialog');
    div.setAttribute('aria-modal', 'true');
    div.setAttribute('aria-labelledby', 'kostum-baslik');

    div.innerHTML = `
      <div class="kostum-kart">
        <div class="kostum-ust">
          <h2 id="kostum-baslik">🛡️ Halp'i Giydir & Parlat</h2>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="kostum-bakiye" aria-label="Yıldız bakiyesi">★ <span id="kostum-bakiye-sayi">0</span></span>
            <button type="button" id="btn-kostum-kapat" class="ikon-btn kare" aria-label="Kapat">
              <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <path d="M8 8L20 20M20 8L8 20" stroke="#2B3044" stroke-width="3" stroke-linecap="round"/>
              </svg>
            </button>
          </div>
        </div>

        <div class="ko-sahne">
          <div id="ko-sol-yuvalar" class="ko-sutun"></div>
          <div class="ko-merkez">
            <div id="kostum-halp-vitrin" class="ko-halp-vitrin"></div>
            <span id="ko-aura-etiket" class="ko-aura-etiket">Normal Donanım</span>
          </div>
          <div id="ko-sag-yuvalar" class="ko-sutun"></div>
        </div>

        <div id="kostum-mesaj" class="kostum-mesaj gizli" role="status" aria-live="polite"></div>
        <div id="ko-ors-panel" class="ko-ors-panel"></div>

        <div class="ko-liste-baslik">
          <span id="ko-liste-baslik-yazi">🪄 Aksesuar Seçenekleri</span>
          <span id="ko-liste-sayac">1/5</span>
        </div>
        <div id="kostum-izgara" class="kostum-izgara"></div>
      </div>
    `;

    div.addEventListener('click', (e) => {
      if (e.target === div) kapat();
    });
    div.querySelector('#btn-kostum-kapat').addEventListener('click', () => {
      if (global.CocukSes) global.CocukSes.tikla();
      kapat();
    });

    document.body.appendChild(div);
    modalEl = div;
    return modalEl;
  }

  function mesajGoster(metin) {
    if (!modalEl) return;
    const m = modalEl.querySelector('#kostum-mesaj');
    if (!metin) { m.classList.add('gizli'); return; }
    m.textContent = metin;
    m.classList.remove('gizli');
  }

  function modalCiz(ziplat) {
    const el = modalOlustur();
    const veri = okuVeri();
    const bakiye = global.CocukYildiz ? global.CocukYildiz.bakiye() : 0;

    el.querySelector('#kostum-baslik').textContent = `🛡️ Halp'i Giydir (${veri.aciklar.length}/${EKIPMANLAR.length})`;
    el.querySelector('#kostum-bakiye-sayi').textContent = String(bakiye);

    /* Merkez Halp + Toplam Rebirth Parıltısı */
    const vitrin = el.querySelector('#kostum-halp-vitrin');
    if (global.CocukHalp) {
      vitrin.innerHTML = global.CocukHalp.tamSvg(ziplat ? 'sevinc' : 'mutlu', veri);
      const rebInfo = global.CocukHalp.rebirthBilgisi(veri);
      const auraEl = el.querySelector('#ko-aura-etiket');
      if (rebInfo.maxReb > 0) {
        auraEl.textContent = `✨ +${rebInfo.maxReb} Reb Parıltı! (${rebInfo.rebParca}/6 Parça)`;
        auraEl.className = 'ko-aura-etiket parlak';
      } else {
        auraEl.textContent = '✨ +7 olunca Rebirth Parlar!';
        auraEl.className = 'ko-aura-etiket';
      }
    }
    if (ziplat) {
      vitrin.classList.remove('zipla');
      void vitrin.offsetWidth;
      vitrin.classList.add('zipla');
    }

    /* Sol ve Sağ 6 Yuva (Knight Online Paperdoll) */
    const solEl = el.querySelector('#ko-sol-yuvalar');
    const sagEl = el.querySelector('#ko-sag-yuvalar');
    solEl.innerHTML = '';
    sagEl.innerHTML = '';

    YUVALAR.forEach((y) => {
      const giyilenId = veri.giyilen[y.id];
      const parca = EKIPMANLAR.find((e) => e.id === giyilenId) || EKIPMANLAR.find((e) => e.yuva === y.id);
      const sev = seviyeAl(veri, parca.id);
      const rebSinif = sev.reb > 0 ? ` reb-${sev.reb}` : '';
      const sevSinif = sev.reb > 0 ? '' : (sev.plus === 7 ? ' yedi' : (sev.plus > 0 ? ' arti' : ''));

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `ko-yuva-btn${seciliYuva === y.id ? ' secili' : ''}${rebSinif}`;
      btn.dataset.yuva = y.id;
      btn.setAttribute('aria-label', `${y.ad}: ${parca.ad} ${seviyeEtiketi(sev)}`);
      btn.innerHTML = `
        <span class="ko-yuva-ikon" aria-hidden="true">${parca.ikon}</span>
        <span class="ko-yuva-ad">${y.ad}</span>
        <span class="ko-yuva-sev${sevSinif}">${seviyeEtiketi(sev)}</span>
      `;
      btn.addEventListener('click', () => {
        seciliYuva = y.id;
        if (global.CocukSes) global.CocukSes.tikla();
        mesajGoster('');
        modalCiz(false);
      });
      if (y.taraf === 'sol') solEl.appendChild(btn);
      else sagEl.appendChild(btn);
    });

    /* Sihirli Yıldız Örsü (Seçili Yuvadaki Giyili Parçayı Yükselt / Rebirth Bas) */
    const aktifYuvaBilgi = YUVALAR.find((y) => y.id === seciliYuva) || YUVALAR[0];
    const aktifParcaId = veri.giyilen[seciliYuva];
    const aktifParca = EKIPMANLAR.find((e) => e.id === aktifParcaId) || EKIPMANLAR.find((e) => e.yuva === seciliYuva);
    const sev = seviyeAl(veri, aktifParca.id);

    let cubukHtml = '<div class="ko-sev-cubuk">';
    if (sev.reb === 0) {
      for (let i = 1; i <= 7; i++) {
        cubukHtml += `<span class="ko-sev-adim${i <= sev.plus ? ' dolu' : ''}"></span>`;
      }
    } else {
      for (let i = 1; i <= 5; i++) {
        cubukHtml += `<span class="ko-sev-adim${i <= sev.reb ? ' reb-dolu' : ''}"></span>`;
      }
    }
    cubukHtml += '</div>';

    let btnMetin = '';
    let btnSinif = 'ko-ors-btn';
    let altBilgi = '';

    if (sev.reb === 0 && sev.plus < 7) {
      const hedef = sev.plus + 1;
      const maliyet = NORMAL_MALIYET[hedef];
      btnMetin = `🔨 Seviye Atlat (+${sev.plus} → +${hedef}) • ★ ${maliyet}`;
      altBilgi = `+7 olunca ✨ REBIRTH açılır ve parlamaya başlar!`;
    } else if (sev.reb === 0 && sev.plus === 7) {
      const maliyet = REBIRTH_MALIYET[1];
      btnMetin = `✨ REBIRTH BAS! (+7 → +1 Reb Parlama!) • ★ ${maliyet}`;
      btnSinif = 'ko-ors-btn rebirth-hazir';
      altBilgi = `Harika! +7 tamamlandı — şimdi +1 Reb basıp parlat!`;
    } else if (sev.reb > 0 && sev.reb < 5) {
      const hedefReb = sev.reb + 1;
      const maliyet = REBIRTH_MALIYET[hedefReb];
      btnMetin = `🌟 REBIRTH PARLAT! (+${sev.reb} Reb → +${hedefReb} Reb!) • ★ ${maliyet}`;
      btnSinif = 'ko-ors-btn rebirth-hazir';
      altBilgi = `Rebirth bastıkça ${aktifParca.ad} ve Halp daha çok parlar!`;
    } else {
      btnMetin = `🌈 EFSANE +5 REB MAKSİMUM PARILTI!`;
      btnSinif = 'ko-ors-btn max-reb';
      altBilgi = `Bu parça en yüksek Gökkuşağı Rebirth parıltısına ulaştı!`;
    }

    const orsEl = el.querySelector('#ko-ors-panel');
    orsEl.innerHTML = `
      <div class="ko-ors-ust">
        <span class="ko-ors-baslik">${aktifParca.ikon} ${aktifParca.ad} (${seviyeEtiketi(sev)})</span>
        <span class="ko-ors-alt">${aktifYuvaBilgi.ad} Yuvası</span>
      </div>
      ${cubukHtml}
      <div class="ko-ors-alt">${altBilgi}</div>
      <button type="button" id="btn-ko-yukselt" class="${btnSinif}">${btnMetin}</button>
    `;

    orsEl.querySelector('#btn-ko-yukselt').addEventListener('click', () => parcaYukselt(aktifParca));

    /* Seçili Yuvanın 5 Parçası (Sırayla Al & Donat) */
    const yuvaParcalari = EKIPMANLAR.filter((e) => e.yuva === seciliYuva);
    const acikSayi = yuvaParcalari.filter((e) => veri.aciklar.includes(e.id)).length;
    el.querySelector('#ko-liste-baslik-yazi').textContent = `${aktifYuvaBilgi.ikon} ${aktifYuvaBilgi.ad} Seçenekleri`;
    el.querySelector('#ko-liste-sayac').textContent = `${acikSayi}/${yuvaParcalari.length}`;

    const izgara = el.querySelector('#kostum-izgara');
    izgara.innerHTML = '';
    yuvaParcalari.forEach((p) => {
      const acik = veri.aciklar.includes(p.id);
      const secili = veri.giyilen[seciliYuva] === p.id;
      const pSev = seviyeAl(veri, p.id);
      const sevYazi = (pSev.reb > 0 || pSev.plus > 0) ? ` ${seviyeEtiketi(pSev)}` : '';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'kostum-oge ' + (secili ? 'secili' : (acik ? 'acik' : 'kilitli'));
      btn.dataset.ekipmanId = p.id;
      btn.innerHTML = `
        <span class="kostum-oge-ikon" aria-hidden="true">${p.ikon}</span>
        <span class="kostum-oge-ad">${p.ad}${sevYazi}</span>
        <span class="kostum-oge-durum">${secili ? '✓ Giydi' : (acik ? 'Giydir' : `★ ${p.fiyat}`)}</span>
      `;
      btn.addEventListener('click', () => parcaSecVeyaAl(p));
      izgara.appendChild(btn);
    });
  }

  function parcaSecVeyaAl(p) {
    const veri = okuVeri();
    if (veri.aciklar.includes(p.id)) {
      veri.giyilen[p.yuva] = p.id;
      yazVeri(veri);
      mesajGoster(`${p.ikon} ${p.ad} giydirildi! Şimdi üstten seviye atlatıp parlatabilirsin!`);
      if (global.CocukSes) global.CocukSes.tikla();
      modalCiz(true);
      bildir();
      return;
    }

    const bakiye = global.CocukYildiz ? global.CocukYildiz.bakiye() : 0;
    if (bakiye < p.fiyat) {
      const eksik = p.fiyat - bakiye;
      mesajGoster(`${p.ad} için ${eksik} yıldız daha gerekli! Oyun oynayıp yıldız toplayalım!`);
      if (global.CocukSes) {
        global.CocukSes.nazikUyari();
        global.CocukSes.halpKonus('kart_yetersiz');
      }
      return;
    }

    if (global.CocukYildiz && global.CocukYildiz.harca(p.fiyat)) {
      veri.aciklar.push(p.id);
      veri.giyilen[p.yuva] = p.id;
      yazVeri(veri);
      mesajGoster(`🎉 Yaşasın! ${p.ikon} ${p.ad} alındı ve Halp hemen giydi!`);
      if (global.CocukSes) {
        global.CocukSes.odulAc();
        setTimeout(() => global.CocukSes.halpKonus(Math.random() < 0.5 ? 'harika_1' : 'harika_2'), 340);
      }
      if (global.CocukKonfeti) global.CocukKonfeti.patlat(70);
      modalCiz(true);
      bildir();
    }
  }

  function parcaYukselt(p) {
    const veri = okuVeri();
    const sev = seviyeAl(veri, p.id);

    if (sev.reb >= 5) {
      mesajGoster(`🌈 ${p.ad} zaten Efsane +5 Reb maksimum parıltıda!`);
      if (global.CocukSes) global.CocukSes.yerlestir();
      return;
    }

    let maliyet = 0;
    let rebirthMi = false;
    let yeniPlus = sev.plus;
    let yeniReb = sev.reb;

    if (sev.reb === 0 && sev.plus < 7) {
      yeniPlus = sev.plus + 1;
      maliyet = NORMAL_MALIYET[yeniPlus];
    } else if (sev.reb === 0 && sev.plus === 7) {
      rebirthMi = true;
      yeniReb = 1;
      maliyet = REBIRTH_MALIYET[1];
    } else {
      rebirthMi = true;
      yeniReb = sev.reb + 1;
      maliyet = REBIRTH_MALIYET[yeniReb];
    }

    const bakiye = global.CocukYildiz ? global.CocukYildiz.bakiye() : 0;
    if (bakiye < maliyet) {
      const eksik = maliyet - bakiye;
      mesajGoster(`Yükseltmek için ${eksik} yıldız daha lazım! Oyun oynayıp yıldız kazanalım!`);
      if (global.CocukSes) {
        global.CocukSes.nazikUyari();
        global.CocukSes.halpKonus('kart_yetersiz');
      }
      return;
    }

    if (global.CocukYildiz && global.CocukYildiz.harca(maliyet)) {
      if (!veri.seviyeler) veri.seviyeler = {};
      veri.seviyeler[p.id] = { plus: yeniPlus, reb: yeniReb };
      yazVeri(veri);

      if (rebirthMi) {
        mesajGoster(`✨ VAY CANINA! ${p.ikon} ${p.ad} artık +${yeniReb} REB oldu ve ışıl ışıl parlıyor!`);
        if (global.CocukSes) {
          global.CocukSes.rebirthParlat();
          setTimeout(() => global.CocukSes.halpKonus(Math.random() < 0.5 ? 'harika_1' : 'harika_2'), 480);
        }
        if (global.CocukKonfeti) global.CocukKonfeti.patlat(110);
      } else {
        const ek = yeniPlus === 7 ? ' Artık ✨ REBIRTH basabilirsin!' : '';
        mesajGoster(`🔨 Süper! ${p.ikon} ${p.ad} +${yeniPlus} seviyesine yükseldi!${ek}`);
        if (global.CocukSes) global.CocukSes.orsYukselt();
        if (global.CocukKonfeti) global.CocukKonfeti.patlat(45);
      }

      modalCiz(true);
      bildir();
    }
  }

  function sayaclariGuncelle() {
    const veri = okuVeri();
    const reb = global.CocukHalp ? global.CocukHalp.rebirthBilgisi(veri).maxReb : 0;
    const metin = reb > 0 ? `${veri.aciklar.length}/${EKIPMANLAR.length} • +${reb}R✨` : `${veri.aciklar.length}/${EKIPMANLAR.length}`;
    document.querySelectorAll('[data-kostum-sayac]').forEach((el) => {
      el.textContent = metin;
    });
  }

  function ac() {
    const el = modalOlustur();
    mesajGoster('');
    modalCiz(false);
    el.classList.remove('gizli');
  }

  function kapat() {
    if (modalEl) modalEl.classList.add('gizli');
  }

  function bagla() {
    sayaclariGuncelle();
    document.querySelectorAll('[data-kostum-btn]').forEach((btn) => {
      if (btn.dataset.kostumBagli) return;
      btn.dataset.kostumBagli = '1';
      btn.addEventListener('click', () => {
        if (global.CocukSes) global.CocukSes.tikla();
        ac();
      });
    });
  }

  global.CocukKostum = {
    YUVALAR,
    EKIPMANLAR,
    KOSTUMLER: EKIPMANLAR,
    aktifId() {
      return global.CocukHalp ? global.CocukHalp.aktifKostum() : 'klasik';
    },
    durum() {
      return okuVeri();
    },
    ac,
    kapat,
    bagla,
    dinle(fn) {
      if (typeof fn === 'function') dinleyiciler.push(fn);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bagla);
  } else {
    bagla();
  }
})(window);

