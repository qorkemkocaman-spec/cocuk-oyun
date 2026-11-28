# Çocuk Oyun — Devir Günlüğü (`DURUM.md`)

**Son Güncelleme:** 2026-11-28
**Durum:** Canlı site GitHub Pages üzerinde yayında (`https://qorkemkocaman-spec.github.io/cocuk-oyun/`). v7 güncellemesiyle Halp'in 70 ses kaydının tamamı (`sesler/halp/*.mp3`) Hakan Alp'in ses örneğinden gerçek çocuk sesi klonlama (XTTS-v2 + OpenVoice v2) ile yenilendi; referans ses örneği (`IMG_7808.mp3`) gizlilik için herkese açık depodan temizlendi.

---

## Tamamlanan Bileşenler
- [x] **Halp Gerçek Çocuk Sesi Klonlaması (`sesler/halp/` — 70 MP3, `ortak/ses.js` `?v=3`, `sw.js` `v7`):**
  - 16 oyun içi etkileşimli yardım, övgü, çakışma uyarısı, ipucu ve 1–3 yıldız kutlama klibi (XTTS-v2 + OpenVoice v2 gerçek 4–5 yaş erkek çocuk sesi klonlaması, tek tek dinlenerek doğrulandı).
  - 30 gerçek dünya bilgisi seslendirmesi (`bilgi_*.mp3`), 12 aktif hatırlama sorusu (`soru_*.mp3`) ve 12 Türk Mitolojisi kart hikâyesi (`kart_*.mp3`) (OpenVoice v2 ile Hakan Alp'in ses tınısına dönüştürülmüş, pürüzsüz ve canlı çocuk dublajı).
  - Robotik tarayıcı TTS yerine `ortak/ses.js` üzerinden art arda akışlı (`halpSiraliKonus`) ve anında kesilebilen çevrimdışı yerel MP3 oynatma.
- [x] **Gizlilik Temizliği:** Depoya yüklenen `IMG_7808.mp3` dosyası `git rm` ile kalıcı olarak kaldırıldı.
- [x] **Kalıcı Ana Karakter ve Oyun Yardımcısı: Halp (`ortak/halp.js`):**
  - Hakan Alp çiziminden sarı-altın saçlı, kapüşonlu geometrik montlu özel SVG karakter (`mutlu`, `sevinc`, `merakli` ifadeleriyle).
  - Sudoku'da **"Halp'e Sor"** yardım butonu ve canlı tepki veren Halp yardımcı çubuğu; Türk Mitolojisi kartları artık sadece toplanabilir ödül kartları olup Halp'in yerini almaz.
- [x] **Halp'in Bilgi Dünyası (`ortak/bilgi.js`):** 30 bilgi + 12 bonus yıldızlı sesli quiz + bölüm sonu bilgi kartı.
- [x] **Türk Mitolojisi Ödül Albümü (`ortak/oduller.js`, `ortak/yildiz.js`):** 12 sevimli özel SVG kart, Halp'in sesinden dinleme (`🔊 Halp'ten Dinle`).
- [x] **60 Bölümlü Çocuk Sudokusu (`oyunlar/sudoku/`):** 3 Dünya × 20 Bölüm (`4×4`, `6×6`, `9×9`), 4 tema × 9 SVG, süreli 1–3 yıldız.
- [x] **PWA & Canlı Yayın:** `sw.js` (`cocuk-oyun-v7`), `manifest.json`, GitHub Pages (`HTTPS`).

## Test Özeti (v7 — Tamamlandı)
- 70 adet Halp MP3 dosyasının tamamı `HTTP 200 OK`, sıfır bozuk/boş ses dosyası, 0 JavaScript hatası, 0 yatay taşma (`390×844` dahil) doğrulandı.
- Mitoloji kartı açıldıktan sonra bile Halp'in oyunun kalıcı tek ana karakteri olarak kaldığı test edildi.
