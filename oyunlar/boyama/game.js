/* ==========================================================================
   Halp — Boyama ve Çizim Defteri (oyunlar/boyama/game.js)
   12 Özgün Boyama Şablonu + Serbest Fırça Çizimi + Çıkartmalar + PNG Kayıt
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

  /* 12 El Çizimi, Kalın Çizgili, Dokununca Boyanan SVG Şablonu */
  const SABLONLAR = [
    {
      id: 'aslan', ad: 'Sevimli Aslan', ikon: '🦁',
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" x="0" y="0" width="640" height="330" fill="#FFFFFF"/>
        <rect data-boyama="1" x="0" y="330" width="640" height="150" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="550" cy="78" r="46" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <!-- Yele -->
        <circle data-boyama="1" cx="320" cy="215" r="126" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <!-- Gövde -->
        <ellipse data-boyama="1" cx="320" cy="350" rx="88" ry="74" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <!-- Kulaklar -->
        <circle data-boyama="1" cx="235" cy="142" r="30" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="405" cy="142" r="30" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <!-- Yüz -->
        <circle data-boyama="1" cx="320" cy="215" r="88" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <!-- Gözler, Burun, Gülümseme -->
        <circle cx="288" cy="202" r="11" fill="#2B3044"/><circle cx="352" cy="202" r="11" fill="#2B3044"/>
        <polygon data-boyama="1" points="320,242 302,222 338,222" fill="#FFFFFF" stroke="#2B3044" stroke-width="4" stroke-linejoin="round"/>
        <path d="M294 256Q320 278 346 256" stroke="#2B3044" stroke-width="5" stroke-linecap="round"/>
        <!-- Patiler -->
        <ellipse data-boyama="1" cx="258" cy="405" rx="34" ry="22" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <ellipse data-boyama="1" cx="382" cy="405" rx="34" ry="22" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
      </svg>`
    },
    {
      id: 'kelebek', ad: 'Renkli Kelebek', ikon: '🦋',
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" x="0" y="0" width="640" height="480" fill="#FFFFFF"/>
        <!-- Üst Kanatlar -->
        <path data-boyama="1" d="M320 220C240 80 80 70 95 205C105 275 210 275 320 250Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="6" stroke-linejoin="round"/>
        <path data-boyama="1" d="M320 220C400 80 560 70 545 205C535 275 430 275 320 250Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="6" stroke-linejoin="round"/>
        <!-- Alt Kanatlar -->
        <path data-boyama="1" d="M320 255C210 265 110 340 165 405C220 450 300 385 320 315Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="6" stroke-linejoin="round"/>
        <path data-boyama="1" d="M320 255C430 265 530 340 475 405C420 450 340 385 320 315Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="6" stroke-linejoin="round"/>
        <!-- Kanat Desenleri -->
        <circle data-boyama="1" cx="185" cy="180" r="38" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="455" cy="180" r="38" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="215" cy="340" r="28" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="425" cy="340" r="28" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <!-- Gövde & Kafa -->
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
        <!-- Kanatçıklar -->
        <path data-boyama="1" d="M248 280L178 365L254 345Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="6" stroke-linejoin="round"/>
        <path data-boyama="1" d="M392 280L462 365L386 345Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="6" stroke-linejoin="round"/>
        <!-- Ateş -->
        <path data-boyama="1" d="M276 355Q320 458 364 355Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="6" stroke-linejoin="round"/>
        <!-- Gövde -->
        <path data-boyama="1" d="M320 55C260 115 246 215 256 355H384C394 215 380 115 320 55Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="6" stroke-linejoin="round"/>
        <!-- Burun Şeridi -->
        <path data-boyama="1" d="M320 55C290 85 274 115 268 140H372C366 115 350 85 320 55Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <!-- Pencere -->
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
        <!-- Baca -->
        <rect data-boyama="1" x="405" y="102" width="46" height="90" rx="6" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <!-- Duvar -->
        <rect data-boyama="1" x="180" y="210" width="280" height="175" rx="8" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <!-- Çatı -->
        <polygon data-boyama="1" points="145,215 320,86 495,215" fill="#FFFFFF" stroke="#2B3044" stroke-width="6" stroke-linejoin="round"/>
        <!-- Kapı & Pencereler -->
        <rect data-boyama="1" x="284" y="280" width="72" height="105" rx="10" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <rect data-boyama="1" x="206" y="246" width="54" height="54" rx="8" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <rect data-boyama="1" x="380" y="246" width="54" height="54" rx="8" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <!-- Ağaç -->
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
        <!-- Tavan -->
        <path data-boyama="1" d="M185 245L235 148H415L470 245Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="6" stroke-linejoin="round"/>
        <!-- Pencereler -->
        <path data-boyama="1" d="M214 235L248 168H316V235Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <path data-boyama="1" d="M332 235V168H402L440 235Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <!-- Gövde -->
        <rect data-boyama="1" x="108" y="240" width="424" height="104" rx="34" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <!-- Far -->
        <circle data-boyama="1" cx="504" cy="288" r="18" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <!-- Tekerlekler -->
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
        <!-- Sırt Pulları -->
        <polygon data-boyama="1" points="258,212 282,174 306,210" fill="#FFFFFF" stroke="#2B3044" stroke-width="5" stroke-linejoin="round"/>
        <polygon data-boyama="1" points="310,208 338,170 364,212" fill="#FFFFFF" stroke="#2B3044" stroke-width="5" stroke-linejoin="round"/>
        <polygon data-boyama="1" points="366,216 396,184 414,228" fill="#FFFFFF" stroke="#2B3044" stroke-width="5" stroke-linejoin="round"/>
        <!-- Dinozor Gövde & Boyun & Kuyruk -->
        <path data-boyama="1" d="M168 130C168 92 222 86 244 114C254 128 248 164 242 206C285 196 368 202 414 238C458 272 496 306 544 310C512 344 468 352 428 344V396H376V348H276V396H224V330C194 316 186 276 192 222C194 186 168 162 168 130Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="6" stroke-linejoin="round"/>
        <!-- Benekler -->
        <circle data-boyama="1" cx="316" cy="268" r="22" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="378" cy="292" r="18" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <!-- Göz ve Gülümseme -->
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
        <!-- Direk -->
        <rect data-boyama="1" x="312" y="72" width="16" height="218" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <!-- Yelkenler -->
        <polygon data-boyama="1" points="310,92 172,268 310,268" fill="#FFFFFF" stroke="#2B3044" stroke-width="6" stroke-linejoin="round"/>
        <polygon data-boyama="1" points="330,116 468,268 330,268" fill="#FFFFFF" stroke="#2B3044" stroke-width="6" stroke-linejoin="round"/>
        <polygon data-boyama="1" points="328,74 390,94 328,112" fill="#FFFFFF" stroke="#2B3044" stroke-width="5" stroke-linejoin="round"/>
        <!-- Tekne -->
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
        <!-- Sap ve Yapraklar -->
        <rect data-boyama="1" x="308" y="235" width="24" height="160" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <ellipse data-boyama="1" cx="255" cy="322" rx="52" ry="24" transform="rotate(-24 255 322)" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <ellipse data-boyama="1" cx="385" cy="322" rx="52" ry="24" transform="rotate(24 385 322)" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <!-- 6 Taç Yaprak -->
        <circle data-boyama="1" cx="320" cy="112" r="46" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <circle data-boyama="1" cx="392" cy="152" r="46" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <circle data-boyama="1" cx="392" cy="232" r="46" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <circle data-boyama="1" cx="320" cy="272" r="46" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <circle data-boyama="1" cx="248" cy="232" r="46" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <circle data-boyama="1" cx="248" cy="152" r="46" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <!-- Orta Yüz -->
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
        <!-- Duman -->
        <circle data-boyama="1" cx="442" cy="96" r="30" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="384" cy="76" r="36" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <!-- Baca -->
        <rect data-boyama="1" x="424" y="138" width="44" height="80" rx="8" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <!-- Kabin -->
        <rect data-boyama="1" x="150" y="156" width="146" height="176" rx="14" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <rect data-boyama="1" x="180" y="184" width="84" height="68" rx="10" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <!-- Kazan -->
        <rect data-boyama="1" x="296" y="216" width="204" height="116" rx="18" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <!-- Tekerlekler -->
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
        <!-- Su Fıskiyesi -->
        <path data-boyama="1" d="M292 160Q260 88 214 114Q246 138 286 168Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <path data-boyama="1" d="M312 160Q344 88 390 114Q358 138 318 168Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <!-- Balina Gövde -->
        <path data-boyama="1" d="M124 282C124 188 212 152 316 162C404 170 448 228 474 268C502 246 530 218 552 224C544 258 526 280 510 292C534 306 548 328 548 352C514 348 486 330 468 312C430 364 352 384 264 384C178 384 124 348 124 282Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="6" stroke-linejoin="round"/>
        <!-- Karın -->
        <path data-boyama="1" d="M148 326C198 314 274 316 336 338C292 372 204 378 148 326Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <!-- Göz -->
        <circle cx="218" cy="256" r="11" fill="#2B3044"/>
        <path d="M180 292Q218 316 258 294" stroke="#2B3044" stroke-width="5" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'pasta', ad: 'Doğum Günü Pastası', ikon: '🎂',
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" x="0" y="0" width="640" height="480" fill="#FFFFFF"/>
        <!-- Mumlar -->
        <rect data-boyama="1" x="242" y="106" width="24" height="68" rx="6" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <rect data-boyama="1" x="308" y="96" width="24" height="78" rx="6" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <rect data-boyama="1" x="374" y="106" width="24" height="68" rx="6" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <path data-boyama="1" d="M254 62Q272 86 254 104Q236 86 254 62Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <path data-boyama="1" d="M320 52Q338 76 320 94Q302 76 320 52Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <path data-boyama="1" d="M386 62Q404 86 386 104Q368 86 386 62Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="4"/>
        <!-- Üst Kat -->
        <rect data-boyama="1" x="196" y="174" width="248" height="102" rx="22" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <!-- Alt Kat -->
        <rect data-boyama="1" x="136" y="276" width="368" height="122" rx="24" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <!-- Süs Çilekleri -->
        <circle data-boyama="1" cx="220" cy="336" r="20" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="320" cy="336" r="20" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
        <circle data-boyama="1" cx="420" cy="336" r="20" fill="#FFFFFF" stroke="#2B3044" stroke-width="5"/>
      </svg>`
    },
    {
      id: 'halp', ad: 'Kahraman Halp', ikon: '👦',
      svg: `<svg viewBox="0 0 640 480" fill="none">
        <rect data-boyama="1" x="0" y="0" width="640" height="480" fill="#FFFFFF"/>
        <!-- Pelerin -->
        <path data-boyama="1" d="M210 296L150 434H490L430 296Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="6" stroke-linejoin="round"/>
        <!-- Mont Gövdesi -->
        <rect data-boyama="1" x="218" y="294" width="204" height="148" rx="44" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <!-- Göğüs Yıldızı -->
        <polygon data-boyama="1" points="320,324 333,352 364,356 341,376 347,406 320,391 293,406 299,376 276,356 307,352" fill="#FFFFFF" stroke="#2B3044" stroke-width="5" stroke-linejoin="round"/>
        <!-- Kafa -->
        <circle data-boyama="1" cx="320" cy="196" r="102" fill="#FFFFFF" stroke="#2B3044" stroke-width="6"/>
        <!-- Halp'in Sarı Saçları -->
        <path data-boyama="1" d="M218 188C208 124 252 72 326 72C398 72 434 122 422 186C396 156 364 166 340 150C312 172 280 156 260 166C240 164 226 176 218 188Z" fill="#FFFFFF" stroke="#2B3044" stroke-width="6" stroke-linejoin="round"/>
        <!-- Gözler & Gülümseme -->
        <circle cx="282" cy="206" r="13" fill="#2B3044"/><circle cx="358" cy="206" r="13" fill="#2B3044"/>
        <circle cx="277" cy="200" r="4.5" fill="#FFFFFF"/><circle cx="353" cy="200" r="4.5" fill="#FFFFFF"/>
        <path d="M288 242Q320 268 352 242" stroke="#2B3044" stroke-width="6" stroke-linecap="round"/>
      </svg>`
    }
  ];

  const dom = {
    ekranHarita: document.getElementById('ekran-harita'),
    ekranOyun: document.getElementById('ekran-oyun'),
    btnSes: document.getElementById('btn-ses'),
    btnSesOyun: document.getElementById('btn-ses-oyun'),
    haritaSelam: document.getElementById('harita-selam'),
    boyamaOzet: document.getElementById('boyama-ozet'),
    btnSerbest: document.getElementById('btn-serbest-cizim'),
    sablonIzgara: document.getElementById('sablon-izgara'),
    btnHaritayaDon: document.getElementById('btn-haritaya-don'),
    sayfaRozet: document.getElementById('oyun-sayfa-rozet'),
    btnKaydet: document.getElementById('btn-kaydet'),
    balonMaskot: document.getElementById('balon-maskot'),
    balonMetin: document.getElementById('geri-bildirim-metin'),
    cikartmaSerit: document.getElementById('cikartma-serit'),
    tuvalKutu: document.getElementById('tuval-kutu'),
    svgKatman: document.getElementById('svg-katman'),
    canvas: document.getElementById('cizim-canvas'),
    renkPalet: document.getElementById('renk-palet'),
    btnGeriAl: document.getElementById('btn-geri-al'),
    btnTemizle: document.getElementById('btn-temizle'),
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
  let aktifSablon = null;
  let aktifArac = 'kova'; // 'kova' | 'firca' | 'cikartma' | 'silgi'
  let aktifRenk = RENKLER[0].kod;
  let aktifCikartma = CIKARTMALAR[0];
  let ciziyor = false;
  let sonNokta = null;
  let gecmis = []; // undo stack ({ tip:'svg', el, eski } | { tip:'canvas', data })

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
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tamamlananlar));
    } catch (_) {}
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
    dom.boyamaOzet.textContent = `🎨 ${tamamlananlar.length} / ${SABLONLAR.length} Tamamlandı`;

    dom.sablonIzgara.innerHTML = '';
    SABLONLAR.forEach((s) => {
      const bitti = tamamlananlar.includes(s.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sablon-kart' + (bitti ? ' tamam' : '');
      btn.dataset.sablonId = s.id;
      btn.innerHTML = `
        <div class="sablon-onizleme">${s.svg}</div>
        <span class="sablon-ad">${s.ikon} ${s.ad}${bitti ? ' ✓' : ''}</span>
      `;
      btn.addEventListener('click', () => {
        if (window.CocukSes) window.CocukSes.tikla();
        sayfaAc(s);
      });
      dom.sablonIzgara.appendChild(btn);
    });
  }

  function aracSec(arac) {
    aktifArac = arac;
    document.querySelectorAll('.arac-btn').forEach((b) => {
      b.classList.toggle('secili', b.dataset.arac === arac);
    });
    dom.cikartmaSerit.classList.toggle('gizli', arac !== 'cikartma');
    dom.tuvalKutu.classList.toggle('mod-cizim', arac !== 'kova');

    if (arac === 'kova') balonGuncelle('Aşağıdan renk seç ve resmin parçalarına dokunup boya!');
    else if (arac === 'firca') balonGuncelle('Parmağınla veya fareyle özgürce çizim yap!');
    else if (arac === 'cikartma') balonGuncelle('Bir çıkartma seç ve resmin üstüne dokunup yapıştır!');
    else balonGuncelle('Silgiyle çizimlerini silebilirsin!');
  }

  function sayfaAc(sablon) {
    aktifSablon = sablon;
    gecmis = [];
    ctx.clearRect(0, 0, dom.canvas.width, dom.canvas.height);

    if (sablon) {
      dom.sayfaRozet.textContent = `${sablon.ikon} ${sablon.ad}`;
      dom.svgKatman.innerHTML = sablon.svg;
      dom.svgKatman.querySelectorAll('[data-boyama]').forEach((el) => {
        el.addEventListener('click', () => {
          if (aktifArac !== 'kova') return;
          gecmis.push({ tip: 'svg', el, eski: el.getAttribute('fill') || '#FFFFFF' });
          if (gecmis.length > 30) gecmis.shift();
          el.setAttribute('fill', aktifRenk);
          if (window.CocukSes) window.CocukSes.tikla();
        });
      });
      aracSec('kova');
    } else {
      dom.sayfaRozet.textContent = '🖌️ Serbest Çizim';
      dom.svgKatman.innerHTML = '<svg viewBox="0 0 640 480" fill="none"><rect x="0" y="0" width="640" height="480" fill="#FFFFFF"/></svg>';
      aracSec('firca');
    }

    dom.ekranHarita.classList.add('gizli');
    dom.ekranOyun.classList.remove('gizli');
    dom.zaferKatman.classList.add('gizli');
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
    if (son.tip === 'svg' && son.el) {
      son.el.setAttribute('fill', son.eski);
    } else if (son.tip === 'canvas' && son.data) {
      ctx.putImageData(son.data, 0, 0);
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
      a.download = `halp-resmim-${aktifSablon ? aktifSablon.id : 'serbest'}.png`;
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

  function resmiTamamla() {
    const id = aktifSablon ? aktifSablon.id : 'serbest';
    const yeniMi = aktifSablon && !tamamlananlar.includes(id);
    if (yeniMi) {
      tamamlananlar.push(id);
      yazTamamlanan();
    }
    if (window.CocukYildiz && (yeniMi || !aktifSablon)) {
      window.CocukYildiz.ekle(2, 'boyama');
    }
    dom.zaferBaslik.textContent = `Harika Bir Ressamsın, ${oyuncuAd()}!`;
    dom.zaferAlt.textContent = (yeniMi || !aktifSablon)
      ? 'Resmin harika oldu! Ortak havuza +2 Yıldız eklendi!'
      : 'Bu resmi bir kez daha muhteşem boyadın!';
    dom.zaferKatman.classList.remove('gizli');
    if (window.CocukKonfeti) window.CocukKonfeti.patlat(90);
    if (window.CocukSes) {
      window.CocukSes.kazandin();
      window.CocukSes.halpKonus('zafer_2');
    }
  }

  function paletVeCikartmaCiz() {
    dom.renkPalet.innerHTML = '';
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

  function olaylariBagla() {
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
        if (window.CocukSes) window.CocukSes.tikla();
        return;
      }

      ciziyor = true;
      sonNokta = p;
      ctx.save();
      ctx.globalCompositeOperation = aktifArac === 'silgi' ? 'destination-out' : 'source-over';
      ctx.fillStyle = aktifRenk;
      ctx.beginPath();
      ctx.arc(p.x, p.y, aktifArac === 'silgi' ? 18 : 9, 0, Math.PI * 2);
      ctx.fill();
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
      ctx.beginPath();
      ctx.moveTo(sonNokta.x, sonNokta.y);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
      ctx.restore();
      sonNokta = p;
    });

    const cizimBitir = () => { ciziyor = false; sonNokta = null; };
    dom.canvas.addEventListener('pointerup', cizimBitir);
    dom.canvas.addEventListener('pointercancel', cizimBitir);
    dom.canvas.addEventListener('pointerleave', cizimBitir);

    dom.btnSerbest.addEventListener('click', () => {
      if (window.CocukSes) window.CocukSes.tikla();
      sayfaAc(null);
    });
    dom.btnHaritayaDon.addEventListener('click', () => {
      dom.ekranOyun.classList.add('gizli');
      dom.ekranHarita.classList.remove('gizli');
      haritaCiz();
    });
    dom.btnGeriAl.addEventListener('click', geriAl);
    dom.btnTemizle.addEventListener('click', () => {
      if (window.CocukSes) window.CocukSes.tikla();
      sayfaAc(aktifSablon);
    });
    dom.btnKaydet.addEventListener('click', resmiKaydetPng);
    dom.btnBitirdim.addEventListener('click', resmiTamamla);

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
    paletVeCikartmaCiz();
    olaylariBagla();
    haritaCiz();
  }

  document.addEventListener('DOMContentLoaded', baslat);
})();
