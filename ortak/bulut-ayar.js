/* ==========================================================================
   Halp — İsteğe Bağlı Bulut Senkronizasyon Ayarı (ortak/bulut-ayar.js)
   - Varsayılan olarak boştur: uygulama %100 çevrimdışı / cihaz içi hesaplarla,
     HalpAdmin tam yetkili test hesabıyla ve Kayıt Kodu aktarımıyla hemen çalışır.
   - İleride ücretsiz Supabase (supabase.com) projesi bağlanmak istenirse
     aşağıdaki 2 alanı doldurmak yeterlidir; tüm kayıt, giriş, cihazlar arası
     otomatik devam etme ve canlı dünya sıralaması anında devreye girer.
   ========================================================================== */
(function (global) {
  'use strict';

  global.HALP_BULUT_AYAR = {
    supabaseUrl: '',
    supabaseAnonKey: ''
  };
})(window);
