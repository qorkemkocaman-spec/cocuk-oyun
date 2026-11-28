/* ==========================================================================
   Çocuk Oyun — Türk Mitolojisi Ödül Kartları Albümü (ortak/oduller.js)
   4–8 yaş çocuklara uygun, sevimli kod içi SVG çizimli 12 Türk mitolojisi
   ve halk kültürü kahramanı kartı + sesli hikâye anlatımı + oyun arkadaşı seçimi.
   ========================================================================== */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'cocuk_oyun_mitoloji_kartlar_v1';
  const listeners = [];

  const KARTLAR = [
    {
      id: 'asena',
      ad: 'Asena',
      altBaslik: 'Cesur Yol Gösterici',
      fiyat: 3,
      zemin: '#EBF5FF',
      cerceve: '#7AB8FF',
      hikaye: 'Asena, zor yollarda herkese sevgiyle rehberlik eden cesur ve akıllı küçük bozkurttur.',
      svg: `<svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <rect width="120" height="120" rx="26" fill="#E6F2FF"/>
        <circle cx="94" cy="24" r="10" fill="#FFE082"/>
        <circle cx="26" cy="24" r="3" fill="#FFC933"/><circle cx="38" cy="18" r="2.2" fill="#FFC933"/>
        <path d="M26 24L45 42L24 54Z" fill="#6F8FAF" stroke="#3B536E" stroke-width="3" stroke-linejoin="round"/>
        <path d="M94 24L75 42L96 54Z" fill="#6F8FAF" stroke="#3B536E" stroke-width="3" stroke-linejoin="round"/>
        <path d="M31 32L41 42L29 48Z" fill="#FFCAD4"/>
        <path d="M89 32L79 42L91 48Z" fill="#FFCAD4"/>
        <circle cx="60" cy="64" r="34" fill="#88A9C9" stroke="#3B536E" stroke-width="3"/>
        <path d="M31 70C40 62 50 70 60 88C70 70 80 62 89 70C85 88 73 98 60 98C47 98 35 88 31 70Z" fill="#FFFDF9"/>
        <circle cx="46" cy="59" r="5" fill="#2B3044"/><circle cx="74" cy="59" r="5" fill="#2B3044"/>
        <circle cx="44.5" cy="57.2" r="1.8" fill="#FFFFFF"/><circle cx="72.5" cy="57.2" r="1.8" fill="#FFFFFF"/>
        <circle cx="37" cy="70" r="5" fill="#FF9EB5" opacity="0.55"/><circle cx="83" cy="70" r="5" fill="#FF9EB5" opacity="0.55"/>
        <ellipse cx="60" cy="74" rx="6.5" ry="4.8" fill="#2B3044"/>
        <path d="M52 82Q60 89 68 82" stroke="#2B3044" stroke-width="3" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'tulpar',
      ad: 'Tulpar',
      altBaslik: 'Kanatlı Beyaz At',
      fiyat: 4,
      zemin: '#E8FAFF',
      cerceve: '#5CC9F5',
      hikaye: 'Tulpar, bembeyaz kanatlarıyla bulutların üstünde süzülen çok hızlı ve neşeli bir attır.',
      svg: `<svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <rect width="120" height="120" rx="26" fill="#E3F8FF"/>
        <ellipse cx="26" cy="96" rx="18" ry="9" fill="#FFFFFF" opacity="0.9"/>
        <ellipse cx="94" cy="94" rx="20" ry="10" fill="#FFFFFF" opacity="0.9"/>
        <!-- Kanatlar -->
        <path d="M12 52C20 34 38 34 46 54C35 58 24 62 12 52Z" fill="#FFFFFF" stroke="#5CC9F5" stroke-width="3" stroke-linejoin="round"/>
        <path d="M108 52C100 34 82 34 74 54C85 58 96 62 108 52Z" fill="#FFFFFF" stroke="#5CC9F5" stroke-width="3" stroke-linejoin="round"/>
        <!-- Kulaklar ve altın yele -->
        <path d="M40 20L48 36L34 38Z" fill="#FFFFFF" stroke="#5D728A" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M80 20L72 36L86 38Z" fill="#FFFFFF" stroke="#5D728A" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M46 28C54 16 68 18 72 30C64 34 54 34 46 28Z" fill="#FFD166" stroke="#E09B00" stroke-width="2.4"/>
        <!-- Yüz -->
        <rect x="34" y="34" width="52" height="58" rx="24" fill="#FFFFFF" stroke="#5D728A" stroke-width="3"/>
        <ellipse cx="60" cy="76" rx="21" ry="14" fill="#FFE6EE"/>
        <circle cx="48" cy="54" r="4.6" fill="#2B3044"/><circle cx="72" cy="54" r="4.6" fill="#2B3044"/>
        <circle cx="46.5" cy="52.5" r="1.6" fill="#FFFFFF"/><circle cx="70.5" cy="52.5" r="1.6" fill="#FFFFFF"/>
        <circle cx="52" cy="73" r="2.5" fill="#D97A94"/><circle cx="68" cy="73" r="2.5" fill="#D97A94"/>
        <path d="M51 81Q60 88 69 81" stroke="#2B3044" stroke-width="3" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'umay',
      ad: 'Umay Ana',
      altBaslik: 'Çocukların Koruyucusu',
      fiyat: 5,
      zemin: '#FFF6E5',
      cerceve: '#FFB703',
      hikaye: 'Umay Ana, tüm çocukları ve doğadaki bütün canlıları altın ışığıyla sevgiyle korur.',
      svg: `<svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <rect width="120" height="120" rx="26" fill="#FFF5DF"/>
        <circle cx="60" cy="58" r="42" fill="#FFE8A3" opacity="0.55"/>
        <!-- Altın taç -->
        <path d="M35 42L43 22L53 34L60 16L67 34L77 22L85 42Z" fill="#FFC933" stroke="#D99000" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="60" cy="31" r="4" fill="#2EC4B6"/>
        <!-- Saç ve yüz -->
        <path d="M28 60C28 40 42 36 60 36C78 36 92 40 92 60V88C92 94 84 98 76 96H44C36 98 28 94 28 88V60Z" fill="#5D4037"/>
        <circle cx="60" cy="64" r="26" fill="#FFE0BD" stroke="#D19A66" stroke-width="2.4"/>
        <circle cx="50" cy="62" r="4" fill="#2B3044"/><circle cx="70" cy="62" r="4" fill="#2B3044"/>
        <circle cx="48.8" cy="60.5" r="1.4" fill="#FFFFFF"/><circle cx="68.8" cy="60.5" r="1.4" fill="#FFFFFF"/>
        <circle cx="42" cy="70" r="4.5" fill="#FF8FA3" opacity="0.55"/><circle cx="78" cy="70" r="4.5" fill="#FF8FA3" opacity="0.55"/>
        <path d="M51 74Q60 82 69 74" stroke="#2B3044" stroke-width="2.8" stroke-linecap="round"/>
        <!-- Kalp kolye -->
        <path d="M60 104C60 104 49 97 49 91.5C49 88.5 51.5 86.5 54.5 86.5C56.8 86.5 58.6 87.8 60 89.6C61.4 87.8 63.2 86.5 65.5 86.5C68.5 86.5 71 88.5 71 91.5C71 97 60 104 60 104Z" fill="#FF6B6B"/>
      </svg>`
    },
    {
      id: 'tepegoz',
      ad: 'Minik Tepegöz',
      altBaslik: 'Yıldız İzleyen Dev',
      fiyat: 6,
      zemin: '#EAFBF1',
      cerceve: '#34C77B',
      hikaye: 'Minik Tepegöz, kocaman tek gözüyle gökyüzündeki parlayan yıldızları saymayı çok sever.',
      svg: `<svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <rect width="120" height="120" rx="26" fill="#E8FAF0"/>
        <path d="M22 26L25 32L31 33L26.5 37.5L27.5 44L22 41L16.5 44L17.5 37.5L13 33L19 32Z" fill="#FFC933"/>
        <circle cx="96" cy="28" r="4" fill="#FFC933"/>
        <!-- Kulaklar ve saç tutamı -->
        <circle cx="24" cy="64" r="9" fill="#6DD69C" stroke="#2D8F5A" stroke-width="2.6"/>
        <circle cx="96" cy="64" r="9" fill="#6DD69C" stroke="#2D8F5A" stroke-width="2.6"/>
        <path d="M52 24C54 14 66 14 68 24C64 22 56 22 52 24Z" fill="#FF9F1C" stroke="#D97E00" stroke-width="2.4"/>
        <!-- Sevimli gövde/kafa -->
        <rect x="26" y="24" width="68" height="76" rx="32" fill="#7CE3AA" stroke="#2D8F5A" stroke-width="3"/>
        <!-- Kocaman parlak tek göz -->
        <circle cx="60" cy="54" r="18" fill="#FFFFFF" stroke="#2D8F5A" stroke-width="3"/>
        <circle cx="60" cy="54" r="9.5" fill="#3D8BFF"/>
        <circle cx="60" cy="54" r="5" fill="#2B3044"/>
        <circle cx="56" cy="49.5" r="3.2" fill="#FFFFFF"/>
        <!-- Yanaklar ve neşeli gülümseme -->
        <circle cx="38" cy="72" r="5.5" fill="#FF8FA3" opacity="0.55"/><circle cx="82" cy="72" r="5.5" fill="#FF8FA3" opacity="0.55"/>
        <path d="M44 79Q60 93 76 79" stroke="#2B3044" stroke-width="3.4" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'anka',
      ad: 'Zümrüdüanka',
      altBaslik: 'Bilgelik Kuşu',
      fiyat: 8,
      zemin: '#FFF0EC',
      cerceve: '#FF7A59',
      hikaye: 'Zümrüdüanka, gökkuşağı renkli kanatlarıyla çocuklara bilgelik ve umut taşıyan büyülü bir kuştur.',
      svg: `<svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <rect width="120" height="120" rx="26" fill="#FFF0EA"/>
        <!-- Renkli kanatlar -->
        <path d="M12 66C14 44 34 38 48 58C38 72 24 78 12 66Z" fill="#FF9F1C" stroke="#D96B00" stroke-width="2.6"/>
        <path d="M108 66C106 44 86 38 72 58C82 72 96 78 108 66Z" fill="#FF9F1C" stroke="#D96B00" stroke-width="2.6"/>
        <path d="M20 78C26 66 40 66 48 76C40 86 28 88 20 78Z" fill="#2EC4B6"/>
        <path d="M100 78C94 66 80 66 72 76C80 86 92 88 100 78Z" fill="#2EC4B6"/>
        <!-- Taç tüyü -->
        <path d="M60 12L54 28H66L60 12Z" fill="#FFC933" stroke="#D98B00" stroke-width="2"/>
        <path d="M46 18L50 30L56 26L46 18Z" fill="#FF5C77"/>
        <path d="M74 18L70 30L64 26L74 18Z" fill="#FF5C77"/>
        <!-- Kuş gövdesi -->
        <ellipse cx="60" cy="64" rx="26" ry="30" fill="#FF6B6B" stroke="#D14040" stroke-width="3"/>
        <ellipse cx="60" cy="76" rx="16" ry="15" fill="#FFE082"/>
        <circle cx="50" cy="54" r="5" fill="#FFFFFF"/><circle cx="70" cy="54" r="5" fill="#FFFFFF"/>
        <circle cx="50.5" cy="54" r="2.8" fill="#2B3044"/><circle cx="69.5" cy="54" r="2.8" fill="#2B3044"/>
        <path d="M55 61H65L60 69Z" fill="#FFC933" stroke="#D98B00" stroke-width="2" stroke-linejoin="round"/>
      </svg>`
    },
    {
      id: 'sahmeran',
      ad: 'Şahmeran',
      altBaslik: 'Şifa Kraliçesi',
      fiyat: 9,
      zemin: '#E9FBF7',
      cerceve: '#2EC4B6',
      hikaye: 'Şahmeran, çiçeklerin ve şifalı bitkilerin sırrını bilen çok nazik ve bilge bir bahçe dostudur.',
      svg: `<svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <rect width="120" height="120" rx="26" fill="#E6FAF7"/>
        <!-- Çiçek tacı -->
        <circle cx="42" cy="30" r="8" fill="#FF8FA3"/><circle cx="60" cy="24" r="9" fill="#FFC933"/><circle cx="78" cy="30" r="8" fill="#FF8FA3"/>
        <circle cx="60" cy="24" r="4" fill="#FFFFFF"/>
        <!-- Zümrüt kuyruk kıvrımı -->
        <path d="M28 96C34 80 48 80 60 88C72 96 86 92 92 78" stroke="#2EC4B6" stroke-width="14" stroke-linecap="round"/>
        <path d="M28 96C34 80 48 80 60 88C72 96 86 92 92 78" stroke="#8CECE3" stroke-width="4" stroke-dasharray="6 8" stroke-linecap="round"/>
        <!-- Yüz -->
        <circle cx="60" cy="56" r="25" fill="#FFE0BD" stroke="#2EC4B6" stroke-width="3"/>
        <circle cx="50" cy="54" r="4" fill="#2B3044"/><circle cx="70" cy="54" r="4" fill="#2B3044"/>
        <circle cx="48.8" cy="52.6" r="1.4" fill="#FFFFFF"/><circle cx="68.8" cy="52.6" r="1.4" fill="#FFFFFF"/>
        <circle cx="42" cy="62" r="4.5" fill="#FF8FA3" opacity="0.55"/><circle cx="78" cy="62" r="4.5" fill="#FF8FA3" opacity="0.55"/>
        <path d="M51 66Q60 73 69 66" stroke="#2B3044" stroke-width="2.8" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'keloglan',
      ad: 'Keloğlan',
      altBaslik: 'Akıllı Kahraman',
      fiyat: 10,
      zemin: '#FFF7E0',
      cerceve: '#FF9F1C',
      hikaye: 'Keloğlan, zekâsı ve tatlı gülümsemesiyle en zor bilmeceleri bile kolayca çözen neşeli kahramandır.',
      svg: `<svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <rect width="120" height="120" rx="26" fill="#FFF6DE"/>
        <!-- Kulaklar ve parlak kafa -->
        <circle cx="28" cy="56" r="8" fill="#FFD8A8" stroke="#D19A66" stroke-width="2.5"/>
        <circle cx="92" cy="56" r="8" fill="#FFD8A8" stroke="#D19A66" stroke-width="2.5"/>
        <circle cx="60" cy="54" r="30" fill="#FFE0BD" stroke="#D19A66" stroke-width="3"/>
        <path d="M46 34C50 30 58 29 64 31" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity="0.7"/>
        <!-- Neşeli yüz -->
        <circle cx="49" cy="54" r="4.4" fill="#2B3044"/><circle cx="71" cy="54" r="4.4" fill="#2B3044"/>
        <circle cx="47.6" cy="52.5" r="1.5" fill="#FFFFFF"/><circle cx="69.6" cy="52.5" r="1.5" fill="#FFFFFF"/>
        <circle cx="40" cy="63" r="4.8" fill="#FF8FA3" opacity="0.55"/><circle cx="80" cy="63" r="4.8" fill="#FF8FA3" opacity="0.55"/>
        <path d="M48 66Q60 77 72 66" stroke="#2B3044" stroke-width="3.2" stroke-linecap="round"/>
        <!-- Renkli yelek -->
        <path d="M32 104C34 87 46 82 60 82C74 82 86 87 88 104Z" fill="#FF6B6B" stroke="#C94242" stroke-width="2.8"/>
        <path d="M51 83L60 98L69 83" fill="#FFFDF7"/>
      </svg>`
    },
    {
      id: 'ayata',
      ad: 'Ay Ata',
      altBaslik: 'Tatlı Rüyalar Dedesi',
      fiyat: 12,
      zemin: '#F1ECFF',
      cerceve: '#8A6CE8',
      hikaye: 'Ay Ata, geceleri gökyüzünden gülümseyerek çocuklara huzurlu ve tatlı rüyalar gönderir.',
      svg: `<svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <rect width="120" height="120" rx="26" fill="#EFEAFF"/>
        <path d="M90 22L93 29L100 30L95 35L96 42L90 38.5L84 42L85 35L80 30L87 29Z" fill="#FFC933"/>
        <circle cx="24" cy="30" r="3.5" fill="#FFC933"/><circle cx="96" cy="86" r="3" fill="#FFC933"/>
        <!-- Sevimli hilal Ay Ata -->
        <path d="M74 22C47 22 26 41 26 64C26 87 47 102 74 98C84 96 92 91 96 84C76 87 58 76 58 58C58 41 65 29 74 22Z" fill="#FFE082" stroke="#E09B00" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="44" cy="56" r="4" fill="#2B3044"/>
        <circle cx="43" cy="54.8" r="1.4" fill="#FFFFFF"/>
        <circle cx="38" cy="65" r="4.5" fill="#FF8FA3" opacity="0.55"/>
        <path d="M40 72Q49 79 56 72" stroke="#2B3044" stroke-width="2.8" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'gunana',
      ad: 'Gün Ana',
      altBaslik: 'Altın Işık Kaynağı',
      fiyat: 14,
      zemin: '#FFF4D6',
      cerceve: '#FF9F1C',
      hikaye: 'Gün Ana, her sabah sıcacık doğup çiçekleri uyandırır ve dünyamızı altın ışığıyla ısıtır.',
      svg: `<svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <rect width="120" height="120" rx="26" fill="#FFF3D4"/>
        <g stroke="#FF9F1C" stroke-width="6" stroke-linecap="round">
          <line x1="60" y1="12" x2="60" y2="23"/><line x1="60" y1="97" x2="60" y2="108"/>
          <line x1="12" y1="60" x2="23" y2="60"/><line x1="97" y1="60" x2="108" y2="60"/>
          <line x1="25" y1="25" x2="33" y2="33"/><line x1="87" y1="87" x2="95" y2="95"/>
          <line x1="95" y1="25" x2="87" y2="33"/><line x1="33" y1="87" x2="25" y2="95"/>
        </g>
        <circle cx="60" cy="60" r="32" fill="#FFD13B" stroke="#FF9F1C" stroke-width="3.5"/>
        <path d="M48 34L54 24L60 30L66 24L72 34Z" fill="#FF6B6B"/>
        <circle cx="49" cy="57" r="4.4" fill="#2B3044"/><circle cx="71" cy="57" r="4.4" fill="#2B3044"/>
        <circle cx="47.6" cy="55.5" r="1.5" fill="#FFFFFF"/><circle cx="69.6" cy="55.5" r="1.5" fill="#FFFFFF"/>
        <circle cx="40" cy="66" r="5" fill="#FF8FA3" opacity="0.55"/><circle cx="80" cy="66" r="5" fill="#FF8FA3" opacity="0.55"/>
        <path d="M48 69Q60 80 72 69" stroke="#2B3044" stroke-width="3.2" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'alageyik',
      ad: 'Alageyik',
      altBaslik: 'Ormanın Zarif Dostu',
      fiyat: 16,
      zemin: '#EDF9EA',
      cerceve: '#52B788',
      hikaye: 'Alageyik, parıltılı boynuzlarıyla ormanı koruyan ve yolunu arayanlara yardım eden zarif bir geyiktir.',
      svg: `<svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <rect width="120" height="120" rx="26" fill="#EAF8E6"/>
        <!-- Parıltılı altın boynuzlar -->
        <path d="M44 40C38 26 30 22 26 14M38 28L46 22" stroke="#E09F3E" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M76 40C82 26 90 22 94 14M82 28L74 22" stroke="#E09F3E" stroke-width="4.5" stroke-linecap="round"/>
        <!-- Kulaklar -->
        <ellipse cx="30" cy="50" rx="11" ry="6" transform="rotate(-20 30 50)" fill="#D4935E" stroke="#9C6030" stroke-width="2.4"/>
        <ellipse cx="90" cy="50" rx="11" ry="6" transform="rotate(20 90 50)" fill="#D4935E" stroke="#9C6030" stroke-width="2.4"/>
        <!-- Yüz -->
        <ellipse cx="60" cy="68" rx="28" ry="30" fill="#DE9E68" stroke="#9C6030" stroke-width="2.8"/>
        <circle cx="48" cy="48" r="2.6" fill="#FFF7EB"/><circle cx="60" cy="45" r="2.6" fill="#FFF7EB"/><circle cx="72" cy="48" r="2.6" fill="#FFF7EB"/>
        <ellipse cx="60" cy="82" rx="16" ry="12" fill="#FFF5E6"/>
        <circle cx="48" cy="63" r="4.4" fill="#2B3044"/><circle cx="72" cy="63" r="4.4" fill="#2B3044"/>
        <circle cx="46.8" cy="61.5" r="1.5" fill="#FFFFFF"/><circle cx="70.8" cy="61.5" r="1.5" fill="#FFFFFF"/>
        <ellipse cx="60" cy="77" rx="5.5" ry="4" fill="#4A2E1B"/>
        <path d="M53 85Q60 91 67 85" stroke="#4A2E1B" stroke-width="2.6" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'merkut',
      ad: 'Merküt',
      altBaslik: 'Cesur Gök Kartalı',
      fiyat: 18,
      zemin: '#E8F1FF',
      cerceve: '#3D8BFF',
      hikaye: 'Merküt, bulutların üstünde süzülen keskin gözlü ve çok cesur altın gök kartalıdır.',
      svg: `<svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <rect width="120" height="120" rx="26" fill="#E6F0FF"/>
        <!-- Kanatlar -->
        <path d="M10 56C16 38 34 38 46 58C34 72 18 74 10 56Z" fill="#5A7BB5" stroke="#2D4A7C" stroke-width="2.8"/>
        <path d="M110 56C104 38 86 38 74 58C86 72 102 74 110 56Z" fill="#5A7BB5" stroke="#2D4A7C" stroke-width="2.8"/>
        <!-- Kartal gövdesi ve beyaz baş -->
        <ellipse cx="60" cy="74" rx="24" ry="26" fill="#4C6FA8" stroke="#2D4A7C" stroke-width="2.8"/>
        <circle cx="60" cy="48" r="24" fill="#FFFFFF" stroke="#2D4A7C" stroke-width="2.8"/>
        <path d="M46 26L53 18L60 24L67 18L74 26Z" fill="#FFC933" stroke="#D99000" stroke-width="2"/>
        <circle cx="50" cy="46" r="4.4" fill="#2B3044"/><circle cx="70" cy="46" r="4.4" fill="#2B3044"/>
        <circle cx="48.8" cy="44.6" r="1.5" fill="#FFFFFF"/><circle cx="68.8" cy="44.6" r="1.5" fill="#FFFFFF"/>
        <path d="M53 53H67L60 65Z" fill="#FFB703" stroke="#D97E00" stroke-width="2.2" stroke-linejoin="round"/>
      </svg>`
    },
    {
      id: 'bayterek',
      ad: 'Hayat Ağacı',
      altBaslik: 'Yıldızlara Uzanan Ağaç',
      fiyat: 22,
      zemin: '#F5EEFF',
      cerceve: '#9B72F2',
      hikaye: 'Hayat Ağacı, kökleriyle toprağı, dallarıyla gökyüzünü kucaklayan sevgi dolu büyülü ağaçtır.',
      svg: `<svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <rect width="120" height="120" rx="26" fill="#F3ECFF"/>
        <circle cx="60" cy="48" r="36" fill="#A9E5B8"/>
        <circle cx="38" cy="48" r="22" fill="#52C77E"/>
        <circle cx="82" cy="48" r="22" fill="#34C0A6"/>
        <circle cx="60" cy="30" r="22" fill="#63D471"/>
        <!-- Gövde ve kökler -->
        <path d="M51 66H69L74 102C68 98 64 98 60 102C56 98 52 98 46 102L51 66Z" fill="#B07449" stroke="#7A4B2A" stroke-width="2.8" stroke-linejoin="round"/>
        <!-- Dallardaki parlayan yıldızlar ve çiçekler -->
        <path d="M60 16L62.5 22L69 22.8L64 27L65.5 33L60 29.8L54.5 33L56 27L51 22.8L57.5 22Z" fill="#FFC933"/>
        <circle cx="38" cy="44" r="5" fill="#FF8FA3"/><circle cx="82" cy="44" r="5" fill="#FFD166"/>
        <circle cx="48" cy="58" r="4" fill="#FFE066"/><circle cx="74" cy="56" r="4" fill="#FF8FA3"/>
        <!-- Gülen gövde -->
        <circle cx="55" cy="80" r="2.4" fill="#4A2E1B"/><circle cx="65" cy="80" r="2.4" fill="#4A2E1B"/>
        <path d="M55 86Q60 90 65 86" stroke="#4A2E1B" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`
    }
  ];

  function okuDurum() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { aciklar: [], arkadas: null };
      const p = JSON.parse(raw);
      return {
        aciklar: Array.isArray(p.aciklar) ? p.aciklar : [],
        arkadas: typeof p.arkadas === 'string' ? p.arkadas : null
      };
    } catch (_) {
      return { aciklar: [], arkadas: null };
    }
  }

  function yazDurum(d) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(d));
    } catch (_) {}
    listeners.forEach((fn) => {
      try { fn(d); } catch (_) {}
    });
  }

  let modalEl = null;

  function modalOlustur() {
    if (modalEl) return modalEl;

    modalEl = document.createElement('div');
    modalEl.id = 'odul-katman';
    modalEl.className = 'odul-katman gizli';
    modalEl.setAttribute('role', 'dialog');
    modalEl.setAttribute('aria-modal', 'true');
    modalEl.setAttribute('aria-labelledby', 'odul-baslik');

    modalEl.innerHTML = `
      <div class="odul-pencere">
        <div class="odul-ust">
          <div>
            <h2 id="odul-baslik" class="odul-baslik">Mitoloji Kartları</h2>
            <p id="odul-alt" class="odul-alt">Yıldızlarınla sevimli kahraman kartları aç ve sesli dinle!</p>
          </div>
          <div class="odul-ust-sag">
            <div class="odul-bakiye-rozet" aria-label="Harcanabilir yıldız">
              <span>★</span>
              <span id="odul-bakiye-sayi">0</span>
            </div>
            <button type="button" id="btn-odul-kapat" class="ikon-btn kare" aria-label="Kapat">
              <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <path d="M8 8L20 20M20 8L8 20" stroke="#2B3044" stroke-width="3" stroke-linecap="round"/>
              </svg>
            </button>
          </div>
        </div>
        <div id="odul-mesaj" class="odul-mesaj gizli" role="status" aria-live="polite"></div>
        <div id="odul-izgara" class="odul-izgara"></div>
      </div>
    `;

    document.body.appendChild(modalEl);

    modalEl.addEventListener('click', (e) => {
      if (e.target === modalEl) CocukOdul.kapat();
    });

    modalEl.querySelector('#btn-odul-kapat').addEventListener('click', () => {
      if (global.CocukSes) global.CocukSes.tikla();
      CocukOdul.kapat();
    });

    return modalEl;
  }

  function odulMesajGoster(metin) {
    if (!modalEl) return;
    const el = modalEl.querySelector('#odul-mesaj');
    if (!el) return;
    el.textContent = metin;
    el.classList.remove('gizli');
  }

  function kartlariCiz() {
    const el = modalOlustur();
    const durum = okuDurum();
    const bakiye = global.CocukYildiz ? global.CocukYildiz.bakiye() : 0;
    const toplam = global.CocukYildiz ? global.CocukYildiz.toplam() : 0;
    const ad = global.CocukOyuncu ? global.CocukOyuncu.hitap() : 'Şampiyon';

    el.querySelector('#odul-bakiye-sayi').textContent = String(bakiye);
    el.querySelector('#odul-alt').textContent = `${durum.aciklar.length}/${KARTLAR.length} kart açıldı • Toplam kazanılan: ★ ${toplam}`;

    const izgara = el.querySelector('#odul-izgara');
    izgara.innerHTML = '';

    KARTLAR.forEach((kart) => {
      const acik = durum.aciklar.includes(kart.id);
      const arkadasMi = durum.arkadas === kart.id;
      const alinabilir = !acik && bakiye >= kart.fiyat;

      const cardDiv = document.createElement('div');
      cardDiv.className = `mitoloji-kart${acik ? ' acik' : ' kilitli'}${alinabilir ? ' alinabilir' : ''}${arkadasMi ? ' secili-arkadas' : ''}`;
      cardDiv.dataset.kartId = kart.id;
      cardDiv.style.setProperty('--kart-zemin', kart.zemin);
      cardDiv.style.setProperty('--kart-cerceve', kart.cerceve);

      if (acik) {
        cardDiv.innerHTML = `
          <div class="mk-gorsel">${kart.svg}</div>
          <div class="mk-ad">${kart.ad}</div>
          <div class="mk-alt">${kart.altBaslik}</div>
          <div class="mk-butonlar">
            <button type="button" class="mk-btn mk-dinle" aria-label="${kart.ad} hikâyesini dinle">🔊 Dinle</button>
            <button type="button" class="mk-btn mk-arkadas${arkadasMi ? ' aktif' : ''}" aria-label="${kart.ad} arkadaşım olsun">
              ${arkadasMi ? '★ Seçili' : 'Arkadaşım'}
            </button>
          </div>
        `;

        cardDiv.querySelector('.mk-dinle').addEventListener('click', () => {
          odulMesajGoster(`${kart.ad}: ${kart.hikaye}`);
          if (global.CocukSes) {
            global.CocukSes.tikla();
            global.CocukSes.konus(`${kart.ad}. ${kart.hikaye}`);
          }
        });

        cardDiv.querySelector('.mk-arkadas').addEventListener('click', () => {
          const guncel = okuDurum();
          guncel.arkadas = guncel.arkadas === kart.id ? null : kart.id;
          yazDurum(guncel);
          if (global.CocukSes) {
            global.CocukSes.yerlestir();
            if (guncel.arkadas) {
              global.CocukSes.konus(`Harika seçim ${ad}! Artık ${kart.ad} senin oyun arkadaşın!`);
            }
          }
          odulMesajGoster(guncel.arkadas ? `${kart.ad} artık oyun arkadaşın, ${ad}!` : 'Oyun arkadaşı varsayılana döndü.');
          kartlariCiz();
          butonRozetleriniGuncelle();
        });
      } else {
        cardDiv.innerHTML = `
          <div class="mk-gorsel mk-gizli-gorsel">
            ${kart.svg}
            <span class="mk-kilit-rozet" aria-hidden="true">?</span>
          </div>
          <div class="mk-ad">${kart.ad}</div>
          <div class="mk-alt">${kart.altBaslik}</div>
          <button type="button" class="mk-ac-btn${alinabilir ? ' hazir' : ''}" aria-label="${kart.ad} kartını ${kart.fiyat} yıldıza aç">
            ${alinabilir ? `Aç • ★ ${kart.fiyat}` : `★ ${kart.fiyat}`}
          </button>
        `;

        cardDiv.querySelector('.mk-ac-btn').addEventListener('click', () => {
          if (!global.CocukYildiz || global.CocukYildiz.bakiye() < kart.fiyat) {
            const eksik = kart.fiyat - (global.CocukYildiz ? global.CocukYildiz.bakiye() : 0);
            const msg = `Bu kart için ${eksik} yıldız daha toplayalım, ${ad}!`;
            odulMesajGoster(msg);
            if (global.CocukSes) {
              global.CocukSes.nazikUyari();
              global.CocukSes.konus(msg);
            }
            return;
          }

          if (global.CocukYildiz.harca(kart.fiyat)) {
            const guncel = okuDurum();
            if (!guncel.aciklar.includes(kart.id)) guncel.aciklar.push(kart.id);
            if (!guncel.arkadas) guncel.arkadas = kart.id;
            yazDurum(guncel);

            const kutlama = `Tebrikler ${ad}! ${kart.ad} kartını açtın! ${kart.hikaye}`;
            odulMesajGoster(`${kart.ad} açıldı! ${kart.hikaye}`);
            if (global.CocukSes) {
              global.CocukSes.odulAc();
              setTimeout(() => global.CocukSes.konus(kutlama), 350);
            }
            if (global.CocukKonfeti) global.CocukKonfeti.patlat(90);

            kartlariCiz();
            butonRozetleriniGuncelle();
          }
        });
      }

      izgara.appendChild(cardDiv);
    });
  }

  function acilabilirKartVarMi() {
    const durum = okuDurum();
    const bakiye = global.CocukYildiz ? global.CocukYildiz.bakiye() : 0;
    return KARTLAR.some((k) => !durum.aciklar.includes(k.id) && bakiye >= k.fiyat);
  }

  function butonRozetleriniGuncelle() {
    const durum = okuDurum();
    const hazir = acilabilirKartVarMi();
    document.querySelectorAll('[data-odul-sayac]').forEach((el) => {
      el.textContent = `${durum.aciklar.length}/${KARTLAR.length}`;
    });
    document.querySelectorAll('[data-odul-btn]').forEach((btn) => {
      btn.classList.toggle('odul-hazir', hazir);
    });
  }

  const CocukOdul = {
    KARTLAR,

    acikKartlar() {
      return okuDurum().aciklar.slice();
    },

    seciliArkadas() {
      const d = okuDurum();
      if (!d.arkadas) return null;
      return KARTLAR.find((k) => k.id === d.arkadas) || null;
    },

    ac() {
      const el = modalOlustur();
      const mesajEl = el.querySelector('#odul-mesaj');
      if (mesajEl) mesajEl.classList.add('gizli');
      kartlariCiz();
      el.classList.remove('gizli');
    },

    kapat() {
      if (modalEl) modalEl.classList.add('gizli');
      if (global.CocukSes) global.CocukSes.sustur();
    },

    dinle(fn) {
      if (typeof fn === 'function') listeners.push(fn);
    },

    bagla() {
      document.querySelectorAll('[data-odul-btn]').forEach((btn) => {
        if (btn.dataset.odulBagli) return;
        btn.dataset.odulBagli = '1';
        btn.addEventListener('click', () => {
          if (global.CocukSes) global.CocukSes.tikla();
          CocukOdul.ac();
        });
      });
      butonRozetleriniGuncelle();
      if (global.CocukYildiz) {
        global.CocukYildiz.dinle(() => butonRozetleriniGuncelle());
      }
    }
  };

  global.CocukOdul = CocukOdul;
})(window);
