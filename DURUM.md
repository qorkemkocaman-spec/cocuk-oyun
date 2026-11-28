# Çocuk Oyun — Devir Günlüğü (`DURUM.md`)

**Son Güncelleme:** 2026-11-28
**Durum:** Canlı site GitHub Pages üzerinde yayında (`https://qorkemkocaman-spec.github.io/cocuk-oyun/`). Çocuk Sudokusu v2 (oyun öncesi kurulum, isimle kişiselleştirme, 30 bölümlü Candy Crush Saga haritası, 9×9 modu ve süreli 1–3 yıldız sistemi) tamamlandı ve test edildi.

---

## Tamamlanan Bileşenler
- [x] **Proje Anayasası (`KURALLAR.md`):** Modüler yapı, sıfır harici dosya, 4–8 yaş kapsayıcı UX, pozitif geri bildirim, tam gizlilik/güvenlik, PWA ve kota tasarrufu kuralları.
- [x] **PWA & Canlı Yayın:**
  - `manifest.json` (`"Çocuk Oyun"`), `icon.svg`, `og-image.svg`, Network-First `sw.js` (`cocuk-oyun-v2`).
  - GitHub Pages aktif ve HTTPS zorunlu: `https://qorkemkocaman-spec.github.io/cocuk-oyun/`
- [x] **Ortak Altyapı (`ortak/`):**
  - `ortak/ortak.css`, `ortak/ses.js` (Web Audio API), `ortak/yildiz.js`, `ortak/oyuncu.js` (cihaz içi oyuncu ismi ve kişiselleştirme), `ortak/konfeti.js`, `ortak/ekran.js`, `ortak/pwa.js`, `ortak/oyunlar.js`.
- [x] **Ana Menü (`index.html`, `style.css`, `app.js`):**
  - Oyuncu adı girişi ile kişiselleştirilmiş karşılama (`"Merhaba, <İsim>!"`), yıldız sayacı, ses/tam ekran ve dinamik oyun kartları.
- [x] **Çocuk Sudokusu v2 (`oyunlar/sudoku/`):**
  - **Oyun Öncesi Kurulum & Candy Crush Saga Haritası:** Oyuna girmeden önce isim, tema ve dünya seçimi.
  - **30 İlerlemeli Bölüm (3 Dünya):**
    - Dünya 1: **Güneşli Çayır • 4×4** (Bölüm 1–10)
    - Dünya 2: **Gökkuşağı Ormanı • 6×6** (Bölüm 11–20)
    - Dünya 3: **Yıldız Dağı • 9×9** (Bölüm 21–30)
  - **4 Evrensel Tema × 9 Özel SVG (36 SVG):** Hayvanlar (Aslan, Panda, Kurbağa, Tilki, Tavşan, Baykuş, Fil, Arı, Penguen), Meyveler (Elma, Muz, Çilek, Üzüm, Portakal, Karpuz, Kiraz, Armut, Ananas), Şekiller (9 şekil), Rakamlar (1–9).
  - **Bitmask MRV Tek Çözümlü Üreteç:** 4×4, 6×6 ve 9×9 boyutlarında her seferinde yeni, tek çözümlü bulmaca üretir (bölümler tekrar oynandığında da yeni bulmaca gelir).
  - **Süreli Sistem ve 1–3 Yıldız:** Canlı sayaç, zorluk ve süre hedeflerine göre 1–3 yıldız ödülü, kilitli bölüm ilerlemesi (`localStorage`).
  - **İsimli Pozitif Geri Bildirimler:** Başlangıç, doğru hamle, çakışma uyarısı, ipucu ve zafer ekranında çocuğun adıyla sıcak mesajlar.

## Test Özeti (v2 — Tamamlandı)
- `390×844`, `1024×768` ve `1280×800` ekranlarında Ana Menü, Macera Haritası ve 4×4 / 6×6 / 9×9 oyun ekranlarında **0 yatay taşma**, **0 kesilme**, **0 JS hatası** ve **0 kırık dosya (404)** doğrulandı.
- 9×9 dahil tüm modlarda tek çözümlülük (`cozumSay === 1`), 4 temada 9 SVG çizimi, canlı süre sayacı, zorluğa/süreye göre 1–3 yıldız hesabı, isimle kişiselleştirme ve bölüm kilit açma akışı %100 geçti.

## Sıradaki Adımlar (Gelecek Oyunlar İçin)
1. Yeni oyun eklenirken yalnızca `KURALLAR.md`, `DURUM.md` ve yeni `oyunlar/<yeni-oyun>/` klasörüne odaklan; `ortak/oyuncu.js` ile yeni oyunlarda da isimle kişiselleştirme kullan.
2. Yeni oyunu `ortak/oyunlar.js` ve `sw.js` `PRECACHE_URLS` listesine (cache sürümünü artırarak) ekle.
3. Önerilen sonraki oyunlar: **Hafıza Kartları**, **Örüntü Tamamlama**, **Renk ve Şekil Sınıflandırma**.
