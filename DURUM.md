# Çocuk Oyun — Devir Günlüğü (`DURUM.md`)

**Son Güncelleme:** 2026-11-28
**Durum:** Canlı site GitHub Pages üzerinde yayında (`https://qorkemkocaman-spec.github.io/cocuk-oyun/`). v8 güncellemesiyle Halp'in 70 ses kaydının tamamı (`sesler/halp/*.mp3`) tek tip, neşeli, hızlı ve pürüzsüz **6–7 yaş erkek çocuk dublajı** (OpenVoice v2 stüdyo erkek çocuk tınısı + hızlı Türkçe erkek kaynak) ile yenilendi.

---

## Tamamlanan Bileşenler
- [x] **Halp Erkek Çocuk Dublajı Sesi (`sesler/halp/` — 70 MP3, `ortak/ses.js` `?v=4`, `sw.js` `v8`):**
  - 16 oyun içi etkileşimli yardım, övgü, çakışma uyarısı, ipucu ve 1–3 yıldız kutlama klibi.
  - 30 gerçek dünya bilgisi seslendirmesi (`bilgi_*.mp3`), 12 aktif hatırlama sorusu (`soru_*.mp3`) ve 12 Türk Mitolojisi kart hikâyesi (`kart_*.mp3`).
  - Tüm 70 klipte kadın tonu veya yavaş yetişkin erkek tonu olmadan, tek tip canlı 6–7 yaş erkek çocuk sesi ve %100 akıcı Türkçe telaffuz.
- [x] **Gizlilik Temizliği:** Depoya yüklenen `IMG_7808.mp3` dosyası `git rm` ile kalıcı olarak kaldırıldı.
- [x] **Kalıcı Ana Karakter ve Oyun Yardımcısı: Halp (`ortak/halp.js`):**
  - Hakan Alp çiziminden sarı-altın saçlı, kapüşonlu geometrik montlu özel SVG karakter (`mutlu`, `sevinc`, `merakli` ifadeleriyle).
  - Sudoku'da **"Halp'e Sor"** yardım butonu ve canlı tepki veren Halp yardımcı çubuğu; Türk Mitolojisi kartları artık sadece toplanabilir ödül kartları olup Halp'in yerini almaz.
- [x] **Halp'in Bilgi Dünyası (`ortak/bilgi.js`):** 30 bilgi + 12 bonus yıldızlı sesli quiz + bölüm sonu bilgi kartı.
- [x] **Türk Mitolojisi Ödül Albümü (`ortak/oduller.js`, `ortak/yildiz.js`):** 12 sevimli özel SVG kart, Halp'in sesinden dinleme (`🔊 Halp'ten Dinle`).
- [x] **60 Bölümlü Çocuk Sudokusu (`oyunlar/sudoku/`):** 3 Dünya × 20 Bölüm (`4×4`, `6×6`, `9×9`), 4 tema × 9 SVG, süreli 1–3 yıldız.
- [x] **PWA & Canlı Yayın:** `sw.js` (`cocuk-oyun-v8`), `manifest.json`, GitHub Pages (`HTTPS`).

## Test Özeti (v8 — Tamamlandı)
- 70 adet Halp MP3 dosyasının tamamı `HTTP 200 OK`, sıfır bozuk/boş ses dosyası, 0 JavaScript hatası, 0 yatay taşma (`390×844` dahil) doğrulandı.
- Mitoloji kartı açıldıktan sonra bile Halp'in oyunun kalıcı tek ana karakteri olarak kaldığı test edildi.
