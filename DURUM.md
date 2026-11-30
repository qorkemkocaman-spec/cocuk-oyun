# Halp (Çocuk Oyun) — Devir Günlüğü (`DURUM.md`)

**Son Güncelleme:** 2026-11-30
**Durum:** Canlı site GitHub Pages üzerinde yayında (`https://qorkemkocaman-spec.github.io/cocuk-oyun/`). v22 güncellemesiyle 9. oyun olan **Doğa ve Bilim Kaşifi** (`oyunlar/doga/`, 60 bölüm, 3 Dünya: Yaşam Alanları & Canlı/Cansız, Dört Mevsim, Geri Dönüşüm & Sağlıklı Besinler) eklendi; Halp'in onaylı XTTS-v2 giriş anlatımı (`sesler/halp/nasil_doga.mp3`, `ses.js`: `?v=12`, `sw.js`: `halp-v22`) entegre edildi. Böylece planlanan 5 yeni oyunun tamamı eksiksiz olarak eklendi (toplam **9 oyun**, **600 bölüm**!).

---

## Tamamlanan Bileşenler
- [x] **9. Oyun — 60 Bölümlü Doğa ve Bilim Kaşifi (`oyunlar/doga/` — `v22`):**
  - **Dünya 1 (Bölüm 1–20): Yaşam Alanları ve Canlı/Cansız:** Kara, Su, Hava yaşam alanları (12 hayvan + her doğru cevapta eğitici mini bilgi) ve B16–20'de Canlı/Cansız ayrımı.
  - **Dünya 2 (Bölüm 21–40): Dört Mevsim:** İlkbahar, Yaz, Sonbahar ve Kış mevsimlerine ait 12 özgün çizim ve hava/doğa olayı eşleştirme.
  - **Dünya 3 (Bölüm 41–60): Eko Kahraman (Geri Dönüşüm & Sağlıklı Yaşam):** Mavi Kağıt, Sarı Plastik, Yeşil Cam ve Kahverengi Organik geri dönüşüm kutuları + B53–60'ta Sağlıklı Besin / Ara Sıra ayrımı.
  - **Halp Giriş Rehberi (`nasil_doga.mp3` — dinlenip onaylandı), Ortak Yıldız Havuzu (`CocukYildiz`), 5 Bölümde Sonraki Dünya Açma (`DUNYA_ACMA_HEDEF = 5`), Akıllı İpucu (`Halp'e Sor`).**
- [x] **8. Oyun — 60 Bölümlü Müzik ve Ritim Bahçesi (`oyunlar/muzik/` — `v21`):** Ksilofon Eko, Enstrüman Orkestrası (8 Web Audio çalgı), Renkli Nota Şarkıları.
- [x] **7. Oyun — 60 Bölümlü Saat ve Zaman Kaşifi (`oyunlar/saat/` — `v20`):** Tam Saatler ve Günün Vakitleri, Buçuk ve Çeyrek Saatler, Etkileşimli Saat Kurma.
- [x] **6. Oyun — 60 Bölümlü Şekil, Gölge ve Renk Atölyesi (`oyunlar/atolye/` — `v19`):** Gölge Bahçesi, Renk Laboratuvarı, Şekil & Tangram Ustası.
- [x] **Evrensel "Nasıl Oynanır?" Halp Sesli + Görsel Rehber Sistemi (`ortak/rehber.js` — `v18`):**
  - Mevcut **9 oyunun tamamına** ve gelecekteki tüm oyunlara zorunlu genel kural olarak eklendi (`KURALLAR.md` Madde 8).
- [x] **5. Oyun — 60 Bölümlü Halp ile Kodlama Labirenti (`oyunlar/kodlama/` — `v17`):** İlk Adımlar (`4×4`), Anahtar ve Hazine (`5×5`), Sihirli Portal (`5×5` & `6×6`), 4 tema, yerleşik BFS akıllı ipucu.
- [x] **4. Oyun — 120 Bölümlü, 72 Kelimeli Hece ve Harf Bahçesi (`oyunlar/okuma/` — `v15`):** Alkışla Hecele, İlk Sesi Bul, Hece Treni, Okuma Ustası + 3 harf görünümü + 77 onaylı Halp klibi.
- [x] **3. Oyun — 60 Bölümlü Matematik ve Örüntü (`oyunlar/matematik/`):** Sayma Bahçesi, Örüntü Ormanı, İşlem Galaksisi.
- [x] **2. Oyun — 60 Bölümlü Hafıza ve Bilgi Eşleştirme (`oyunlar/hafiza/`):** 4 tema (42 sesli SVG kart), her eşleşmede Halp sesli bilgisi.
- [x] **1. Oyun — 60 Bölümlü Çocuk Sudokusu (`oyunlar/sudoku/`):** 4×4, 6×6, 9×9 süreli bulmacalar.
- [x] **Kalıcı Altyapı:** Ortak yıldız havuzu (`ortak/yildiz.js`), 5 bölümde yeni zorluk açma (`DUNYA_ACMA_HEDEF = 5`), **Halp Onaylı 6 Yaş Erkek Çocuk Sesi (`sesler/halp/` — 156 MP3, `?v=12`)**, Halp'in Bilgi Dünyası (`ortak/bilgi.js`), Türk Mitolojisi Ödül Albümü (`ortak/oduller.js`), PWA (`sw.js`: `halp-v22`).

## Test Özeti (v22 — Doğrulandı)
- **Doğa ve Bilim Kaşifi (v22):** `nasil_doga.mp3` XTTS-v2 ses kaydı `view_file` ile dinlenip onaylandı. Playwright ile mobil (`390×844`) ve masaüstü (`1280×800`) ekranlarda ana menü (9 oyun kartı), harita, otomatik Halp giriş rehberi, 3 dünya (Yaşam Alanları B1/B5, Dört Mevsim B21, Geri Dönüşüm B41), 5 bölümde yeni dünya açılışı, ortak yıldız aktarımı, tüm butonların `≥ 56×56px` boyutu, `0` yatay taşma, `0` JS hatası ve `0` HTTP 404 doğrulandı.
