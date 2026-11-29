/* ==========================================================================
   Çocuk Oyun — Matematik ve Örüntü Macerası (oyunlar/matematik/game.js)
   - Oyun öncesi isim, görsel tema ve dünya/konu seçimi
   - 60 bölümlü (3 dünya × 20 bölüm) Candy Crush Saga tarzı macera haritası:
     • Dünya 1 (1–20): Sayma Bahçesi (dokunarak 1–10 sayma)
     • Dünya 2 (21–40): Örüntü Ormanı (ABAB, AAB, ABC, AABB görsel örüntüler)
     • Dünya 3 (41–60): İşlem Galaksisi (görsel toplama & çıkarma)
   - Halp'in onaylı 6 yaş erkek çocuk sesiyle geri bildirim, ipucu ve bölüm sonu bilgisi
   - Ortak yıldız cüzdanı (CocukYildiz) ile tüm oyunlarda birleşik yıldız bakiyesi
   ========================================================================== */
(function () {
  'use strict';

  const PROGRESS_KEY = 'cocuk_oyun_matematik_saga_v1';
  const TEMA_KEY = 'cocuk_oyun_matematik_tema_v1';
  const TUR_SAYISI = 5;

  /* ========================================================================
     1. 3 Dünya ve 60 İlerlemeli Bölüm (Her Dünyada 20 Bölüm)
     ======================================================================== */
  const DUNYALAR = [
    {
      id: 'dunya-1',
      sinif: 'dunya-sayma',
      btnSinif: 'dunya-1',
      ad: 'Sayma Bahçesi',
      kisaAd: 'Sayma',
      boyutEtiket: '1–10 Say',
      altAciklama: 'Nesnelere dokunarak say ve doğru sayıyı seç!',
      ilkBolum: 1,
      sonBolum: 20
    },
    {
      id: 'dunya-2',
      sinif: 'dunya-oruntu',
      btnSinif: 'dunya-2',
      ad: 'Örüntü Ormanı',
      kisaAd: 'Örüntü',
      boyutEtiket: 'Sırayı Bul',
      altAciklama: 'Sıradaki şekli tahmin et ve örüntüyü tamamla!',
      ilkBolum: 21,
      sonBolum: 40
    },
    {
      id: 'dunya-3',
      sinif: 'dunya-islem',
      btnSinif: 'dunya-3',
      ad: 'İşlem Galaksisi',
      kisaAd: 'İşlem',
      boyutEtiket: '+ ve −',
      altAciklama: 'Görsel toplama ve çıkarma ile yıldızları topla!',
      ilkBolum: 41,
      sonBolum: 60
    }
  ];

  function bolumListesiOlustur() {
    const liste = [];

    // Dünya 1: Sayma (Bölüm 1–20)
    for (let i = 0; i < 20; i++) {
      const no = 1 + i;
      const minSay = i < 6 ? 1 : i < 13 ? 2 : 4;
      const maxSay = i < 6 ? 5 : i < 13 ? 8 : 10;
      const h3 = 32 + Math.floor(i / 2) * 3;
      liste.push({
        no,
        dunyaId: 'dunya-1',
        tip: 'sayma',
        konuKisa: 'Sayma',
        minSay,
        maxSay,
        hedef3: h3,
        hedef2: Math.round(h3 * 1.75)
      });
    }

    // Dünya 2: Örüntü (Bölüm 21–40)
    for (let i = 0; i < 20; i++) {
      const no = 21 + i;
      const mod = i < 6 ? 'abab' : i < 13 ? 'aab' : 'abc';
      const h3 = 36 + Math.floor(i / 2) * 3;
      liste.push({
        no,
        dunyaId: 'dunya-2',
        tip: 'oruntu',
        konuKisa: 'Örüntü',
        oruntuMod: mod,
        hedef3: h3,
        hedef2: Math.round(h3 * 1.75)
      });
    }

    // Dünya 3: Toplama ve Çıkarma (Bölüm 41–60)
    for (let i = 0; i < 20; i++) {
      const no = 41 + i;
      const islemMod = i < 8 ? 'toplama' : i < 14 ? 'cikarma' : 'karisik';
      const maksToplam = i < 4 ? 6 : i < 10 ? 9 : 12;
      const h3 = 44 + Math.floor(i / 2) * 4;
      liste.push({
        no,
        dunyaId: 'dunya-3',
        tip: 'islem',
        konuKisa: islemMod === 'toplama' ? 'Toplama' : islemMod === 'cikarma' ? 'Çıkarma' : '+ / −',
        islemMod,
        maksToplam,
        hedef3: h3,
        hedef2: Math.round(h3 * 1.75)
      });
    }

    return liste;
  }

  const BOLUMLER = bolumListesiOlustur();

  const SAGA_NOKTALAR = [
    { x: 20, y: 5.5 },  { x: 52, y: 7.0 },  { x: 82, y: 10.5 },
    { x: 64, y: 16.5 }, { x: 24, y: 18.5 },
    { x: 18, y: 26.0 }, { x: 52, y: 27.5 }, { x: 82, y: 31.5 },
    { x: 64, y: 37.5 }, { x: 24, y: 39.5 },
    { x: 18, y: 47.0 }, { x: 52, y: 48.5 }, { x: 82, y: 52.5 },
    { x: 64, y: 58.5 }, { x: 24, y: 60.5 },
    { x: 18, y: 68.0 }, { x: 52, y: 69.5 }, { x: 82, y: 73.5 },
    { x: 56, y: 82.0 }, { x: 24, y: 90.0 }
  ];

  /* ========================================================================
     2. 4 Sevimli Görsel Tema × 6 Özel Kod İçi SVG
     ======================================================================== */
  const TEMALAR = {
    meyveler: {
      id: 'meyveler',
      ad: 'Meyveler',
      semboller: [
        {
          id: 'elma', ad: 'Elma',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M32 16V10" stroke="#7A4B2A" stroke-width="3" stroke-linecap="round"/>
            <path d="M33 13C38 8 44 9 45 13C41 16 36 16 33 13Z" fill="#2EC982"/>
            <path d="M32 18C21 16 13 24 14 36C15 48 24 55 32 52C40 55 49 48 50 36C51 24 43 16 32 18Z" fill="#FF595E" stroke="#C92A33" stroke-width="2.4"/>
            <circle cx="24" cy="29" r="3.2" fill="#FFFFFF" opacity="0.45"/>
          </svg>`
        },
        {
          id: 'muz', ad: 'Muz',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M15 42C25 51 45 44 50 18C47 15 43 15 42 18C38 33 26 40 17 36C14 35 13 40 15 42Z" fill="#FFD93D" stroke="#C99700" stroke-width="2.4" stroke-linejoin="round"/>
            <path d="M48 13L51 17" stroke="#7A4B2A" stroke-width="3" stroke-linecap="round"/>
          </svg>`
        },
        {
          id: 'cilek', ad: 'Çilek',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M20 19C27 12 37 12 44 19L36 21L32 16L28 21Z" fill="#2EC982"/>
            <path d="M17 24C17 17 47 17 47 24C47 39 37 54 32 54C27 54 17 39 17 24Z" fill="#FF4D6D" stroke="#C42544" stroke-width="2.4"/>
            <circle cx="25" cy="29" r="1.8" fill="#FFE066"/><circle cx="32" cy="27" r="1.8" fill="#FFE066"/><circle cx="39" cy="29" r="1.8" fill="#FFE066"/>
            <circle cx="28" cy="38" r="1.8" fill="#FFE066"/><circle cx="36" cy="38" r="1.8" fill="#FFE066"/><circle cx="32" cy="46" r="1.8" fill="#FFE066"/>
          </svg>`
        },
        {
          id: 'portakal', ad: 'Portakal',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M32 14C37 8 44 9 45 14C40 17 35 16 32 14Z" fill="#2EC982"/>
            <circle cx="32" cy="35" r="19" fill="#FF9F1C" stroke="#D17400" stroke-width="2.4"/>
            <circle cx="24" cy="27" r="3.5" fill="#FFE099" opacity="0.65"/>
          </svg>`
        },
        {
          id: 'karpuz', ad: 'Karpuz',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M10 28A22 22 0 0 0 54 28Z" fill="#2EC982" stroke="#198F58" stroke-width="2.4"/>
            <path d="M14 28A18 18 0 0 0 50 28Z" fill="#FFFFFF"/>
            <path d="M17 28A15 15 0 0 0 47 28Z" fill="#FF595E"/>
            <circle cx="25" cy="34" r="1.9" fill="#2B3044"/><circle cx="32" cy="37" r="1.9" fill="#2B3044"/><circle cx="39" cy="34" r="1.9" fill="#2B3044"/>
          </svg>`
        },
        {
          id: 'uzum', ad: 'Üzüm',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M32 12V18" stroke="#7A4B2A" stroke-width="3" stroke-linecap="round"/>
            <path d="M33 15C38 10 44 12 43 16C39 18 35 18 33 15Z" fill="#2EC982"/>
            <g fill="#8A5CF6" stroke="#5B34B8" stroke-width="2">
              <circle cx="25" cy="24" r="7"/><circle cx="39" cy="24" r="7"/>
              <circle cx="21" cy="35" r="7"/><circle cx="32" cy="35" r="7"/><circle cx="43" cy="35" r="7"/>
              <circle cx="27" cy="46" r="7"/><circle cx="37" cy="46" r="7"/>
            </g>
          </svg>`
        }
      ]
    },
    hayvanlar: {
      id: 'hayvanlar',
      ad: 'Hayvanlar',
      semboller: [
        {
          id: 'aslan', ad: 'Aslan',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <circle cx="32" cy="32" r="24" fill="#FF9F1C"/>
            <circle cx="32" cy="33" r="16" fill="#FFD166" stroke="#C97000" stroke-width="2"/>
            <circle cx="26" cy="31" r="2.6" fill="#2B3044"/><circle cx="38" cy="31" r="2.6" fill="#2B3044"/>
            <path d="M29 36H35L32 39Z" fill="#C45D18"/>
            <path d="M28 42Q32 45 36 42" stroke="#2B3044" stroke-width="2" stroke-linecap="round"/>
          </svg>`
        },
        {
          id: 'kurbaga', ad: 'Kurbağa',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <circle cx="22" cy="20" r="8" fill="#52D17A" stroke="#238C47" stroke-width="2.2"/>
            <circle cx="42" cy="20" r="8" fill="#52D17A" stroke="#238C47" stroke-width="2.2"/>
            <circle cx="22" cy="20" r="4" fill="#FFFFFF"/><circle cx="42" cy="20" r="4" fill="#FFFFFF"/>
            <circle cx="22" cy="20" r="2" fill="#2B3044"/><circle cx="42" cy="20" r="2" fill="#2B3044"/>
            <ellipse cx="32" cy="38" rx="20" ry="15" fill="#52D17A" stroke="#238C47" stroke-width="2.2"/>
            <path d="M24 39Q32 46 40 39" stroke="#238C47" stroke-width="2.4" stroke-linecap="round"/>
          </svg>`
        },
        {
          id: 'ari', ad: 'Arı',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <ellipse cx="26" cy="19" rx="9" ry="5.5" transform="rotate(-20 26 19)" fill="#DFF4FF" stroke="#74B9FF" stroke-width="2"/>
            <ellipse cx="38" cy="19" rx="9" ry="5.5" transform="rotate(20 38 19)" fill="#DFF4FF" stroke="#74B9FF" stroke-width="2"/>
            <ellipse cx="32" cy="38" rx="18" ry="14" fill="#FFD133" stroke="#2B3044" stroke-width="2.2"/>
            <path d="M27 25V51M37 25V51" stroke="#2B3044" stroke-width="4.5"/>
            <circle cx="20" cy="36" r="2.4" fill="#2B3044"/>
          </svg>`
        },
        {
          id: 'penguen', ad: 'Penguen',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <ellipse cx="32" cy="35" rx="17" ry="21" fill="#2F3B52"/>
            <ellipse cx="32" cy="39" rx="11" ry="15" fill="#FFFFFF"/>
            <circle cx="26" cy="27" r="2.4" fill="#2B3044"/><circle cx="38" cy="27" r="2.4" fill="#2B3044"/>
            <path d="M28 31H36L32 37Z" fill="#FF9F1C"/>
          </svg>`
        },
        {
          id: 'ahtapot', ad: 'Ahtapot',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M16 48C14 40 21 38 22 44M24 52C24 43 29 42 30 48M34 48C35 42 40 43 40 52M42 44C43 38 50 40 48 48" stroke="#9B6BFF" stroke-width="5.5" stroke-linecap="round"/>
            <circle cx="32" cy="28" r="16" fill="#B185FF" stroke="#683CC9" stroke-width="2.2"/>
            <circle cx="26" cy="27" r="2.6" fill="#2B3044"/><circle cx="38" cy="27" r="2.6" fill="#2B3044"/>
            <path d="M28 33Q32 37 36 33" stroke="#2B3044" stroke-width="2" stroke-linecap="round"/>
          </svg>`
        },
        {
          id: 'panda', ad: 'Panda',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <circle cx="17" cy="18" r="7.5" fill="#2B3044"/><circle cx="47" cy="18" r="7.5" fill="#2B3044"/>
            <circle cx="32" cy="35" r="19" fill="#FFFFFF" stroke="#2B3044" stroke-width="2.4"/>
            <ellipse cx="24" cy="33" rx="5.5" ry="6.5" transform="rotate(-15 24 33)" fill="#2B3044"/>
            <ellipse cx="40" cy="33" rx="5.5" ry="6.5" transform="rotate(15 40 33)" fill="#2B3044"/>
            <circle cx="24" cy="32" r="2" fill="#FFFFFF"/><circle cx="40" cy="32" r="2" fill="#FFFFFF"/>
            <ellipse cx="32" cy="40" rx="3.8" ry="2.6" fill="#2B3044"/>
          </svg>`
        }
      ]
    },
    uzay: {
      id: 'uzay',
      ad: 'Uzay',
      semboller: [
        {
          id: 'yildiz', ad: 'Yıldız',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M32 7L39.2 22.4L56 24.5L43.6 36.2L46.8 53L32 44.8L17.2 53L20.4 36.2L8 24.5L24.8 22.4L32 7Z" fill="#FFC933" stroke="#D69B00" stroke-width="2.6" stroke-linejoin="round"/>
          </svg>`
        },
        {
          id: 'roket', ad: 'Roket',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M22 42L14 50L25 49Z" fill="#FF595E"/><path d="M42 42L50 50L39 49Z" fill="#FF595E"/>
            <path d="M32 9C42 17 44 33 41 47H23C20 33 22 17 32 9Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="2.4" stroke-linejoin="round"/>
            <path d="M26 17H38L32 9Z" fill="#FF595E"/>
            <circle cx="32" cy="29" r="5.5" fill="#4DB8FF" stroke="#2B3044" stroke-width="2"/>
            <path d="M28 48L32 57L36 48Z" fill="#FFB703"/>
          </svg>`
        },
        {
          id: 'gezegen', ad: 'Gezegen',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <circle cx="32" cy="32" r="16" fill="#FF9F1C" stroke="#C96D00" stroke-width="2.4"/>
            <ellipse cx="32" cy="32" rx="26" ry="7.5" transform="rotate(-18 32 32)" stroke="#7B61FF" stroke-width="4" fill="none"/>
          </svg>`
        },
        {
          id: 'ay', ad: 'Ay',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M38 11C26 12 17 22 17 34C17 45 26 53 37 53C42 53 46 51 49 48C40 48 33 40 33 31C33 23 37 16 43 12C41 11.3 40 11 38 11Z" fill="#FFE066" stroke="#D49A00" stroke-width="2.4" stroke-linejoin="round"/>
          </svg>`
        },
        {
          id: 'dunya', ad: 'Dünya',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <circle cx="32" cy="32" r="20" fill="#3FA9F5" stroke="#1E74B8" stroke-width="2.4"/>
            <path d="M19 24C24 20 30 21 29 28C27 33 20 34 18 30Z" fill="#4CD47B"/>
            <path d="M37 20C44 21 48 27 45 34C41 38 36 35 37 28Z" fill="#4CD47B"/>
            <path d="M27 40C32 39 38 42 37 48C33 50 27 48 26 44Z" fill="#4CD47B"/>
          </svg>`
        },
        {
          id: 'ufo', ad: 'UFO',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M21 31C21 21 26 17 32 17C38 17 43 21 43 31Z" fill="#9EE6FF" stroke="#2B3044" stroke-width="2.2"/>
            <ellipse cx="32" cy="35" rx="22" ry="9" fill="#2EC4B6" stroke="#188C81" stroke-width="2.4"/>
            <circle cx="20" cy="35" r="2.4" fill="#FFD166"/><circle cx="32" cy="37" r="2.4" fill="#FFD166"/><circle cx="44" cy="35" r="2.4" fill="#FFD166"/>
          </svg>`
        }
      ]
    },
    sekiller: {
      id: 'sekiller',
      ad: 'Şekiller',
      semboller: [
        {
          id: 'daire', ad: 'Daire',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <circle cx="32" cy="32" r="21" fill="#FF6B6B" stroke="#C93232" stroke-width="3"/>
          </svg>`
        },
        {
          id: 'kare', ad: 'Kare',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <rect x="12" y="12" width="40" height="40" rx="8" fill="#4D96FF" stroke="#2063C4" stroke-width="3"/>
          </svg>`
        },
        {
          id: 'ucgen', ad: 'Üçgen',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M32 10L54 50H10L32 10Z" fill="#2EC982" stroke="#189158" stroke-width="3" stroke-linejoin="round"/>
          </svg>`
        },
        {
          id: 'kalp', ad: 'Kalp',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M32 53C32 53 11 40 11 26C11 18 17 13 24 13C28 13 30.8 15 32 18C33.2 15 36 13 40 13C47 13 53 18 53 26C53 40 32 53 32 53Z" fill="#FF70A6" stroke="#C93870" stroke-width="2.8" stroke-linejoin="round"/>
          </svg>`
        },
        {
          id: 'yildiz2', ad: 'Yıldız',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M32 8L38.8 22.8L55 24.8L43 36L46 52L32 44.2L18 52L21 36L9 24.8L25.2 22.8L32 8Z" fill="#FFC933" stroke="#D18E00" stroke-width="2.8" stroke-linejoin="round"/>
          </svg>`
        },
        {
          id: 'baklava', ad: 'Baklava',
          svg: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M32 8L54 32L32 56L10 32L32 8Z" fill="#9B72F2" stroke="#683CC9" stroke-width="3" stroke-linejoin="round"/>
          </svg>`
        }
      ]
    }
  };

  /* ========================================================================
     3. Yardımcı Fonksiyonlar & İlerleme Yönetimi
     ======================================================================== */
  function karistir(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function rastgeleTam(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function sureFormatla(sn) {
    const s = Math.max(0, Math.floor(sn));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  function yildizSvg(dolu, ekstra) {
    return `<svg class="${ekstra || ''}" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 3L19.8 11.1L28.7 12.2L22.1 18.4L23.8 27.2L16 22.8L8.2 27.2L9.9 18.4L3.3 12.2L12.2 11.1L16 3Z"
        fill="${dolu ? '#FFC933' : '#E6E0D4'}"
        stroke="${dolu ? '#D69B00' : '#C8C0B0'}"
        stroke-width="2" stroke-linejoin="round"/>
    </svg>`;
  }

  function kilitSvg() {
    return `<svg class="saga-dugum-kilit" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="5" y="10" width="14" height="10" rx="3" fill="#B5B0A4"/>
      <path d="M8 10V7.5A4 4 0 0 1 16 7.5V10" stroke="#8E897D" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="12" cy="15" r="1.6" fill="#FFFFFF"/>
    </svg>`;
  }

  function sesIkonu(acik) {
    if (acik) {
      return `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M6 12.5H11.5L18.5 7V25L11.5 19.5H6C5.2 19.5 4.5 18.8 4.5 18V14C4.5 13.2 5.2 12.5 6 12.5Z" fill="#2EC4B6" stroke="#2B3044" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M22.5 11.5C24.5 13.5 24.5 18.5 22.5 20.5" stroke="#2B3044" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M26 8.5C29.3 12.2 29.3 19.8 26 23.5" stroke="#FF9F1C" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M6 12.5H11.5L18.5 7V25L11.5 19.5H6C5.2 19.5 4.5 18.8 4.5 18V14C4.5 13.2 5.2 12.5 6 12.5Z" fill="#D8D2C5" stroke="#2B3044" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M22 12L28 20M28 12L22 20" stroke="#FF6B6B" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`;
  }

  function okuIlerleme() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (!raw) return { enYuksekAcik: 1, yildizlar: {} };
      const p = JSON.parse(raw);
      return {
        enYuksekAcik: Math.max(1, Math.min(BOLUMLER.length, Number(p.enYuksekAcik) || 1)),
        yildizlar: p.yildizlar && typeof p.yildizlar === 'object' ? p.yildizlar : {}
      };
    } catch (_) {
      return { enYuksekAcik: 1, yildizlar: {} };
    }
  }

  function yazIlerleme(v) {
    try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(v)); } catch (_) {}
  }

  function okuTema() {
    try {
      const t = localStorage.getItem(TEMA_KEY);
      if (t && TEMALAR[t]) return t;
    } catch (_) {}
    return 'meyveler';
  }

  function yazTema(id) {
    try { localStorage.setItem(TEMA_KEY, id); } catch (_) {}
  }

  function oyuncuAd() {
    return window.CocukOyuncu ? window.CocukOyuncu.hitap() : 'Kahraman';
  }

  /* ========================================================================
     4. Durum ve DOM Referansları
     ======================================================================== */
  let ilerleme = okuIlerleme();
  let seciliTemaId = okuTema();
  let seciliDunyaId = DUNYALAR[0].id;
  let aktifBolum = BOLUMLER[0];

  let aktifTur = 0;
  let seriSayisi = 0;
  let kilitli = false;
  let bitti = false;
  let gecenSaniye = 0;
  let zamanlayiciId = null;
  let gecisTimerId = null;
  let aktifSoru = null;
  let saymaSayac = 0;
  let ipucuKullandi = false;
  let zaferBilgiKlip = null;

  const $ = (id) => document.getElementById(id);
  const ekranHarita = $('ekran-harita');
  const ekranOyun = $('ekran-oyun');
  const isimInput = $('mat-isim-input');
  const haritaSelam = $('harita-selam');
  const temaSecici = $('tema-secici');
  const dunyaSecici = $('dunya-secici');
  const btnSiradaki = $('btn-siradaki-bolum');
  const siradakiYazi = $('siradaki-bolum-yazi');
  const haritaSahne = $('harita-sahne');
  const haritaDunyaBaslik = $('harita-dunya-baslik');
  const haritaDunyaAlt = $('harita-dunya-alt');
  const haritaDunyaYildiz = $('harita-dunya-yildiz');
  const haritaUyari = $('harita-uyari');
  const sagaYolSvg = $('saga-yol-svg');
  const sagaDugumler = $('saga-dugumler');
  const sagaYolKaydir = $('saga-yol-kaydir');

  const btnHaritayaDon = $('btn-haritaya-don');
  const oyunBolumRozet = $('oyun-bolum-rozet');
  const sureMetin = $('sure-metin');
  const canliYildizlar = $('canli-yildizlar');
  const geriBildirimBalon = $('geri-bildirim-balon');
  const balonMaskot = $('balon-maskot');
  const geriBildirimMetin = $('geri-bildirim-metin');
  const turNoktalar = $('tur-noktalar');
  const seriRozet = $('seri-rozet');
  const hedefBilgi = $('hedef-bilgi');
  const soruBaslik = $('soru-baslik');
  const soruGorsel = $('soru-gorsel');
  const soruDenklem = $('soru-denklem');
  const secenekIzgara = $('secenek-izgara');
  const btnIpucu = $('btn-ipucu');
  const btnYeniOyun = $('btn-yeni-oyun');

  const zaferKatman = $('zafer-katman');
  const zaferYildizlar = $('zafer-yildizlar');
  const zaferBaslik = $('zafer-baslik');
  const zaferSureOzet = $('zafer-sure-ozet');
  const zaferAlt = $('zafer-alt');
  const zaferHalpAvatar = $('zafer-halp-avatar');
  const zaferBilgiBaslik = $('zafer-bilgi-baslik');
  const zaferBilgiMetin = $('zafer-bilgi-metin');
  const btnZaferBilgiDinle = $('btn-zafer-bilgi-dinle');
  const btnZaferSonraki = $('btn-zafer-sonraki');
  const btnZaferTekrar = $('btn-zafer-tekrar');
  const btnZaferHarita = $('btn-zafer-harita');

  const btnSes = $('btn-ses');
  const btnSesOyun = $('btn-ses-oyun');

  function halpMaskotGuncelle(ifade) {
    if (balonMaskot && window.CocukHalp) {
      balonMaskot.innerHTML = window.CocukHalp.yuzSvg(ifade || 'mutlu');
    }
  }

  function balonGoster(metin, ifade, klipId) {
    halpMaskotGuncelle(ifade || 'mutlu');
    geriBildirimMetin.textContent = metin;
    geriBildirimBalon.classList.remove('balon-zipla');
    void geriBildirimBalon.offsetWidth;
    geriBildirimBalon.classList.add('balon-zipla');
    if (klipId && window.CocukSes) {
      window.CocukSes.halpKonus(klipId);
    }
  }

  function zamanlayicilariTemizle() {
    if (zamanlayiciId) { clearInterval(zamanlayiciId); zamanlayiciId = null; }
    if (gecisTimerId) { clearTimeout(gecisTimerId); gecisTimerId = null; }
  }

  function sesButonGuncelle() {
    const acik = window.CocukSes ? window.CocukSes.acikMi() : true;
    const html = sesIkonu(acik);
    if (btnSes) btnSes.innerHTML = html;
    if (btnSesOyun) btnSesOyun.innerHTML = html;
  }

  function selamGuncelle() {
    const ad = oyuncuAd();
    haritaSelam.textContent = ad === 'Kahraman' ? 'Hoş geldin! Adını yaz:' : `Merhaba ${ad}! Hazır mısın?`;
  }

  const DUNYA_ACMA_HEDEF = 5;

  function bolumYildizi(bolumNo) {
    return Number(ilerleme.yildizlar[bolumNo]) || 0;
  }

  function dunyaYildizSay(dunya) {
    let t = 0;
    for (let no = dunya.ilkBolum; no <= dunya.sonBolum; no++) {
      t += bolumYildizi(no);
    }
    return t;
  }

  function dunyaTamamlananSayisi(dunyaId) {
    const dunya = DUNYALAR.find((d) => d.id === dunyaId);
    if (!dunya) return 0;
    let say = 0;
    for (let no = dunya.ilkBolum; no <= dunya.sonBolum; no++) {
      if (bolumYildizi(no) > 0) say += 1;
    }
    return say;
  }

  function oncekiDunyaGetir(dunyaId) {
    const idx = DUNYALAR.findIndex((d) => d.id === dunyaId);
    return idx > 0 ? DUNYALAR[idx - 1] : null;
  }

  function dunyaAcikMi(dunyaId) {
    const dunya = DUNYALAR.find((d) => d.id === dunyaId);
    if (!dunya) return false;
    const onceki = oncekiDunyaGetir(dunyaId);
    if (!onceki) return true;
    return (
      dunyaTamamlananSayisi(onceki.id) >= DUNYA_ACMA_HEDEF ||
      dunyaTamamlananSayisi(dunyaId) > 0 ||
      ilerleme.enYuksekAcik >= dunya.ilkBolum
    );
  }

  function bolumAcikMi(bolumNo) {
    const bolum = BOLUMLER[bolumNo - 1];
    if (!bolum) return false;
    const dunya = DUNYALAR.find((d) => d.id === bolum.dunyaId);
    if (!dunya || !dunyaAcikMi(dunya.id)) return false;
    if (bolumNo === dunya.ilkBolum) return true;
    return bolumYildizi(bolumNo - 1) > 0 || bolumNo <= ilerleme.enYuksekAcik;
  }

  function dunyadaSiradakiBolum(dunyaId) {
    const dunya = DUNYALAR.find((d) => d.id === dunyaId) || DUNYALAR[0];
    if (!dunyaAcikMi(dunya.id)) return null;
    for (let no = dunya.ilkBolum; no <= dunya.sonBolum; no++) {
      if (bolumAcikMi(no) && bolumYildizi(no) === 0) return no;
    }
    return dunya.sonBolum;
  }

  function enSonAcikDunyaId() {
    for (let i = DUNYALAR.length - 1; i >= 0; i--) {
      if (dunyaAcikMi(DUNYALAR[i].id)) return DUNYALAR[i].id;
    }
    return DUNYALAR[0].id;
  }

  /* ========================================================================
     5. Ekran 1: Kurulum ve 60 Bölümlü Saga Haritası
     ======================================================================== */
  function temaSeciciCiz() {
    temaSecici.innerHTML = '';
    Object.values(TEMALAR).forEach((tema) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tema-btn' + (tema.id === seciliTemaId ? ' aktif' : '');
      btn.innerHTML = `${tema.semboller[0].svg}<span class="tema-btn-etiket">${tema.ad}</span>`;
      btn.addEventListener('click', () => {
        if (window.CocukSes) window.CocukSes.tikla();
        seciliTemaId = tema.id;
        yazTema(tema.id);
        temaSeciciCiz();
      });
      temaSecici.appendChild(btn);
    });
  }

  function dunyaSeciciCiz() {
    dunyaSecici.innerHTML = '';
    DUNYALAR.forEach((dunya) => {
      const acik = dunyaAcikMi(dunya.id);
      const onceki = oncekiDunyaGetir(dunya.id);
      const oncekiSay = onceki ? Math.min(DUNYA_ACMA_HEDEF, dunyaTamamlananSayisi(onceki.id)) : DUNYA_ACMA_HEDEF;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `dunya-btn ${dunya.btnSinif}` + (dunya.id === seciliDunyaId ? ' aktif' : '') + (!acik ? ' kilitli-dunya' : '');
      btn.innerHTML = `
        <span class="dunya-btn-boyut">${dunya.boyutEtiket}</span>
        <span class="dunya-btn-ad">${dunya.kisaAd}</span>
        <span class="dunya-btn-yildiz">${acik ? `★ ${dunyaYildizSay(dunya)}/60` : `🔒 ${oncekiSay}/${DUNYA_ACMA_HEDEF}`}</span>
      `;
      btn.addEventListener('click', () => {
        if (window.CocukSes) window.CocukSes.tikla();
        seciliDunyaId = dunya.id;
        dunyaSeciciCiz();
        siradakiButonGuncelle();
        haritaCiz();
      });
      dunyaSecici.appendChild(btn);
    });
  }

  function siradakiButonGuncelle() {
    const dunya = DUNYALAR.find((d) => d.id === seciliDunyaId) || DUNYALAR[0];
    if (dunyaAcikMi(dunya.id)) {
      const no = dunyadaSiradakiBolum(dunya.id);
      siradakiYazi.textContent = `Bölüm ${no} Oyna`;
    } else {
      const onceki = oncekiDunyaGetir(dunya.id);
      const kalan = Math.max(1, DUNYA_ACMA_HEDEF - (onceki ? dunyaTamamlananSayisi(onceki.id) : 0));
      siradakiYazi.textContent = `🔒 ${kalan} Bölüm Sonra Açılır`;
    }
  }

  function haritaUyariGoster(metin) {
    haritaUyari.textContent = metin;
    haritaUyari.classList.remove('gizli');
    setTimeout(() => haritaUyari.classList.add('gizli'), 3400);
  }

  function haritaCiz() {
    const dunya = DUNYALAR.find((d) => d.id === seciliDunyaId) || DUNYALAR[0];
    const acikDunya = dunyaAcikMi(dunya.id);
    const oncekiDunya = oncekiDunyaGetir(dunya.id);
    const siradakiNo = dunyadaSiradakiBolum(dunya.id);

    haritaSahne.className = `harita-sahne ${dunya.sinif}`;
    haritaDunyaBaslik.textContent = `${dunya.ad} • ${dunya.boyutEtiket}`;
    if (!acikDunya && oncekiDunya) {
      const tamam = dunyaTamamlananSayisi(oncekiDunya.id);
      const kalan = Math.max(1, DUNYA_ACMA_HEDEF - tamam);
      haritaDunyaAlt.textContent = `Açmak için ${oncekiDunya.ad} dünyasında ${kalan} bölüm daha tamamla (${tamam}/${DUNYA_ACMA_HEDEF})`;
    } else {
      haritaDunyaAlt.textContent = `Bölüm ${dunya.ilkBolum}–${dunya.sonBolum} • ${dunya.altAciklama}`;
    }
    haritaDunyaYildiz.textContent = `★ ${dunyaYildizSay(dunya)} / 60`;

    let dPath = '';
    SAGA_NOKTALAR.forEach((pt, idx) => {
      const px = (pt.x / 100) * 360;
      const py = (pt.y / 100) * 980;
      if (idx === 0) {
        dPath += `M ${px} ${py}`;
      } else {
        const prev = SAGA_NOKTALAR[idx - 1];
        const prevX = (prev.x / 100) * 360;
        const prevY = (prev.y / 100) * 980;
        const midY = (prevY + py) / 2;
        dPath += ` C ${prevX} ${midY}, ${px} ${midY}, ${px} ${py}`;
      }
    });
    sagaYolSvg.innerHTML = `
      <path d="${dPath}" stroke="#FFFFFF" stroke-width="20" stroke-linecap="round" fill="none" opacity="0.75"/>
      <path d="${dPath}" stroke="#FFAE8A" stroke-width="10" stroke-dasharray="12 12" stroke-linecap="round" fill="none"/>
    `;

    sagaDugumler.innerHTML = '';
    let siradakiEl = null;

    for (let i = 0; i < 20; i++) {
      const no = dunya.ilkBolum + i;
      const bolum = BOLUMLER[no - 1];
      const pt = SAGA_NOKTALAR[i];
      const kazanilan = bolumYildizi(no);
      const acik = bolumAcikMi(no);
      const siradaki = acik && no === siradakiNo && kazanilan === 0;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'saga-dugum ' + (
        siradaki ? 'siradaki' : kazanilan > 0 ? 'tamam' : acik ? 'acik' : 'kilitli'
      );
      btn.style.left = `${pt.x}%`;
      btn.style.top = `${pt.y}%`;
      btn.setAttribute('aria-label', acik ? `Bölüm ${no} (${bolum.konuKisa})` : `Bölüm ${no} kilitli`);

      if (acik) {
        btn.innerHTML = `
          <span class="saga-dugum-no">${no}</span>
          <span class="saga-dugum-etiket">${bolum.konuKisa}</span>
          <span class="saga-dugum-yildiz">
            ${yildizSvg(kazanilan >= 1)}
            ${yildizSvg(kazanilan >= 2)}
            ${yildizSvg(kazanilan >= 3)}
          </span>
        `;
        btn.addEventListener('click', () => {
          if (window.CocukSes) window.CocukSes.tikla();
          bolumBaslat(no);
        });
      } else {
        btn.innerHTML = kilitSvg();
        btn.addEventListener('click', () => {
          if (window.CocukSes) {
            window.CocukSes.nazikUyari();
            window.CocukSes.halpKonus('kilitli');
          }
          if (!acikDunya && oncekiDunya) {
            const tamam = dunyaTamamlananSayisi(oncekiDunya.id);
            const kalan = Math.max(1, DUNYA_ACMA_HEDEF - tamam);
            haritaUyariGoster(`${dunya.ad} için ${oncekiDunya.ad} dünyasında ${kalan} bölüm daha tamamla (${tamam}/${DUNYA_ACMA_HEDEF}), ${oyuncuAd()}!`);
          } else {
            haritaUyariGoster(`Önce Bölüm ${no - 1} tamamlanmalı, ${oyuncuAd()}!`);
          }
        });
      }

      if (siradaki) siradakiEl = btn;
      sagaDugumler.appendChild(btn);
    }

    if (siradakiEl && sagaYolKaydir) {
      setTimeout(() => {
        sagaYolKaydir.scrollTo({ top: Math.max(0, siradakiEl.offsetTop - 220), behavior: 'smooth' });
      }, 60);
    }
  }

  function haritayiGoster() {
    zamanlayicilariTemizle();
    if (window.CocukSes) window.CocukSes.sustur();
    zaferKatman.classList.add('gizli');
    ekranOyun.classList.add('gizli');
    ekranHarita.classList.remove('gizli');
    if (aktifBolum && dunyaAcikMi(aktifBolum.dunyaId)) {
      seciliDunyaId = aktifBolum.dunyaId;
    } else {
      seciliDunyaId = enSonAcikDunyaId();
    }
    siradakiButonGuncelle();
    dunyaSeciciCiz();
    haritaCiz();
  }

  /* ========================================================================
     6. Soru Üreteçleri (Sayma, Örüntü, Görsel Toplama & Çıkarma)
     ======================================================================== */
  function sayiSecenekleriUret(dogru, minVal, maxVal) {
    const set = new Set([dogru]);
    let guvenlik = 0;
    while (set.size < 4 && guvenlik < 60) {
      guvenlik += 1;
      const fark = rastgeleTam(-3, 3);
      const aday = dogru + fark;
      if (aday >= minVal && aday <= maxVal && aday !== dogru) {
        set.add(aday);
      }
    }
    let ek = minVal;
    while (set.size < 4) {
      if (!set.has(ek)) set.add(ek);
      ek += 1;
    }
    return karistir(Array.from(set));
  }

  function soruUret(bolum) {
    const tema = TEMALAR[seciliTemaId] || TEMALAR.meyveler;
    const havuz = karistir(tema.semboller);

    if (bolum.tip === 'sayma') {
      const sembol = havuz[0];
      const adet = rastgeleTam(bolum.minSay, bolum.maxSay);
      return {
        tip: 'sayma',
        sembol,
        adet,
        dogru: adet,
        secenekler: sayiSecenekleriUret(adet, 1, Math.max(6, bolum.maxSay + 1))
      };
    }

    if (bolum.tip === 'oruntu') {
      const [A, B, C, D] = havuz;
      let dizi = [];
      let dogruSembol = A;

      if (bolum.oruntuMod === 'abab') {
        dizi = [A, B, A, B];
        dogruSembol = A;
      } else if (bolum.oruntuMod === 'aab') {
        if (Math.random() < 0.5) {
          dizi = [A, A, B, A, A];
          dogruSembol = B;
        } else {
          dizi = [A, B, B, A, B];
          dogruSembol = B;
        }
      } else {
        if (Math.random() < 0.55) {
          dizi = [A, B, C, A, B];
          dogruSembol = C;
        } else {
          dizi = [A, A, B, B, A];
          dogruSembol = A;
        }
      }

      const sec = karistir([A, B, C, D]);
      return {
        tip: 'oruntu',
        dizi,
        dogru: dogruSembol.id,
        dogruSembol,
        secenekler: sec
      };
    }

    // İşlem: Toplama veya Çıkarma
    const sembol = havuz[0];
    let tur = bolum.islemMod;
    if (tur === 'karisik') {
      tur = Math.random() < 0.5 ? 'toplama' : 'cikarma';
    }

    if (tur === 'toplama') {
      const a = rastgeleTam(1, Math.min(6, bolum.maksToplam - 1));
      const b = rastgeleTam(1, Math.min(6, bolum.maksToplam - a));
      const toplam = a + b;
      return {
        tip: 'toplama',
        sembol,
        a,
        b,
        dogru: toplam,
        secenekler: sayiSecenekleriUret(toplam, 2, Math.max(8, bolum.maksToplam + 1))
      };
    }

    // Çıkarma
    const toplam = rastgeleTam(3, Math.min(10, bolum.maksToplam));
    const cikan = rastgeleTam(1, toplam - 1);
    const kalan = toplam - cikan;
    return {
      tip: 'cikarma',
      sembol,
      a: toplam,
      b: cikan,
      dogru: kalan,
      secenekler: sayiSecenekleriUret(kalan, 1, Math.max(6, toplam))
    };
  }

  /* ========================================================================
     7. Ekran 2: Oyun Akışı ve Çizim
     ======================================================================== */
  function anlikYildizHesapla() {
    if (gecenSaniye <= aktifBolum.hedef3) return 3;
    if (gecenSaniye <= aktifBolum.hedef2) return 2;
    return 1;
  }

  function canliYildizGuncelle() {
    const y = anlikYildizHesapla();
    canliYildizlar.innerHTML = yildizSvg(y >= 1) + yildizSvg(y >= 2) + yildizSvg(y >= 3);
  }

  function turNoktalariCiz() {
    turNoktalar.innerHTML = '';
    for (let i = 0; i < TUR_SAYISI; i++) {
      const span = document.createElement('span');
      span.className = 'tur-nokta' + (i < aktifTur ? ' tamam' : i === aktifTur ? ' aktif' : '');
      span.textContent = i < aktifTur ? '✓' : String(i + 1);
      turNoktalar.appendChild(span);
    }
    if (seriSayisi >= 2) {
      seriRozet.textContent = `🔥 ${seriSayisi}x Seri!`;
      seriRozet.classList.remove('gizli');
    } else {
      seriRozet.classList.add('gizli');
    }
  }

  function sayilabilirNesneOlustur(sembolSvg, cikarildiMi) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sayma-nesne' + (cikarildiMi ? ' cikarildi' : '');
    btn.innerHTML = sembolSvg;
    if (!cikarildiMi) {
      btn.setAttribute('aria-label', 'Saymak için dokun');
      btn.addEventListener('click', () => {
        if (kilitli || bitti) return;
        if (window.CocukSes) window.CocukSes.tikla();
        if (btn.classList.contains('sayildi')) return;
        saymaSayac += 1;
        btn.classList.add('sayildi');
        const no = document.createElement('span');
        no.className = 'sayma-numara';
        no.textContent = String(saymaSayac);
        btn.appendChild(no);
      });
    } else {
      btn.disabled = true;
    }
    return btn;
  }

  function soruyuCiz() {
    aktifSoru = soruUret(aktifBolum);
    saymaSayac = 0;
    ipucuKullandi = false;
    kilitli = false;

    turNoktalariCiz();
    soruGorsel.innerHTML = '';
    soruDenklem.classList.add('gizli');
    secenekIzgara.innerHTML = '';

    if (aktifSoru.tip === 'sayma') {
      soruBaslik.textContent = `Kaç tane ${aktifSoru.sembol.ad.toLowerCase()} var? Dokunarak say!`;
      for (let i = 0; i < aktifSoru.adet; i++) {
        soruGorsel.appendChild(sayilabilirNesneOlustur(aktifSoru.sembol.svg, false));
      }
    } else if (aktifSoru.tip === 'oruntu') {
      soruBaslik.textContent = 'Sırada hangisi gelmeli?';
      const serit = document.createElement('div');
      serit.className = 'oruntu-serit';
      aktifSoru.dizi.forEach((s) => {
        const kutu = document.createElement('div');
        kutu.className = 'oruntu-kutu';
        kutu.innerHTML = s.svg;
        serit.appendChild(kutu);
      });
      const soruKutu = document.createElement('div');
      soruKutu.id = 'oruntu-bos-kutu';
      soruKutu.className = 'oruntu-kutu soru-kutu';
      soruKutu.textContent = '?';
      serit.appendChild(soruKutu);
      soruGorsel.appendChild(serit);
    } else if (aktifSoru.tip === 'toplama') {
      soruBaslik.textContent = 'Hepsini birlikte topla!';
      const satir = document.createElement('div');
      satir.className = 'islem-satir';
      const g1 = document.createElement('div');
      g1.className = 'islem-grup';
      for (let i = 0; i < aktifSoru.a; i++) g1.appendChild(sayilabilirNesneOlustur(aktifSoru.sembol.svg, false));
      const op = document.createElement('div');
      op.className = 'islem-operator';
      op.textContent = '+';
      const g2 = document.createElement('div');
      g2.className = 'islem-grup';
      for (let i = 0; i < aktifSoru.b; i++) g2.appendChild(sayilabilirNesneOlustur(aktifSoru.sembol.svg, false));
      satir.appendChild(g1);
      satir.appendChild(op);
      satir.appendChild(g2);
      soruGorsel.appendChild(satir);
      soruDenklem.textContent = `${aktifSoru.a} + ${aktifSoru.b} = ?`;
      soruDenklem.classList.remove('gizli');
    } else {
      soruBaslik.textContent = 'Solukları çıkar! Kaç tane kaldı?';
      const g = document.createElement('div');
      g.className = 'islem-grup';
      g.style.maxWidth = '100%';
      const kalan = aktifSoru.a - aktifSoru.b;
      for (let i = 0; i < aktifSoru.a; i++) {
        g.appendChild(sayilabilirNesneOlustur(aktifSoru.sembol.svg, i >= kalan));
      }
      soruGorsel.appendChild(g);
      soruDenklem.textContent = `${aktifSoru.a} − ${aktifSoru.b} = ?`;
      soruDenklem.classList.remove('gizli');
    }

    // 4 Seçenek Butonu
    aktifSoru.secenekler.forEach((sec) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'secenek-btn';
      if (aktifSoru.tip === 'oruntu') {
        btn.dataset.val = sec.id;
        btn.innerHTML = sec.svg;
        btn.setAttribute('aria-label', sec.ad);
      } else {
        btn.dataset.val = String(sec);
        btn.textContent = String(sec);
        btn.setAttribute('aria-label', String(sec));
      }
      btn.addEventListener('click', () => secenekTiklandi(btn, sec));
      secenekIzgara.appendChild(btn);
    });
  }

  function secenekTiklandi(btn, sec) {
    if (kilitli || bitti || btn.classList.contains('yanlis') || btn.classList.contains('ipucu-elendi')) return;
    const secDeger = aktifSoru.tip === 'oruntu' ? sec.id : sec;
    const dogruMu = secDeger === aktifSoru.dogru;

    if (dogruMu) {
      kilitli = true;
      seriSayisi += 1;
      btn.classList.add('dogru');

      if (aktifSoru.tip === 'oruntu') {
        const bos = $('oruntu-bos-kutu');
        if (bos) {
          bos.className = 'oruntu-kutu doldu';
          bos.innerHTML = aktifSoru.dogruSembol.svg;
        }
      } else if (aktifSoru.tip === 'toplama' || aktifSoru.tip === 'cikarma') {
        const isaret = aktifSoru.tip === 'toplama' ? '+' : '−';
        soruDenklem.textContent = `${aktifSoru.a} ${isaret} ${aktifSoru.b} = ${aktifSoru.dogru}`;
      }

      if (window.CocukSes) window.CocukSes.yerlestir();

      aktifTur += 1;
      turNoktalariCiz();

      if (aktifTur >= TUR_SAYISI) {
        balonGoster(`Müthişsin ${oyuncuAd()}! Bölümü tamamladın!`, 'sevinc');
        gecisTimerId = setTimeout(() => bolumuTamamla(), 620);
      } else {
        const ovguler = ['harika_1', 'harika_2', 'harika_3', 'quiz_dogru'];
        const klip = aktifTur === TUR_SAYISI - 1 ? 'az_kaldi' : ovguler[aktifTur % ovguler.length];
        balonGoster(
          aktifTur === TUR_SAYISI - 1
            ? `Az kaldı ${oyuncuAd()}, son bir soru!`
            : `Harikasın ${oyuncuAd()}, doğru bildin!`,
          'sevinc',
          klip
        );
        gecisTimerId = setTimeout(() => soruyuCiz(), 950);
      }
    } else {
      seriSayisi = 0;
      turNoktalariCiz();
      btn.classList.add('yanlis');
      if (window.CocukSes) window.CocukSes.nazikUyari();
      balonGoster(`Neredeyse bildin ${oyuncuAd()}! Hadi bir daha düşünelim!`, 'merakli', 'quiz_tekrar');
    }
  }

  function ipucuVer() {
    if (kilitli || bitti || ipucuKullandi || !aktifSoru) return;
    ipucuKullandi = true;

    // 2 yanlış seçeneği nazikçe ele
    const yanlisButonlar = Array.from(secenekIzgara.querySelectorAll('.secenek-btn')).filter((b) => {
      return b.dataset.val !== String(aktifSoru.dogru) && !b.classList.contains('yanlis');
    });
    karistir(yanlisButonlar).slice(0, 2).forEach((b) => b.classList.add('ipucu-elendi'));

    // Sayma/işlemde dokunulmamış nesneleri numaralandırarak yardım et
    if (aktifSoru.tip !== 'oruntu') {
      let n = 0;
      soruGorsel.querySelectorAll('.sayma-nesne:not(.cikarildi)').forEach((el) => {
        n += 1;
        el.classList.add('sayildi');
        if (!el.querySelector('.sayma-numara')) {
          const badge = document.createElement('span');
          badge.className = 'sayma-numara';
          badge.textContent = String(n);
          el.appendChild(badge);
        }
      });
      saymaSayac = n;
    }

    balonGoster(`İşte benden sana küçük bir ipucu, ${oyuncuAd()}! İki yanlış şıkkı eledim!`, 'merakli', 'ipucu');
  }

  function bolumBaslat(bolumNo) {
    zamanlayicilariTemizle();
    if (window.CocukSes) window.CocukSes.sustur();

    aktifBolum = BOLUMLER[Math.max(0, Math.min(BOLUMLER.length - 1, bolumNo - 1))];
    aktifTur = 0;
    seriSayisi = 0;
    kilitli = false;
    bitti = false;
    gecenSaniye = 0;

    zaferKatman.classList.add('gizli');
    ekranHarita.classList.add('gizli');
    ekranOyun.classList.remove('gizli');

    oyunBolumRozet.innerHTML = `Bölüm ${aktifBolum.no}<span class="bolum-konu"> • ${aktifBolum.konuKisa}</span>`;
    sureMetin.textContent = '00:00';
    hedefBilgi.textContent = `★★★ ≤ ${sureFormatla(aktifBolum.hedef3)} • ★★ ≤ ${sureFormatla(aktifBolum.hedef2)}`;
    canliYildizGuncelle();

    balonGoster(`Hadi bakalım ${oyuncuAd()}, Bölüm ${aktifBolum.no} başlıyor! Sana çok güveniyorum!`, 'mutlu', 'basla');
    soruyuCiz();

    zamanlayiciId = setInterval(() => {
      if (bitti) return;
      gecenSaniye += 1;
      sureMetin.textContent = sureFormatla(gecenSaniye);
      canliYildizGuncelle();
    }, 1000);
  }

  function bolumuTamamla() {
    bitti = true;
    zamanlayicilariTemizle();

    const oncekiTamam = dunyaTamamlananSayisi(aktifBolum.dunyaId);
    const kazanilan = anlikYildizHesapla();
    const onceki = bolumYildizi(aktifBolum.no);
    const fark = Math.max(0, kazanilan - onceki);

    if (kazanilan > onceki) {
      ilerleme.yildizlar[aktifBolum.no] = kazanilan;
    }
    yazIlerleme(ilerleme);

    const yeniTamam = dunyaTamamlananSayisi(aktifBolum.dunyaId);
    const dunyaIdx = DUNYALAR.findIndex((d) => d.id === aktifBolum.dunyaId);
    const yeniAcilanDunya =
      oncekiTamam < DUNYA_ACMA_HEDEF && yeniTamam >= DUNYA_ACMA_HEDEF && DUNYALAR[dunyaIdx + 1]
        ? DUNYALAR[dunyaIdx + 1]
        : null;

    // Ortak yıldız cüzdanına ekle
    if (fark > 0 && window.CocukYildiz) {
      window.CocukYildiz.ekle(fark, 'matematik');
    }

    if (window.CocukKonfeti) window.CocukKonfeti.patlat(95);
    if (window.CocukSes) window.CocukSes.kazandin();

    const ad = oyuncuAd();
    zaferYildizlar.innerHTML =
      yildizSvg(kazanilan >= 1) +
      yildizSvg(kazanilan >= 2, 'orta-yildiz') +
      yildizSvg(kazanilan >= 3);

    zaferBaslik.textContent = kazanilan === 3
      ? `Şampiyonsun ${ad}!`
      : kazanilan === 2
        ? `Harikasın ${ad}!`
        : `Aferin ${ad}!`;

    zaferSureOzet.textContent = `⏱ ${sureFormatla(gecenSaniye)}`;
    if (yeniAcilanDunya) {
      zaferAlt.textContent = `🎉 Yeni Zorluk Açıldı: ${yeniAcilanDunya.ad} (${yeniAcilanDunya.boyutEtiket})!`;
    } else {
      zaferAlt.textContent = fark > 0
        ? `${kazanilan} Yıldız Kazandın! (+${fark} ortak yıldız)`
        : `${kazanilan} Yıldızla Tamamladın!`;
    }

    if (zaferHalpAvatar && window.CocukHalp) {
      zaferHalpAvatar.innerHTML = window.CocukHalp.yuzSvg('sevinc');
    }

    const bilgi = window.CocukBilgi && typeof window.CocukBilgi.yeniBilgi === 'function'
      ? window.CocukBilgi.yeniBilgi()
      : null;

    if (bilgi) {
      zaferBilgiBaslik.textContent = `Halp'in Bilgisi: ${bilgi.baslik} 💡`;
      zaferBilgiMetin.textContent = bilgi.metin;
      zaferBilgiKlip = `bilgi_${bilgi.id}`;
    } else {
      zaferBilgiKlip = null;
    }

    const dunyaObj = DUNYALAR[dunyaIdx] || DUNYALAR[0];
    const sonrakiNo = aktifBolum.no < dunyaObj.sonBolum
      ? aktifBolum.no + 1
      : (DUNYALAR[dunyaIdx + 1] && dunyaAcikMi(DUNYALAR[dunyaIdx + 1].id) ? DUNYALAR[dunyaIdx + 1].ilkBolum : null);
    btnZaferSonraki.style.display = sonrakiNo ? '' : 'none';
    if (sonrakiNo) {
      btnZaferSonraki.dataset.sonraki = String(sonrakiNo);
      btnZaferSonraki.querySelector('span').textContent = `Bölüm ${sonrakiNo} ▶`;
    }

    zaferKatman.classList.remove('gizli');
    const zaferSes = kazanilan === 3 ? 'zafer_3' : kazanilan === 2 ? 'zafer_2' : 'zafer_1';
    if (window.CocukSes) {
      if (zaferBilgiKlip && typeof window.CocukSes.halpSiraliKonus === 'function') {
        window.CocukSes.halpSiraliKonus([zaferSes, zaferBilgiKlip]);
      } else {
        window.CocukSes.halpKonus(zaferSes);
      }
    }
  }

  /* ========================================================================
     8. Başlatma
     ======================================================================== */
  function baslat() {
    if (window.CocukEkran && typeof window.CocukEkran.baslat === 'function') {
      window.CocukEkran.baslat();
    }

    if (window.CocukOyuncu && isimInput) {
      isimInput.value = window.CocukOyuncu.isim();
      isimInput.addEventListener('input', () => {
        window.CocukOyuncu.kaydet(isimInput.value);
        selamGuncelle();
      });
    }

    if (btnSes) btnSes.addEventListener('click', () => setTimeout(sesButonGuncelle, 0));
    if (btnSesOyun) {
      btnSesOyun.addEventListener('click', () => {
        if (!window.CocukSes) return;
        window.CocukSes.degistir();
        sesButonGuncelle();
      });
    }

    btnSiradaki.addEventListener('click', () => {
      const no = dunyadaSiradakiBolum(seciliDunyaId);
      if (no) {
        if (window.CocukSes) window.CocukSes.tikla();
        bolumBaslat(no);
      } else {
        const onceki = oncekiDunyaGetir(seciliDunyaId);
        const tamam = onceki ? dunyaTamamlananSayisi(onceki.id) : 0;
        const kalan = Math.max(1, DUNYA_ACMA_HEDEF - tamam);
        if (window.CocukSes) {
          window.CocukSes.nazikUyari();
          window.CocukSes.halpKonus('kilitli');
        }
        haritaUyariGoster(onceki
          ? `Bu zorluğu açmak için ${onceki.ad} dünyasında ${kalan} bölüm daha tamamla (${tamam}/${DUNYA_ACMA_HEDEF})!`
          : `Önceki bölümleri tamamla!`);
      }
    });

    btnHaritayaDon.addEventListener('click', () => {
      if (window.CocukSes) window.CocukSes.tikla();
      haritayiGoster();
    });

    btnIpucu.addEventListener('click', ipucuVer);
    btnYeniOyun.addEventListener('click', () => {
      if (window.CocukSes) window.CocukSes.tikla();
      bolumBaslat(aktifBolum.no);
    });

    btnZaferBilgiDinle.addEventListener('click', () => {
      if (zaferBilgiKlip && window.CocukSes) window.CocukSes.halpKonus(zaferBilgiKlip);
    });

    btnZaferSonraki.addEventListener('click', () => {
      if (window.CocukSes) window.CocukSes.tikla();
      const sonraki = Number(btnZaferSonraki.dataset.sonraki) || Math.min(BOLUMLER.length, aktifBolum.no + 1);
      bolumBaslat(sonraki);
    });

    btnZaferTekrar.addEventListener('click', () => {
      if (window.CocukSes) window.CocukSes.tikla();
      bolumBaslat(aktifBolum.no);
    });

    btnZaferHarita.addEventListener('click', () => {
      if (window.CocukSes) window.CocukSes.tikla();
      haritayiGoster();
    });

    sesButonGuncelle();
    selamGuncelle();
    halpMaskotGuncelle('mutlu');
    temaSeciciCiz();

    seciliDunyaId = enSonAcikDunyaId();

    siradakiButonGuncelle();
    dunyaSeciciCiz();
    haritaCiz();
  }

  document.addEventListener('DOMContentLoaded', baslat);
})();
