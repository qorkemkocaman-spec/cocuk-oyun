# Çocuk Oyun — Devir Günlüğü (`DURUM.md`)

**Son Güncelleme:** 2026-11-29
**Durum:** Canlı site GitHub Pages üzerinde yayında (`https://qorkemkocaman-spec.github.io/cocuk-oyun/`). v11 güncellemesiyle tüm oyunlar tek bir ortak yıldız havuzunda birleştirildi (ana menü kartlarındaki ayrı oyun yıldız rozetleri kaldırıldı) ve 3. oyun olan **60 Bölümlü Matematik ve Örüntü (`oyunlar/matematik/`)** eklendi.

---

## Tamamlanan Bileşenler
- [x] **Ortak Yıldız Sistemi (`ortak/yildiz.js`, `app.js`):** Sudoku, Hafıza, Matematik ve Bilgi Dünyası quiz'lerinden kazanılan tüm yıldızlar tek ortak toplamda birikir ve Türk Mitolojisi kartlarını açmak için ortak kullanılır; oyun kartlarında ayrı ayrı yıldız gösterilmez.
- [x] **3. Oyun — Matematik ve Örüntü Macerası (`oyunlar/matematik/`, `ortak/oyunlar.js`, `sw.js` `v11`):**
  - 3 Dünya × 20 Bölüm = **60 bölüm**: **Sayma Bahçesi** (1–10 dokunarak sayma), **Örüntü Ormanı** (`ABAB`, `AAB`, `ABC`, `AABB` görsel örüntü tamamlama), **İşlem Galaksisi** (görsel toplama & çıkarma).
  - 4 görsel tema (**Meyveler**, **Hayvanlar**, **Uzay**, **Şekiller**), dokunarak numaralandırılabilir nesneler, **"Halp'e Sor"** ipucu (2 yanlış şıkkı eler + nesneleri numaralar), süreli 1–3 yıldız ve bölüm sonu Halp sesli bilgisi.
- [x] **2. Oyun — 60 Bölümlü Hafıza ve Bilgi Eşleştirme (`oyunlar/hafiza/`):** 3 Dünya × 20 Bölüm, 4 tema (42 sesli SVG kart), her eşleşmede Halp sesli bilgisi.
- [x] **1. Oyun — 60 Bölümlü Çocuk Sudokusu (`oyunlar/sudoku/`):** 3 Dünya × 20 Bölüm (`4×4`, `6×6`, `9×9`), 4 tema × 9 SVG, süreli 1–3 yıldız.
- [x] **Halp Onaylı 6 Yaş Erkek Çocuk Sesi (`sesler/halp/` — 70 MP3, `ortak/ses.js` `?v=5`):** 16 oyun içi replik + 30 gerçek dünya bilgisi + 12 soru + 12 Türk Mitolojisi kart hikâyesi.
- [x] **Kalıcı Ana Karakter ve Oyun Yardımcısı: Halp (`ortak/halp.js`)**, **Halp'in Bilgi Dünyası (`ortak/bilgi.js`)** ve **Türk Mitolojisi Ödül Albümü (`ortak/oduller.js`)**.
- [x] **PWA & Canlı Yayın:** `sw.js` (`cocuk-oyun-v11`), `manifest.json`, GitHub Pages (`HTTPS`).

## Test Özeti (v11 — Tamamlandı)
- Ana menüde 3 oyun kartı, ayrı oyun yıldız rozetlerinin kaldırılıp tek ortak yıldız toplamının kullanılması, Matematik ve Örüntü oyununda 3 dünyanın tamamının (Sayma, Örüntü, Toplama/Çıkarma) oynanıp tamamlanması, Halp ipucu ve ortak yıldız artışı Playwright ile doğrulandı (`390×844` mobil + `1280×800` masaüstü, 0 JS hatası, 0 404, 0 yatay taşma).
