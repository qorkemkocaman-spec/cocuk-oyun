# Halp (Çocuk Oyun) — Devir Günlüğü (`DURUM.md`)

**Son Güncelleme:** 2026-11-30
**Durum:** Canlı site GitHub Pages üzerinde yayında (`https://qorkemkocaman-spec.github.io/cocuk-oyun/`). v18 güncellemesiyle tüm oyunlar için kalıcı **"Oyun Girişinde Halp'ten Sesli ve Görsel Rehberlik"** kuralı (`KURALLAR.md` Kural 8) eklendi; ortak `ortak/rehber.js` modülü ve XTTS-v2 ile üretilip tek tek dinlenip onaylanan 5 yeni Halp anlatım sesi (`sesler/halp/nasil_*.mp3`, `ses.js`: `?v=8`, `sw.js`: `halp-v18`) 5 oyunun tamamına entegre edildi.

---

## Tamamlanan Bileşenler
- [x] **Evrensel "Nasıl Oynanır?" Halp Sesli + Görsel Rehber Sistemi (`ortak/rehber.js` — `v18`):**
  - Mevcut 5 oyunun tamamına (`sudoku`, `hafiza`, `matematik`, `okuma`, `kodlama`) ve gelecekteki tüm oyunlara zorunlu genel kural olarak eklendi (`KURALLAR.md` Madde 8).
  - Her oyuna girildiğinde Halp'in 3 adımlı görsel rehber kartı otomatik açılır ve Halp'in onaylı 6 yaş çocuk sesiyle (`nasil_sudoku.mp3`, `nasil_hafiza.mp3`, `nasil_matematik.mp3`, `nasil_okuma.mp3`, `nasil_kodlama.mp3`) ne yapılacağını sesli anlatır.
  - Kurulum ekranında **"Nasıl Oynanır? (Halp Anlatsın)"** ve oyun içindeki Halp balonunda **`?`** butonuyla her an tekrar açılıp dinlenebilir.
- [x] **5. Oyun — 60 Bölümlü Halp ile Kodlama Labirenti (`oyunlar/kodlama/` — `v17`):**
  - **Dünya 1 (Bölüm 1–20): İlk Adımlar (`4×4`):** Yön oklarını (`Yukarı`, `Sol`, `Aşağı`, `Sağ`) sıraya dizip Halp'i engellerden geçirerek hedefe ulaştırma.
  - **Dünya 2 (Bölüm 21–40): Anahtar ve Hazine (`5×5`):** Önce altın anahtarı toplayıp kilitli hazine sandığını açma görevleri.
  - **Dünya 3 (Bölüm 41–60): Sihirli Portal (`5×5` ve `6×6`):** Işınlanma geçitleri (`Portal`) + anahtarlı çok adımlı algoritma labirentleri.
  - **4 Macera Teması:** Bahçe, Uzay, Deniz ve Kış (tamamen kod içi çevrimdışı SVG).
  - **Akıllı BFS İpucu (`Halp'e Sor`), Ortak Yıldız Havuzu (`CocukYildiz`), 5 Bölümde Sonraki Dünya Açma (`DUNYA_ACMA_HEDEF = 5`), Onaylı Halp Çocuk Sesi Klipleri ve Klavye Desteği.**
- [x] **4. Oyun — 120 Bölümlü, 72 Kelimeli Hece ve Harf Bahçesi (`oyunlar/okuma/` — `v15`):**
  - **Dünya 1 (Bölüm 1–30): Alkışla Hecele (Hece Sayma):** 1–4 heceli 72 kelime + etkileşimli 👏 alkış ritim boncukları + doğru cevapta renkli animasyonlu hece bölümü.
  - **Dünya 2 (Bölüm 31–60): İlk Sesi Bul (Harf Farkındalığı):** Ünlü/ünsüz renk kodlu kelime şeridi (`? L M A`) ve büyük/küçük harf kartları.
  - **Dünya 3 (Bölüm 61–90): Hece Treni (Eksik Hece & Kelime Kurma):** Lokomotifli hece treni vagonlarını tamamlama (B61–75) ve karışık heceleri sırayla birleştirip kelime kurma (B76–90).
  - **Dünya 4 (Bölüm 91–120): Okuma Ustası (Kelimeyi Oku & Doğru Resmi Bul):** İlk 15 bölüm renkli heceli okuma (`KE • Dİ`), son 15 bölüm bitişik gerçek okuma (`KEDİ`, `KURABİYE`) ile doğru resmi seçme (isteğe bağlı Dinle desteği).
  - **3 Harf Görünümü Modu:** `BÜYÜK`, `Büyük + küçük`, `küçük` (TDK uyumlu Türkçe `İ/I/Ö/Ü/Ç/Ş/Ğ` dönüşümü).
  - **Halp Onaylı Doğal Çocuk Sesi:** 72 kelime + 5 yönerge = 77 temiz MP3 klibi (`sesler/halp/kelime_*.mp3`, `okuma_*.mp3`) tek tek dinlenip doğrulanmış sıfır ek sesli kayıtlarla.
  - Eski 60 bölümlü kayıtlardan 120 bölüme otomatik yıldız koruyarak geçiş, ortak yıldız havuzu (`CocukYildiz`) ve **5 bölümde sonraki aşamayı açma** kuralı.
- [x] **5 Bölümde Sonraki Zorluk Açma Kuralı (Tüm Oyunlar — `v12`):**
  - Tüm oyunlarda önceki dünyada **5 bölüm** tamamlandığında bir sonraki aşama otomatik açılır (`🔒 X/5` + **"🎉 Yeni Aşama/Zorluk Açıldı"** kutlaması).
- [x] **Ortak Yıldız Sistemi (`ortak/yildiz.js`, `app.js`):** Tüm oyunlardan kazanılan yıldızlar tek ortak toplamda birikir.
- [x] **3. Oyun — 60 Bölümlü Matematik ve Örüntü (`oyunlar/matematik/`):** Sayma Bahçesi, Örüntü Ormanı, İşlem Galaksisi.
- [x] **2. Oyun — 60 Bölümlü Hafıza ve Bilgi Eşleştirme (`oyunlar/hafiza/`):** 4 tema (42 sesli SVG kart), her eşleşmede Halp sesli bilgisi.
- [x] **1. Oyun — 60 Bölümlü Çocuk Sudokusu (`oyunlar/sudoku/`):** 4×4, 6×6, 9×9 süreli bulmacalar.
- [x] **Halp Onaylı 6 Yaş Erkek Çocuk Sesi (`sesler/halp/` — 152 MP3, `?v=8`), Halp'in Bilgi Dünyası (`ortak/bilgi.js`), Türk Mitolojisi Ödül Albümü (`ortak/oduller.js`).**
- [x] **PWA & Canlı Yayın:** `sw.js` (`halp-v18`), `manifest.json`, GitHub Pages (`HTTPS`).

## Test Özeti (v18 — Doğrulandı)
- **Evrensel Halp Rehber Sistemi (v18):** 5 yeni XTTS-v2 anlatım MP3'ü (`nasil_sudoku`, `nasil_hafiza`, `nasil_matematik`, `nasil_okuma`, `nasil_kodlama`) `view_file` ile tek tek dinlenip onaylandı. Playwright ile **5 oyunun tamamı × 2 ekran boyutu (`390×844` mobil ve `1280×800` masaüstü)** üzerinde oyuna girişte otomatik rehber açılışı, kurulum ekranı rehber butonu, oyun içi `?` butonu, tüm butonların `≥ 56×56px` boyutu, `0` yatay taşma, `0` JS hatası ve `0` HTTP 404 doğrulandı.
- **Kodlama Labirenti (v17):** 60 bölümün tamamının BFS çözücüyle %100 çözülebilirliği (`60/60`) ve B1/B2/B5/B21/B41 oynanışı doğrulandı.
