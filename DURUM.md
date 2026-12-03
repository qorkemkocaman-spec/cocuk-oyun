# Halp (Çocuk Oyun) — Devir Günlüğü (`DURUM.md`)

**Son Güncelleme:** 2026-12-03
**Durum:** Canlı site GitHub Pages üzerinde yayında (`https://qorkemkocaman-spec.github.io/cocuk-oyun/`). **17 oyun** + **v56 tüm uygulama sembol, kostüm, ikon ve içerik temizliği** (`sw.js`: `halp-v56`) yayında.

---

## Tamamlanan Bileşenler
- [x] **Tüm Uygulama Sembol, Kostüm & İkon Temizliği (`v56`):**
  - **Zırh Göğüs Arması (`ortak/halp.js`):** Eski şövalye göğüs kalkanındaki haç çizimi tamamen kaldırılıp kalkan aksesuarıyla uyumlu altın **5 köşeli yıldız** armasına çevrildi; setin görünen adı **`🛡️ Gümüş Muhafız`** yapıldı (iç kimlikler korunduğu için kayıtlı oyuncu ilerlemesi etkilenmez).
  - **Gökbilimci Seti (`ortak/halp.js`, `ortak/kostum.js`, `oyunlar/macera/game.js`):** Eski büyücü/sihir temalı isimler, sivri cadı/büyücü şapkası ve `🧙`/`🔮`/`🪄` ikonları tamamen kaldırıldı; yerine gece mavisi ay-yıldızlı **`🔭 Gökbilimci`** (`Yıldız Bilgini Şapkası`, `Gökbilimci Cübbesi`, `Hilal Işık Asası`) getirildi.
  - **Diğer İkon ve Metin Temizlikleri:** Kurukafalı korsan bayrağı (`🏴‍☠️` → `⚓`/`⛵`, `Kaptan Gemisi`), Macera geri dönüşüm sorusundaki şampanya şişesi (`🍾` → `🫙`), oyun kartı joker ikonu (`🃏` → `🖼️`), arı sorusundaki dans figürü (`💃` → `🐝`) ve `Sihirli Ayna` / `Sihirli Portal` ifadeleri (`Yansımalı Ayna`, `Işınlanma Kapısı`) temizlendi.
- [x] **Coğrafya Oyunu Kaldırıldı + 17 Oyun Kapsamlı Hata & Okuma Bilmeyen Çocuk Kontrolü (`v55`):**
  - **Coğrafya (`oyunlar/harita/`) Tam Temizlik:** Oyun klasörü, ana menü kartı (`ortak/oyunlar.js`), rehber, başarım, ebeveyn, hesap senkronizasyonu, `sw.js` önbelleği ve kullanılmayan harita MP3'leri eksiksiz temizlendi (net **17 oyun**).
  - **İngilizce Kelimeler (`oyunlar/ingilizce/game.js`):** 1. sorunun ilk açılışta sessiz kalması düzeltildi (`turCiz(true)` + `CocukSes.soruOku`); okuma bilmeyen çocuklar için "Resimden İngilizce Kelime" (3. Dünya) metin kartlarına **`🔊` telaffuz düğmesi** (`en_*.mp3`) eklendi; haritaya dönüşte `CocukSes.sustur()` bağlandı.
  - **Doğa Kaşifi (`ortak/ses.js`):** Her yeni hayvan/nesne kartında (`#nesne-ad`) adı otomatik sesli okunuyor (`"Tavşan! Bu hayvan nerede yaşar?"`, `"Yunus!"`) ve resme dokununca adı tekrar dinlenebiliyor.
  - **2 Kişilik Yarış (`oyunlar/ikikisilik/`):** Toplama modunda 4–6 yaş çocukların parmakla sayabilmesi için renkli sayılabilir noktalar (`🔵🔵🔵 + 🟠🟠`) eklendi; tüm turlar sesli okunuyor.
  - **Trafik & Dinozor & Yapboz (`oyunlar/trafik/`, `oyunlar/dinozor/`, `oyunlar/yapboz/`):** Trafik oyununda kırmızıda/yayada beklerken yeşil dolan bekleme çubuğu + `setPointerCapture` / `blur` pedal güvenliği eklendi; Dinozor Kazı'da hızlı parmak kaydırmaları için ara nokta doldurma ile kazı pürüzsüzleştirildi; Yapboz haritaya dönüşte ses susturma eklendi.
- [x] **Eğitici "Dinlemeden Geçme" Kilidi (`ortak/ses.js`, `ortak/rehber.js`, `ortak/bilgi.js`, `ortak/ortak.css` — `v53`):**
  - **Oyun Rehberi ("Nasıl Oynanır?"):** Halp nasıl oynandığını anlatırken `▶ Anladım, Başlayalım!` butonu ve arka plan kapatması kilitlenir (`🎧 Halp anlatıyor...`), anlatım bitince anında aktif olur.
  - **Tüm 18 Oyunun Zafer Ekranı (`#zafer-katman`):** Halp yıldız kutlamasını ve yeni bilgiyi anlatmayı bitirene kadar `Sonraki / Tekrar / Harita` butonları kilitli kalır; bitince `✅ Dinledin! Şimdi devam edebilirsin!` bildirimiyle açılır.
  - **Bilgi Dünyası (`ortak/bilgi.js`):** Bugünün Bilgisi, 100 Bilgi ve Quiz okunurken `Başka Bilgi / Yeni Soru / Sekmeler / Kapat` butonları ses bitene kadar bekler.
  - **Sıfır Takılma Güvenliği:** Ses kapatıldığında (`🔇`) veya ses oynatılamadığında/zaman aşımında üçlü güvenlik zamanlayıcısı (`duration + 2.5s`, başlama kontrolü ve üst sınır) butonları otomatik olarak açar.
- [x] **18 Oyun Kapsamlı Ses, Rehber, Yıldız & Mobil Otomatik Oynatma Düzeltmesi (`v52`):**
  - **Mobil Tek Ses Oynatıcı (`ortak/ses.js`):** Her klipte yeni `Audio` nesnesi oluşturmak yerine ilk dokunuşta kilidi açılan tek bir `HTMLAudioElement` (`tekOynatici`) kullanılarak kazı (`pointermove`), zamanlayıcı (`setTimeout`) veya animasyon (`requestAnimationFrame`) içinden tetiklenen zafer/bilgi konuşmalarının mobilde sessizce düşmesi engellendi.
  - **18/18 Gerçek Halp Rehberi (`ortak/rehber.js`, `sesler/halp/nasil_*.mp3`):** `dinozor`, `ikikisilik`, `harita` ve `trafik` için özel Halp sesli rehber klipleri üretildi; oyun içi `?` rehber butonu (`#geri-bildirim-balon`) ve `ikikisilik` kurulum/arena rehber kancaları eklendi.
  - **1/2/3 Yıldız ↔ Ses Birebir Uyumu (`dinozor`, `harita`, `trafik`):** 1 yıldız kazanıldığında yanlışlıkla `zafer_2` çalınması düzeltilip tüm oyunlarda `1→zafer_1`, `2→zafer_2`, `3→zafer_3` birebir eşleştirildi.
  - **+57 Yeni Gerçek Halp Bilgi Sesi + `🔊 Dinle` Butonu (`dinozor`, `harita`, `trafik`, `uzay`, `okuma`):** 12 dinozor fosil bilgisi, 27 Türkiye/Kıta/Ülke bilgisi, 6 trafik kuralı ve 8 uzay gezegen bilgisi gerçek Halp sesiyle kaydedildi (`halpSiraliKonus` + `🔊 Dinle`), ayrıca `okuma/game.js` içindeki `bilgi.sesId` tanımsız kalma hatası düzeltildi.
- [x] **10 Tam Set (60 Parça) + Parça Bazlı Gerçek Parlama (`★1..★5 Yıldız Işıltısı`) & Normale Döndürme (`ortak/halp.js`, `ortak/kostum.js`, `ortak/hesap.js` — `v43`):**
  - **10 Tam 6 Parçalı Set (60 Parça):** `👦 Normal Halp`, `🧭 Doğa Kaşifi`, `🇹🇷 Türk Milli Takım`, `🏴‍☠️ Deniz Kaptanı`, `🚀 Astronot`, `🔮 Yıldız Büyücüsü`, `🛡️ Gümüş Şövalye`, `🦁 Altın Savaşçı`, `🦸 Süper Kahraman`, `🐉 Efsane Ejder`. Üstten set seçip **✨ Tam Seti Giy** ile baştan aşağı giyilebilir ve **🏆 6/6 Tam Set!** rozeti kazanılır.
  - **Gerçek Parça Bazlı Parlama (+1..+7 → ★1..★5 Yıldız Işıltısı):** "Rebirth" ifadesi tamamen kaldırılıp Halp'e özel **✨ Yıldız Işıltısı (`★1..★5`)** adına geçildi. Her parça yükseltildikçe arkadaki halkalar yerine **doğrudan kıyafetin/miğferin/zırhın/ayakkabının/aksesuarın kendi kenarı ve yüzeyi** kademeli olarak daha parlak ışıldar (`Parlaklık %0 → %100`).
  - **↩️ Normale Döndür (Tümünü & Tek Parça):** Tek tıkla tüm kıyafetler veya seçili yuva Halp'in günlük normal kıyafetlerine (kapüşonlu, pantolon, spor ayakkabı, normal saç) geri döner.
- [x] **Üyelik, Misafir Girişi, Sıralama Tablosu & Tam Yetkili `HalpAdmin` Test Hesabı (`ortak/hesap.js`, `ortak/bulut-ayar.js`, `supabase_kurulum.sql` — `v42`):**
  - **Kullanıcı Adı + Şifre & Misafir Girişi:** İlk açılışta ve ana menüdeki **👤 Üyelik & Giriş** kartından kayıt olunabilir, giriş yapılabilir veya **🎮 Misafir Olarak Devam Et** ile hesap açmadan oynanabilir. Her hesabın yıldız, kart, ekipman ve 14 oyun ilerlemesi birbirinden tamamen izole saklanır; şifreler tuzlu SHA-256 özetiyle tutulur.
  - **`HalpAdmin` Tam Yetkili Test Hesabı:** Her cihazda anında `9999 ★`, `36/36` kart, `30/30` ekipman (full Ejder + Asa `+5 Reb` maksimum parıltı), 14/14 oyunda `0` kilit (888 bölüm/sayfanın tamamı açık) ve tek tıkla **🔄 9999 ★ & Tüm Bölümleri Yenile** özelliği.
  - **🏆 Kaşif Sıralaması & Cihazlar Arası Kayıt Kodu (`HALP1:...`):** Yıldız, tamamlanan bölüm, kart ve en yüksek Rebirth aurasına göre sıralama tablosu + bulut bağlanmadan bile telefondan bilgisayara 2 saniyede aktarım için Kayıt Kodu kopyala/yapıştır. İsteğe bağlı ücretsiz Supabase bağlandığında otomatik canlı bulut senkronizasyonu ve dünya geneli sıralama tek ayarla aktif olur.
- [x] **Derin Uçtan Uca Kalite Kontrol & Mobil/Yatay Pürüz Giderme (`v40`–`v41`):**
  - **Küçük Ekran (`360×640`) Sıfır Taşma (`ortak/ortak.css`, `style.css`, `oyunlar/boyama/style.css`, `oyunlar/macera/style.css`):** Tüm 14 oyunun üst çubuğu, Boyama renk paleti + üst barı, Macera zıplama kumandası ve ana menü 1000+ yıldız rozeti dar telefonlarda bile `0px` yatay taşma ve `>= 46px` dokunma alanı ile çalışır.
  - **Yatay Telefon (`844×390`) Pencere Uyumu (`ortak/gorevler.js`, `ortak/rehber.js`, `ortak/ortak.css`, `oyunlar/boyama/style.css`):** Günlük Görevler penceresine üst sağ `✕` kapatma tuşu + yatay 3 sütunlu yerleşim eklendi; Halp Rehberi ve Boyama zafer pencereleri yatayda 3 sütun / yan yana butonlarla kaydırmadan tam sığar; haritaya erken dönülünce rehberin gecikmeli açılması engellendi.
  - **Ekipman -> Macera Tam Eşleşme (`ortak/halp.js`) & Boyama Fırça İlerleme (`oyunlar/boyama/game.js`):** Uzay, Kaşif, Kahraman ve Ejder başlık/üst parçalarının tamamı Macera sahnesine yansıtıldı; serbest boyama sayfalarında fırça ve çıkartmalar da `%` tamamlama ilerlemesine katkı sağlar.
- [x] **Kapsamlı Hata Düzeltme & 143/143 Halp Ses Paketi + Her Gün Otomatik Halp Sesi (`v39`):**
  - **%100 Gerçek Halp Sesi:** Kalan tüm 52 sabit bilgi ve 28 quiz sorusu Halp'in 6 yaş erkek çocuk sesiyle kaydedildi (`100/100 bilgi_*.mp3` + `40/40 soru_*.mp3`). Artık hem Bilgi Dünyası'nda hem de 14 oyunun zafer ekranlarında tek bir sessiz bilgi bile yok.
  - **Her Sabah Otomatik Halp MP3 (`scripts/gunluk_ses_uret.py`, `scripts/halp_ref.wav`, `.github/workflows/gunluk-bilgi.yml`):** Her sabah 05:00'te Vikipedi'den çekilen 3 yeni bilgi GitHub Actions üzerinde doğrudan Halp'in kendi sesiyle (`XTTS-v2`, `edge-tts` yedekli) `veri/gunluk_1..3.mp3` olarak üretilip yayınlanır.
  - **Boyama Yıldız/Ses Düzeltmesi (`oyunlar/boyama/`):** Zafer modalındaki yıldız simgesi (`🎨⭐⭐` / `🎨⭐⭐⭐` / `🎨✨`), eklenen yıldız sayısı ve Halp'in okuduğu `zafer_2`/`zafer_3` sesi artık %100 birebir eşleşiyor (%90+ boyama veya sayı/işlem/piksel = 3 yıldız, %60–89 = 2 yıldız).
  - **Mobil Yatay Ekran Titreme Giderme (`oyunlar/macera/`, `oyunlar/uzay/`):** Yatay modda sabit `896×420` tuval + `body.oyun-aktif` gövde kilidi + bozuk CSS kuralı temizliği ile adres çubuğu hareketlerinde ekran titremesi tamamen sıfırlandı.
- [x] **Knight Online Tarzı 6 Yuvalı Ekipman Giydirme + `+1..+7` & `+1..+5 Rebirth` Parlama Sistemi (`ortak/kostum.js`, `ortak/halp.js`, `ortak/ses.js` — `v38`):**
  - 6 ayrı yuva (`Başlık`, `Üst`, `Pantolon`, `Kolluk`, `Ayakkabı`, çocuk dostu `El Aksesuarı` — toplam 30 parça) sol/sağ karakter ekranı; her parça güvenle `+1`→`+7` yükseltilebilir (asla yanmaz), `+7` olunca **✨ REBIRTH BAS!** ile `+1 Reb`→`+5 Reb` katlanarak artan canlı parlama aurası ve kıvılcımlar hem yuvada hem Halp'in tüm ekranlarında parlar.
- [x] **24 Halp Kostümü + 36 Koleksiyon Kartı + 10 Seviyeli Kaşif Rütbesi (`ortak/halp.js`, `ortak/kostum.js`, `ortak/oduller.js`, `index.html`, `app.js` — `v36`):**
  - 3 sekmeli 24 kostüm (`Şapkalar`, `Meslek & Kahraman`, `Sihirli & Kanat`), 3 serili 36 özel SVG kart (`Mitoloji`, `Dino & Doğa`, `Uzay & Bilim`) ve 1000⭐ hedefe uzanan canlı Kaşif Rütbesi ilerleme çubuğu.
- [x] **Boyama & Çizim Defteri 2.0 (`oyunlar/boyama/` — `v35`):**
  - Boş sayfa tamamlama engellendi (`>= %60` boyama ölçütü, serbest/ayna çizimde `>= 6` fırça veya `>= 3` çıkartma); 48 sayfa/bulmaca (24 Boyama, 12 Sayı ile, 6 İşlem ile, 6 Piksel) + 🪞 Sihirli Ayna Çizim modu.
- [x] **Halp'in Macerası Okuma Bilmeyenler İçin Tam Sesli & Resimli `?` Kutuları (`oyunlar/macera/`, `sesler/halp/mq_*.mp3` — `v34`):**
  - 22 yeni Halp sesli soru klibi, otomatik sesli okuma + `🔊 Dinle` butonu + büyük resimli/noktalı seçenek kartları.
- [x] **24/24 Net İngilizce Telaffuz + Kalıcı Masaüstü/Mobil Önbellek Güncellemesi (`ortak/pwa.js`, `sw.js`, `sesler/halp/en_*.mp3` — `v32`–`v33`):**
  - Tüm 24 İngilizce kelime tek tek yeniden kaydedilip dinlenerek doğrulandı; `{ updateViaCache: 'none' }` + otomatik tek seferlik yenileme ile masaüstünde eski sürüm takılması kalıcı olarak çözüldü.
- [x] **14. Oyun — 60 Bölümlü Halp ile İlk İngilizce Kelimeler (`oyunlar/ingilizce/` — `v31`):**
  - 3 Dünya (`Renkler & Sayılar`, `Sevimli Hayvanlar`, `Meyveler & Dünya`), 24 özel çevrimdışı SVG illüstrasyonu ve **Halp'in kendi sesiyle 24 İngilizce telaffuz klibi** (`sesler/halp/en_*.mp3`), `Dinle • Listen` butonu, `Halp'e Sor` Türkçe ipucu + yanlış eleme, ileri bölümlerde resimden İngilizce kelime tanıma turları ve zafer kelime özeti (`nasil_ingilizce.mp3`).
- [x] **13. Oyun — 60 Bölümlü Halp ile Uzay Macerası (`oyunlar/uzay/` — `v30`):**
  - 3 Uzay Bölgesi (`Ay & Yakın Gezegenler`, `Mars & Jüpiter`, `Derin Uzay`), Güneş Sistemi'nin 8 gezegeni ve gerçek Türkçe uzay bilgileri, Halp'in kokpitte gülümsediği roket, büyük `⬆️ Yukarı`/`⬇️ Aşağı` tuşları, Uzay Kalkanı ve **mobil yatay tam ekran konsol modu** (`nasil_uzay.mp3`).
- [x] **12. Oyun — 60 Bölümlü Yapboz Bahçesi (`oyunlar/yapboz/` — `v29`):**
  - 3 Dünya (`2×2` 4 parça, `3×2` 6 parça, `3×3`/`4×3` 9–12 parça), 12 Canvas illüstrasyonu, silik hayalet ipucu resmi ve `Halp'e Sor` otomatik yerleştirme (`nasil_yapboz.mp3`).
- [x] **11. Oyun — Halp'in Boyama ve Çizim Defteri (`oyunlar/boyama/` — `v28`):**
  - 12 dokun-boya SVG sayfası, serbest parmak çizim tuvali, fırça/silgi, 8 sevimli çıkartma, Geri Al, telefona PNG indirme ve ortak havuza `+2 ⭐` (`nasil_boyama.mp3`).
- [x] **10. Oyun — 60 Bölümlü Halp'in Macerası (`oyunlar/macera/` — `v23` → `v27`):**
  - **Mario Güçleri & Boss Mücadelesi (`v27`):** 🍄 Süper Mantar (büyüme + ekstra koruma), 🌟 Gökkuşağı Hız Yıldızı (8 sn yenilmezlik + hız), ve 3 Dünya Sonu Boss'u (Bölüm 20 Dev Mantar Kralı, Bölüm 40 Altın Kum Kralı, Bölüm 60 Fırtına Kralı).
  - **Mobil Yatay Tam Ekran & Büyük Başparmak Tuşları (`v24`–`v25`):** Geniş kumandalar, net başlangıç görüşü, giyilen kostümün canlı Canvas çizimi (`v26`) ve kazanılan yıldız sayısıyla birebir eşleşen zafer sesi (`zafer_1`/`zafer_2`/`zafer_3`).
- [x] **👕 Halp'i Giydir (Yıldız Dükkanı — `ortak/kostum.js`, `ortak/halp.js` — `v26`):** 8 kostüm (Klasik, Güneş Gözlüğü, Süper Pelerin, Altın Taç, Korsan Şapkası, Sihirbaz Şapkası, Astronot Kaskı, Gökkuşağı Kanatları); ortak yıldızlarla açılır ve tüm Halp avatarlarında + Macerası'nda canlı görünür.
- [x] **🎯 Günlük Mini Görevler (`ortak/gorevler.js` — `v26`):** Her gün otomatik yenilenen 3 mini görev (1 bölüm tamamla `+2 ⭐`, 3 yıldız kazan `+3 ⭐`, 1 bilgi dinle `+2 ⭐`).
- [x] **9. Oyun — 60 Bölümlü Doğa ve Bilim Kaşifi (`oyunlar/doga/` — `v22`)**
- [x] **8. Oyun — 60 Bölümlü Müzik ve Ritim Bahçesi (`oyunlar/muzik/` — `v21`)**
- [x] **7. Oyun — 60 Bölümlü Saat ve Zaman Kaşifi (`oyunlar/saat/` — `v20`)**
- [x] **6. Oyun — 60 Bölümlü Şekil, Gölge ve Renk Atölyesi (`oyunlar/atolye/` — `v19`)**
- [x] **5. Oyun — 60 Bölümlü Halp ile Kodlama Labirenti (`oyunlar/kodlama/` — `v17`)**
- [x] **4. Oyun — 120 Bölümlü, 72 Kelimeli Hece ve Harf Bahçesi (`oyunlar/okuma/` — `v15`)**
- [x] **3. Oyun — 60 Bölümlü Matematik ve Örüntü (`oyunlar/matematik/`)**
- [x] **2. Oyun — 60 Bölümlü Hafıza ve Bilgi Eşleştirme (`oyunlar/hafiza/`)**
- [x] **1. Oyun — 60 Bölümlü Çocuk Sudokusu (`oyunlar/sudoku/`)**
- [x] **Evrensel Altyapı:** Ortak yıldız havuzu (`ortak/yildiz.js`), 5 bölümde yeni dünya açma (`DUNYA_ACMA_HEDEF = 5`), 14 oyunun tamamında zorunlu Halp sesli+görsel giriş rehberi (`ortak/rehber.js`), Halp'in Bilgi Dünyası (`ortak/bilgi.js`), Türk Mitolojisi Kart Albümü (`ortak/oduller.js`), sıfır dış bağlantı tam çevrimdışı PWA (`sw.js`: `halp-v31`).

## Test Özeti (v26–v31 — Doğrulandı)
- Tüm yeni modüller ve 14 oyun Playwright ile mobil dikey (`390×844`), masaüstü (`1280×800`) ve aksiyon oyunlarında mobil yatay (`844×390`) ekranlarında `0` taşma, `0` JS hatası, `0` HTTP 404 ve tüm dokunmatik butonlar `≥ 56×56px` kriterleriyle doğrulanmış, ekran görüntüleri ve yeni Halp ses klipleri tek tek kontrol edilerek `origin/main` dalına yüklenmiştir.
