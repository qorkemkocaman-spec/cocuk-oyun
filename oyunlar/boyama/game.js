/* ==========================================================================
   Halp — Boyama ve Çizim Defteri (oyunlar/boyama/game.js)
   20 Boyama Sayfası (8 Yeni Çok Detaylı + 12 Klasik) + 6 Sayı ile Boya + Çizim
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'cocuk_oyun_boyama_v1';

  const RENKLER = [
    { ad: 'Kırmızı', kod: '#FF4D5A' },
    { ad: 'Turuncu', kod: '#FF922B' },
    { ad: 'Sarı', kod: '#FFD43B' },
    { ad: 'Açık Yeşil', kod: '#69DB7C' },
    { ad: 'Yeşil', kod: '#22A559' },
    { ad: 'Turkuaz', kod: '#22B8CF' },
    { ad: 'Mavi', kod: '#339AF0' },
    { ad: 'Lacivert', kod: '#4263EB' },
    { ad: 'Mor', kod: '#9775FA' },
    { ad: 'Pembe', kod: '#F06595' },
    { ad: 'Kahverengi', kod: '#A66A38' },
    { ad: 'Beyaz', kod: '#FFFFFF' }
  ];

  const CIKARTMALAR = ['⭐', '🌈', '❤️', '🌸', '🦋', '☀️', '👑', '🚀'];

  /* ========================================================================
     20 BOYAMA ŞABLONU (İlk 8'i Zengin Detaylı Yeni İllüstrasyonlar!)
     ======================================================================== */
  const SABLONLAR = [
    {
      id: 'sato', ad: 'Masal Şatosu', ikon: '🏰', detayli: true,
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" x="0" y="0" width="640" height="310" fill="#FFFFFF"/>
        <circle data-boyama="1" cx="556" cy="72" r="38" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <path data-boyama="1" d="M62 84C62 68 78 58 94 62C102 48 128 48 138 64C152 64 162 74 162 86C162 98 150 104 136 104H80C68 104 62 96 62 84Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <path data-boyama="1" d="M370 72C370 58 384 50 398 54C406 42 428 42 436 56C448 56 458 64 458 74C458 84 448 90 436 90H386C376 90 370 82 370 72Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <!-- Uzak Tepeler & Nehir & Çimen -->
        <path data-boyama="1" d="M0 320Q140 245 280 315T640 305V370H0Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <rect data-boyama="1" x="0" y="366" width="640" height="114" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <path data-boyama="1" d="M250 366H390L435 480H205Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <!-- Sol ve Sağ Çam Ağaçları -->
        <rect data-boyama="1" x="58" y="346" width="22" height="58" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <polygon data-boyama="1" points="69,246 28,326 110,326" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <polygon data-boyama="1" points="69,286 22,356 116,356" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <rect data-boyama="1" x="558" y="346" width="22" height="58" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <polygon data-boyama="1" points="569,246 528,326 610,326" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <polygon data-boyama="1" points="569,286 522,356 616,356" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <!-- Şato Orta Kule -->
        <rect data-boyama="1" x="276" y="120" width="88" height="125" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <polygon data-boyama="1" points="266,122 320,42 374,122" fill="#FFFFFF" stroke="#2B3044" stroke-width="5" stroke-linejoin="round"/>
        <line x1="320" y1="42" x2="320" y2="16" stroke="#2B3044" stroke-width="4"/>
        <polygon data-boyama="1" points="320,16 364,28 320,40" fill="#FFFFFF" stroke="#2B3044" stroke-width="4" stroke-linejoin="round"/>
        <path data-boyama="1" d="M304 196V166C304 156 336 156 336 166V196Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <!-- Şato Ana Gövde & Siperler -->
        <path data-boyama="1" d="M196 232H224V248H254V232H286V248H354V232H386V248H416V232H444V372H196Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5" stroke-linejoin="round"/>
        <!-- Sol ve Sağ Kuleler -->
        <rect data-boyama="1" x="148" y="182" width="68" height="190" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <polygon data-boyama="1" points="138,184 182,108 226,184" fill="#FFFFFF" stroke="#2B3044" stroke-width="5" stroke-linejoin="round"/>
        <polygon data-boyama="1" points="182,82 216,94 182,106" fill="#FFFFFF" stroke="#2B3044" stroke-width="4" stroke-linejoin="round"/>
        <path data-boyama="1" d="M170 250V226C170 218 194 218 194 226V250Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <path data-boyama="1" d="M170 318V294C170 286 194 286 194 294V318Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <rect data-boyama="1" x="424" y="182" width="68" height="190" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <polygon data-boyama="1" points="414,184 458,108 502,184" fill="#FFFFFF" stroke="#2B3044" stroke-width="5" stroke-linejoin="round"/>
        <polygon data-boyama="1" points="458,82 492,94 458,106" fill="#FFFFFF" stroke="#2B3044" stroke-width="4" stroke-linejoin="round"/>
        <path data-boyama="1" d="M446 250V226C446 218 470 218 470 226V250Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <path data-boyama="1" d="M446 318V294C446 286 470 286 470 294V318Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <!-- Kemerli Şato Kapısı & Çiçekler -->
        <path data-boyama="1" d="M280 372V304C280 278 360 278 360 304V372Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <line x1="320" y1="286" x2="320" y2="372" stroke="#2B3044" stroke-width="4"/>
        <circle data-boyama="1" cx="122" cy="424" r="18" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <circle data-boyama="1" cx="518" cy="424" r="18" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
      </svg>`
    },
    {
      id: 'tekboynuz', ad: 'Gökkuşağı Tekboynuz', ikon: '🦄', detayli: true,
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" x="0" y="0" width="640" height="350" fill="#FFFFFF"/>
        <!-- 4 Şeritli Gökkuşağı -->
        <path data-boyama="1" d="M40 340A280 250 0 0 1 600 340H564A244 214 0 0 0 76 340Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <path data-boyama="1" d="M76 340A244 214 0 0 1 564 340H528A208 178 0 0 0 112 340Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <path data-boyama="1" d="M112 340A208 178 0 0 1 528 340H492A172 142 0 0 0 148 340Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <path data-boyama="1" d="M148 340A172 142 0 0 1 492 340H456A136 106 0 0 0 184 340Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <!-- Bulutlar & Çimen -->
        <path data-boyama="1" d="M24 330C24 306 46 292 68 298C80 278 114 280 124 302C142 302 154 316 154 332C154 348 140 356 122 356H48C32 356 24 346 24 330Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <path data-boyama="1" d="M484 330C484 306 506 292 528 298C540 278 574 280 584 302C602 302 614 316 614 332C614 348 600 356 582 356H508C492 356 484 346 484 330Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <rect data-boyama="1" x="0" y="348" width="640" height="132" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <!-- Yıldızlar -->
        <polygon data-boyama="1" points="104,88 112,106 132,108 116,120 120,138 104,128 88,138 92,120 76,108 96,106" fill="#FFFFFF" stroke="#2B3044" stroke-width="3.8" stroke-linejoin="round"/>
        <polygon data-boyama="1" points="536,88 544,106 564,108 548,120 552,138 536,128 520,138 524,120 508,108 528,106" fill="#FFFFFF" stroke="#2B3044" stroke-width="3.8" stroke-linejoin="round"/>
        <!-- Kuyruk (2 şerit) -->
        <path data-boyama="1" d="M412 268C462 248 504 280 486 330C468 354 432 354 420 326C444 318 452 296 412 288Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <path data-boyama="1" d="M416 286C452 286 476 312 456 350C438 370 404 362 404 334C422 330 430 310 412 298Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <!-- Tekboynuz Gövde & Bacaklar -->
        <path data-boyama="1" d="M236 220C220 182 178 164 150 184C132 198 136 226 164 234L210 242L216 320V410H252V338H302V410H336V338H378V410H412V310C418 272 396 244 352 244H284C266 244 248 238 236 220Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5" stroke-linejoin="round"/>
        <!-- Toynaklar -->
        <rect data-boyama="1" x="216" y="390" width="36" height="22" rx="4" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <rect data-boyama="1" x="302" y="390" width="34" height="22" rx="4" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <rect data-boyama="1" x="378" y="390" width="34" height="22" rx="4" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <!-- Kanatlar (2 katman) -->
        <path data-boyama="1" d="M294 252C312 184 378 158 410 198C390 232 356 254 316 266Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <path data-boyama="1" d="M306 262C334 218 394 210 408 242C382 268 344 276 312 276Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <!-- Yele (3 renkli tutam) & Kulak & Boynuz -->
        <path data-boyama="1" d="M204 166C236 146 270 166 266 200C244 196 226 198 214 186Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <path data-boyama="1" d="M222 194C254 186 286 206 276 238C254 234 236 228 224 214Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <polygon data-boyama="1" points="194,166 210,130 222,164" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <polygon data-boyama="1" points="172,174 132,102 194,162" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <!-- Göz & Gülümseme & Kalp İşareti -->
        <circle cx="182" cy="196" r="6.5" fill="#2B3044"/>
        <path d="M150 218Q166 228 178 218" stroke="#2B3044" stroke-width="3.8" stroke-linecap="round"/>
        <path data-boyama="1" d="M356 282C356 270 374 270 374 284C374 296 356 306 356 306C356 306 338 296 338 284C338 270 356 270 356 282Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="3.8"/>
        <!-- Çimen Çiçekleri -->
        <circle data-boyama="1" cx="110" cy="422" r="20" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <circle data-boyama="1" cx="534" cy="422" r="20" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
      </svg>`
    },
    {
      id: 'korsan', ad: 'Korsan Gemisi', ikon: '🏴‍☠️', detayli: true,
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" x="0" y="0" width="640" height="330" fill="#FFFFFF"/>
        <circle data-boyama="1" cx="546" cy="78" r="42" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <path data-boyama="1" d="M52 78C52 64 68 54 84 58C92 44 116 44 126 60C140 60 150 70 150 82C150 92 138 98 124 98H70C58 98 52 90 52 78Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <!-- Tropikal Ada & Palmiye -->
        <path data-boyama="1" d="M472 340Q556 276 640 330V360H472Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <path data-boyama="1" d="M562 308Q574 248 564 198H582Q592 248 580 308Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <path data-boyama="1" d="M570 198Q520 172 492 204Q534 202 570 212Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <path data-boyama="1" d="M574 198Q612 168 636 198Q604 198 574 212Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <!-- Ana Direkler & Gözetleme Sepeti -->
        <rect data-boyama="1" x="282" y="54" width="16" height="236" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <rect data-boyama="1" x="176" y="120" width="14" height="170" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <rect data-boyama="1" x="262" y="96" width="56" height="26" rx="6" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <!-- Korsan Bayrağı -->
        <path data-boyama="1" d="M298 54H370L354 74L370 94H298Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <!-- Çizgili Ana Yelken (3 şerit) -->
        <path data-boyama="1" d="M214 134H372C382 152 384 166 382 178H206C204 164 206 148 214 134Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <path data-boyama="1" d="M206 178H382C382 194 378 210 374 222H212C208 208 206 194 206 178Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <path data-boyama="1" d="M212 222H374C368 238 360 252 352 264H224C218 250 214 236 212 222Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <!-- Arka Yelken & Ön Üçgen Yelken -->
        <path data-boyama="1" d="M120 156H204V244H112C110 212 112 182 120 156Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <polygon data-boyama="1" points="388,162 470,264 384,264" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <!-- Gemi Gövdesi (Üst Kaptan Köşkü + Şerit + Alt Gövde + 3 Lomboz) -->
        <path data-boyama="1" d="M98 252H192V292H92Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5" stroke-linejoin="round"/>
        <path data-boyama="1" d="M92 292H468L444 334H118Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5" stroke-linejoin="round"/>
        <path data-boyama="1" d="M118 334H444L412 384H152Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5" stroke-linejoin="round"/>
        <circle data-boyama="1" cx="204" cy="313" r="14" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <circle data-boyama="1" cx="280" cy="313" r="14" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <circle data-boyama="1" cx="356" cy="313" r="14" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <!-- Dalgalı Deniz (2 Katman) & Zıplayan Yunus -->
        <path data-boyama="1" d="M0 364Q40 344 80 364T160 364T240 364T320 364T400 364T480 364T560 364T640 364V422H0Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <path data-boyama="1" d="M0 414Q48 394 96 414T192 414T288 414T384 414T480 414T576 414T640 414V480H0Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <path data-boyama="1" d="M510 410C514 374 552 362 580 384C592 394 598 408 594 420C578 414 562 406 544 414C530 420 518 424 510 410Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <circle cx="572" cy="390" r="3.5" fill="#2B3044"/>
      </svg>`
    },
    {
      id: 'denizalti', ad: 'Denizaltı ve Resif', ikon: '🌊', detayli: true,
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" x="0" y="0" width="640" height="190" fill="#FFFFFF"/>
        <rect data-boyama="1" x="0" y="190" width="640" height="190" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <!-- Kumlu Deniz Tabanı -->
        <path data-boyama="1" d="M0 382Q160 348 320 380T640 370V480H0Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <!-- Mercanlar & Yosunlar -->
        <path data-boyama="1" d="M54 412C34 366 32 324 52 308C66 328 62 354 74 376C78 342 94 316 110 326C108 358 96 382 90 412Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <path data-boyama="1" d="M554 410C538 364 544 318 564 306C574 334 568 358 578 380C586 346 604 326 618 338C614 366 598 390 590 412Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <!-- Hazine Sandığı -->
        <rect data-boyama="1" x="424" y="388" width="108" height="62" rx="8" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <path data-boyama="1" d="M418 388C418 358 538 358 538 388Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <rect data-boyama="1" x="466" y="378" width="24" height="26" rx="4" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <!-- Deniz Yıldızı -->
        <polygon data-boyama="1" points="184,394 196,416 222,420 202,436 208,462 184,448 160,462 166,436 146,420 172,416" fill="#FFFFFF" stroke="#2B3044" stroke-width="4" stroke-linejoin="round"/>
        <!-- Periskop & Kule & Pervane -->
        <path data-boyama="1" d="M312 114V68H352V84H328V114Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <rect data-boyama="1" x="268" y="112" width="104" height="58" rx="18" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <ellipse data-boyama="1" cx="122" cy="212" rx="16" ry="30" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <ellipse data-boyama="1" cx="122" cy="264" rx="16" ry="30" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <!-- Denizaltı Ana Gövde & Burun & 3 Pencere -->
        <rect data-boyama="1" x="140" y="164" width="320" height="148" rx="74" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5"/>
        <path data-boyama="1" d="M398 165C436 170 460 202 460 238C460 274 436 306 398 311Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <circle data-boyama="1" cx="212" cy="238" r="28" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <circle data-boyama="1" cx="290" cy="238" r="28" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <circle data-boyama="1" cx="368" cy="238" r="28" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <!-- Tropikal Balıklar & Baloncuklar -->
        <ellipse data-boyama="1" cx="548" cy="112" rx="34" ry="22" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <polygon data-boyama="1" points="582,112 608,94 608,130" fill="#FFFFFF" stroke="#2B3044" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="534" cy="108" r="4" fill="#2B3044"/>
        <ellipse data-boyama="1" cx="98" cy="116" rx="32" ry="20" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <polygon data-boyama="1" points="66,116 40,98 40,134" fill="#FFFFFF" stroke="#2B3044" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="112" cy="112" r="4" fill="#2B3044"/>
        <circle data-boyama="1" cx="198" cy="110" r="14" fill="#FFFFFF" stroke="#2B3044" stroke-width="3.5"/>
        <circle data-boyama="1" cx="222" cy="74" r="18" fill="#FFFFFF" stroke="#2B3044" stroke-width="3.5"/>
        <circle data-boyama="1" cx="432" cy="96" r="16" fill="#FFFFFF" stroke="#2B3044" stroke-width="3.5"/>
      </svg>`
    },
    {
      id: 'lunapark', ad: 'Lunapark ve Dönme Dolap', ikon: '🎡', detayli: true,
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" x="0" y="0" width="640" height="360" fill="#FFFFFF"/>
        <rect data-boyama="1" x="0" y="360" width="640" height="120" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="76" cy="74" r="38" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <!-- Dönme Dolap Ayakları & Çember -->
        <line x1="226" y1="210" x2="148" y2="392" stroke="#2B3044" stroke-width="8" stroke-linecap="round"/>
        <line x1="226" y1="210" x2="304" y2="392" stroke="#2B3044" stroke-width="8" stroke-linecap="round"/>
        <circle cx="226" cy="210" r="126" stroke="#2B3044" stroke-width="7"/>
        <circle cx="226" cy="210" r="96" stroke="#2B3044" stroke-width="4"/>
        <line x1="226" y1="84" x2="226" y2="336" stroke="#2B3044" stroke-width="4"/>
        <line x1="100" y1="210" x2="352" y2="210" stroke="#2B3044" stroke-width="4"/>
        <line x1="137" y1="121" x2="315" y2="299" stroke="#2B3044" stroke-width="4"/>
        <line x1="315" y1="121" x2="137" y2="299" stroke="#2B3044" stroke-width="4"/>
        <circle data-boyama="1" cx="226" cy="210" r="24" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <!-- 6 Dönme Dolap Kabini -->
        <rect data-boyama="1" x="202" y="58" width="48" height="38" rx="12" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <rect data-boyama="1" x="314" y="114" width="48" height="38" rx="12" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <rect data-boyama="1" x="314" y="256" width="48" height="38" rx="12" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <rect data-boyama="1" x="202" y="314" width="48" height="38" rx="12" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <rect data-boyama="1" x="90" y="256" width="48" height="38" rx="12" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <rect data-boyama="1" x="90" y="114" width="48" height="38" rx="12" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <!-- Sirk Çadırı (Bayrak + 4 Şeritli Çatı + 3 Şeritli Duvar + Kapı) -->
        <line x1="498" y1="168" x2="498" y2="128" stroke="#2B3044" stroke-width="4.5"/>
        <polygon data-boyama="1" points="498,128 544,142 498,156" fill="#FFFFFF" stroke="#2B3044" stroke-width="4" stroke-linejoin="round"/>
        <polygon data-boyama="1" points="498,168 386,266 442,266" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <polygon data-boyama="1" points="498,168 442,266 498,266" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <polygon data-boyama="1" points="498,168 498,266 554,266" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <polygon data-boyama="1" points="498,168 554,266 610,266" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <rect data-boyama="1" x="404" y="266" width="62" height="122" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <rect data-boyama="1" x="466" y="266" width="64" height="122" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <rect data-boyama="1" x="530" y="266" width="62" height="122" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <path data-boyama="1" d="M474 388V320C474 298 522 298 522 320V388Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <!-- Uçan Balonlar -->
        <line x1="410" y1="118" x2="424" y2="174" stroke="#2B3044" stroke-width="3"/>
        <ellipse data-boyama="1" cx="410" cy="88" rx="22" ry="28" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <line x1="452" y1="98" x2="444" y2="162" stroke="#2B3044" stroke-width="3"/>
        <ellipse data-boyama="1" cx="452" cy="68" rx="22" ry="28" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <line x1="578" y1="108" x2="564" y2="164" stroke="#2B3044" stroke-width="3"/>
        <ellipse data-boyama="1" cx="578" cy="78" rx="22" ry="28" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
      </svg>`
    },
    {
      id: 'kamp', ad: 'Orman Kampı ve Baykuş', ikon: '🏕️', detayli: true,
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" x="0" y="0" width="640" height="310" fill="#FFFFFF"/>
        <!-- Hilal Ay & Yıldızlar -->
        <path data-boyama="1" d="M108 42C74 46 52 72 52 102C52 132 76 154 110 150C86 134 82 88 108 42Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <polygon data-boyama="1" points="222,52 230,70 250,72 234,84 238,102 222,92 206,102 210,84 194,72 214,70" fill="#FFFFFF" stroke="#2B3044" stroke-width="3.8" stroke-linejoin="round"/>
        <polygon data-boyama="1" points="354,40 362,58 382,60 366,72 370,90 354,80 338,90 342,72 326,60 346,58" fill="#FFFFFF" stroke="#2B3044" stroke-width="3.8" stroke-linejoin="round"/>
        <!-- Dağlar & Çayır -->
        <polygon data-boyama="1" points="0,315 160,152 320,315" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <polygon data-boyama="1" points="220,315 410,136 600,315" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <rect data-boyama="1" x="0" y="310" width="640" height="170" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <!-- Çam Ağaçları -->
        <rect data-boyama="1" x="62" y="302" width="22" height="58" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <polygon data-boyama="1" points="73,190 28,274 118,274" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <polygon data-boyama="1" points="73,238 20,312 126,312" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <!-- Sağda Dal ve Sevimli Baykuş -->
        <rect data-boyama="1" x="540" y="198" width="32" height="156" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <path data-boyama="1" d="M454 222H556V242H454Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <ellipse data-boyama="1" cx="506" cy="176" rx="44" ry="50" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <ellipse data-boyama="1" cx="506" cy="194" rx="24" ry="26" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <ellipse data-boyama="1" cx="464" cy="182" rx="14" ry="28" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <ellipse data-boyama="1" cx="548" cy="182" rx="14" ry="28" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <circle data-boyama="1" cx="490" cy="158" r="14" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <circle data-boyama="1" cx="522" cy="158" r="14" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <circle cx="490" cy="158" r="5" fill="#2B3044"/><circle cx="522" cy="158" r="5" fill="#2B3044"/>
        <polygon data-boyama="1" points="498,170 514,170 506,184" fill="#FFFFFF" stroke="#2B3044" stroke-width="3.5" stroke-linejoin="round"/>
        <!-- Kamp Çadırı (3 renkli şerit + giriş) -->
        <polygon data-boyama="1" points="222,226 108,396 184,396" fill="#FFFFFF" stroke="#2B3044" stroke-width="5" stroke-linejoin="round"/>
        <polygon data-boyama="1" points="222,226 260,396 336,396" fill="#FFFFFF" stroke="#2B3044" stroke-width="5" stroke-linejoin="round"/>
        <polygon data-boyama="1" points="222,262 184,396 260,396" fill="#FFFFFF" stroke="#2B3044" stroke-width="5" stroke-linejoin="round"/>
        <!-- Kamp Ateşi & Odunlar -->
        <rect data-boyama="1" x="376" y="404" width="112" height="22" rx="10" transform="rotate(-12 432 415)" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <rect data-boyama="1" x="376" y="404" width="112" height="22" rx="10" transform="rotate(12 432 415)" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <path data-boyama="1" d="M432 316C468 352 478 396 432 412C386 396 396 352 432 316Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <path data-boyama="1" d="M432 350C452 374 456 400 432 410C408 400 412 374 432 350Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
      </svg>`
    },
    {
      id: 'yanardag', ad: 'Dinozor Vadisi', ikon: '🌋', detayli: true,
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" x="0" y="0" width="640" height="320" fill="#FFFFFF"/>
        <circle data-boyama="1" cx="92" cy="78" r="40" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <!-- Yanardağ + Lav + Duman -->
        <circle data-boyama="1" cx="468" cy="64" r="28" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <circle data-boyama="1" cx="512" cy="54" r="34" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <polygon data-boyama="1" points="354,322 454,118 524,118 624,322" fill="#FFFFFF" stroke="#2B3044" stroke-width="5" stroke-linejoin="round"/>
        <path data-boyama="1" d="M454 118H524L542 184L514 166L496 218L474 172L442 192Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <!-- Çimen & Göl -->
        <rect data-boyama="1" x="0" y="316" width="640" height="164" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <ellipse data-boyama="1" cx="508" cy="416" rx="112" ry="38" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <!-- Palmiye -->
        <rect data-boyama="1" x="56" y="196" width="22" height="156" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <path data-boyama="1" d="M66 196Q16 174 8 214Q40 212 66 210Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <path data-boyama="1" d="M68 196Q94 152 134 176Q102 190 68 208Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <path data-boyama="1" d="M68 196Q44 146 84 136Q86 168 72 198Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <!-- Detaylı Uzun Boyunlu Dinozor + Pullar + Karın + Benekler + Yumurta -->
        <polygon data-boyama="1" points="212,248 232,216 254,244" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <polygon data-boyama="1" points="258,242 282,210 306,244" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <polygon data-boyama="1" points="308,248 334,220 352,258" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <path data-boyama="1" d="M138 158C138 124 188 120 206 146C214 158 208 198 202 246C242 238 318 242 356 276C394 310 426 334 468 338C440 368 402 374 366 368V424H324V374H238V424H194V356C166 342 158 302 162 246C164 210 138 188 138 158Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5" stroke-linejoin="round"/>
        <path data-boyama="1" d="M196 346C236 330 296 330 338 352C312 374 234 378 196 346Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <circle data-boyama="1" cx="256" cy="296" r="20" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <circle data-boyama="1" cx="312" cy="312" r="16" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <circle data-boyama="1" cx="182" cy="226" r="12" fill="#FFFFFF" stroke="#2B3044" stroke-width="3.5"/>
        <circle cx="168" cy="154" r="6.5" fill="#2B3044"/>
        <path d="M148 174Q164 186 180 174" stroke="#2B3044" stroke-width="4" stroke-linecap="round"/>
        <!-- Dinozor Yumurtası -->
        <ellipse data-boyama="1" cx="116" cy="406" rx="34" ry="44" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <circle data-boyama="1" cx="104" cy="396" r="9" fill="#FFFFFF" stroke="#2B3044" stroke-width="3.5"/>
        <circle data-boyama="1" cx="128" cy="416" r="8" fill="#FFFFFF" stroke="#2B3044" stroke-width="3.5"/>
      </svg>`
    },
    {
      id: 'ekspres', ad: 'Dağ Ekspresi Treni', ikon: '🚄', detayli: true,
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" x="0" y="0" width="640" height="330" fill="#FFFFFF"/>
        <circle data-boyama="1" cx="84" cy="76" r="38" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <polygon data-boyama="1" points="0,330 140,148 280,330" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <polygon data-boyama="1" points="210,330 370,132 530,330" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <polygon data-boyama="1" points="440,330 570,170 640,260 640,330" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <rect data-boyama="1" x="0" y="330" width="640" height="72" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <rect data-boyama="1" x="0" y="402" width="640" height="78" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <!-- Dumanlar -->
        <circle data-boyama="1" cx="516" cy="144" r="24" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <circle data-boyama="1" cx="468" cy="116" r="30" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <circle data-boyama="1" cx="408" cy="100" r="32" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <!-- Vagon 2 (Sol) -->
        <rect data-boyama="1" x="28" y="256" width="152" height="114" rx="12" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <rect data-boyama="1" x="22" y="238" width="164" height="22" rx="8" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <rect data-boyama="1" x="48" y="280" width="46" height="44" rx="8" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <rect data-boyama="1" x="114" y="280" width="46" height="44" rx="8" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <!-- Vagon 1 (Orta) -->
        <rect data-boyama="1" x="200" y="256" width="152" height="114" rx="12" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <rect data-boyama="1" x="194" y="238" width="164" height="22" rx="8" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <rect data-boyama="1" x="220" y="280" width="46" height="44" rx="8" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <rect data-boyama="1" x="286" y="280" width="46" height="44" rx="8" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <!-- Lokomotif (Sağ) -->
        <rect data-boyama="1" x="372" y="216" width="94" height="154" rx="10" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <rect data-boyama="1" x="364" y="198" width="110" height="22" rx="8" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <rect data-boyama="1" x="392" y="238" width="54" height="52" rx="8" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <rect data-boyama="1" x="466" y="264" width="122" height="106" rx="14" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <rect data-boyama="1" x="518" y="188" width="36" height="76" rx="6" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <polygon data-boyama="1" points="588,330 622,370 588,370" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <!-- 6 Tekerlek -->
        <circle data-boyama="1" cx="72" cy="384" r="28" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="144" cy="384" r="28" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="244" cy="384" r="28" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="316" cy="384" r="28" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="424" cy="380" r="34" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="534" cy="384" r="28" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
      </svg>`
    },

    /* ---- 12 Klasik Boyama Sayfası ---- */
    {
      id: 'aslan', ad: 'Sevimli Aslan', ikon: '🦁',
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" x="0" y="0" width="640" height="330" fill="#FFFFFF"/>
        <rect data-boyama="1" x="0" y="330" width="640" height="150" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="550" cy="78" r="46" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="320" cy="215" r="126" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <ellipse data-boyama="1" cx="320" cy="350" rx="88" ry="74" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <circle data-boyama="1" cx="235" cy="142" r="30" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="405" cy="142" r="30" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="320" cy="215" r="88" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <circle cx="288" cy="202" r="11" fill="#2B3044"/><circle cx="352" cy="202" r="11" fill="#2B3044"/>
        <polygon data-boyama="1" points="320,242 302,222 338,222" fill="#FFFFFF" stroke="#2B3044" stroke-width="4" stroke-linejoin="round"/>
        <path d="M294 256Q320 278 346 256" stroke="#2B3044" stroke-width="5" stroke-linecap="round"/>
        <ellipse data-boyama="1" cx="258" cy="405" rx="34" ry="22" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <ellipse data-boyama="1" cx="382" cy="405" rx="34" ry="22" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
      </svg>`
    },
    {
      id: 'kelebek', ad: 'Renkli Kelebek', ikon: '🦋',
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" x="0" y="0" width="640" height="480" fill="#FFFFFF"/>
        <path data-boyama="1" d="M320 220C240 80 80 70 95 205C105 275 210 275 320 250Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="6" stroke-linejoin="round"/>
        <path data-boyama="1" d="M320 220C400 80 560 70 545 205C535 275 430 275 320 250Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="6" stroke-linejoin="round"/>
        <path data-boyama="1" d="M320 255C210 265 110 340 165 405C220 450 300 385 320 315Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="6" stroke-linejoin="round"/>
        <path data-boyama="1" d="M320 255C430 265 530 340 475 405C420 450 340 385 320 315Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="6" stroke-linejoin="round"/>
        <circle data-boyama="1" cx="185" cy="180" r="38" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="455" cy="180" r="38" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="215" cy="340" r="28" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="425" cy="340" r="28" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <ellipse data-boyama="1" cx="320" cy="280" rx="26" ry="96" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <circle data-boyama="1" cx="320" cy="164" r="34" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <circle cx="308" cy="158" r="5" fill="#2B3044"/><circle cx="332" cy="158" r="5" fill="#2B3044"/>
        <path d="M308 174Q320 184 332 174" stroke="#2B3044" stroke-width="4" stroke-linecap="round"/>
        <path d="M304 134Q282 86 262 94M336 134Q358 86 378 94" stroke="#2B3044" stroke-width="5" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'roket', ad: 'Uzay Roketi', ikon: '🚀',
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" x="0" y="0" width="640" height="480" fill="#FFFFFF"/>
        <circle data-boyama="1" cx="120" cy="105" r="46" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="530" cy="355" r="52" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <path data-boyama="1" d="M248 280L178 365L254 345Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="6" stroke-linejoin="round"/>
        <path data-boyama="1" d="M392 280L462 365L386 345Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="6" stroke-linejoin="round"/>
        <path data-boyama="1" d="M276 355Q320 458 364 355Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="6" stroke-linejoin="round"/>
        <path data-boyama="1" d="M320 55C260 115 246 215 256 355H384C394 215 380 115 320 55Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="6" stroke-linejoin="round"/>
        <path data-boyama="1" d="M320 55C290 85 274 115 268 140H372C366 115 350 85 320 55Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <circle data-boyama="1" cx="320" cy="222" r="42" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <circle data-boyama="1" cx="320" cy="222" r="24" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
      </svg>`
    },
    {
      id: 'ev', ad: 'Bahçeli Ev', ikon: '🏠',
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" x="0" y="0" width="640" height="340" fill="#FFFFFF"/>
        <rect data-boyama="1" x="0" y="340" width="640" height="140" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="105" cy="86" r="44" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <rect data-boyama="1" x="405" y="102" width="46" height="90" rx="6" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <rect data-boyama="1" x="180" y="210" width="280" height="175" rx="8" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <polygon data-boyama="1" points="145,215 320,86 495,215" fill="#FFFFFF" stroke="#2B3044" stroke-width="6" stroke-linejoin="round"/>
        <rect data-boyama="1" x="284" y="280" width="72" height="105" rx="10" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <rect data-boyama="1" x="206" y="246" width="54" height="54" rx="8" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <rect data-boyama="1" x="380" y="246" width="54" height="54" rx="8" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <rect data-boyama="1" x="530" y="285" width="32" height="90" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="546" cy="245" r="56" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
      </svg>`
    },
    {
      id: 'araba', ad: 'Neşeli Araba', ikon: '🚗',
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" x="0" y="0" width="640" height="345" fill="#FFFFFF"/>
        <rect data-boyama="1" x="0" y="345" width="640" height="135" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="540" cy="86" r="42" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <path data-boyama="1" d="M185 245L235 148H415L470 245Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="6" stroke-linejoin="round"/>
        <path data-boyama="1" d="M214 235L248 168H316V235Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <path data-boyama="1" d="M332 235V168H402L440 235Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <rect data-boyama="1" x="108" y="240" width="424" height="104" rx="34" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <circle data-boyama="1" cx="504" cy="288" r="18" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="212" cy="348" r="54" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <circle data-boyama="1" cx="212" cy="348" r="24" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="432" cy="348" r="54" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <circle data-boyama="1" cx="432" cy="348" r="24" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
      </svg>`
    },
    {
      id: 'dinozor', ad: 'Şirin Dinozor', ikon: '🦕',
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" x="0" y="0" width="640" height="355" fill="#FFFFFF"/>
        <rect data-boyama="1" x="0" y="355" width="640" height="125" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <polygon data-boyama="1" points="258,212 282,174 306,210" fill="#FFFFFF" stroke="#2B3044" stroke-width="5" stroke-linejoin="round"/>
        <polygon data-boyama="1" points="310,208 338,170 364,212" fill="#FFFFFF" stroke="#2B3044" stroke-width="5" stroke-linejoin="round"/>
        <polygon data-boyama="1" points="366,216 396,184 414,228" fill="#FFFFFF" stroke="#2B3044" stroke-width="5" stroke-linejoin="round"/>
        <path data-boyama="1" d="M168 130C168 92 222 86 244 114C254 128 248 164 242 206C285 196 368 202 414 238C458 272 496 306 544 310C512 344 468 352 428 344V396H376V348H276V396H224V330C194 316 186 276 192 222C194 186 168 162 168 130Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="6" stroke-linejoin="round"/>
        <circle data-boyama="1" cx="316" cy="268" r="22" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="378" cy="292" r="18" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle cx="204" cy="126" r="8" fill="#2B3044"/>
        <path d="M178 148Q198 162 216 148" stroke="#2B3044" stroke-width="4.5" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'gemi', ad: 'Yelkenli Gemi', ikon: '⛵',
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" x="0" y="0" width="640" height="325" fill="#FFFFFF"/>
        <rect data-boyama="1" x="0" y="325" width="640" height="155" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="110" cy="84" r="44" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <rect data-boyama="1" x="312" y="72" width="16" height="218" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <polygon data-boyama="1" points="310,92 172,268 310,268" fill="#FFFFFF" stroke="#2B3044" stroke-width="6" stroke-linejoin="round"/>
        <polygon data-boyama="1" points="330,116 468,268 330,268" fill="#FFFFFF" stroke="#2B3044" stroke-width="6" stroke-linejoin="round"/>
        <polygon data-boyama="1" points="328,74 390,94 328,112" fill="#FFFFFF" stroke="#2B3044" stroke-width="5" stroke-linejoin="round"/>
        <path data-boyama="1" d="M140 288H500L452 372H188L140 288Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="6" stroke-linejoin="round"/>
        <circle data-boyama="1" cx="262" cy="330" r="18" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="322" cy="330" r="18" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="382" cy="330" r="18" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
      </svg>`
    },
    {
      id: 'cicek', ad: 'Güneş ve Çiçek', ikon: '🌸',
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" x="0" y="0" width="640" height="350" fill="#FFFFFF"/>
        <rect data-boyama="1" x="0" y="350" width="640" height="130" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <rect data-boyama="1" x="308" y="235" width="24" height="160" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <ellipse data-boyama="1" cx="255" cy="322" rx="52" ry="24" transform="rotate(-24 255 322)" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <ellipse data-boyama="1" cx="385" cy="322" rx="52" ry="24" transform="rotate(24 385 322)" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="320" cy="112" r="46" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <circle data-boyama="1" cx="392" cy="152" r="46" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <circle data-boyama="1" cx="392" cy="232" r="46" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <circle data-boyama="1" cx="320" cy="272" r="46" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <circle data-boyama="1" cx="248" cy="232" r="46" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <circle data-boyama="1" cx="248" cy="152" r="46" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <circle data-boyama="1" cx="320" cy="192" r="56" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <circle cx="300" cy="184" r="7" fill="#2B3044"/><circle cx="340" cy="184" r="7" fill="#2B3044"/>
        <path d="M300 206Q320 222 340 206" stroke="#2B3044" stroke-width="5" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'tren', ad: 'Çufçuf Tren', ikon: '🚂',
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" x="0" y="0" width="640" height="368" fill="#FFFFFF"/>
        <rect data-boyama="1" x="0" y="368" width="640" height="112" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="442" cy="96" r="30" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="384" cy="76" r="36" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <rect data-boyama="1" x="424" y="138" width="44" height="80" rx="8" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <rect data-boyama="1" x="150" y="156" width="146" height="176" rx="14" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <rect data-boyama="1" x="180" y="184" width="84" height="68" rx="10" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <rect data-boyama="1" x="296" y="216" width="204" height="116" rx="18" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <circle data-boyama="1" cx="222" cy="340" r="46" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <circle data-boyama="1" cx="352" cy="348" r="38" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <circle data-boyama="1" cx="448" cy="348" r="38" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
      </svg>`
    },
    {
      id: 'balina', ad: 'Mutlu Balina', ikon: '🐳',
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" x="0" y="0" width="640" height="260" fill="#FFFFFF"/>
        <rect data-boyama="1" x="0" y="260" width="640" height="220" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <path data-boyama="1" d="M292 160Q260 88 214 114Q246 138 286 168Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <path data-boyama="1" d="M312 160Q344 88 390 114Q358 138 318 168Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <path data-boyama="1" d="M124 282C124 188 212 152 316 162C404 170 448 228 474 268C502 246 530 218 552 224C544 258 526 280 510 292C534 306 548 328 548 352C514 348 486 330 468 312C430 364 352 384 264 384C178 384 124 348 124 282Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="6" stroke-linejoin="round"/>
        <path data-boyama="1" d="M148 326C198 314 274 316 336 338C292 372 204 378 148 326Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle cx="218" cy="256" r="11" fill="#2B3044"/>
        <path d="M180 292Q218 316 258 294" stroke="#2B3044" stroke-width="5" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'pasta', ad: 'Doğum Günü Pastası', ikon: '🎂',
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" x="0" y="0" width="640" height="480" fill="#FFFFFF"/>
        <rect data-boyama="1" x="242" y="106" width="24" height="68" rx="6" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <rect data-boyama="1" x="308" y="96" width="24" height="78" rx="6" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <rect data-boyama="1" x="374" y="106" width="24" height="68" rx="6" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <path data-boyama="1" d="M254 62Q272 86 254 104Q236 86 254 62Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <path data-boyama="1" d="M320 52Q338 76 320 94Q302 76 320 52Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <path data-boyama="1" d="M386 62Q404 86 386 104Q368 86 386 62Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <rect data-boyama="1" x="196" y="174" width="248" height="102" rx="22" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <rect data-boyama="1" x="136" y="276" width="368" height="122" rx="24" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <circle data-boyama="1" cx="220" cy="336" r="20" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="320" cy="336" r="20" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="420" cy="336" r="20" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
      </svg>`
    },
    {
      id: 'halp', ad: 'Kahraman Halp', ikon: '👦',
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" x="0" y="0" width="640" height="480" fill="#FFFFFF"/>
        <path data-boyama="1" d="M210 296L150 434H490L430 296Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="6" stroke-linejoin="round"/>
        <rect data-boyama="1" x="218" y="294" width="204" height="148" rx="44" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <polygon data-boyama="1" points="320,324 333,352 364,356 341,376 347,406 320,391 293,406 299,376 276,356 307,352" fill="#FFFFFF" stroke="#2B3044" stroke-width="5" stroke-linejoin="round"/>
        <circle data-boyama="1" cx="320" cy="196" r="102" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <path data-boyama="1" d="M218 188C208 124 252 72 326 72C398 72 434 122 422 186C396 156 364 166 340 150C312 172 280 156 260 166C240 164 226 176 218 188Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="6" stroke-linejoin="round"/>
        <circle cx="282" cy="206" r="13" fill="#2B3044"/><circle cx="358" cy="206" r="13" fill="#2B3044"/>
        <circle cx="277" cy="200" r="4.5" fill="#FFFFFF"/><circle cx="353" cy="200" r="4.5" fill="#FFFFFF"/>
        <path d="M288 242Q320 268 352 242" stroke="#2B3044" stroke-width="6" stroke-linecap="round"/>
      </svg>`
    }
  ];

  /* ========================================================================
     6 SAYI İLE BOYA (COLOR BY NUMBER) BULMACASI
     Her bölgede data-sayi="1..6" ve etiket koordinatı (data-lx, data-ly) bulunur.
     ======================================================================== */
  const SAYILI_SABLONLAR = [
    {
      id: 'sayili_kelebek', ad: 'Süslü Kelebek', ikon: '🦋', sayili: true,
      palet: [
        { no: 1, ad: 'Gök Mavisi', kod: '#74C0FC' },
        { no: 2, ad: 'Pembe', kod: '#F06595' },
        { no: 3, ad: 'Sarı', kod: '#FFD43B' },
        { no: 4, ad: 'Mor', kod: '#9775FA' },
        { no: 5, ad: 'Turuncu', kod: '#FF922B' },
        { no: 6, ad: 'Yeşil', kod: '#40C057' }
      ],
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" data-sayi="1" data-lx="70" data-ly="64" x="0" y="0" width="640" height="360" fill="#FFFFFF"/>
        <rect data-boyama="1" data-sayi="6" data-lx="70" data-ly="425" x="0" y="360" width="640" height="120" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <circle data-boyama="1" data-sayi="3" data-lx="560" data-ly="76" cx="560" cy="76" r="42" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <path data-boyama="1" data-sayi="2" data-lx="152" data-ly="148" d="M320 218C236 74 72 68 90 202C102 272 210 274 320 248Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5" stroke-linejoin="round"/>
        <path data-boyama="1" data-sayi="2" data-lx="488" data-ly="148" d="M320 218C404 74 568 68 550 202C538 272 430 274 320 248Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5" stroke-linejoin="round"/>
        <path data-boyama="1" data-sayi="4" data-lx="168" data-ly="344" d="M320 254C208 264 106 336 164 402C218 446 298 384 320 314Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5" stroke-linejoin="round"/>
        <path data-boyama="1" data-sayi="4" data-lx="472" data-ly="344" d="M320 254C432 264 534 336 476 402C422 446 342 384 320 314Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5" stroke-linejoin="round"/>
        <circle data-boyama="1" data-sayi="3" data-lx="192" data-ly="188" cx="192" cy="188" r="38" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <circle data-boyama="1" data-sayi="3" data-lx="448" data-ly="188" cx="448" cy="188" r="38" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <circle data-boyama="1" data-sayi="5" data-lx="220" data-ly="336" cx="220" cy="336" r="28" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <circle data-boyama="1" data-sayi="5" data-lx="420" data-ly="336" cx="420" cy="336" r="28" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <ellipse data-boyama="1" data-sayi="5" data-lx="320" data-ly="288" cx="320" cy="282" rx="26" ry="92" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5"/>
        <circle data-boyama="1" data-sayi="3" data-lx="320" data-ly="146" cx="320" cy="162" r="34" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5"/>
        <circle cx="308" cy="160" r="4.5" fill="#2B3044"/><circle cx="332" cy="160" r="4.5" fill="#2B3044"/>
        <path d="M308 175Q320 184 332 175" stroke="#2B3044" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M304 132Q282 86 262 94M336 132Q358 86 378 94" stroke="#2B3044" stroke-width="4.5" stroke-linecap="round"/>
        <circle data-boyama="1" data-sayi="2" data-lx="104" data-ly="422" cx="104" cy="422" r="22" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <circle data-boyama="1" data-sayi="3" data-lx="536" data-ly="422" cx="536" cy="422" r="22" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
      </svg>`
    },
    {
      id: 'sayili_uzay', ad: 'Uzay İstasyonu', ikon: '🚀', sayili: true,
      palet: [
        { no: 1, ad: 'Uzay Laciverti', kod: '#2B3A7E' },
        { no: 2, ad: 'Kırmızı', kod: '#FF4D5A' },
        { no: 3, ad: 'Sarı', kod: '#FFD43B' },
        { no: 4, ad: 'Turkuaz', kod: '#22B8CF' },
        { no: 5, ad: 'Turuncu', kod: '#FF922B' },
        { no: 6, ad: 'Mor', kod: '#9775FA' }
      ],
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" data-sayi="1" data-lx="66" data-ly="240" x="0" y="0" width="640" height="480" fill="#FFFFFF"/>
        <circle data-boyama="1" data-sayi="3" data-lx="112" data-ly="102" cx="112" cy="102" r="46" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <ellipse data-boyama="1" data-sayi="5" data-lx="532" data-ly="380" cx="532" cy="356" rx="84" ry="20" transform="rotate(-18 532 356)" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <circle data-boyama="1" data-sayi="6" data-lx="532" data-ly="348" cx="532" cy="350" r="44" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <polygon data-boyama="1" data-sayi="3" data-lx="528" data-ly="94" points="528,58 539,82 566,85 546,103 551,129 528,116 505,129 510,103 490,85 517,82" fill="#FFFFFF" stroke="#2B3044" stroke-width="4" stroke-linejoin="round"/>
        <path data-boyama="1" data-sayi="2" data-lx="220" data-ly="336" d="M250 278L178 364L256 344Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5" stroke-linejoin="round"/>
        <path data-boyama="1" data-sayi="2" data-lx="420" data-ly="336" d="M390 278L462 364L384 344Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5" stroke-linejoin="round"/>
        <path data-boyama="1" data-sayi="5" data-lx="320" data-ly="404" d="M274 352Q320 462 366 352Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5" stroke-linejoin="round"/>
        <path data-boyama="1" data-sayi="3" data-lx="320" data-ly="382" d="M294 352Q320 420 346 352Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4" stroke-linejoin="round"/>
        <path data-boyama="1" data-sayi="4" data-lx="320" data-ly="316" d="M320 52C260 112 246 212 256 352H384C394 212 380 112 320 52Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5" stroke-linejoin="round"/>
        <path data-boyama="1" data-sayi="2" data-lx="320" data-ly="110" d="M320 52C290 82 274 112 268 138H372C366 112 350 82 320 52Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" data-sayi="6" data-lx="320" data-ly="196" cx="320" cy="222" r="44" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" data-sayi="3" data-lx="320" data-ly="224" cx="320" cy="222" r="24" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <circle data-boyama="1" data-sayi="5" data-lx="104" data-ly="364" cx="104" cy="364" r="30" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
      </svg>`
    },
    {
      id: 'sayili_baykus', ad: 'Renkli Baykuş', ikon: '🦉', sayili: true,
      palet: [
        { no: 1, ad: 'Gece Mavisi', kod: '#3B5BDB' },
        { no: 2, ad: 'Kahverengi', kod: '#A66A38' },
        { no: 3, ad: 'Sarı', kod: '#FFD43B' },
        { no: 4, ad: 'Turuncu', kod: '#FF922B' },
        { no: 5, ad: 'Yeşil', kod: '#22A559' },
        { no: 6, ad: 'Pembe', kod: '#F06595' }
      ],
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" data-sayi="1" data-lx="70" data-ly="76" x="0" y="0" width="640" height="480" fill="#FFFFFF"/>
        <circle data-boyama="1" data-sayi="3" data-lx="546" data-ly="84" cx="546" cy="84" r="44" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <rect data-boyama="1" data-sayi="2" data-lx="124" data-ly="398" x="40" y="382" width="560" height="32" rx="14" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <ellipse data-boyama="1" data-sayi="5" data-lx="120" data-ly="344" cx="120" cy="344" rx="46" ry="22" transform="rotate(-24 120 344)" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <ellipse data-boyama="1" data-sayi="5" data-lx="520" data-ly="344" cx="520" cy="344" rx="46" ry="22" transform="rotate(24 520 344)" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <polygon data-boyama="1" data-sayi="6" data-lx="238" data-ly="124" points="214,158 228,96 274,132" fill="#FFFFFF" stroke="#2B3044" stroke-width="5" stroke-linejoin="round"/>
        <polygon data-boyama="1" data-sayi="6" data-lx="402" data-ly="124" points="426,158 412,96 366,132" fill="#FFFFFF" stroke="#2B3044" stroke-width="5" stroke-linejoin="round"/>
        <ellipse data-boyama="1" data-sayi="4" data-lx="192" data-ly="266" cx="206" cy="264" rx="46" ry="86" transform="rotate(12 206 264)" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <ellipse data-boyama="1" data-sayi="4" data-lx="448" data-ly="266" cx="434" cy="264" rx="46" ry="86" transform="rotate(-12 434 264)" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <ellipse data-boyama="1" data-sayi="2" data-lx="320" data-ly="138" cx="320" cy="248" rx="112" ry="136" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5"/>
        <ellipse data-boyama="1" data-sayi="3" data-lx="320" data-ly="312" cx="320" cy="306" rx="68" ry="66" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <circle data-boyama="1" data-sayi="6" data-lx="270" data-ly="196" cx="270" cy="196" r="38" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" data-sayi="6" data-lx="370" data-ly="196" cx="370" cy="196" r="38" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle cx="270" cy="196" r="14" fill="#2B3044"/><circle cx="370" cy="196" r="14" fill="#2B3044"/>
        <polygon data-boyama="1" data-sayi="4" data-lx="320" data-ly="230" points="300,214 340,214 320,250" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <ellipse data-boyama="1" data-sayi="4" data-lx="280" data-ly="384" cx="280" cy="384" rx="22" ry="14" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <ellipse data-boyama="1" data-sayi="4" data-lx="360" data-ly="384" cx="360" cy="384" rx="22" ry="14" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
      </svg>`
    },
    {
      id: 'sayili_kaplumbaga', ad: 'Deniz Kaplumbağası', ikon: '🐢', sayili: true,
      palet: [
        { no: 1, ad: 'Deniz Mavisi', kod: '#38BDF8' },
        { no: 2, ad: 'Açık Yeşil', kod: '#69DB7C' },
        { no: 3, ad: 'Koyu Yeşil', kod: '#22A559' },
        { no: 4, ad: 'Sarı', kod: '#FFD43B' },
        { no: 5, ad: 'Turuncu', kod: '#FF922B' },
        { no: 6, ad: 'Pembe', kod: '#F06595' }
      ],
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" data-sayi="1" data-lx="72" data-ly="72" x="0" y="0" width="640" height="388" fill="#FFFFFF"/>
        <rect data-boyama="1" data-sayi="4" data-lx="72" data-ly="436" x="0" y="388" width="640" height="92" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <!-- Yüzgeçler & Kafa -->
        <ellipse data-boyama="1" data-sayi="2" data-lx="204" data-ly="336" cx="212" cy="330" rx="58" ry="26" transform="rotate(-32 212 330)" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <ellipse data-boyama="1" data-sayi="2" data-lx="414" data-ly="336" cx="406" cy="330" rx="58" ry="26" transform="rotate(32 406 330)" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <ellipse data-boyama="1" data-sayi="2" data-lx="506" data-ly="212" cx="496" cy="218" rx="56" ry="44" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5"/>
        <circle cx="516" cy="206" r="8" fill="#2B3044"/>
        <path d="M494 234Q514 248 534 234" stroke="#2B3044" stroke-width="4.5" stroke-linecap="round"/>
        <!-- Kabuk Alt Çizgi & Ana Kabuk -->
        <ellipse data-boyama="1" data-sayi="4" data-lx="306" data-ly="316" cx="306" cy="306" rx="142" ry="30" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <path data-boyama="1" data-sayi="3" data-lx="186" data-ly="266" d="M164 298C164 166 232 132 306 132C380 132 448 166 448 298Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5"/>
        <!-- 5 Geometrik Kabuk Deseni -->
        <polygon data-boyama="1" data-sayi="5" data-lx="306" data-ly="222" points="306,176 356,214 338,266 274,266 256,214" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <circle data-boyama="1" data-sayi="6" data-lx="220" data-ly="238" cx="220" cy="238" r="28" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <circle data-boyama="1" data-sayi="6" data-lx="392" data-ly="238" cx="392" cy="238" r="28" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <circle data-boyama="1" data-sayi="4" data-lx="306" data-ly="154" cx="306" cy="154" r="18" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <!-- Deniz Yıldızı & Baloncuklar -->
        <polygon data-boyama="1" data-sayi="6" data-lx="548" data-ly="426" points="548,390 558,412 582,415 564,432 569,456 548,444 527,456 532,432 514,415 538,412" fill="#FFFFFF" stroke="#2B3044" stroke-width="4" stroke-linejoin="round"/>
        <circle data-boyama="1" data-sayi="4" data-lx="568" data-ly="110" cx="568" cy="110" r="22" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <circle data-boyama="1" data-sayi="6" data-lx="104" data-ly="146" cx="104" cy="146" r="24" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
      </svg>`
    },
    {
      id: 'sayili_sato', ad: 'Şato Bahçesi', ikon: '🏰', sayili: true,
      palet: [
        { no: 1, ad: 'Gök Mavisi', kod: '#74C0FC' },
        { no: 2, ad: 'Yeşil', kod: '#40C057' },
        { no: 3, ad: 'Sarı', kod: '#FFD43B' },
        { no: 4, ad: 'Kırmızı', kod: '#FF4D5A' },
        { no: 5, ad: 'Mor', kod: '#9775FA' },
        { no: 6, ad: 'Kahverengi', kod: '#A66A38' }
      ],
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" data-sayi="1" data-lx="72" data-ly="72" x="0" y="0" width="640" height="356" fill="#FFFFFF"/>
        <rect data-boyama="1" data-sayi="2" data-lx="72" data-ly="420" x="0" y="356" width="640" height="124" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" data-sayi="3" data-lx="554" data-ly="78" cx="554" cy="78" r="40" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <rect data-boyama="1" data-sayi="3" data-lx="320" data-ly="170" x="276" y="122" width="88" height="120" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <polygon data-boyama="1" data-sayi="4" data-lx="320" data-ly="96" points="266,122 320,44 374,122" fill="#FFFFFF" stroke="#2B3044" stroke-width="5" stroke-linejoin="round"/>
        <polygon data-boyama="1" data-sayi="5" data-lx="340" data-ly="30" points="320,18 366,30 320,42" fill="#FFFFFF" stroke="#2B3044" stroke-width="4" stroke-linejoin="round"/>
        <rect data-boyama="1" data-sayi="3" data-lx="238" data-ly="302" x="202" y="236" width="236" height="134" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <rect data-boyama="1" data-sayi="5" data-lx="180" data-ly="282" x="148" y="186" width="66" height="184" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <polygon data-boyama="1" data-sayi="4" data-lx="180" data-ly="156" points="138,186 181,112 224,186" fill="#FFFFFF" stroke="#2B3044" stroke-width="5" stroke-linejoin="round"/>
        <rect data-boyama="1" data-sayi="5" data-lx="460" data-ly="282" x="426" y="186" width="66" height="184" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <polygon data-boyama="1" data-sayi="4" data-lx="460" data-ly="156" points="416,186 459,112 502,186" fill="#FFFFFF" stroke="#2B3044" stroke-width="5" stroke-linejoin="round"/>
        <path data-boyama="1" data-sayi="6" data-lx="320" data-ly="336" d="M282 370V304C282 280 358 280 358 304V370Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <rect data-boyama="1" data-sayi="6" data-lx="72" data-ly="356" x="60" y="324" width="24" height="62" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <circle data-boyama="1" data-sayi="2" data-lx="72" data-ly="278" cx="72" cy="278" r="46" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <rect data-boyama="1" data-sayi="6" data-lx="568" data-ly="356" x="556" y="324" width="24" height="62" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <circle data-boyama="1" data-sayi="2" data-lx="568" data-ly="278" cx="568" cy="278" r="46" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
      </svg>`
    },
    {
      id: 'sayili_dino', ad: 'Mutlu Dinozor', ikon: '🦖', sayili: true,
      palet: [
        { no: 1, ad: 'Gök Mavisi', kod: '#74C0FC' },
        { no: 2, ad: 'Açık Yeşil', kod: '#69DB7C' },
        { no: 3, ad: 'Koyu Yeşil', kod: '#22A559' },
        { no: 4, ad: 'Turuncu', kod: '#FF922B' },
        { no: 5, ad: 'Sarı', kod: '#FFD43B' },
        { no: 6, ad: 'Kırmızı', kod: '#FF4D5A' }
      ],
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" data-sayi="1" data-lx="72" data-ly="72" x="0" y="0" width="640" height="352" fill="#FFFFFF"/>
        <rect data-boyama="1" data-sayi="2" data-lx="72" data-ly="422" x="0" y="352" width="640" height="128" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" data-sayi="5" data-lx="554" data-ly="80" cx="554" cy="80" r="42" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <polygon data-boyama="1" data-sayi="4" data-lx="282" data-ly="196" points="258,212 282,170 306,210" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <polygon data-boyama="1" data-sayi="4" data-lx="338" data-ly="194" points="310,208 338,166 364,212" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <polygon data-boyama="1" data-sayi="4" data-lx="392" data-ly="208" points="366,216 396,180 414,228" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5" stroke-linejoin="round"/>
        <path data-boyama="1" data-sayi="3" data-lx="254" data-ly="310" d="M168 130C168 92 222 86 244 114C254 128 248 164 242 206C285 196 368 202 414 238C458 272 496 306 544 310C512 344 468 352 428 344V396H376V348H276V396H224V330C194 316 186 276 192 222C194 186 168 162 168 130Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5.5" stroke-linejoin="round"/>
        <circle data-boyama="1" data-sayi="5" data-lx="316" data-ly="268" cx="316" cy="268" r="24" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <circle data-boyama="1" data-sayi="6" data-lx="378" data-ly="292" cx="378" cy="292" r="20" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <circle cx="204" cy="126" r="8" fill="#2B3044"/>
        <path d="M178 148Q198 162 216 148" stroke="#2B3044" stroke-width="4.5" stroke-linecap="round"/>
        <ellipse data-boyama="1" data-sayi="5" data-lx="124" data-ly="398" cx="124" cy="396" rx="34" ry="42" fill="#FFFFFF" stroke="#2B3044" stroke-width="4.5"/>
        <circle data-boyama="1" data-sayi="6" data-lx="538" data-ly="418" cx="538" cy="418" r="22" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
      </svg>`
    }
  ];

  const EKSTRA = window.CocukBoyamaEkstra || {};
  const TUM_SERBEST = [...(EKSTRA.YENI_DETAYLI_SABLONLAR || []), ...SABLONLAR];
  const TUM_SAYILI = [...SAYILI_SABLONLAR, ...(EKSTRA.YENI_SAYILI_SABLONLAR || [])];
  const TUM_ISLEMLI = (typeof EKSTRA.islemSablonuUret === 'function')
    ? [
      EKSTRA.islemSablonuUret(TUM_SAYILI[0], 'islem_kelebek', 'İşlemli Kelebek', '🦋'),
      EKSTRA.islemSablonuUret(TUM_SAYILI[1], 'islem_uzay', 'İşlemli Roket', '🚀'),
      EKSTRA.islemSablonuUret(TUM_SAYILI[4], 'islem_sato', 'İşlemli Şato', '🏰'),
      EKSTRA.islemSablonuUret(TUM_SAYILI[5], 'islem_dino', 'İşlemli Dinozor', '🦖'),
      EKSTRA.islemSablonuUret(TUM_SAYILI[2], 'islem_baykus', 'İşlemli Baykuş', '🦉'),
      EKSTRA.islemSablonuUret(TUM_SAYILI[3], 'islem_kaplumbaga', 'İşlemli Kaplumbağa', '🐢')
    ]
    : [];
  const TUM_PIKSEL = EKSTRA.PIKSEL_SABLONLAR || [];
  const TUM_SABLONLAR = [...TUM_SERBEST, ...TUM_SAYILI, ...TUM_ISLEMLI, ...TUM_PIKSEL];

  const dom = {
    ekranHarita: document.getElementById('ekran-harita'),
    ekranOyun: document.getElementById('ekran-oyun'),
    btnSes: document.getElementById('btn-ses'),
    btnSesOyun: document.getElementById('btn-ses-oyun'),
    haritaSelam: document.getElementById('harita-selam'),
    boyamaOzet: document.getElementById('boyama-ozet'),
    btnSerbest: document.getElementById('btn-serbest-cizim'),
    btnSimetri: document.getElementById('btn-simetri-cizim'),
    sablonIzgara: document.getElementById('sablon-izgara'),
    btnHaritayaDon: document.getElementById('btn-haritaya-don'),
    sayfaRozet: document.getElementById('oyun-sayfa-rozet'),
    sayiliIlerleme: document.getElementById('sayili-ilerleme'),
    btnKaydet: document.getElementById('btn-kaydet'),
    balonMaskot: document.getElementById('balon-maskot'),
    balonMetin: document.getElementById('geri-bildirim-metin'),
    aracSerit: document.getElementById('arac-serit'),
    cikartmaSerit: document.getElementById('cikartma-serit'),
    tuvalKutu: document.getElementById('tuval-kutu'),
    svgKatman: document.getElementById('svg-katman'),
    canvas: document.getElementById('cizim-canvas'),
    renkPalet: document.getElementById('renk-palet'),
    btnGeriAl: document.getElementById('btn-geri-al'),
    btnTemizle: document.getElementById('btn-temizle'),
    btnIpucuSayili: document.getElementById('btn-ipucu-sayili'),
    btnBitirdim: document.getElementById('btn-bitirdim'),
    zaferKatman: document.getElementById('zafer-katman'),
    zaferBaslik: document.getElementById('zafer-baslik'),
    zaferAlt: document.getElementById('zafer-alt'),
    btnZaferKaydet: document.getElementById('btn-zafer-kaydet'),
    btnZaferYeni: document.getElementById('btn-zafer-yeni'),
    btnZaferDevam: document.getElementById('btn-zafer-devam')
  };

  const ctx = dom.canvas.getContext('2d');
  let tamamlananlar = okuTamamlanan();
  let aktifSekme = 'serbest'; // 'serbest' | 'sayili' | 'islemli' | 'piksel'
  let aktifSablon = null;
  let simetriModu = false;
  let aktifArac = 'kova';
  let aktifRenk = RENKLER[0].kod;
  let aktifSayiNo = 1;
  let aktifCikartma = CIKARTMALAR[0];
  let ciziyor = false;
  let sonNokta = null;
  let gecmis = [];
  let sayiliZaferVerildi = false;
  let cizimDarbeSayisi = 0;
  let cikartmaSayisi = 0;

  function oyuncuAd() {
    const ad = window.CocukOyuncu ? window.CocukOyuncu.isim() : '';
    return (ad && ad.trim()) ? ad.trim() : 'Ressam';
  }

  function okuTamamlanan() {
    try {
      const ham = localStorage.getItem(STORAGE_KEY);
      if (ham) {
        const arr = JSON.parse(ham);
        if (Array.isArray(arr)) return arr;
      }
    } catch (_) {}
    return [];
  }

  function yazTamamlanan() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(tamamlananlar)); } catch (_) {}
  }

  function sesButonGuncelle() {
    const acik = window.CocukSes ? window.CocukSes.acikMi() : true;
    const html = acik
      ? `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M6 12.5H11.5L18.5 7V25L11.5 19.5H6V12.5Z" fill="#2EC4B6" stroke="#2B3044" stroke-width="2.4" stroke-linejoin="round"/><path d="M22.5 11.5C24.5 13.5 24.5 18.5 22.5 20.5" stroke="#2B3044" stroke-width="2.5" stroke-linecap="round"/></svg>`
      : `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M6 12.5H11.5L18.5 7V25L11.5 19.5H6V12.5Z" fill="#CBD2E0" stroke="#2B3044" stroke-width="2.4" stroke-linejoin="round"/><path d="M22 12L28 20M28 12L22 20" stroke="#E63946" stroke-width="2.6" stroke-linecap="round"/></svg>`;
    if (dom.btnSes) dom.btnSes.innerHTML = html;
    if (dom.btnSesOyun) dom.btnSesOyun.innerHTML = html;
  }

  function balonGuncelle(metin, ifade) {
    dom.balonMetin.textContent = metin;
    if (window.CocukHalp) dom.balonMaskot.innerHTML = window.CocukHalp.yuzSvg(ifade || 'mutlu');
  }

  function haritaCiz() {
    dom.haritaSelam.textContent = `Hoş geldin, ${oyuncuAd()}!`;
    dom.boyamaOzet.textContent = `🎨 ${tamamlananlar.length} / ${TUM_SABLONLAR.length} Tamamlandı`;

    document.querySelectorAll('.mod-sekme').forEach((s) => {
      const secili = s.dataset.sekme === aktifSekme;
      s.classList.toggle('secili', secili);
      s.setAttribute('aria-selected', secili ? 'true' : 'false');
    });

    const liste = aktifSekme === 'sayili'
      ? TUM_SAYILI
      : (aktifSekme === 'islemli' ? TUM_ISLEMLI : (aktifSekme === 'piksel' ? TUM_PIKSEL : TUM_SERBEST));

    dom.sablonIzgara.innerHTML = '';
    liste.forEach((s) => {
      const bitti = tamamlananlar.includes(s.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sablon-kart' + (bitti ? ' tamam' : '');
      btn.dataset.sablonId = s.id;
      let rozet = '';
      if (s.piksel) rozet = '<span class="sablon-rozet piksel">🟩 8×8</span>';
      else if (s.islemli) rozet = '<span class="sablon-rozet islemli">➕ İşlem</span>';
      else if (s.sayili) rozet = '<span class="sablon-rozet sayili">🔢 1–6</span>';
      else if (s.detayli) rozet = '<span class="sablon-rozet">✨ Detaylı</span>';
      btn.innerHTML = `
        ${rozet}
        <div class="sablon-onizleme">${s.svg}</div>
        <span class="sablon-ad">${s.ikon} ${s.ad}${bitti ? ' ✓' : ''}</span>
      `;
      btn.addEventListener('click', () => {
        if (window.CocukSes) window.CocukSes.tikla();
        sayfaAc(s, false);
      });
      dom.sablonIzgara.appendChild(btn);
    });
  }

  function serbestIlerlemeHesapla() {
    if (aktifSablon && !aktifSablon.sayili) {
      const tum = Array.from(dom.svgKatman.querySelectorAll('[data-boyama]'));
      const boyali = tum.filter((el) => {
        const f = (el.getAttribute('fill') || '#FFFFFF').toUpperCase();
        return f !== '#FFFFFF' && f !== 'WHITE' && f !== 'NONE';
      });
      const svgYuzde = tum.length ? Math.round((boyali.length / tum.length) * 100) : 0;
      const fircaKatki = Math.min(100, (cizimDarbeSayisi * 8) + (cikartmaSayisi * 16));
      const yuzde = Math.min(100, Math.max(svgYuzde, Math.min(85, fircaKatki)));
      return { tip: 'sablon', boyali: boyali.length, toplam: tum.length, yuzde, hazir: yuzde >= 60 };
    }
    const hedef = 6;
    const puan = Math.min(hedef, cizimDarbeSayisi + cikartmaSayisi * 2);
    return { tip: 'cizim', boyali: puan, toplam: hedef, yuzde: Math.round((puan / hedef) * 100), hazir: puan >= hedef };
  }

  function serbestIlerlemeGuncelle() {
    if (aktifSablon && aktifSablon.sayili) return;
    const d = serbestIlerlemeHesapla();
    dom.sayiliIlerleme.classList.remove('gizli');
    if (d.tip === 'sablon') {
      dom.sayiliIlerleme.textContent = `🎨 %${d.yuzde}`;
    } else {
      dom.sayiliIlerleme.textContent = `🖌️ ${d.boyali}/${d.toplam}`;
    }
  }

  function aracSec(arac) {
    aktifArac = arac;
    document.querySelectorAll('.arac-btn').forEach((b) => {
      b.classList.toggle('secili', b.dataset.arac === arac);
    });
    dom.cikartmaSerit.classList.toggle('gizli', arac !== 'cikartma');
    dom.tuvalKutu.classList.toggle('mod-cizim', arac !== 'kova');

    if (aktifSablon && aktifSablon.sayili) return;
    if (simetriModu) {
      balonGuncelle('🪞 Sihirli Ayna açık! Bir tarafa çiz, diğer tarafta aynısı sihirle oluşsun!');
      return;
    }
    if (arac === 'kova') balonGuncelle('Aşağıdan renk seç ve resmin en az %60’ını boyayıp yıldız kap!');
    else if (arac === 'firca') balonGuncelle('Parmağınla veya fareyle özgürce çizim yap!');
    else if (arac === 'cikartma') balonGuncelle('Bir çıkartma seç ve resmin üstüne dokunup yapıştır!');
    else balonGuncelle('Silgiyle çizimlerini silebilirsin!');
  }

  function sayiliDurumGuncelle() {
    if (!aktifSablon || !aktifSablon.sayili) return;
    const tum = Array.from(dom.svgKatman.querySelectorAll('[data-sayi]'));
    const biten = tum.filter((el) => el.dataset.boyandi === '1');
    const ik = aktifSablon.piksel ? '🟩' : (aktifSablon.islemli ? '➕' : '🔢');
    dom.sayiliIlerleme.textContent = `${ik} ${biten.length} / ${tum.length}`;

    aktifSablon.palet.forEach((p) => {
      const kalan = tum.some((el) => Number(el.dataset.sayi) === p.no && el.dataset.boyandi !== '1');
      const btn = dom.renkPalet.querySelector(`.renk-btn[data-sayi-no="${p.no}"]`);
      if (btn) btn.classList.toggle('sayili-tamam', !kalan);
    });

    if (tum.length > 0 && biten.length === tum.length && !sayiliZaferVerildi) {
      sayiliZaferVerildi = true;
      setTimeout(() => resmiTamamla(true), 320);
    }
  }

  function paletCiz(sayiliPalet) {
    dom.renkPalet.innerHTML = '';
    if (sayiliPalet) {
      dom.renkPalet.classList.add('sayili-palet');
      aktifSayiNo = sayiliPalet[0].no;
      aktifRenk = sayiliPalet[0].kod;
      sayiliPalet.forEach((r, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'renk-btn sayili-btn' + (idx === 0 ? ' secili' : '');
        btn.style.background = r.kod;
        btn.dataset.sayiNo = String(r.no);
        btn.setAttribute('aria-label', `${r.no} numara — ${r.ad}`);
        btn.innerHTML = `<span class="renk-sayi-rozet">${r.no}</span>`;
        btn.addEventListener('click', () => {
          aktifSayiNo = r.no;
          aktifRenk = r.kod;
          dom.renkPalet.querySelectorAll('.renk-btn').forEach((b) => b.classList.remove('secili'));
          btn.classList.add('secili');
          const mesaj = aktifSablon && aktifSablon.islemli
            ? `Sonucu ${r.no} olan işlemleri bul ve ${r.ad} rengiyle boya!`
            : `${r.no} numara (${r.ad}) seçildi! Şimdi resimde ${r.no} yazan yerlere dokun!`;
          balonGuncelle(mesaj);
          if (window.CocukSes) window.CocukSes.tikla();
        });
        dom.renkPalet.appendChild(btn);
      });
    } else {
      dom.renkPalet.classList.remove('sayili-palet');
      aktifRenk = RENKLER[0].kod;
      RENKLER.forEach((r, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'renk-btn' + (idx === 0 ? ' secili' : '');
        btn.style.background = r.kod;
        btn.setAttribute('aria-label', `${r.ad} rengi`);
        btn.addEventListener('click', () => {
          aktifRenk = r.kod;
          dom.renkPalet.querySelectorAll('.renk-btn').forEach((b) => b.classList.remove('secili'));
          btn.classList.add('secili');
          if (aktifArac === 'silgi') aracSec('firca');
          if (window.CocukSes) window.CocukSes.tikla();
        });
        dom.renkPalet.appendChild(btn);
      });
    }
  }

  function sayiliEtiketleriYerlestir(sablon) {
    const svgEl = dom.svgKatman.querySelector('svg');
    if (!svgEl) return;
    const ns = 'http://www.w3.org/2000/svg';
    const parcalar = Array.from(svgEl.querySelectorAll('[data-sayi]'));
    parcalar.forEach((el, idx) => {
      const no = el.dataset.sayi;
      const ifade = el.dataset.ifade || no;
      el.dataset.parcaId = `p_${idx}`;
      const lx = Number(el.dataset.lx || 320);
      const ly = Number(el.dataset.ly || 240);
      const t = document.createElementNS(ns, 'text');
      t.setAttribute('x', String(lx));
      t.setAttribute('y', String(ly));
      t.setAttribute('font-size', sablon.islemli ? '19' : (sablon.piksel ? '20' : '24'));
      t.setAttribute('class', 'sayi-etiket');
      t.dataset.hedefParca = `p_${idx}`;
      t.textContent = ifade;
      svgEl.appendChild(t);
    });
  }

  function sayfaAc(sablon, simetri) {
    aktifSablon = sablon;
    simetriModu = !!simetri;
    gecmis = [];
    sayiliZaferVerildi = false;
    cizimDarbeSayisi = 0;
    cikartmaSayisi = 0;
    ctx.clearRect(0, 0, dom.canvas.width, dom.canvas.height);

    const sayiliMi = !!(sablon && sablon.sayili);
    dom.aracSerit.classList.toggle('gizli', sayiliMi);
    dom.cikartmaSerit.classList.add('gizli');
    dom.sayiliIlerleme.classList.remove('gizli');
    dom.btnIpucuSayili.classList.toggle('gizli', !sayiliMi);
    dom.btnBitirdim.classList.toggle('gizli', sayiliMi);

    if (sayiliMi) {
      const basIk = sablon.piksel ? '🟩' : (sablon.islemli ? '➕' : '🔢');
      dom.sayfaRozet.textContent = `${basIk} ${sablon.ad}`;
      dom.svgKatman.innerHTML = sablon.svg;
      sayiliEtiketleriYerlestir(sablon);
      paletCiz(sablon.palet);
      aracSec('kova');

      dom.svgKatman.querySelectorAll('[data-sayi]').forEach((el) => {
        el.addEventListener('click', () => {
          const gerekenNo = Number(el.dataset.sayi);
          if (el.dataset.boyandi === '1') return;

          if (aktifSayiNo === gerekenNo) {
            const renkObj = sablon.palet.find((p) => p.no === gerekenNo);
            const eskiFill = el.getAttribute('fill') || '#FFFFFF';
            gecmis.push({ tip: 'sayili', el, eski: eskiFill });
            el.setAttribute('fill', renkObj.kod);
            el.dataset.boyandi = '1';
            el.classList.remove('hedef-parla');
            const lbl = dom.svgKatman.querySelector(`text[data-hedef-parca="${el.dataset.parcaId}"]`);
            if (lbl) lbl.classList.add('gizle');
            if (window.CocukSes) window.CocukSes.yerlestir();
            const tebrik = sablon.islemli
              ? `Süpersin! ${el.dataset.ifade} = ${gerekenNo} doğru!`
              : `Harika! ${gerekenNo} numarayı doğru boyadın!`;
            balonGuncelle(tebrik, 'sevinc');
            sayiliDurumGuncelle();
          } else {
            if (window.CocukSes) window.CocukSes.nazikUyari();
            const dogruBtn = dom.renkPalet.querySelector(`.renk-btn[data-sayi-no="${gerekenNo}"]`);
            if (dogruBtn) {
              dogruBtn.classList.remove('nabiz');
              void dogruBtn.offsetWidth;
              dogruBtn.classList.add('nabiz');
            }
            const uyari = sablon.islemli
              ? `İpucu: ${el.dataset.ifade} kaç eder? ${gerekenNo} numaralı rengi seçelim!`
              : `Bu parçada ${gerekenNo} yazıyor! Aşağıdan ${gerekenNo} numaralı rengi seçelim!`;
            balonGuncelle(uyari);
          }
        });
      });

      sayiliDurumGuncelle();
      const acilis = sablon.islemli
        ? `İşlemleri çöz! Sonucu 1 olan yerleri 1 numaralı (${sablon.palet[0].ad}) renkle boya!`
        : `1 numara (${sablon.palet[0].ad}) seçili! Resimde 1 yazan yerlere dokunup boya!`;
      balonGuncelle(acilis);
    } else if (sablon) {
      dom.sayfaRozet.textContent = `${sablon.ikon} ${sablon.ad}`;
      dom.svgKatman.innerHTML = sablon.svg;
      paletCiz(null);
      dom.svgKatman.querySelectorAll('[data-boyama]').forEach((el) => {
        el.addEventListener('click', () => {
          if (aktifArac !== 'kova') return;
          gecmis.push({ tip: 'svg', el, eski: el.getAttribute('fill') || '#FFFFFF' });
          if (gecmis.length > 40) gecmis.shift();
          el.setAttribute('fill', aktifRenk);
          if (window.CocukSes) window.CocukSes.tikla();
          serbestIlerlemeGuncelle();
        });
      });
      aracSec('kova');
      serbestIlerlemeGuncelle();
    } else {
      dom.sayfaRozet.textContent = simetriModu ? '🪞 Sihirli Ayna' : '🖌️ Serbest Çizim';
      dom.svgKatman.innerHTML = simetriModu
        ? '<svg viewBox="0 0 640 480" fill="none"><rect x="0" y="0" width="640" height="480" fill="#FFFFFF"/><line x1="320" y1="0" x2="320" y2="480" stroke="#9775FA" stroke-width="3" stroke-dasharray="10 10" opacity="0.6"/></svg>'
        : '<svg viewBox="0 0 640 480" fill="none"><rect x="0" y="0" width="640" height="480" fill="#FFFFFF"/></svg>';
      paletCiz(null);
      aracSec('firca');
      serbestIlerlemeGuncelle();
    }

    dom.ekranHarita.classList.add('gizli');
    dom.ekranOyun.classList.remove('gizli');
    dom.zaferKatman.classList.add('gizli');
  }

  function sayiliIpucuVer() {
    if (!aktifSablon || !aktifSablon.sayili) return;
    const kalan = dom.svgKatman.querySelector('[data-sayi]:not([data-boyandi="1"])');
    if (!kalan) return;
    const no = Number(kalan.dataset.sayi);
    const renkObj = aktifSablon.palet.find((p) => p.no === no);
    const btn = dom.renkPalet.querySelector(`.renk-btn[data-sayi-no="${no}"]`);
    if (btn) btn.click();
    kalan.classList.add('hedef-parla');
    setTimeout(() => kalan.classList.remove('hedef-parla'), 1400);
    if (window.CocukSes) window.CocukSes.ipucu();
    balonGuncelle(`Halp’ten ipucu: ${no} numarayı (${renkObj.ad}) seçtik! Parlayan parçaya dokun!`, 'sevinc');
  }

  function canvasKoord(e) {
    const r = dom.canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * dom.canvas.width,
      y: ((e.clientY - r.top) / r.height) * dom.canvas.height
    };
  }

  function canvasSnapshotKaydet() {
    gecmis.push({ tip: 'canvas', data: ctx.getImageData(0, 0, dom.canvas.width, dom.canvas.height) });
    if (gecmis.length > 25) gecmis.shift();
  }

  function geriAl() {
    const son = gecmis.pop();
    if (!son) return;
    if (window.CocukSes) window.CocukSes.tikla();
    if (son.tip === 'sayili' && son.el) {
      son.el.setAttribute('fill', son.eski);
      delete son.el.dataset.boyandi;
      const lbl = dom.svgKatman.querySelector(`text[data-hedef-parca="${son.el.dataset.parcaId}"]`);
      if (lbl) lbl.classList.remove('gizle');
      sayiliDurumGuncelle();
    } else if (son.tip === 'svg' && son.el) {
      son.el.setAttribute('fill', son.eski);
      serbestIlerlemeGuncelle();
    } else if (son.tip === 'canvas' && son.data) {
      ctx.putImageData(son.data, 0, 0);
      if (cizimDarbeSayisi > 0) cizimDarbeSayisi--;
      serbestIlerlemeGuncelle();
    }
  }

  function resmiKaydetPng() {
    const birlesik = document.createElement('canvas');
    birlesik.width = 640;
    birlesik.height = 480;
    const bctx = birlesik.getContext('2d');
    bctx.fillStyle = '#FFFFFF';
    bctx.fillRect(0, 0, 640, 480);

    const svgEl = dom.svgKatman.querySelector('svg');
    const indir = () => {
      bctx.drawImage(dom.canvas, 0, 0);
      const a = document.createElement('a');
      a.download = `halp-resmim-${aktifSablon ? aktifSablon.id : (simetriModu ? 'ayna' : 'serbest')}.png`;
      a.href = birlesik.toDataURL('image/png');
      a.click();
      balonGuncelle('Harika! Resmin kaydedildi!', 'sevinc');
    };

    if (svgEl) {
      const xml = new XMLSerializer().serializeToString(svgEl);
      const img = new Image();
      img.onload = () => {
        bctx.drawImage(img, 0, 0, 640, 480);
        indir();
      };
      img.onerror = indir;
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
    } else {
      indir();
    }
  }

  function resmiTamamla(sayiliTamam) {
    let serbestDurum = null;
    /* Gerçek başarı ölçütü: boş ya da çok az boyanmış resmi tamamlamaya izin verme! */
    if (!sayiliTamam) {
      serbestDurum = serbestIlerlemeHesapla();
      if (!serbestDurum.hazir) {
        if (window.CocukSes) window.CocukSes.nazikUyari();
        if (serbestDurum.tip === 'sablon') {
          balonGuncelle(`Henüz resmin %${serbestDurum.yuzde}’i boyandı! Yıldız kazanmak için en az %60’ını renklendirelim!`);
        } else {
          balonGuncelle(`Sayfa henüz çok boş! Yıldız kazanmak için biraz daha çizim veya çıkartma ekle (${serbestDurum.boyali}/${serbestDurum.toplam})!`);
        }
        return;
      }
    }

    const id = aktifSablon ? aktifSablon.id : (simetriModu ? 'simetri' : 'serbest');
    const yeniMi = aktifSablon && !tamamlananlar.includes(id);
    const tamBoyali = Boolean(sayiliTamam || (serbestDurum && serbestDurum.tip === 'sablon' && serbestDurum.yuzde >= 90));
    const odulYildiz = tamBoyali ? 3 : 2;
    const yildizKazandi = Boolean(yeniMi || !aktifSablon);

    if (yeniMi) {
      tamamlananlar.push(id);
      yazTamamlanan();
    }
    if (window.CocukYildiz && yildizKazandi) {
      window.CocukYildiz.ekle(odulYildiz, 'boyama');
    }

    const zaferIkonEl = document.getElementById('zafer-ikon');
    if (zaferIkonEl) {
      zaferIkonEl.textContent = yildizKazandi
        ? (odulYildiz === 3 ? '🎨⭐⭐⭐' : '🎨⭐⭐')
        : '🎨✨';
    }
    dom.zaferBaslik.textContent = tamBoyali
      ? `Usta Ressam ${oyuncuAd()}!`
      : `Harika Bir Ressamsın, ${oyuncuAd()}!`;
    dom.zaferAlt.textContent = yildizKazandi
      ? `Resmin muhteşem oldu! Ortak havuza +${odulYildiz} Yıldız eklendi!`
      : 'Bu resmi bir kez daha harika boyadın!';
    dom.zaferKatman.classList.remove('gizli');
    if (window.CocukKonfeti) window.CocukKonfeti.patlat(95);
    if (window.CocukSes) {
      window.CocukSes.kazandin();
      if (yildizKazandi) {
        window.CocukSes.halpKonus(odulYildiz === 3 ? 'zafer_3' : 'zafer_2');
      } else {
        window.CocukSes.halpKonus('harika_1');
      }
    }
  }

  function cikartmalariCiz() {
    dom.cikartmaSerit.innerHTML = '';
    CIKARTMALAR.forEach((em, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cikartma-btn' + (idx === 0 ? ' secili' : '');
      btn.textContent = em;
      btn.setAttribute('aria-label', `${em} çıkartması`);
      btn.addEventListener('click', () => {
        aktifCikartma = em;
        dom.cikartmaSerit.querySelectorAll('.cikartma-btn').forEach((b) => b.classList.remove('secili'));
        btn.classList.add('secili');
        if (window.CocukSes) window.CocukSes.tikla();
      });
      dom.cikartmaSerit.appendChild(btn);
    });
  }

  function noktaCiz(x, y, r) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  function cizgiCiz(x1, y1, x2, y2) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  function olaylariBagla() {
    document.querySelectorAll('.mod-sekme').forEach((btn) => {
      btn.addEventListener('click', () => {
        aktifSekme = btn.dataset.sekme;
        if (window.CocukSes) window.CocukSes.tikla();
        haritaCiz();
      });
    });

    document.querySelectorAll('.arac-btn').forEach((b) => {
      b.addEventListener('click', () => {
        if (window.CocukSes) window.CocukSes.tikla();
        aracSec(b.dataset.arac);
      });
    });

    dom.canvas.addEventListener('pointerdown', (e) => {
      if (aktifArac === 'kova') return;
      e.preventDefault();
      const p = canvasKoord(e);
      canvasSnapshotKaydet();

      if (aktifArac === 'cikartma') {
        ctx.font = '52px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(aktifCikartma, p.x, p.y);
        if (simetriModu) ctx.fillText(aktifCikartma, dom.canvas.width - p.x, p.y);
        cikartmaSayisi++;
        serbestIlerlemeGuncelle();
        if (window.CocukSes) window.CocukSes.tikla();
        return;
      }

      ciziyor = true;
      sonNokta = p;
      if (aktifArac !== 'silgi') {
        cizimDarbeSayisi++;
        serbestIlerlemeGuncelle();
      }
      ctx.save();
      ctx.globalCompositeOperation = aktifArac === 'silgi' ? 'destination-out' : 'source-over';
      ctx.fillStyle = aktifRenk;
      const r = aktifArac === 'silgi' ? 18 : 9;
      noktaCiz(p.x, p.y, r);
      if (simetriModu) noktaCiz(dom.canvas.width - p.x, p.y, r);
      ctx.restore();
    });

    dom.canvas.addEventListener('pointermove', (e) => {
      if (!ciziyor || !sonNokta) return;
      e.preventDefault();
      const p = canvasKoord(e);
      ctx.save();
      ctx.globalCompositeOperation = aktifArac === 'silgi' ? 'destination-out' : 'source-over';
      ctx.strokeStyle = aktifRenk;
      ctx.lineWidth = aktifArac === 'silgi' ? 36 : 18;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      cizgiCiz(sonNokta.x, sonNokta.y, p.x, p.y);
      if (simetriModu) cizgiCiz(dom.canvas.width - sonNokta.x, sonNokta.y, dom.canvas.width - p.x, p.y);
      ctx.restore();
      sonNokta = p;
    });

    const cizimBitir = () => { ciziyor = false; sonNokta = null; };
    dom.canvas.addEventListener('pointerup', cizimBitir);
    dom.canvas.addEventListener('pointercancel', cizimBitir);
    dom.canvas.addEventListener('pointerleave', cizimBitir);

    dom.btnSerbest.addEventListener('click', () => {
      if (window.CocukSes) window.CocukSes.tikla();
      sayfaAc(null, false);
    });
    if (dom.btnSimetri) {
      dom.btnSimetri.addEventListener('click', () => {
        if (window.CocukSes) window.CocukSes.tikla();
        sayfaAc(null, true);
      });
    }
    dom.btnHaritayaDon.addEventListener('click', () => {
      dom.ekranOyun.classList.add('gizli');
      dom.ekranHarita.classList.remove('gizli');
      haritaCiz();
    });
    dom.btnGeriAl.addEventListener('click', geriAl);
    dom.btnTemizle.addEventListener('click', () => {
      if (window.CocukSes) window.CocukSes.tikla();
      sayfaAc(aktifSablon, simetriModu);
    });
    dom.btnIpucuSayili.addEventListener('click', sayiliIpucuVer);
    dom.btnKaydet.addEventListener('click', resmiKaydetPng);
    dom.btnBitirdim.addEventListener('click', () => resmiTamamla(false));

    dom.btnZaferKaydet.addEventListener('click', resmiKaydetPng);
    dom.btnZaferYeni.addEventListener('click', () => {
      dom.zaferKatman.classList.add('gizli');
      dom.ekranOyun.classList.add('gizli');
      dom.ekranHarita.classList.remove('gizli');
      haritaCiz();
    });
    dom.btnZaferDevam.addEventListener('click', () => dom.zaferKatman.classList.add('gizli'));

    dom.btnSes.addEventListener('click', () => setTimeout(sesButonGuncelle, 0));
    dom.btnSesOyun.addEventListener('click', () => {
      if (window.CocukSes) window.CocukSes.degistir();
      sesButonGuncelle();
    });
  }

  function baslat() {
    if (window.CocukEkran && typeof window.CocukEkran.baslat === 'function') window.CocukEkran.baslat();
    sesButonGuncelle();
    cikartmalariCiz();
    paletCiz(null);
    olaylariBagla();
    haritaCiz();
  }

  document.addEventListener('DOMContentLoaded', baslat);
})();

