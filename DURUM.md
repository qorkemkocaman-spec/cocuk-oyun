# Halp (Çocuk Oyun) — Devir Günlüğü (`DURUM.md`)

**Son Güncelleme:** 2026-11-29
**Durum:** Canlı site GitHub Pages üzerinde yayında (`https://qorkemkocaman-spec.github.io/cocuk-oyun/`). v16 güncellemesiyle sitenin adı tüm sayfalarda ve PWA bildiriminde **"Halp"** olarak yenilendi; kullanıcının `Halp.png` görselinden şeffaf üst bar logosu (`gorseller/halp-ust-bar.png`), kare uygulama ikonları (`halp-ikon-192.png`, `halp-ikon-512.png`) ve OpenGraph paylaşım görseli (`halp-og.png`) üretilip entegre edildi (`sw.js`: `halp-v16`).

---

## Tamamlanan Bileşenler
- [x] **4. Oyun — 120 Bölümlü, 72 Kelimeli Hece ve Harf Bahçesi (`oyunlar/okuma/` — `v15`):**
  - **Dünya 1 (Bölüm 1–30): Alkışla Hecele (Hece Sayma):** 1–4 heceli 72 kelime + etkileşimli 👏 alkış ritim boncukları + doğru cevapta renkli animasyonlu hece bölümü.
  - **Dünya 2 (Bölüm 31–60): İlk Sesi Bul (Harf Farkındalığı):** Ünlü/ünsüz renk kodlu kelime şeridi (`? L M A`) ve büyük/küçük harf kartları.
  - **Dünya 3 (Bölüm 61–90): Hece Treni (Eksik Hece & Kelime Kurma):** Lokomotifli hece treni vagonlarını tamamlama (B61–75) ve karışık heceleri sırayla birleştirip kelime kurma (B76–90).
  - **Dünya 4 (Bölüm 91–120): Okuma Ustası (Kelimeyi Oku & Doğru Resmi Bul):** İlk 15 bölüm renkli heceli okuma (`KE • Dİ`), son 15 bölüm bitişik gerçek okuma (`KEDİ`, `KURABİYE`) ile doğru resmi seçme (isteğe bağlı Dinle desteği).
  - **3 Harf Görünümü Modu:** `BÜYÜK`, `Büyük + küçük`, `küçük` (TDK uyumlu Türkçe `İ/I/Ö/Ü/Ç/Ş/Ğ` dönüşümü).
  - **Halp Onaylı Doğal Çocuk Sesi:** 72 kelime + 5 yönerge = 77 temiz MP3 klibi (`sesler/halp/kelime_*.mp3`, `okuma_*.mp3`, `?v=7`) tek tek dinlenip doğrulanmış sıfır ek sesli kayıtlarla.
  - Eski 60 bölümlü kayıtlardan 120 bölüme otomatik yıldız koruyarak geçiş, ortak yıldız havuzu (`CocukYildiz`) ve **5 bölümde sonraki aşamayı açma** kuralı.
- [x] **5 Bölümde Sonraki Zorluk Açma Kuralı (Tüm Oyunlar — `v12`):**
  - Tüm oyunlarda önceki dünyada **5 bölüm** tamamlandığında bir sonraki aşama otomatik açılır (`🔒 X/5` + **"🎉 Yeni Aşama/Zorluk Açıldı"** kutlaması).
- [x] **Ortak Yıldız Sistemi (`ortak/yildiz.js`, `app.js`):** Tüm oyunlardan kazanılan yıldızlar tek ortak toplamda birikir.
- [x] **3. Oyun — 60 Bölümlü Matematik ve Örüntü (`oyunlar/matematik/`):** Sayma Bahçesi, Örüntü Ormanı, İşlem Galaksisi.
- [x] **2. Oyun — 60 Bölümlü Hafıza ve Bilgi Eşleştirme (`oyunlar/hafiza/`):** 4 tema (42 sesli SVG kart), her eşleşmede Halp sesli bilgisi.
- [x] **1. Oyun — 60 Bölümlü Çocuk Sudokusu (`oyunlar/sudoku/`):** 4×4, 6×6, 9×9 süreli bulmacalar.
- [x] **Halp Onaylı 6 Yaş Erkek Çocuk Sesi (`sesler/halp/` — 147 MP3), Halp'in Bilgi Dünyası (`ortak/bilgi.js`), Türk Mitolojisi Ödül Albümü (`ortak/oduller.js`).**
- [x] **PWA & Canlı Yayın:** `sw.js` (`cocuk-oyun-v15`), `manifest.json`, GitHub Pages (`HTTPS`).

## Test Özeti (v15 — Doğrulandı)
- 72 kelime + 5 yönerge = 77 ses dosyasının 1'e 1 eşleşmesi, tek tek dinleme doğrulaması, 4 Dünya × 30 Bölüm = 120 bölüm haritası, 60→120 otomatik ilerleme göçü, 5 bölümde W2/W3/W4 açma kuralı, Dünya 4 (B91 Heceli Oku & B106 Tam Oku) oynanışı ve `390×844` / `1280×800` sıfır yatay taşma Playwright ile doğrulandı (`0 JS hatası`, `0 404`).
