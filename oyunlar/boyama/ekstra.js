/* ==========================================================================
   Halp — Boyama 2.0 Ekstra Şablonlar (oyunlar/boyama/ekstra.js)
   - 4 Yeni Çok Detaylı Boyama Sayfası (Toplam 24)
   - 6 Yeni Sayı ile Boya Bulmacası (Toplam 12)
   - 6 Yeni İşlem ile Boya Bulmacası (Matematik + Boyama!)
   - 6 Yeni Piksel Sanat (8×8 Kare Boyama) Bulmacası
   ========================================================================== */
(function (global) {
  'use strict';

  /* 4 Yeni Çok Detaylı Serbest Boyama Sayfası */
  const YENI_DETAYLI_SABLONLAR = [
    {
      id: 'itfaiye', ad: 'İtfaiye Kamyonu', ikon: '🚒', detayli: true,
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" x="0" y="0" width="640" height="346" fill="#FFFFFF"/>
        <circle data-boyama="1" cx="556" cy="72" r="38" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <path data-boyama="1" d="M46 82C46 66 64 56 80 60C88 46 114 46 124 62C138 62 148 72 148 84C148 96 136 102 122 102H66C54 102 46 94 46 82Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <rect data-boyama="1" x="0" y="346" width="640" height="134" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <!-- Yangın Musluğu -->
        <rect data-boyama="1" x="546" y="318" width="38" height="62" rx="10" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <circle data-boyama="1" cx="565" cy="316" r="18" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <!-- Uzayan Merdiven -->
        <polygon data-boyama="1" points="148,184 440,104 448,134 156,214" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <line x1="210" y1="168" x2="218" y2="196" stroke="#2B3044" stroke-width="4"/>
        <line x1="274" y1="150" x2="282" y2="178" stroke="#2B3044" stroke-width="4"/>
        <line x1="338" y1="132" x2="346" y2="160" stroke="#2B3044" stroke-width="4"/>
        <line x1="398" y1="116" x2="406" y2="144" stroke="#2B3044" stroke-width="4"/>
        <!-- Siren & Kabin & Kasa -->
        <rect data-boyama="1" x="386" y="160" width="34" height="24" rx="10" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <path data-boyama="1" d="M342 184H462L494 256V356H342Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5" stroke-linejoin="round"/>
        <polygon data-boyama="1" points="366,204 452,204 474,256 366,256" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <rect data-boyama="1" x="86" y="216" width="256" height="140" rx="14" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <rect data-boyama="1" x="86" y="274" width="408" height="24" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <rect data-boyama="1" x="116" y="232" width="84" height="42" rx="6" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <rect data-boyama="1" x="224" y="232" width="90" height="42" rx="6" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <circle data-boyama="1" cx="478" cy="316" r="14" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <!-- Tekerlekler -->
        <circle data-boyama="1" cx="176" cy="362" r="46" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5"/>
        <circle data-boyama="1" cx="176" cy="362" r="20" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <circle data-boyama="1" cx="412" cy="362" r="46" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5"/>
        <circle data-boyama="1" cx="412" cy="362" r="20" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
      </svg>`
    },
    {
      id: 'fil', ad: 'Sirk Fili', ikon: '🐘', detayli: true,
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" x="0" y="0" width="640" height="356" fill="#FFFFFF"/>
        <rect data-boyama="1" x="0" y="356" width="640" height="124" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <!-- Uçan Balonlar -->
        <line x1="92" y1="156" x2="112" y2="230" stroke="#2B3044" stroke-width="3.5"/>
        <ellipse data-boyama="1" cx="92" cy="118" rx="30" ry="38" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <line x1="548" y1="146" x2="528" y2="224" stroke="#2B3044" stroke-width="3.5"/>
        <ellipse data-boyama="1" cx="548" cy="108" rx="30" ry="38" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <!-- Sirk Topu -->
        <circle data-boyama="1" cx="320" cy="388" r="76" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <path data-boyama="1" d="M268 334Q320 388 268 442A76 76 0 0 1 268 334Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <path data-boyama="1" d="M372 334Q320 388 372 442A76 76 0 0 0 372 334Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <!-- Büyük Kulaklar -->
        <ellipse data-boyama="1" cx="190" cy="202" rx="68" ry="82" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <ellipse data-boyama="1" cx="194" cy="204" rx="40" ry="52" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <ellipse data-boyama="1" cx="450" cy="202" rx="68" ry="82" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <ellipse data-boyama="1" cx="446" cy="204" rx="40" ry="52" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <!-- Gövde & Ayaklar & Sirk Örtüsü -->
        <ellipse data-boyama="1" cx="320" cy="264" rx="98" ry="74" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <path data-boyama="1" d="M250 246H390L376 310L320 326L264 310Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <polygon data-boyama="1" points="320,256 329,276 350,279 334,292 338,312 320,302 302,312 306,292 290,279 311,276" fill="#FFFFFF" stroke="#2B3044" stroke-width="3.8" stroke-linejoin="round"/>
        <!-- Kafa & Hortum & Sirk Şapkası -->
        <circle data-boyama="1" cx="320" cy="184" r="76" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <polygon data-boyama="1" points="282,114 320,38 358,114" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <circle data-boyama="1" cx="320" cy="36" r="14" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <path data-boyama="1" d="M302 206C296 254 318 286 356 266C368 260 364 242 350 246C334 250 330 232 338 206Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <circle cx="290" cy="176" r="7.5" fill="#2B3044"/><circle cx="350" cy="176" r="7.5" fill="#2B3044"/>
      </svg>`
    },
    {
      id: 'denizkizi', ad: 'Deniz Kızı ve Kalesi', ikon: '🧜‍♀️', detayli: true,
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" x="0" y="0" width="640" height="368" fill="#FFFFFF"/>
        <path data-boyama="1" d="M0 374Q160 342 320 372T640 362V480H0Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <!-- Su Altı Mercan Kalesi (Sol) -->
        <rect data-boyama="1" x="48" y="214" width="144" height="162" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <polygon data-boyama="1" points="38,214 82,138 124,214" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <polygon data-boyama="1" points="116,214 160,138 204,214" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <path data-boyama="1" d="M96 376V312C96 290 146 290 146 312V376Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <!-- Deniz Kızı Saç, Taç, Yüz, Gövde, Kuyruk -->
        <path data-boyama="1" d="M356 122C312 128 292 178 308 228C328 214 342 200 356 184C370 202 390 218 416 226C434 176 410 124 356 122Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <polygon data-boyama="1" points="326,120 338,90 356,112 374,90 386,120" fill="#FFFFFF" stroke="#2B3044" stroke-width="4" stroke-linejoin="round"/>
        <circle data-boyama="1" cx="356" cy="158" r="38" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <circle cx="344" cy="154" r="4.5" fill="#2B3044"/><circle cx="368" cy="154" r="4.5" fill="#2B3044"/>
        <path d="M344 172Q356 182 368 172" stroke="#2B3044" stroke-width="3.5" stroke-linecap="round"/>
        <path data-boyama="1" d="M326 202H386L380 264H332Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <path data-boyama="1" d="M332 264H380C390 326 426 356 468 352C440 398 378 408 338 366C322 342 322 302 332 264Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5" stroke-linejoin="round"/>
        <path data-boyama="1" d="M466 352C498 318 538 328 538 358C516 370 492 372 472 368C496 382 518 398 518 422C482 422 456 394 452 368Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <!-- Sevimli Balık, Deniz Yıldızı & İnci Kabuğu -->
        <ellipse data-boyama="1" cx="534" cy="128" rx="36" ry="22" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <polygon data-boyama="1" points="570,128 598,108 598,148" fill="#FFFFFF" stroke="#2B3044" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="520" cy="124" r="4" fill="#2B3044"/>
        <polygon data-boyama="1" points="254,394 264,414 286,417 270,432 274,454 254,442 234,454 238,432 222,417 244,414" fill="#FFFFFF" stroke="#2B3044" stroke-width="4" stroke-linejoin="round"/>
        <circle data-boyama="1" cx="440" cy="96" r="16" fill="#FFFFFF" stroke="#2B3044" stroke-width="3.5"/>
        <circle data-boyama="1" cx="258" cy="96" r="20" fill="#FFFFFF" stroke="#2B3044" stroke-width="3.5"/>
      </svg>`
    },
    {
      id: 'helikopter', ad: 'Kurtarma Helikopteri', ikon: '🚁', detayli: true,
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" x="0" y="0" width="640" height="352" fill="#FFFFFF"/>
        <circle data-boyama="1" cx="92" cy="76" r="40" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <path data-boyama="1" d="M462 78C462 62 478 52 494 56C504 42 532 42 542 58C558 58 568 68 568 80C568 92 556 98 542 98H480C468 98 462 90 462 78Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <!-- Dağlar & Vadi -->
        <polygon data-boyama="1" points="0,368 150,230 300,368" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <polygon data-boyama="1" points="230,368 410,214 590,368" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <rect data-boyama="1" x="0" y="352" width="640" height="128" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <!-- Üst Pervane -->
        <rect data-boyama="1" x="150" y="106" width="320" height="20" rx="10" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <rect data-boyama="1" x="298" y="126" width="24" height="38" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <!-- Kuyruk & Arka Pervane -->
        <polygon data-boyama="1" points="396,214 556,192 556,222 396,258" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <circle data-boyama="1" cx="562" cy="204" r="32" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <!-- Helikopter Gövdesi, Şerit, Kokpit Camı, İniş Takımı -->
        <path data-boyama="1" d="M138 250C138 176 226 154 322 160C382 164 418 196 418 242C418 286 382 312 316 314H208C164 314 138 288 138 250Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5"/>
        <path data-boyama="1" d="M148 250C148 198 198 174 268 172V250Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <rect data-boyama="1" x="284" y="190" width="76" height="58" rx="10" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <rect data-boyama="1" x="164" y="264" width="234" height="24" rx="8" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <line x1="230" y1="314" x2="220" y2="356" stroke="#2B3044" stroke-width="6"/>
        <line x1="340" y1="314" x2="350" y2="356" stroke="#2B3044" stroke-width="6"/>
        <rect data-boyama="1" x="166" y="348" width="236" height="16" rx="8" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
      </svg>`
    }
  ];

  /* 6 Yeni Sayı ile Boya Bulmacası (Toplam 12!) */
  const YENI_SAYILI_SABLONLAR = [
    {
      id: 'sayili_tren', ad: 'Buharlı Lokomotif', ikon: '🚂', sayili: true,
      palet: [
        { no: 1, ad: 'Gök Mavisi', kod: '#74C0FC' },
        { no: 2, ad: 'Kırmızı', kod: '#FF4D5A' },
        { no: 3, ad: 'Sarı', kod: '#FFD43B' },
        { no: 4, ad: 'Yeşil', kod: '#40C057' },
        { no: 5, ad: 'Mavi', kod: '#339AF0' },
        { no: 6, ad: 'Turuncu', kod: '#FF922B' }
      ],
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" data-sayi="1" data-lx="70" data-ly="72" x="0" y="0" width="640" height="368" fill="#FFFFFF"/>
        <rect data-boyama="1" data-sayi="4" data-lx="70" data-ly="424" x="0" y="368" width="640" height="112" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" data-sayi="3" data-lx="104" data-ly="84" cx="104" cy="84" r="40" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <circle data-boyama="1" data-sayi="1" data-lx="442" data-ly="96" cx="442" cy="96" r="30" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <circle data-boyama="1" data-sayi="1" data-lx="384" data-ly="76" cx="384" cy="76" r="34" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <rect data-boyama="1" data-sayi="6" data-lx="446" data-ly="178" x="424" y="138" width="44" height="80" rx="8" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <rect data-boyama="1" data-sayi="2" data-lx="222" data-ly="288" x="150" y="156" width="146" height="176" rx="14" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5"/>
        <rect data-boyama="1" data-sayi="3" data-lx="222" data-ly="218" x="180" y="184" width="84" height="68" rx="10" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <rect data-boyama="1" data-sayi="5" data-lx="398" data-ly="274" x="296" y="216" width="204" height="116" rx="18" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5"/>
        <circle data-boyama="1" data-sayi="6" data-lx="222" data-ly="340" cx="222" cy="340" r="46" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5"/>
        <circle data-boyama="1" data-sayi="3" data-lx="352" data-ly="348" cx="352" cy="348" r="38" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5"/>
        <circle data-boyama="1" data-sayi="3" data-lx="448" data-ly="348" cx="448" cy="348" r="38" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5"/>
      </svg>`
    },
    {
      id: 'sayili_aslan', ad: 'Kral Aslan', ikon: '🦁', sayili: true,
      palet: [
        { no: 1, ad: 'Gök Mavisi', kod: '#74C0FC' },
        { no: 2, ad: 'Yeşil', kod: '#40C057' },
        { no: 3, ad: 'Turuncu', kod: '#FF922B' },
        { no: 4, ad: 'Sarı', kod: '#FFD43B' },
        { no: 5, ad: 'Kahverengi', kod: '#A66A38' },
        { no: 6, ad: 'Kırmızı', kod: '#FF4D5A' }
      ],
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" data-sayi="1" data-lx="70" data-ly="72" x="0" y="0" width="640" height="330" fill="#FFFFFF"/>
        <rect data-boyama="1" data-sayi="2" data-lx="70" data-ly="404" x="0" y="330" width="640" height="150" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" data-sayi="4" data-lx="550" data-ly="78" cx="550" cy="78" r="44" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <circle data-boyama="1" data-sayi="3" data-lx="218" data-ly="222" cx="320" cy="215" r="126" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5"/>
        <ellipse data-boyama="1" data-sayi="4" data-lx="320" data-ly="366" cx="320" cy="350" rx="88" ry="74" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5"/>
        <circle data-boyama="1" data-sayi="4" data-lx="235" data-ly="142" cx="235" cy="142" r="28" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <circle data-boyama="1" data-sayi="4" data-lx="405" data-ly="142" cx="405" cy="142" r="28" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <circle data-boyama="1" data-sayi="4" data-lx="320" data-ly="176" cx="320" cy="215" r="88" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5"/>
        <polygon data-boyama="1" data-sayi="6" data-lx="320" data-ly="94" points="282,118 294,76 320,104 346,76 358,118" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <circle cx="288" cy="204" r="10" fill="#2B3044"/><circle cx="352" cy="204" r="10" fill="#2B3044"/>
        <polygon data-boyama="1" data-sayi="5" data-lx="320" data-ly="230" points="320,242 302,222 338,222" fill="#FFFFFF" stroke="#2B3044" stroke-width="4" stroke-linejoin="round"/>
        <path d="M294 256Q320 278 346 256" stroke="#2B3044" stroke-width="5" stroke-linecap="round"/>
        <ellipse data-boyama="1" data-sayi="5" data-lx="258" data-ly="406" cx="258" cy="406" rx="34" ry="22" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <ellipse data-boyama="1" data-sayi="5" data-lx="382" data-ly="406" cx="382" cy="406" rx="34" ry="22" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
      </svg>`
    },
    {
      id: 'sayili_gemi', ad: 'Yelkenli Gemi', ikon: '⛵', sayili: true,
      palet: [
        { no: 1, ad: 'Açık Mavi', kod: '#74C0FC' },
        { no: 2, ad: 'Deniz Mavisi', kod: '#1C7ED6' },
        { no: 3, ad: 'Sarı', kod: '#FFD43B' },
        { no: 4, ad: 'Kırmızı', kod: '#FF4D5A' },
        { no: 5, ad: 'Turuncu', kod: '#FF922B' },
        { no: 6, ad: 'Kahverengi', kod: '#A66A38' }
      ],
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" data-sayi="1" data-lx="70" data-ly="210" x="0" y="0" width="640" height="325" fill="#FFFFFF"/>
        <rect data-boyama="1" data-sayi="2" data-lx="70" data-ly="410" x="0" y="325" width="640" height="155" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" data-sayi="3" data-lx="110" data-ly="84" cx="110" cy="84" r="44" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <rect data-boyama="1" data-sayi="6" data-lx="320" data-ly="278" x="312" y="72" width="16" height="218" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <polygon data-boyama="1" data-sayi="4" data-lx="260" data-ly="218" points="310,92 172,268 310,268" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5" stroke-linejoin="round"/>
        <polygon data-boyama="1" data-sayi="5" data-lx="380" data-ly="222" points="330,116 468,268 330,268" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5" stroke-linejoin="round"/>
        <polygon data-boyama="1" data-sayi="3" data-lx="352" data-ly="94" points="328,74 390,94 328,112" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <path data-boyama="1" data-sayi="6" data-lx="204" data-ly="330" d="M140 288H500L452 372H188L140 288Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5" stroke-linejoin="round"/>
        <circle data-boyama="1" data-sayi="3" data-lx="262" data-ly="330" cx="262" cy="330" r="18" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <circle data-boyama="1" data-sayi="3" data-lx="322" data-ly="330" cx="322" cy="330" r="18" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <circle data-boyama="1" data-sayi="3" data-lx="382" data-ly="330" cx="382" cy="330" r="18" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
      </svg>`
    },
    {
      id: 'sayili_cicek', ad: 'Çiçek Bahçesi', ikon: '🌸', sayili: true,
      palet: [
        { no: 1, ad: 'Gök Mavisi', kod: '#74C0FC' },
        { no: 2, ad: 'Yeşil', kod: '#40C057' },
        { no: 3, ad: 'Sarı', kod: '#FFD43B' },
        { no: 4, ad: 'Pembe', kod: '#F06595' },
        { no: 5, ad: 'Mor', kod: '#9775FA' },
        { no: 6, ad: 'Turuncu', kod: '#FF922B' }
      ],
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" data-sayi="1" data-lx="70" data-ly="72" x="0" y="0" width="640" height="350" fill="#FFFFFF"/>
        <rect data-boyama="1" data-sayi="2" data-lx="70" data-ly="418" x="0" y="350" width="640" height="130" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <rect data-boyama="1" data-sayi="2" data-lx="320" data-ly="352" x="308" y="235" width="24" height="160" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <ellipse data-boyama="1" data-sayi="2" data-lx="252" data-ly="322" cx="255" cy="322" rx="52" ry="24" transform="rotate(-24 255 322)" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <ellipse data-boyama="1" data-sayi="2" data-lx="388" data-ly="322" cx="385" cy="322" rx="52" ry="24" transform="rotate(24 385 322)" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <circle data-boyama="1" data-sayi="4" data-lx="320" data-ly="102" cx="320" cy="112" r="46" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5"/>
        <circle data-boyama="1" data-sayi="5" data-lx="402" data-ly="146" cx="392" cy="152" r="46" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5"/>
        <circle data-boyama="1" data-sayi="6" data-lx="402" data-ly="238" cx="392" cy="232" r="46" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5"/>
        <circle data-boyama="1" data-sayi="4" data-lx="320" data-ly="282" cx="320" cy="272" r="46" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5"/>
        <circle data-boyama="1" data-sayi="5" data-lx="238" data-ly="238" cx="248" cy="232" r="46" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5"/>
        <circle data-boyama="1" data-sayi="6" data-lx="238" data-ly="146" cx="248" cy="152" r="46" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5"/>
        <circle data-boyama="1" data-sayi="3" data-lx="320" data-ly="164" cx="320" cy="192" r="56" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5"/>
        <circle cx="300" cy="188" r="6.5" fill="#2B3044"/><circle cx="340" cy="188" r="6.5" fill="#2B3044"/>
        <path d="M300 210Q320 226 340 210" stroke="#2B3044" stroke-width="5" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'sayili_panda', ad: 'Sevimli Panda', ikon: '🐼', sayili: true,
      palet: [
        { no: 1, ad: 'Açık Mavi', kod: '#A5D8FF' },
        { no: 2, ad: 'Yeşil', kod: '#40C057' },
        { no: 3, ad: 'Koyu Gri', kod: '#343A40' },
        { no: 4, ad: 'Krem', kod: '#FFF4E6' },
        { no: 5, ad: 'Pembe', kod: '#F06595' },
        { no: 6, ad: 'Sarı', kod: '#FFD43B' }
      ],
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" data-sayi="1" data-lx="70" data-ly="72" x="0" y="0" width="640" height="352" fill="#FFFFFF"/>
        <rect data-boyama="1" data-sayi="2" data-lx="70" data-ly="420" x="0" y="352" width="640" height="128" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <rect data-boyama="1" data-sayi="2" data-lx="544" data-ly="210" x="530" y="76" width="28" height="284" rx="10" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <ellipse data-boyama="1" data-sayi="2" data-lx="490" data-ly="146" cx="490" cy="146" rx="42" ry="18" transform="rotate(-24 490 146)" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <circle data-boyama="1" data-sayi="3" data-lx="228" data-ly="116" cx="228" cy="116" r="34" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" data-sayi="3" data-lx="412" data-ly="116" cx="412" cy="116" r="34" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <ellipse data-boyama="1" data-sayi="4" data-lx="320" data-ly="344" cx="320" cy="336" rx="94" ry="80" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5"/>
        <ellipse data-boyama="1" data-sayi="3" data-lx="220" data-ly="316" cx="220" cy="316" rx="34" ry="52" transform="rotate(24 220 316)" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <ellipse data-boyama="1" data-sayi="3" data-lx="420" data-ly="316" cx="420" cy="316" rx="34" ry="52" transform="rotate(-24 420 316)" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" data-sayi="4" data-lx="320" data-ly="146" cx="320" cy="194" r="96" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5"/>
        <ellipse data-boyama="1" data-sayi="3" data-lx="276" data-ly="196" cx="276" cy="196" rx="26" ry="30" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <ellipse data-boyama="1" data-sayi="3" data-lx="364" data-ly="196" cx="364" cy="196" rx="26" ry="30" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <ellipse data-boyama="1" data-sayi="5" data-lx="320" data-ly="232" cx="320" cy="232" rx="18" ry="12" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <circle data-boyama="1" data-sayi="6" data-lx="104" data-ly="84" cx="104" cy="84" r="38" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
      </svg>`
    },
    {
      id: 'sayili_balon', ad: 'Sıcak Hava Balonu', ikon: '🎈', sayili: true,
      palet: [
        { no: 1, ad: 'Gök Mavisi', kod: '#74C0FC' },
        { no: 2, ad: 'Kırmızı', kod: '#FF4D5A' },
        { no: 3, ad: 'Sarı', kod: '#FFD43B' },
        { no: 4, ad: 'Mor', kod: '#9775FA' },
        { no: 5, ad: 'Turuncu', kod: '#FF922B' },
        { no: 6, ad: 'Kahverengi', kod: '#A66A38' }
      ],
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" data-sayi="1" data-lx="70" data-ly="72" x="0" y="0" width="640" height="480" fill="#FFFFFF"/>
        <circle data-boyama="1" data-sayi="3" data-lx="548" data-ly="82" cx="548" cy="82" r="42" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <path data-boyama="1" data-sayi="5" data-lx="106" data-ly="346" d="M48 352C48 332 68 320 88 324C98 308 128 308 140 326C156 326 168 338 168 352C168 366 154 374 138 374H70C56 374 48 364 48 352Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <path data-boyama="1" data-sayi="2" data-lx="220" data-ly="176" d="M320 42C222 42 174 114 174 186C174 252 240 296 270 326H370C400 296 466 252 466 186C466 114 418 42 320 42Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5"/>
        <path data-boyama="1" data-sayi="3" data-lx="320" data-ly="176" d="M320 42C276 42 254 114 254 186C254 252 280 296 296 326H344C360 296 386 252 386 186C386 114 364 42 320 42Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <rect data-boyama="1" data-sayi="4" data-lx="320" data-ly="256" x="206" y="238" width="228" height="36" rx="12" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <line x1="284" y1="326" x2="288" y2="376" stroke="#2B3044" stroke-width="5"/>
        <line x1="356" y1="326" x2="352" y2="376" stroke="#2B3044" stroke-width="5"/>
        <rect data-boyama="1" data-sayi="6" data-lx="320" data-ly="408" x="270" y="376" width="100" height="64" rx="14" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" data-sayi="4" data-lx="532" data-ly="352" cx="532" cy="352" r="34" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
      </svg>`
    }
  ];

  /* 6 YENİ "➕ İŞLEM İLE BOYA" (Matematik İşlemini Çöz -> Sonuç Rengini Boya!) */
  const ISLEM_ESLEME = {
    1: ['2−1', '3−2', '4−3', '1+0'],
    2: ['1+1', '4−2', '5−3', '2+0'],
    3: ['1+2', '2+1', '5−2', '6−3'],
    4: ['2+2', '3+1', '6−2', '5−1'],
    5: ['2+3', '4+1', '7−2', '3+2'],
    6: ['3+3', '4+2', '5+1', '8−2']
  };

  function islemSablonuUret(kaynak, yeniId, yeniAd, ikon) {
    let idx = 0;
    const svg = kaynak.svg.replace(/data-sayi="(\d+)"/g, (_, numStr) => {
      const n = Number(numStr);
      const secenekler = ISLEM_ESLEME[n] || [numStr];
      const ifade = secenekler[(idx++) % secenekler.length];
      return `data-sayi="${n}" data-ifade="${ifade}"`;
    });
    return {
      id: yeniId,
      ad: yeniAd,
      ikon,
      sayili: true,
      islemli: true,
      palet: kaynak.palet,
      svg
    };
  }

  /* 6 YENİ "🟩 PİKSEL BOYAMA" (8×8 Kare Boyama Bulmacaları!) */
  const PIKSEL_SABLONLAR = [
    {
      id: 'piksel_kalp', ad: 'Piksel Kalp', ikon: '❤️', piksel: true,
      palet: [
        { no: 1, ad: 'Kırmızı', kod: '#FF4D5A' },
        { no: 2, ad: 'Pembe', kod: '#F06595' },
        { no: 3, ad: 'Açık Mavi', kod: '#D0EBFF' }
      ],
      grid: [
        '33333333',
        '31133113',
        '12211221',
        '12111111',
        '11111111',
        '31111113',
        '33111133',
        '33311333'
      ]
    },
    {
      id: 'piksel_yildiz', ad: 'Piksel Yıldız', ikon: '⭐', piksel: true,
      palet: [
        { no: 1, ad: 'Sarı', kod: '#FFD43B' },
        { no: 2, ad: 'Turuncu', kod: '#FF922B' },
        { no: 3, ad: 'Gece Mavisi', kod: '#3B5BDB' }
      ],
      grid: [
        '33311333',
        '33311333',
        '11122111',
        '31122113',
        '33122133',
        '31111113',
        '11333311',
        '33333333'
      ]
    },
    {
      id: 'piksel_elma', ad: 'Piksel Elma', ikon: '🍎', piksel: true,
      palet: [
        { no: 1, ad: 'Kırmızı', kod: '#FF4D5A' },
        { no: 2, ad: 'Yeşil', kod: '#40C057' },
        { no: 3, ad: 'Kahverengi', kod: '#A66A38' },
        { no: 4, ad: 'Açık Mavi', kod: '#E7F5FF' }
      ],
      grid: [
        '44432244',
        '44432444',
        '41111114',
        '11111111',
        '11111111',
        '11111111',
        '41111114',
        '44111144'
      ]
    },
    {
      id: 'piksel_roket', ad: 'Piksel Roket', ikon: '🚀', piksel: true,
      palet: [
        { no: 1, ad: 'Kırmızı', kod: '#FF4D5A' },
        { no: 2, ad: 'Turkuaz', kod: '#22B8CF' },
        { no: 3, ad: 'Sarı', kod: '#FFD43B' },
        { no: 4, ad: 'Uzay Laciverti', kod: '#2B3A7E' }
      ],
      grid: [
        '44411444',
        '44111144',
        '44222244',
        '44233244',
        '41222214',
        '11222211',
        '44333344',
        '44433444'
      ]
    },
    {
      id: 'piksel_kelebek', ad: 'Piksel Kelebek', ikon: '🦋', piksel: true,
      palet: [
        { no: 1, ad: 'Pembe', kod: '#F06595' },
        { no: 2, ad: 'Mor', kod: '#9775FA' },
        { no: 3, ad: 'Sarı', kod: '#FFD43B' },
        { no: 4, ad: 'Gök Mavisi', kod: '#D0EBFF' }
      ],
      grid: [
        '44344344',
        '11433411',
        '12133121',
        '11133111',
        '41233214',
        '22233222',
        '42244224',
        '44444444'
      ]
    },
    {
      id: 'piksel_kedi', ad: 'Piksel Kedi', ikon: '🐱', piksel: true,
      palet: [
        { no: 1, ad: 'Turuncu', kod: '#FF922B' },
        { no: 2, ad: 'Sarı', kod: '#FFD43B' },
        { no: 3, ad: 'Pembe', kod: '#F06595' },
        { no: 4, ad: 'Açık Mavi', kod: '#E7F5FF' }
      ],
      grid: [
        '41444414',
        '41144114',
        '41111114',
        '41211214',
        '41133114',
        '41111114',
        '44111144',
        '44444444'
      ]
    }
  ];

  function pikselSvgUret(p) {
    const startX = 112;
    const startY = 32;
    const size = 52;
    let body = `<rect x="0" y="0" width="640" height="480" fill="#F8FAFC"/>`;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const no = Number(p.grid[r][c]);
        const x = startX + c * size;
        const y = startY + r * size;
        const lx = x + size / 2;
        const ly = y + size / 2;
        body += `<rect data-boyama="1" data-sayi="${no}" data-lx="${lx}" data-ly="${ly}" x="${x}" y="${y}" width="${size}" height="${size}" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2.2"/>`;
      }
    }
    return `<svg viewBox="0 0 640 480" fill="none">${body}</svg>`;
  }

  PIKSEL_SABLONLAR.forEach((p) => {
    p.sayili = true;
    p.svg = pikselSvgUret(p);
  });

  global.CocukBoyamaEkstra = {
    YENI_DETAYLI_SABLONLAR,
    YENI_SAYILI_SABLONLAR,
    PIKSEL_SABLONLAR,
    islemSablonuUret
  };
})(window);
