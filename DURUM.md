# Çocuk Oyun — Devir Günlüğü (`DURUM.md`)

**Son Güncelleme:** 2026-11-28
**Durum:** İlk kurulum, PWA altyapısı ve Çocuk Sudokusu tamamlandı; tüm testler %100 geçti ve GitHub'a gönderildi.

---

## Tamamlanan Bileşenler
- [x] **Proje Anayasası (`KURALLAR.md`):** Modüler yapı, sıfır harici dosya, 4–8 yaş kapsayıcı UX, pozitif geri bildirim, tam gizlilik/güvenlik, PWA ve kota tasarrufu kuralları tanımlandı.
- [x] **PWA ve Paylaşım Altyapısı:**
  - `manifest.json` (`name` ve `short_name`: `"Çocuk Oyun"`)
  - `icon.svg` (özel SVG uygulama ikonu) ve `og-image.svg` (yerel OpenGraph paylaşım görseli)
  - `sw.js` (Network-First stratejili Service Worker; tam çevrimdışı çalışma)
- [x] **Ortak Altyapı (`ortak/`):**
  - `ortak/ortak.css`: Evrensel renk paleti, dokunmatik koruma (`touch-action: manipulation`, `user-select: none`), ≥56×56 px dokunma alanları ve ortak üst bar.
  - `ortak/ses.js`: Web Audio API ile sentezlenen çocuk dostu ses efektleri ve kalıcı ses aç/kapat tercihi.
  - `ortak/yildiz.js`: `localStorage` tabanlı yıldız/ödül sayacı.
  - `ortak/konfeti.js`: Canvas tabanlı renkli konfeti kutlaması.
  - `ortak/ekran.js`: Üst bar yıldız sayacı, ses ve tam ekran bağlantıları.
  - `ortak/pwa.js`: Service Worker kayıt yardımcısı.
  - `ortak/oyunlar.js`: Ana menü oyun kartlarının tek veri kaynağı.
- [x] **Ana Menü (`index.html`, `style.css`, `app.js`):**
  - Sevimli SVG logo, üst bar (yıldız sayacı, ses, tam ekran), dinamik oyun kartı vitrini, OpenGraph/WhatsApp meta etiketleri ve alt bilgi.
- [x] **İlk Oyun — Çocuk Sudokusu (`oyunlar/sudoku/`):**
  - 3 zorluk seviyesi: **4×4 Başlangıç** (varsayılan), **4×4 Orta**, **6×6 Usta** (2×3 alt kutu).
  - 4 evrensel tema (anında geçiş, %100 kod içi SVG): **Hayvanlar**, **Meyveler**, **Şekiller**, **Rakamlar**.
  - Algoritmik, tek çözümlü (MRV backtracking doğrulamalı) gerçek bulmaca üreteci.
  - Tıkla-yerleştir, kilitli başlangıç hücreleri, silgi ve tekrar dokunmayla temizleme, anlık görsel çakışma uyarısı (zıplayan/parlayan kaynak + yumuşak titreme), Ampul ipucu, konfeti ve yıldız ödülü.

## Dosya Yapısı
```
cocuk-oyun/
├── KURALLAR.md
├── DURUM.md
├── index.html
├── style.css
├── app.js
├── manifest.json
├── sw.js
├── icon.svg
├── og-image.svg
├── ortak/
│   ├── ortak.css
│   ├── ses.js
│   ├── yildiz.js
│   ├── konfeti.js
│   ├── ekran.js
│   ├── pwa.js
│   └── oyunlar.js
└── oyunlar/
    └── sudoku/
        ├── index.html
        ├── style.css
        └── game.js
```

## Test Özeti (Tamamlandı)
- `390×844` (telefon), `1024×768` (tablet) ve `1280×800` (masaüstü) ekran boyutlarında 0 yatay/dikey taşma, 0 kesilme ve tüm etkileşimli öğelerde ≥56×56 px hedef boyutu doğrulandı.
- Tarayıcı konsolunda **0 JavaScript hatası**, ağda **0 kırık dosya (404)**.
- `manifest.json` ve `sw.js` Service Worker kaydı aktif olarak doğrulandı.
- Çocuk Sudokusu'nda 3 zorlukta tek çözümlülük, 4 temada SVG çizimi, çakışma uyarısı, doğru yerleşim, silgi, ipucu, oyun sonu yıldız/konfeti ve Ana Menü'ye dönüş test edildi.

## Sıradaki Adımlar (Gelecek Oyunlar İçin)
1. Yeni oyun eklenirken yalnızca `KURALLAR.md`, `DURUM.md` ve yeni `oyunlar/<yeni-oyun>/` klasörüne odaklan.
2. Yeni oyunu `ortak/oyunlar.js` kataloğuna ve `sw.js` `PRECACHE_URLS` listesine (cache sürümünü artırarak) ekle.
3. Önerilen sonraki eğitici oyunlar: **Hafıza Kartları (Eşleştirme)**, **Örüntü Tamamlama**, **Renk ve Şekil Sınıflandırma**.
