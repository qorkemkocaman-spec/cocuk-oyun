# Halp (Çocuk Oyun) — Devir Günlüğü (`DURUM.md`)

**Son Güncelleme:** 2026-11-30
**Durum:** Canlı site GitHub Pages üzerinde yayında (`https://qorkemkocaman-spec.github.io/cocuk-oyun/`). `v26`–`v31` büyük güncelleme paketiyle **Halp** artık **14 çevrimdışı eğitici oyun**, **👕 Halp'i Giydir (Yıldız Dükkanı, 8 kostüm)**, **🎯 Günlük Mini Görevler**, **🍄 Mario Güçleri & Bölüm Sonu Boss Mücadelesi** ve tüm oyunlarda Halp'in onaylı 6 yaş erkek çocuk sesiyle otomatik **"Nasıl Oynanır?"** rehberiyle yayında (`sw.js`: `halp-v31`, `ortak/ses.js`: `?v=17`).

---

## Tamamlanan Bileşenler
- [x] **14. Oyun — 60 Bölümlü Halp ile İlk İngilizce Kelimeler (`oyunlar/ingilizce/` — `v31`):**
  - 3 Dünya (`Renkler & Sayılar`, `Sevimli Hayvanlar`, `Meyveler & Dünya`), 24 özel çevrimdışı SVG illüstrasyonu ve **Halp'in kendi sesiyle 24 İngilizce telaffuz klibi** (`sesler/halp/en_*.mp3`), `Dinle • Listen` butonu, `Halp'e Sor` Türkçe ipucu + yanlış eleme, ileri bölümlerde resimden İngilizce kelime tanıma turları ve zafer kelime özeti (`nasil_ingilizce.mp3`).
- [x] **13. Oyun — 60 Bölümlü Halp ile Uzay Macerası (`oyunlar/uzay/` — `v30`):**
  - 3 Uzay Bölgesi (`Ay & Yakın Gezegenler`, `Mars & Jüpiter`, `Derin Uzay`), Güneş Sistemi'nin 8 gezegeni ve gerçek Türkçe uzay bilgileri, Halp'in kokpitte gülümsediği roket, büyük `⬆️ Yukarı`/`⬇️ Aşağı` tuşları, Uzay Kalkanı ve **mobil yatay tam ekran konsol modu** (`nasil_uzay.mp3`).
- [x] **12. Oyun — 60 Bölümlü Yapboz Bahçesi (`oyunlar/yapboz/` — `v29`):**
  - 3 Dünya (`2×2` 4 parça, `3×2` 6 parça, `3×3`/`4×3` 9–12 parça), 12 Canvas illüstrasyonu, silik hayalet ipucu resmi ve `Halp'e Sor` otomatik yerleştirme (`nasil_yapboz.mp3`).
- [x] **11. Oyun — Halp'in Boyama ve Çizim Defteri (`oyunlar/boyama/` — `v28`):**
  - 12 dokun-boya SVG sayfası, serbest parmak çizim tuvali, fırça/silgi, 8 sevimli çıkartma, Geri Al, telefona PNG indirme ve ortak havuza `+2 ⭐` (`nasil_boyama.mp3`).
- [x] **10. Oyun — 60 Bölümlü Halp'in Macerası (`oyunlar/macera/` — `v23` → `v27`):**
  - **Mario Güçleri & Boss Mücadelesi (`v27`):** 🍄 Süper Mantar (büyüme + ekstra koruma), 🌟 Gökkuşağı Hız Yıldızı (8 sn yenilmezlik + hız), ve 3 Dünya Sonu Boss'u (Bölüm 20 Dev Mantar Kralı, Bölüm 40 Altın Kum Kralı, Bölüm 60 Fırtına Kralı).
  - **Mobil Yatay Tam Ekran & Büyük Başparmak Tuşları (`v24`–`v25`):** Geniş kumandalar, net başlangıç görüşü, giyilen kostümün canlı Canvas çizimi (`v26`) ve kazanılan yıldız sayısıyla birebir eşleşen zafer sesi (`zafer_1`/`zafer_2`/`zafer_3`).
- [x] **👕 Halp'i Giydir (Yıldız Dükkanı — `ortak/kostum.js`, `ortak/halp.js` — `v26`):** 8 kostüm (Klasik, Güneş Gözlüğü, Süper Pelerin, Altın Taç, Korsan Şapkası, Sihirbaz Şapkası, Astronot Kaskı, Gökkuşağı Kanatları); ortak yıldızlarla açılır ve tüm Halp avatarlarında + Macerası'nda canlı görünür.
- [x] **🎯 Günlük Mini Görevler (`ortak/gorevler.js` — `v26`):** Her gün otomatik yenilenen 3 mini görev (1 bölüm tamamla `+2 ⭐`, 3 yıldız kazan `+3 ⭐`, 1 bilgi dinle `+2 ⭐`).
- [x] **9. Oyun — 60 Bölümlü Doğa ve Bilim Kaşifi (`oyunlar/doga/` — `v22`)**
- [x] **8. Oyun — 60 Bölümlü Müzik ve Ritim Bahçesi (`oyunlar/muzik/` — `v21`)**
- [x] **7. Oyun — 60 Bölümlü Saat ve Zaman Kaşifi (`oyunlar/saat/` — `v20`)**
- [x] **6. Oyun — 60 Bölümlü Şekil, Gölge ve Renk Atölyesi (`oyunlar/atolye/` — `v19`)**
- [x] **5. Oyun — 60 Bölümlü Halp ile Kodlama Labirenti (`oyunlar/kodlama/` — `v17`)**
- [x] **4. Oyun — 120 Bölümlü, 72 Kelimeli Hece ve Harf Bahçesi (`oyunlar/okuma/` — `v15`)**
- [x] **3. Oyun — 60 Bölümlü Matematik ve Örüntü (`oyunlar/matematik/`)**
- [x] **2. Oyun — 60 Bölümlü Hafıza ve Bilgi Eşleştirme (`oyunlar/hafiza/`)**
- [x] **1. Oyun — 60 Bölümlü Çocuk Sudokusu (`oyunlar/sudoku/`)**
- [x] **Evrensel Altyapı:** Ortak yıldız havuzu (`ortak/yildiz.js`), 5 bölümde yeni dünya açma (`DUNYA_ACMA_HEDEF = 5`), 14 oyunun tamamında zorunlu Halp sesli+görsel giriş rehberi (`ortak/rehber.js`), Halp'in Bilgi Dünyası (`ortak/bilgi.js`), Türk Mitolojisi Kart Albümü (`ortak/oduller.js`), sıfır dış bağlantı tam çevrimdışı PWA (`sw.js`: `halp-v31`).

## Test Özeti (v26–v31 — Doğrulandı)
- Tüm yeni modüller ve 14 oyun Playwright ile mobil dikey (`390×844`), masaüstü (`1280×800`) ve aksiyon oyunlarında mobil yatay (`844×390`) ekranlarında `0` taşma, `0` JS hatası, `0` HTTP 404 ve tüm dokunmatik butonlar `≥ 56×56px` kriterleriyle doğrulanmış, ekran görüntüleri ve yeni Halp ses klipleri tek tek kontrol edilerek `origin/main` dalına yüklenmiştir.
