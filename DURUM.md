# Halp (Çocuk Oyun) — Devir Günlüğü (`DURUM.md`)

**Son Güncelleme:** 2026-11-30
**Durum:** Canlı site GitHub Pages üzerinde yayında (`https://qorkemkocaman-spec.github.io/cocuk-oyun/`). v20 güncellemesiyle 7. oyun olan **Saat ve Zaman Kaşifi** (`oyunlar/saat/`, 60 bölüm, 3 Dünya: Tam Saatler, Buçuk & Çeyrek, Etkileşimli Saat Kurma) eklendi; Halp'in onaylı XTTS-v2 giriş anlatımı (`sesler/halp/nasil_saat.mp3`, `ses.js`: `?v=10`, `sw.js`: `halp-v20`) entegre edildi.

---

## Tamamlanan Bileşenler
- [x] **7. Oyun — 60 Bölümlü Saat ve Zaman Kaşifi (`oyunlar/saat/` — `v20`):**
  - **Dünya 1 (Bölüm 1–20): Tam Saatler ve Günün Vakitleri:** Renk kodlu büyük analog saat (🔴 kısa kırmızı akrep = saat, 🔵 uzun mavi yelkovan = dakika) + B13–20 arası günlük rutinler (`Sabah`, `Öğle`, `Akşam`, `Gece`).
  - **Dünya 2 (Bölüm 21–40): Buçuk ve Çeyrek Saatler:** `:30` buçuk, `:15` çeyrek geçiyor ve `:45` çeyrek var saatleri — saat yüzünde pastel dilim rehberi ve doğru Türkçe ekli okunuşlarla.
  - **Dünya 3 (Bölüm 41–60): Saati Kendin Kur! (Etkileşimli Saat Atölyesi):** `−1 Saat`, `+1 Saat`, `−15 Dk`, `+15 Dk` tuşları ve mekanik tik-tak sesiyle hedef saati analog saatte bizzat ayarlayıp kontrol etme.
  - **Halp Giriş Rehberi (`nasil_saat.mp3` — dinlenip onaylandı), Ortak Yıldız Havuzu (`CocukYildiz`), 5 Bölümde Sonraki Dünya Açma (`DUNYA_ACMA_HEDEF = 5`), Akıllı İpucu (`Halp'e Sor`).**
- [x] **6. Oyun — 60 Bölümlü Şekil, Gölge ve Renk Atölyesi (`oyunlar/atolye/` — `v19`):**
  - **Dünya 1 (Bölüm 1–20): Gölge Bahçesi:** 20 özgün kod içi SVG siluet eşleştirme (ileri bölümlerde açılı gölgeler + doğru cevapta renge bürünme animasyonu).
  - **Dünya 2 (Bölüm 21–40): Renk Laboratuvarı:** 10 gerçek boya karışımı (`Kırmızı + Sarı = Turuncu`, `Sarı + Mavi = Yeşil` vb.) + B31–40 arası eksik boyayı bulma (`A + ? = C`).
  - **Dünya 3 (Bölüm 41–60): Şekil & Tangram Ustası:** 12 geometrik sanat yapbozu (Ev, Dondurma, Çam Ağacı, Kamyon, Robot, Mantar, Uçurtma, Havuç, Güneş, Roket, Vagon, İglo) — eksik parçayı seçip resmi tamamlama.
- [x] **Evrensel "Nasıl Oynanır?" Halp Sesli + Görsel Rehber Sistemi (`ortak/rehber.js` — `v18`):**
  - Mevcut 7 oyunun tamamına ve gelecekteki tüm oyunlara zorunlu genel kural olarak eklendi (`KURALLAR.md` Madde 8).
- [x] **5. Oyun — 60 Bölümlü Halp ile Kodlama Labirenti (`oyunlar/kodlama/` — `v17`):** İlk Adımlar (`4×4`), Anahtar ve Hazine (`5×5`), Sihirli Portal (`5×5` & `6×6`), 4 tema, yerleşik BFS akıllı ipucu.
- [x] **4. Oyun — 120 Bölümlü, 72 Kelimeli Hece ve Harf Bahçesi (`oyunlar/okuma/` — `v15`):** Alkışla Hecele, İlk Sesi Bul, Hece Treni, Okuma Ustası + 3 harf görünümü + 77 onaylı Halp klibi.
- [x] **3. Oyun — 60 Bölümlü Matematik ve Örüntü (`oyunlar/matematik/`):** Sayma Bahçesi, Örüntü Ormanı, İşlem Galaksisi.
- [x] **2. Oyun — 60 Bölümlü Hafıza ve Bilgi Eşleştirme (`oyunlar/hafiza/`):** 4 tema (42 sesli SVG kart), her eşleşmede Halp sesli bilgisi.
- [x] **1. Oyun — 60 Bölümlü Çocuk Sudokusu (`oyunlar/sudoku/`):** 4×4, 6×6, 9×9 süreli bulmacalar.
- [x] **Kalıcı Altyapı:** Ortak yıldız havuzu (`ortak/yildiz.js`), 5 bölümde yeni zorluk açma (`DUNYA_ACMA_HEDEF = 5`), **Halp Onaylı 6 Yaş Erkek Çocuk Sesi (`sesler/halp/` — 154 MP3, `?v=10`)**, Halp'in Bilgi Dünyası (`ortak/bilgi.js`), Türk Mitolojisi Ödül Albümü (`ortak/oduller.js`), PWA (`sw.js`: `halp-v20`).

## Test Özeti (v20 — Doğrulandı)
- **Saat ve Zaman Kaşifi (v20):** `nasil_saat.mp3` XTTS-v2 ses kaydı `view_file` ile dinlenip onaylandı. Playwright ile mobil (`390×844`) ve masaüstü (`1280×800`) ekranlarda ana menü (7 oyun kartı), harita, otomatik Halp giriş rehberi, 3 dünya (Tam Saatler B1/B5, Buçuk & Çeyrek B21, Etkileşimli Saat Kurma B48), 5 bölümde yeni dünya açılışı, ortak yıldız aktarımı, tüm butonların `≥ 56×56px` boyutu, `0` yatay taşma, `0` JS hatası ve `0` HTTP 404 doğrulandı.
