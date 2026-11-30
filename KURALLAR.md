# Çocuk Oyun — Proje Anayasası (`KURALLAR.md`)

Bu belge, **Çocuk Oyun** eğitici oyun merkezinin temel tasarım, mimari, güvenlik ve kalite kurallarını belirler. Hem ilk kurulumda hem de gelecekte eklenecek tüm oyunlarda bu kurallara eksiksiz uyulacaktır.

---

## 1. Modüler Yapı
- **Ana Menü:** Proje kök dizininde yaşar (`index.html`, `style.css`, `app.js`).
- **Oyun Klasörleri:** Her oyun kendi bağımsız klasöründe geliştirilir:
  - `oyunlar/<oyun-adi>/index.html`
  - `oyunlar/<oyun-adi>/style.css`
  - `oyunlar/<oyun-adi>/game.js`
- **Ortak Altyapı:** Tüm oyunların paylaştığı ses (efekt + Türkçe sesli geri bildirim), yıldız/puan, oyuncu ismi, resmi maskot **Halp**, bilgi/soru modülü, Türk mitolojisi ödül kartları, konfeti, tam ekran, PWA kaydı, temel stiller ve oyun kataloğu `ortak/` klasöründe tutulur (`ortak/ortak.css`, `ortak/ses.js`, `ortak/yildiz.js`, `ortak/oyuncu.js`, `ortak/halp.js`, `ortak/bilgi.js`, `ortak/oduller.js`, `ortak/konfeti.js`, `ortak/ekran.js`, `ortak/pwa.js`, `ortak/oyunlar.js`).
- **Tek Veri Kaynağı:** Ana menüdeki oyun kartları yalnızca `ortak/oyunlar.js` dosyasından okunur. Yeni oyun eklendiğinde buraya tek bir kayıt eklenmesi yeterlidir.

## 2. Sıfır Harici Bağlantı (Tam Çevrimdışı)
- Harici resim URL'si, harici font (Google Fonts vb.), harici CDN kütüphanesi veya harici ses/MP3 bağlantısı **kesinlikle kullanılmaz**.
- Tüm karakterler, logolar, ikonlar, şekiller ve önizlemeler kod içi temiz **SVG** veya **Canvas** ile çizilir.
- Oyun ses efektleri **Web Audio API** ile sentezlenir; ana karakter **Halp**'in doğal erkek çocuk seslendirmeleri ise depo içi yerel çevrimdışı MP3 klipleri olarak `sesler/halp/` klasöründe tutulur.
- Tipografi için yalnızca yerel sistem yuvarlak/okunaklı font ailesi kullanılır.

## 3. Kapsayıcı Çocuk Dostu UX (4–8 Yaş)
- **Evrensel Renk Paleti:** Cinsiyetten bağımsız, sıcak, canlı ama göz yormayan pastel ve dengeli kontrastlı renkler kullanılır (krem zemin, güneş sarısı, gökyüzü mavisi, nane yeşili, mercan ve lavanta vurgular).
- **Okuma Gerektirmeyen Arayüz:** Büyük, anlaşılır ikonlar ve sezgisel görsel ipuçları önceliklidir; kısa Türkçe etiketler destekleyici olarak kullanılır.
- **Dokunmatik Koruma:** Mobilde yanlışlıkla kaydırma, çift dokunuşla yakınlaştırma ve metin seçimi engellenir (`touch-action: manipulation`, `user-select: none`, `-webkit-user-select: none`, `-webkit-touch-callout: none`).
- **Minimum Dokunma Alanı:** Tıklanabilir tüm butonlar, menü seçenekleri, harita düğümleri ve 4×4/6×6 oyun hücreleri en az **`56×56 px`** boyutundadır (yalnızca dar telefon ekranlarındaki 9×9 yoğun ızgara hücreleri taşmayı önlemek için ekrana orantılı ölçeklenir).

## 4. Pozitif Geri Bildirim
- Yanlış veya çakışan hamlelerde sert hata ekranı, kırmızı çarpı korkutması veya rahatsız edici ses **kullanılmaz**.
- Bunun yerine yumuşak titreme animasyonu, nazik uyarı sesi ve görsel yol gösterme (ör. çakışan hücrenin parlayıp zıplaması) sunulur.
- Başarılı tamamlamalarda neşeli melodi, renkli konfeti patlaması ve `localStorage` üzerinden kalıcı yıldız ödülü verilir.

## 5. Tam Güvenlik ve Gizlilik
- Üyelik, giriş ekranı, kişisel veri toplama, analitik/takip kodu ve reklam **kesinlikle bulunmaz**.
- Çocukların tıklayıp uygulamadan dışarı çıkabileceği dış bağlantılar (harici web siteleri, sosyal medya linkleri vb.) **kesinlikle yer almaz**.
- Tüm ilerleme verileri (yıldızlar, ses tercihi) yalnızca cihaz içinde `localStorage` alanında saklanır.

## 6. PWA, Çevrimdışı Çalışma ve Paylaşım
- `manifest.json` dosyasında `name` ve `short_name` değerleri **`"Çocuk Oyun"`** olarak tanımlanır ve yerel SVG uygulama ikonu (`icon.svg`) kullanılır.
- WhatsApp ve sosyal medya paylaşımları için OpenGraph ve temel `meta` etiketleri (`og:title`: `"Çocuk Oyun — Reklamsız Eğitici Oyunlar"`) eksiksiz eklenir.
- Çevrimdışı destek için **Network-First** (önce ağ, erişilemezse önbellek) stratejili `sw.js` (Service Worker) kurulur; böylece internet varken her zaman güncel sürüm alınır, internet yokken oyunlar sorunsuz açılır.

## 7. Kota Tasarrufu ve Sürdürülebilirlik
- Gelecek görevlerde yalnızca `KURALLAR.md`, `DURUM.md` ve üzerinde çalışılan ilgili oyun klasörüne (gerekirse `ortak/oyunlar.js`, `ortak/rehber.js` ve `sw.js` önbellek listesine) odaklanılır.
- İlgisiz oyun klasörleri veya değişmeyen ortak dosyalar gereksiz yere tekrar taranmaz.

## 8. Oyun Girişinde Halp'ten Sesli ve Görsel Rehberlik (Zorunlu Genel Kural)
- Mevcut ve gelecekte eklenecek **her oyuna** girildiğinde, **Halp** oyunda ne yapılacağını çocukların ve ebeveynlerin ilk saniyede anlayacağı şekilde **kısa, görsel adımlı bir rehber kartıyla** ve **kendi onaylı 6 yaş erkek çocuk sesiyle (XTTS-v2)** anlatır (`ortak/rehber.js`).
- Rehber kartı oyuna ilk girişte otomatik açılır; ayrıca kurulum ekranındaki **"Nasıl Oynanır? (Halp Anlatsın)"** butonundan ve oyun içindeki Halp balonunun **`?`** butonundan istenildiği zaman tekrar açılıp dinlenebilir.
- Yeni bir oyun eklendiğinde mutlaka `ortak/rehber.js` içine rehber adımları ve `sesler/halp/nasil_<oyun-id>.mp3` onaylı Halp anlatım sesi eklenir.
