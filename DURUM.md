# Çocuk Oyun — Devir Günlüğü (`DURUM.md`)

**Son Güncelleme:** 2026-11-29
**Durum:** Canlı site GitHub Pages üzerinde yayında (`https://qorkemkocaman-spec.github.io/cocuk-oyun/`). v12 güncellemesiyle **tüm oyunlarda (Sudoku, Hafıza, Matematik)** bir sonraki zorluk dünyasına geçmek için 20 bölümün tamamını bitirme zorunluluğu kaldırıldı: önceki dünyada **5 bölüm** tamamlandığında bir sonraki zorluk dünyası otomatik açılıyor.

---

## Tamamlanan Bileşenler
- [x] **5 Bölümde Sonraki Zorluk Açma Kuralı (Tüm Oyunlar — `v12`):**
  - Dünya 1 başlangıçtan itibaren açık; Dünya 1'de **5 bölüm** bitince Dünya 2, Dünya 2'de **5 bölüm** bitince Dünya 3 otomatik açılır.
  - Kilitli dünya butonlarında kalan ilerleme (`🔒 X/5`), açıldığı anda zafer ekranında **"🎉 Yeni Zorluk Açıldı"** kutlaması gösterilir.
- [x] **Ortak Yıldız Sistemi (`ortak/yildiz.js`, `app.js`):** Tüm oyunlardan kazanılan yıldızlar tek ortak toplamda birikir ve Türk Mitolojisi kartlarını açmak için ortak kullanılır.
- [x] **3. Oyun — 60 Bölümlü Matematik ve Örüntü (`oyunlar/matematik/`):** Sayma Bahçesi, Örüntü Ormanı, İşlem Galaksisi.
- [x] **2. Oyun — 60 Bölümlü Hafıza ve Bilgi Eşleştirme (`oyunlar/hafiza/`):** 4 tema (42 sesli SVG kart), her eşleşmede Halp sesli bilgisi.
- [x] **1. Oyun — 60 Bölümlü Çocuk Sudokusu (`oyunlar/sudoku/`):** 4×4, 6×6, 9×9 süreli bulmacalar.
- [x] **Halp Onaylı 6 Yaş Erkek Çocuk Sesi (`sesler/halp/` — 70 MP3, `ortak/ses.js` `?v=5`), Halp'in Bilgi Dünyası (`ortak/bilgi.js`), Türk Mitolojisi Ödül Albümü (`ortak/oduller.js`).**
- [x] **PWA & Canlı Yayın:** `sw.js` (`cocuk-oyun-v12`), `manifest.json`, GitHub Pages (`HTTPS`).

## Test Özeti (v12 — Tamamlandı)
- 3 oyunun tamamında (`sudoku`, `hafiza`, `matematik`) 0 bölümde Dünya 2'nin kilitli (`🔒 0/5`), 5 bölüm tamamlanınca Dünya 2'nin (Bölüm 21) otomatik açık ve oynanabilir, Dünya 2'de 5 bölüm tamamlanınca Dünya 3'ün (Bölüm 41) açık olduğu Playwright ile doğrulandı (`0 JS hatası`, `0 404`).
