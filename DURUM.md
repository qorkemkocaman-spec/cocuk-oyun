# Halp (Çocuk Oyun) — Devir Günlüğü (`DURUM.md`)

**Son Güncelleme:** 2026-11-30
**Durum:** Canlı site GitHub Pages üzerinde yayında (`https://qorkemkocaman-spec.github.io/cocuk-oyun/`). v23 güncellemesiyle 10. oyun olan **Halp'in Macerası** (`oyunlar/macera/`, 60 bölüm, 3 Dünya: Yeşil Vadi, Çöl Piramitleri, Bulut Kalesi — kahramanımız Halp ile Mario tarzı platform macerası) eklendi; Halp'in onaylı XTTS-v2 giriş anlatımı (`sesler/halp/nasil_macera.mp3`, `ses.js`: `?v=13`, `sw.js`: `halp-v23`) entegre edildi (toplam **10 oyun**, **660 bölüm**, **157 Halp ses klibi**!).

---

## Tamamlanan Bileşenler
- [x] **10. Oyun — 60 Bölümlü Halp'in Macerası (`oyunlar/macera/` — `v23`):**
  - **Kahramanımız HALP:** Sarı-altın saçlı, geometrik montlu, koşan-zıplayan animasyonlu 2D platform kahramanı + dokunmatik büyük kumanda (`◀`, `▶`, `Zıpla`) + klavye desteği.
  - **Dünya 1 (Bölüm 1–20): Yeşil Vadi:** Klasik yeşil borular, altın `?` soru kutuları, zıplatan yaylar, sevimli Mantarcan düşmanlar ve yıldızlı bayrak direği + Halp kalesi.
  - **Dünya 2 (Bölüm 21–40): Çöl Piramitleri:** Hareketli platformlar, kum tepeleri, Kum Böceği, ara bayrak (checkpoint) ve Süper Kalkan.
  - **Dünya 3 (Bölüm 41–60): Bulut Kalesi:** Bulut asansörleri, gökkuşağı gökyüzü, Fırtına Puf ve büyük kale finişi.
  - **Halp Giriş Rehberi (`nasil_macera.mp3` — dinlenip onaylandı), Ortak Yıldız Havuzu (`CocukYildiz`), 5 Bölümde Sonraki Dünya Açma (`DUNYA_ACMA_HEDEF = 5`), Süper Kalkan Yardımı.**
- [x] **9. Oyun — 60 Bölümlü Doğa ve Bilim Kaşifi (`oyunlar/doga/` — `v22`):** Yaşam Alanları & Canlı/Cansız, Dört Mevsim, Geri Dönüşüm & Sağlıklı Besinler.
- [x] **8. Oyun — 60 Bölümlü Müzik ve Ritim Bahçesi (`oyunlar/muzik/` — `v21`):** Ksilofon Eko, Enstrüman Orkestrası (8 Web Audio çalgı), Renkli Nota Şarkıları.
- [x] **7. Oyun — 60 Bölümlü Saat ve Zaman Kaşifi (`oyunlar/saat/` — `v20`):** Tam Saatler ve Günün Vakitleri, Buçuk ve Çeyrek Saatler, Etkileşimli Saat Kurma.
- [x] **6. Oyun — 60 Bölümlü Şekil, Gölge ve Renk Atölyesi (`oyunlar/atolye/` — `v19`):** Gölge Bahçesi, Renk Laboratuvarı, Şekil & Tangram Ustası.
- [x] **Evrensel "Nasıl Oynanır?" Halp Sesli + Görsel Rehber Sistemi (`ortak/rehber.js` — `v18`):**
  - Mevcut **10 oyunun tamamına** ve gelecekteki tüm oyunlara zorunlu genel kural olarak eklendi (`KURALLAR.md` Madde 8).
- [x] **5. Oyun — 60 Bölümlü Halp ile Kodlama Labirenti (`oyunlar/kodlama/` — `v17`):** İlk Adımlar (`4×4`), Anahtar ve Hazine (`5×5`), Sihirli Portal (`5×5` & `6×6`), 4 tema, yerleşik BFS akıllı ipucu.
- [x] **4. Oyun — 120 Bölümlü, 72 Kelimeli Hece ve Harf Bahçesi (`oyunlar/okuma/` — `v15`):** Alkışla Hecele, İlk Sesi Bul, Hece Treni, Okuma Ustası + 3 harf görünümü + 77 onaylı Halp klibi.
- [x] **3. Oyun — 60 Bölümlü Matematik ve Örüntü (`oyunlar/matematik/`):** Sayma Bahçesi, Örüntü Ormanı, İşlem Galaksisi.
- [x] **2. Oyun — 60 Bölümlü Hafıza ve Bilgi Eşleştirme (`oyunlar/hafiza/`):** 4 tema (42 sesli SVG kart), her eşleşmede Halp sesli bilgisi.
- [x] **1. Oyun — 60 Bölümlü Çocuk Sudokusu (`oyunlar/sudoku/`):** 4×4, 6×6, 9×9 süreli bulmacalar.
- [x] **Kalıcı Altyapı:** Ortak yıldız havuzu (`ortak/yildiz.js`), 5 bölümde yeni zorluk açma (`DUNYA_ACMA_HEDEF = 5`), **Halp Onaylı 6 Yaş Erkek Çocuk Sesi (`sesler/halp/` — 157 MP3, `?v=13`)**, Halp'in Bilgi Dünyası (`ortak/bilgi.js`), Türk Mitolojisi Ödül Albümü (`ortak/oduller.js`), PWA (`sw.js`: `halp-v23`).

## Test Özeti (v23 — Doğrulandı)
- **Halp'in Macerası (v23):** `nasil_macera.mp3` XTTS-v2 ses kaydı `view_file` ile dinlenip onaylandı. 60/60 bölüm ulaşılabilirlik denetimi + Playwright ile mobil (`390×844`) ve masaüstü (`1280×800`) ekranlarda ana menü (10 oyun kartı), harita, otomatik Halp giriş rehberi, 3 dünya (Yeşil Vadi B1/B5, Çöl Piramitleri B21, Bulut Kalesi B41), gerçek koşma/zıplama/kalkan/bayrak zaferi akışı, 5 bölümde yeni dünya açılışı, ortak yıldız aktarımı, tüm butonların `≥ 56×56px` boyutu, `0` yatay taşma, `0` JS hatası ve `0` HTTP 404 doğrulandı.
