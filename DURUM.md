# Halp (Çocuk Oyun) — Devir Günlüğü (`DURUM.md`)

**Son Güncelleme:** 2026-11-30
**Durum:** Canlı site GitHub Pages üzerinde yayında (`https://qorkemkocaman-spec.github.io/cocuk-oyun/`). v24 güncellemesiyle **Halp'in Macerası** (`oyunlar/macera/`) oyununa **mobil yatay tam ekran konsol modu** (`Yatay Tam Ekran Oyna` butonu + telefonu yan çevirince otomatik tam ekran genişleyen sahne) eklendi ve zafer ekranında Halp'in her zaman kazanılan gerçek yıldız sayısını (`zafer_1` / `zafer_2` / `zafer_3`) söylemesi düzeltildi (`sw.js`: `halp-v24`).

---

## Tamamlanan Bileşenler
- [x] **10. Oyun — 60 Bölümlü Halp'in Macerası (`oyunlar/macera/` — `v23` → `v24`):**
  - **Kahramanımız HALP:** Sarı-altın saçlı, geometrik montlu, koşan-zıplayan animasyonlu 2D platform kahramanı + dokunmatik büyük kumanda (`◀`, `▶`, `Zıpla`) + klavye desteği.
  - **Mobil Yatay Tam Ekran Konsol Modu (`v24`):** `Yatay Tam Ekran Oyna` tuşu (Tam Ekran + Yatay Kilit) veya telefonu yan çevirince otomatik açılan uçtan uca genişleyen tam ekran sahne, şeffaf yüzer üst HUD ve başparmak kumandaları.
  - **Dünya 1 (Bölüm 1–20): Yeşil Vadi** • **Dünya 2 (Bölüm 21–40): Çöl Piramitleri** • **Dünya 3 (Bölüm 41–60): Bulut Kalesi.**
  - **Halp Giriş Rehberi (`nasil_macera.mp3`), Ortak Yıldız Havuzu (`CocukYildiz`), 5 Bölümde Sonraki Dünya Açma (`DUNYA_ACMA_HEDEF = 5`), Süper Kalkan Yardımı, Kazanılan Yıldızla Birebir Uyumlu Zafer Sesi (`zafer_1`/`zafer_2`/`zafer_3`).**
- [x] **9. Oyun — 60 Bölümlü Doğa ve Bilim Kaşifi (`oyunlar/doga/` — `v22`):** Yaşam Alanları & Canlı/Cansız, Dört Mevsim, Geri Dönüşüm & Sağlıklı Besinler.
- [x] **8. Oyun — 60 Bölümlü Müzik ve Ritim Bahçesi (`oyunlar/muzik/` — `v21`):** Ksilofon Eko, Enstrüman Orkestrası (8 Web Audio çalgı), Renkli Nota Şarkıları.
- [x] **7. Oyun — 60 Bölümlü Saat ve Zaman Kaşifi (`oyunlar/saat/` — `v20`):** Tam Saatler ve Günün Vakitleri, Buçuk ve Çeyrek Saatler, Etkileşimli Saat Kurma.
- [x] **6. Oyun — 60 Bölümlü Şekil, Gölge ve Renk Atölyesi (`oyunlar/atolye/` — `v19`):** Gölge Bahçesi, Renk Laboratuvarı, Şekil & Tangram Ustası.
- [x] **Evrensel "Nasıl Oynanır?" Halp Sesli + Görsel Rehber Sistemi (`ortak/rehber.js` — `v18`):** Mevcut **10 oyunun tamamına** zorunlu genel kural olarak eklendi (`KURALLAR.md` Madde 8).
- [x] **5. Oyun — 60 Bölümlü Halp ile Kodlama Labirenti (`oyunlar/kodlama/` — `v17`):** İlk Adımlar (`4×4`), Anahtar ve Hazine (`5×5`), Sihirli Portal (`5×5` & `6×6`).
- [x] **4. Oyun — 120 Bölümlü, 72 Kelimeli Hece ve Harf Bahçesi (`oyunlar/okuma/` — `v15`):** Alkışla Hecele, İlk Sesi Bul, Hece Treni, Okuma Ustası.
- [x] **3. Oyun — 60 Bölümlü Matematik ve Örüntü (`oyunlar/matematik/`):** Sayma Bahçesi, Örüntü Ormanı, İşlem Galaksisi.
- [x] **2. Oyun — 60 Bölümlü Hafıza ve Bilgi Eşleştirme (`oyunlar/hafiza/`):** 4 tema (42 sesli SVG kart).
- [x] **1. Oyun — 60 Bölümlü Çocuk Sudokusu (`oyunlar/sudoku/`):** 4×4, 6×6, 9×9 süreli bulmacalar.
- [x] **Kalıcı Altyapı:** Ortak yıldız havuzu (`ortak/yildiz.js`), 5 bölümde yeni zorluk açma (`DUNYA_ACMA_HEDEF = 5`), **Halp Onaylı 6 Yaş Erkek Çocuk Sesi (`sesler/halp/` — 157 MP3, `?v=13`)**, Halp'in Bilgi Dünyası (`ortak/bilgi.js`), Türk Mitolojisi Ödül Albümü (`ortak/oduller.js`), PWA (`sw.js`: `halp-v24`).

## Test Özeti (v24 — Doğrulandı)
- **Halp'in Macerası Yatay Tam Ekran & Yıldız Sesi Düzeltmesi (v24):** Playwright ile mobil dikey (`390×844`), mobil yatay (`844×390` — otomatik yatay tam ekran konsol modu + genişleyen `CW = 909px` sahne + şeffaf kumandalar + zafer modalı), ve masaüstü (`1280×800`) ekranlarında `0` taşma, `0` JS hatası, `0` HTTP 404, tüm butonlar `≥ 56×56px` ve kazanılan yıldız sayısı ile Halp'in söylediği zafer ses klibinin (`zafer_2` ↔ 2 yıldız) birebir eşleştiği doğrulandı.
