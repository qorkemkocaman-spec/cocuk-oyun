# Halp (Çocuk Oyun) — Devir Günlüğü (`DURUM.md`)

**Son Güncelleme:** 2026-11-30
**Durum:** Canlı site GitHub Pages üzerinde yayında (`https://qorkemkocaman-spec.github.io/cocuk-oyun/`). v21 güncellemesiyle 8. oyun olan **Müzik ve Ritim Bahçesi** (`oyunlar/muzik/`, 60 bölüm, 3 Dünya: Ksilofon Eko, Enstrüman Orkestrası, Renkli Nota Şarkıları) eklendi; Halp'in onaylı XTTS-v2 giriş anlatımı (`sesler/halp/nasil_muzik.mp3`, `ses.js`: `?v=11`, `sw.js`: `halp-v21`) entegre edildi.

---

## Tamamlanan Bileşenler
- [x] **8. Oyun — 60 Bölümlü Müzik ve Ritim Bahçesi (`oyunlar/muzik/` — `v21`):**
  - **Dünya 1 (Bölüm 1–20): Ksilofon Eko:** Web Audio API sıcak marimba/ksilofon senteziyle 4–6 renkli tuş üzerinde Halp'in çaldığı melodiyi dinleyip aynı sırayla çalma.
  - **Dünya 2 (Bölüm 21–40): Enstrüman Orkestrası:** Tamamen çevrimdışı Web Audio API ile sentezlenmiş 8 müzik aleti (`Piyano`, `Davul`, `Flüt`, `Gitar`, `Ksilofon`, `Trompet`, `Zil`, `Keman`) ve ses dalgası animasyonuyla kulak eğitimi.
  - **Dünya 3 (Bölüm 41–60): Renkli Nota Şarkıları:** Montessori renkli nota şeridiyle 10 neşeli çocuk melodisini 6 tuşlu gökkuşağı ksilofonda çalma (B51–60'ta gizli `?` notalarla kulaktan bulma).
  - **Halp Giriş Rehberi (`nasil_muzik.mp3` — dinlenip onaylandı), Ortak Yıldız Havuzu (`CocukYildiz`), 5 Bölümde Sonraki Dünya Açma (`DUNYA_ACMA_HEDEF = 5`), Akıllı İpucu (`Halp'e Sor`).**
- [x] **7. Oyun — 60 Bölümlü Saat ve Zaman Kaşifi (`oyunlar/saat/` — `v20`):** Tam Saatler ve Günün Vakitleri, Buçuk ve Çeyrek Saatler, Etkileşimli Saat Kurma.
- [x] **6. Oyun — 60 Bölümlü Şekil, Gölge ve Renk Atölyesi (`oyunlar/atolye/` — `v19`):** Gölge Bahçesi, Renk Laboratuvarı, Şekil & Tangram Ustası.
- [x] **Evrensel "Nasıl Oynanır?" Halp Sesli + Görsel Rehber Sistemi (`ortak/rehber.js` — `v18`):**
  - Mevcut 8 oyunun tamamına ve gelecekteki tüm oyunlara zorunlu genel kural olarak eklendi (`KURALLAR.md` Madde 8).
- [x] **5. Oyun — 60 Bölümlü Halp ile Kodlama Labirenti (`oyunlar/kodlama/` — `v17`):** İlk Adımlar (`4×4`), Anahtar ve Hazine (`5×5`), Sihirli Portal (`5×5` & `6×6`), 4 tema, yerleşik BFS akıllı ipucu.
- [x] **4. Oyun — 120 Bölümlü, 72 Kelimeli Hece ve Harf Bahçesi (`oyunlar/okuma/` — `v15`):** Alkışla Hecele, İlk Sesi Bul, Hece Treni, Okuma Ustası + 3 harf görünümü + 77 onaylı Halp klibi.
- [x] **3. Oyun — 60 Bölümlü Matematik ve Örüntü (`oyunlar/matematik/`):** Sayma Bahçesi, Örüntü Ormanı, İşlem Galaksisi.
- [x] **2. Oyun — 60 Bölümlü Hafıza ve Bilgi Eşleştirme (`oyunlar/hafiza/`):** 4 tema (42 sesli SVG kart), her eşleşmede Halp sesli bilgisi.
- [x] **1. Oyun — 60 Bölümlü Çocuk Sudokusu (`oyunlar/sudoku/`):** 4×4, 6×6, 9×9 süreli bulmacalar.
- [x] **Kalıcı Altyapı:** Ortak yıldız havuzu (`ortak/yildiz.js`), 5 bölümde yeni zorluk açma (`DUNYA_ACMA_HEDEF = 5`), **Halp Onaylı 6 Yaş Erkek Çocuk Sesi (`sesler/halp/` — 155 MP3, `?v=11`)**, Halp'in Bilgi Dünyası (`ortak/bilgi.js`), Türk Mitolojisi Ödül Albümü (`ortak/oduller.js`), PWA (`sw.js`: `halp-v21`).

## Test Özeti (v21 — Doğrulandı)
- **Müzik ve Ritim Bahçesi (v21):** `nasil_muzik.mp3` XTTS-v2 ses kaydı `view_file` ile dinlenip temiz diksiyonla onaylandı. Playwright ile mobil (`390×844`) ve masaüstü (`1280×800`) ekranlarda ana menü (8 oyun kartı), harita, otomatik Halp giriş rehberi, 3 dünya (Ksilofon Eko B1/B5, Enstrüman Orkestrası B21, 6 Tuşlu Renkli Nota Şarkıları B41), 5 bölümde yeni dünya açılışı, ortak yıldız aktarımı, tüm butonların `≥ 56×56px` boyutu, `0` yatay taşma, `0` JS hatası ve `0` HTTP 404 doğrulandı.
