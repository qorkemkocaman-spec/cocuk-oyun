/* ==========================================================================
   Çocuk Oyun — Ses Motoru ve Halp'in Doğal Çocuk Sesi (ortak/ses.js)
   - Oyun efektleri: Web Audio API ile kod içi sentez
   - Halp konuşmaları: Yerel, çevrimdışı, robotik olmayan erkek çocuk MP3 klipleri
   ========================================================================== */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'cocuk_oyun_ses_acik';
  let audioCtx = null;
  let aktifAudio = null;
  let siraToken = 0;

  function loadEnabled() {
    try {
      const val = localStorage.getItem(STORAGE_KEY);
      return val === null ? true : val === '1';
    } catch (_) {
      return true;
    }
  }

  let enabled = loadEnabled();

  /* Script konumundan sesler/halp/ klasörünün göreli yolunu otomatik bul */
  function halpKlasorYolu() {
    try {
      const scripts = document.querySelectorAll('script[src]');
      for (let i = 0; i < scripts.length; i++) {
        const src = scripts[i].getAttribute('src') || '';
        const idx = src.indexOf('ortak/ses.js');
        if (idx !== -1) {
          return src.slice(0, idx) + 'sesler/halp/';
        }
      }
    } catch (_) {}
    return './sesler/halp/';
  }

  const HALP_DIR = halpKlasorYolu();
  const SESSIZ_WAV = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
  let tekOynatici = null;
  let kilitAcildi = false;

  function oynaticiAl() {
    if (!tekOynatici) {
      tekOynatici = new Audio();
      tekOynatici.preload = 'auto';
      tekOynatici.setAttribute('playsinline', '');
    }
    return tekOynatici;
  }

  function ilkDokunuslaKilidiAc() {
    if (kilitAcildi) return;
    try {
      getContext();
      const a = oynaticiAl();
      if (aktifAudio && !a.paused) {
        kilitAcildi = true;
        return;
      }
      if (!a.src && a.paused) {
        a.muted = true;
        a.src = SESSIZ_WAV;
        const p = a.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            kilitAcildi = true;
            if (a.src === SESSIZ_WAV) {
              a.pause();
              try { a.currentTime = 0; } catch (_) {}
            }
            a.muted = false;
          }).catch(() => {
            a.muted = false;
            if (a.src === SESSIZ_WAV) a.removeAttribute('src');
          });
        } else {
          kilitAcildi = true;
          a.muted = false;
        }
      }
    } catch (_) {}
  }

  ['pointerdown', 'touchstart', 'touchend', 'click', 'keydown'].forEach((ev) => {
    document.addEventListener(ev, ilkDokunuslaKilidiAc, { passive: true, capture: true });
  });

  function klipUrl(klipId) {
    return `${HALP_DIR}${klipId}.mp3?v=20`;
  }

  let konusuyor = false;
  let klipWatchdog = null;
  let baslamaWatchdog = null;
  let siraTimer = null;
  const konusmaDinleyiciler = [];

  function watchdogTemizle() {
    if (klipWatchdog) { clearTimeout(klipWatchdog); klipWatchdog = null; }
    if (baslamaWatchdog) { clearTimeout(baslamaWatchdog); baslamaWatchdog = null; }
    if (siraTimer) { clearTimeout(siraTimer); siraTimer = null; }
  }

  function konusmaDurumGuncelle(yeniDurum) {
    const d = Boolean(yeniDurum);
    if (konusuyor === d) return;
    konusuyor = d;
    konusmaDinleyiciler.forEach((fn) => {
      try { fn(konusuyor); } catch (_) {}
    });
  }

  function metinOkuDahili(metin, onEnd, myToken) {
    if (!enabled || !metin) {
      if (typeof onEnd === 'function') onEnd();
      return;
    }
    let bitti = false;
    const bitir = () => {
      if (bitti) return;
      bitti = true;
      watchdogTemizle();
      if (myToken !== undefined && myToken !== siraToken) return;
      if (typeof onEnd === 'function') onEnd();
    };
    try {
      if (!global.speechSynthesis || typeof global.SpeechSynthesisUtterance !== 'function') {
        bitir();
        return;
      }
      global.speechSynthesis.cancel();
      const u = new global.SpeechSynthesisUtterance(String(metin));
      u.lang = 'tr-TR';
      u.rate = 0.94;
      u.pitch = 1.24;
      const sesler = global.speechSynthesis.getVoices ? global.speechSynthesis.getVoices() : [];
      const trSes = sesler.find((v) => v.lang && v.lang.toLowerCase().startsWith('tr'));
      if (trSes) u.voice = trSes;
      u.onend = bitir;
      u.onerror = bitir;
      /* Bazı mobil tarayıcılarda speechSynthesis onend hiç tetiklenmeyebilir — güvenli zaman aşımı */
      klipWatchdog = setTimeout(bitir, Math.min(18000, Math.max(4000, String(metin).length * 115)));
      global.speechSynthesis.speak(u);
    } catch (_) {
      bitir();
    }
  }

  function getContext() {
    if (!enabled) return null;
    try {
      if (!audioCtx) {
        const AudioContextClass = global.AudioContext || global.webkitAudioContext;
        if (!AudioContextClass) return null;
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    } catch (_) {
      return null;
    }
  }

  function playTone(freq, startOffset, duration, type, peakGain, endFreq) {
    const ctx = getContext();
    if (!ctx) return;

    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    if (typeof endFreq === 'number') {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peakGain || 0.16, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function calUrlDahili(url, onEnd, yedekMetin, myToken) {
    if (!enabled) {
      if (typeof onEnd === 'function') onEnd();
      return;
    }
    let bitti = false;
    const bitir = () => {
      if (bitti) return;
      bitti = true;
      watchdogTemizle();
      if (myToken !== siraToken) return;
      if (typeof onEnd === 'function') onEnd();
    };
    const yedekleVeyaBitir = () => {
      if (bitti || myToken !== siraToken) return;
      watchdogTemizle();
      if (yedekMetin) {
        metinOkuDahili(yedekMetin, bitir, myToken);
      } else {
        bitir();
      }
    };

    if (!url) {
      yedekleVeyaBitir();
      return;
    }
    try {
      const audio = oynaticiAl();
      audio.muted = false;
      audio.onended = null;
      audio.onerror = null;
      audio.onloadedmetadata = null;
      audio.pause();
      audio.src = url;
      try { audio.currentTime = 0; } catch (_) {}

      audio.onended = bitir;
      audio.onerror = yedekleVeyaBitir;
      audio.onloadedmetadata = () => {
        if (bitti || myToken !== siraToken) return;
        if (isFinite(audio.duration) && audio.duration > 0) {
          if (klipWatchdog) clearTimeout(klipWatchdog);
          klipWatchdog = setTimeout(bitir, Math.ceil((audio.duration + 2.5) * 1000));
        }
      };

      /* Maksimum güvenlik süresi: ses bitti olayı gelmese bile çocuk asla takılı kalmaz */
      klipWatchdog = setTimeout(bitir, 22000);
      /* Ağ/tarayıcı engeli kontrolü: 4 saniyede ses hiç yüklenip başlamadıysa kilidi nazikçe aç */
      baslamaWatchdog = setTimeout(() => {
        if (bitti || myToken !== siraToken) return;
        if (audio.paused && audio.currentTime === 0 && audio.readyState < 2) {
          yedekleVeyaBitir();
        }
      }, 4000);

      aktifAudio = audio;
      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch((err) => {
          if (bitti || myToken !== siraToken) return;
          if (err && err.name === 'AbortError') return;
          yedekleVeyaBitir();
        });
      }
    } catch (_) {
      yedekleVeyaBitir();
    }
  }

  function calTekKlip(klipId, onEnd, yedekMetin, myToken) {
    const url = klipId ? klipUrl(klipId) : '';
    calUrlDahili(url, onEnd, yedekMetin, myToken);
  }

  function susturDahili(yayinla) {
    siraToken += 1;
    watchdogTemizle();
    if (aktifAudio) {
      try {
        aktifAudio.onended = null;
        aktifAudio.onerror = null;
        aktifAudio.onloadedmetadata = null;
        aktifAudio.pause();
      } catch (_) {}
      aktifAudio = null;
    }
    try {
      if (global.speechSynthesis) global.speechSynthesis.cancel();
    } catch (_) {}
    if (yayinla) konusmaDurumGuncelle(false);
  }

  const CocukSes = {
    acikMi() {
      return enabled;
    },

    konusuyorMu() {
      return konusuyor;
    },

    konusmaDinle(fn) {
      if (typeof fn !== 'function') return () => {};
      konusmaDinleyiciler.push(fn);
      return () => {
        const idx = konusmaDinleyiciler.indexOf(fn);
        if (idx !== -1) konusmaDinleyiciler.splice(idx, 1);
      };
    },

    sustur() {
      susturDahili(true);
    },

    ayarla(yeniDurum) {
      enabled = Boolean(yeniDurum);
      try {
        localStorage.setItem(STORAGE_KEY, enabled ? '1' : '0');
      } catch (_) {}
      if (enabled) {
        this.tikla();
      } else {
        this.sustur();
      }
      return enabled;
    },

    degistir() {
      return this.ayarla(!enabled);
    },

    /* Halp'in doğal, robotik olmayan erkek çocuk sesiyle tek klip çal (dinamik günlük metinlerde yedek okuma ile) */
    halpKonus(klipId, yedekMetin) {
      if (!enabled || (!klipId && !yedekMetin)) {
        konusmaDurumGuncelle(false);
        return;
      }
      susturDahili(false);
      const myToken = siraToken;
      konusmaDurumGuncelle(true);
      calTekKlip(klipId, () => {
        if (myToken === siraToken) konusmaDurumGuncelle(false);
      }, yedekMetin, myToken);
    },

    /* Sadece metin okuma (yedek) */
    metinOku(metin) {
      if (!enabled || !metin) {
        konusmaDurumGuncelle(false);
        return;
      }
      susturDahili(false);
      const myToken = siraToken;
      konusmaDurumGuncelle(true);
      metinOkuDahili(metin, () => {
        if (myToken === siraToken) konusmaDurumGuncelle(false);
      }, myToken);
    },

    /* Doğrudan göreceli ses URL'si çal (ör. günlük otomatik Halp MP3'leri) */
    urlCal(url, yedekMetin) {
      if (!enabled || (!url && !yedekMetin)) {
        konusmaDurumGuncelle(false);
        return;
      }
      susturDahili(false);
      const myToken = siraToken;
      konusmaDurumGuncelle(true);
      calUrlDahili(url, () => {
        if (myToken === siraToken) konusmaDurumGuncelle(false);
      }, yedekMetin, myToken);
    },

    /* Halp birden fazla klibi art arda doğal akışla söylesin (ör. zafer + günün bilgisi) */
    halpSiraliKonus(klipListesi) {
      if (!enabled || !Array.isArray(klipListesi) || klipListesi.length === 0) {
        konusmaDurumGuncelle(false);
        return;
      }
      susturDahili(false);
      const myToken = siraToken;
      let idx = 0;
      konusmaDurumGuncelle(true);

      function siradaki() {
        if (!enabled || myToken !== siraToken) {
          if (myToken === siraToken) konusmaDurumGuncelle(false);
          return;
        }
        if (idx >= klipListesi.length) {
          konusmaDurumGuncelle(false);
          return;
        }
        const oge = klipListesi[idx++];
        if (!oge) {
          siradaki();
          return;
        }
        const id = typeof oge === 'string' ? oge : oge.klip;
        const yedek = typeof oge === 'object' ? oge.metin : '';
        calTekKlip(id, () => {
          if (myToken !== siraToken) return;
          if (idx < klipListesi.length) {
            siraTimer = setTimeout(siradaki, 260);
          } else {
            konusmaDurumGuncelle(false);
          }
        }, yedek, myToken);
      }

      siradaki();
    },

    /* Geriye dönük uyumluluk için */
    konus() {},

    /* Yumuşak ahşap dokunma sesi */
    tikla() {
      playTone(520, 0, 0.08, 'sine', 0.14, 620);
    },

    /* Sembol yerleştirme neşeli "pop" sesi */
    yerlestir() {
      playTone(440, 0, 0.09, 'triangle', 0.16, 660);
      playTone(660, 0.05, 0.11, 'sine', 0.14, 784);
    },

    /* Silgi / temizleme yumuşak aşağı süzülme */
    temizle() {
      playTone(480, 0, 0.11, 'sine', 0.12, 280);
    },

    /* Sert olmayan, nazik uyarı sesi */
    nazikUyari() {
      playTone(330, 0, 0.13, 'sine', 0.14, 290);
      playTone(270, 0.12, 0.16, 'sine', 0.12, 240);
    },

    /* Ampul / ipucu ışıltılı zil sesi */
    ipucu() {
      playTone(523.25, 0, 0.12, 'sine', 0.14);
      playTone(659.25, 0.09, 0.14, 'sine', 0.14);
      playTone(783.99, 0.18, 0.22, 'triangle', 0.15);
    },

    /* Kart açma ışıltılı melodi */
    odulAc() {
      playTone(587.33, 0, 0.12, 'triangle', 0.16);
      playTone(739.99, 0.10, 0.12, 'triangle', 0.16);
      playTone(880.00, 0.20, 0.16, 'triangle', 0.17);
      playTone(1174.66, 0.34, 0.35, 'sine', 0.18);
    },

    /* Ekipman seviye yükseltme (+1..+7) sihirli örs çanı */
    orsYukselt() {
      playTone(440, 0, 0.08, 'triangle', 0.18, 520);
      playTone(659.25, 0.09, 0.12, 'triangle', 0.17);
      playTone(880.0, 0.19, 0.22, 'sine', 0.18, 1046.5);
    },

    /* Rebirth (+1..+5 Reb) büyülü parlama fanfarı */
    rebirthParlat() {
      const n = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
      n.forEach((f, idx) => {
        playTone(f, idx * 0.07, 0.26, 'triangle', 0.17);
        playTone(f * 1.5, idx * 0.07 + 0.03, 0.18, 'sine', 0.08);
      });
    },

    /* Oyun tamamlama neşeli kutlama melodisi */
    kazandin() {
      const notes = [
        { f: 523.25, t: 0.00, d: 0.16 },
        { f: 659.25, t: 0.13, d: 0.16 },
        { f: 783.99, t: 0.26, d: 0.16 },
        { f: 1046.50, t: 0.40, d: 0.36 },
        { f: 880.00, t: 0.62, d: 0.15 },
        { f: 1046.50, t: 0.76, d: 0.48 }
      ];
      notes.forEach((n) => {
        playTone(n.f, n.t, n.d, 'triangle', 0.17);
        playTone(n.f * 0.5, n.t, n.d, 'sine', 0.07);
      });
    }
  };

  global.CocukSes = CocukSes;

  /* ==========================================================================
     Evrensel Zafer Ekranı Dinleme Kilidi (Tüm 18 Oyun)
     Halp zafer + bilgi anlatımını bitirene kadar "Sonraki / Tekrar / Harita"
     butonlarını kilitler; ses bitince (veya ses kapalıysa) anında açar.
     ========================================================================== */
  function zaferKilidiKur() {
    const zaferEl = document.getElementById('zafer-katman');
    if (!zaferEl) return;

    let beklemeTimer = null;
    let tamamTimer = null;
    let acilisBekliyor = false;
    let dahaOnceKilitlendi = false;

    function kilitlenecekButonlar() {
      const liste = zaferEl.querySelectorAll('button, a.zafer-btn');
      const sonuc = [];
      for (let i = 0; i < liste.length; i++) {
        const el = liste[i];
        const id = el.id || '';
        if (id === 'btn-zafer-kaydet') continue;
        sonuc.push(el);
      }
      return sonuc;
    }

    function durumRozetiAl() {
      let rozet = zaferEl.querySelector('.halp-dinle-durum');
      if (rozet) return rozet;
      const kart = zaferEl.querySelector('.zafer-kart') || zaferEl.firstElementChild;
      if (!kart) return null;
      rozet = document.createElement('div');
      rozet.className = 'halp-dinle-durum gizli';
      rozet.setAttribute('aria-live', 'polite');
      const butonKutu = kart.querySelector('.zafer-butonlar');
      if (butonKutu) kart.insertBefore(rozet, butonKutu);
      else kart.appendChild(rozet);
      return rozet;
    }

    function guncelle() {
      const gorunur = !zaferEl.classList.contains('gizli');
      if (!gorunur) {
        if (beklemeTimer) { clearTimeout(beklemeTimer); beklemeTimer = null; }
        if (tamamTimer) { clearTimeout(tamamTimer); tamamTimer = null; }
        acilisBekliyor = false;
        dahaOnceKilitlendi = false;
        kilitlenecekButonlar().forEach((b) => {
          b.disabled = false;
          b.classList.remove('ses-kilitli');
          b.removeAttribute('aria-disabled');
        });
        const r = zaferEl.querySelector('.halp-dinle-durum');
        if (r) r.classList.add('gizli');
        return;
      }

      const kilitli = enabled && (konusuyor || acilisBekliyor);
      const rozet = durumRozetiAl();

      kilitlenecekButonlar().forEach((b) => {
        b.disabled = kilitli;
        b.classList.toggle('ses-kilitli', kilitli);
        if (kilitli) b.setAttribute('aria-disabled', 'true');
        else b.removeAttribute('aria-disabled');
      });

      if (kilitli) {
        dahaOnceKilitlendi = true;
        if (tamamTimer) { clearTimeout(tamamTimer); tamamTimer = null; }
        if (rozet) {
          rozet.classList.remove('gizli', 'tamam');
          rozet.innerHTML = '<span class="halp-dinle-ikon" aria-hidden="true">🎧</span><span>Halp anlatıyor... Bitince devam edebilirsin!</span>';
        }
      } else if (dahaOnceKilitlendi) {
        dahaOnceKilitlendi = false;
        if (rozet) {
          rozet.classList.remove('gizli');
          rozet.classList.add('tamam');
          rozet.innerHTML = '<span class="halp-dinle-ikon" aria-hidden="true">✅</span><span>Dinledin! Şimdi devam edebilirsin!</span>';
          if (tamamTimer) clearTimeout(tamamTimer);
          tamamTimer = setTimeout(() => {
            tamamTimer = null;
            rozet.classList.add('gizli');
          }, 2200);
        }
      }
    }

    let sonGorunur = !zaferEl.classList.contains('gizli');
    const obs = new MutationObserver(() => {
      const simdiGorunur = !zaferEl.classList.contains('gizli');
      if (simdiGorunur && !sonGorunur) {
        sonGorunur = true;
        if (enabled) {
          /* Zafer melodisi ile Halp konuşması arasındaki 450-650ms boşluğu kapat */
          acilisBekliyor = true;
          if (beklemeTimer) clearTimeout(beklemeTimer);
          beklemeTimer = setTimeout(() => {
            beklemeTimer = null;
            acilisBekliyor = false;
            guncelle();
          }, 1500);
        }
        guncelle();
      } else if (!simdiGorunur && sonGorunur) {
        sonGorunur = false;
        guncelle();
      }
    });
    obs.observe(zaferEl, { attributes: true, attributeFilter: ['class'] });

    CocukSes.konusmaDinle((aktif) => {
      if (aktif && beklemeTimer) {
        clearTimeout(beklemeTimer);
        beklemeTimer = null;
        acilisBekliyor = false;
      }
      guncelle();
    });
  }

  document.addEventListener('DOMContentLoaded', zaferKilidiKur);

  /* ==========================================================================
     Evrensel Okuma-Yazma Bilmeyen Çocuklar İçin Soru & Seçenek Seslendirici
     - #soru-baslik yanına 🔊 Dinle butonu ekler
     - do\u011fa / saat / atölye / matematik / harita oyunlarında soruyu otomatik okur
     - Rehber açıkken bekleme yapar, rehber kapanınca 1. soruyu anında okur
     - Seçeneklerdeki metinler için köşeye 🔊 dinle düğmesi ekler
     ========================================================================== */
  function metinOkumayaHazirla(metin) {
    if (!metin) return '';
    let t = String(metin);
    /* Dijital saatleri doğal Türkçeye çevir: 03:00 -> saat 3, 03:30 -> 3 buçuk */
    t = t.replace(/\b0?(\d{1,2}):00\b/g, '$1');
    t = t.replace(/\b0?(\d{1,2}):30\b/g, '$1 buçuk');
    t = t.replace(/\b0?(\d{1,2}):15\b/g, '$1 çeyrek geçe');
    t = t.replace(/\b0?(\d{1,2}):45\b/g, '$1 kırk beş');
    /* Matematik işaretlerini doğal Türkçeye çevir */
    t = t.replace(/\s*\+\s*/g, ' artı ');
    t = t.replace(/\s*[-−]\s*/g, ' eksi ');
    t = t.replace(/\s*=\s*\?/g, ' kaç eder?');
    t = t.replace(/\s*=\s*/g, ' eşittir ');
    /* Emojileri ve süs karakterlerini temizle */
    t = t.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F\u200D]/gu, ' ');
    t = t.replace(/\s+/g, ' ').trim();
    return t;
  }

  let bekleyenSoru = null;
  let sonSoru = null;
  let soruTimer = null;

  function rehberVeyaZaferAcikMi() {
    const r = document.getElementById('halp-rehber-katman');
    if (r && !r.classList.contains('gizli')) return true;
    const z = document.getElementById('zafer-katman');
    if (z && !z.classList.contains('gizli')) return true;
    return false;
  }

  function soruSesiniCal(metin, klipId) {
    if (!enabled) return;
    const temiz = metinOkumayaHazirla(metin);
    if (!klipId && !temiz) return;
    if (klipId) CocukSes.halpKonus(klipId, temiz);
    else CocukSes.metinOku(temiz);
  }

  CocukSes.soruOku = function (metin, klipId, hemen) {
    if (soruTimer) { clearTimeout(soruTimer); soruTimer = null; }
    if (!hemen) sonSoru = { metin, klipId };
    if (!enabled) return;
    if (hemen) {
      bekleyenSoru = null;
      soruSesiniCal(metin, klipId);
      return;
    }
    /* Rehberin ilk girişte 120ms içinde otomatik açılmasına fırsat tanı */
    soruTimer = setTimeout(() => {
      soruTimer = null;
      if (rehberVeyaZaferAcikMi()) {
        const z = document.getElementById('zafer-katman');
        if (!z || z.classList.contains('gizli')) {
          bekleyenSoru = { metin, klipId };
        }
        return;
      }
      bekleyenSoru = null;
      soruSesiniCal(metin, klipId);
    }, 200);
  };

  document.addEventListener('halp:rehber-kapandi', () => {
    const hedef = bekleyenSoru || sonSoru;
    bekleyenSoru = null;
    if (!hedef) return;
    const eo = document.getElementById('ekran-oyun') || document.getElementById('ekran-arena');
    if (eo && eo.classList.contains('gizli')) return;
    if (soruTimer) clearTimeout(soruTimer);
    soruTimer = setTimeout(() => {
      soruTimer = null;
      if (!rehberVeyaZaferAcikMi()) soruSesiniCal(hedef.metin, hedef.klipId);
    }, 180);
  });

  function soruOkuyucuKur() {
    let oyunId = (document.body && document.body.dataset && document.body.dataset.oyunId) || '';
    if (!oyunId) {
      try {
        const m = window.location.pathname.match(/\/oyunlar\/([^/]+)\//);
        if (m && m[1]) oyunId = m[1];
      } catch (_) {}
    }
    const soruEl = document.getElementById('soru-baslik');
    if (!soruEl) return;

    /* 1. #soru-baslik yanına her zaman 🔊 Soruyu Dinle butonu yerleştir */
    if (!document.getElementById('btn-soru-dinle') && soruEl.parentNode) {
      const satir = document.createElement('div');
      satir.className = 'soru-ses-satir';
      soruEl.parentNode.insertBefore(satir, soruEl);
      satir.appendChild(soruEl);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'btn-soru-dinle';
      btn.className = 'soru-dinle-mini';
      btn.setAttribute('aria-label', 'Soruyu sesli dinle');
      btn.title = 'Soruyu sesli dinle';
      btn.textContent = '🔊';
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const klip = soruEl.dataset.sesKlip || '';
        const metin = soruEl.dataset.sesMetin || soruEl.textContent || '';
        CocukSes.soruOku(metin, klip, true);
      });
      satir.appendChild(btn);
    }

    /* 2. doga / saat / atolye / matematik oyunlarında yeni soru gelince otomatik sesli oku */
    const otoOkuyanlar = ['doga', 'saat', 'atolye', 'matematik'];
    if (otoOkuyanlar.includes(oyunId)) {
      let sonOkunan = '';
      let sonNesne = '';
      const nesneEl = oyunId === 'doga' ? document.getElementById('nesne-ad') : null;
      const nesneKart = oyunId === 'doga' ? document.getElementById('nesne-kart') : null;
      if (nesneKart && nesneEl) {
        nesneKart.style.cursor = 'pointer';
        nesneKart.addEventListener('click', () => {
          const ad = (nesneEl.textContent || '').trim();
          if (ad) CocukSes.soruOku(ad, '', true);
        });
      }
      const planlaOku = () => {
        const ekranOyun = document.getElementById('ekran-oyun');
        if (ekranOyun && ekranOyun.classList.contains('gizli')) return;
        const metin = (soruEl.dataset.sesMetin || soruEl.textContent || '').trim();
        const nesneAd = nesneEl ? (nesneEl.textContent || '').trim() : '';
        if (!metin || metin === 'Soru yükleniyor...') return;
        let okunacak = '';
        if (nesneAd && nesneAd !== sonNesne) {
          okunacak = metin !== sonOkunan ? `${nesneAd}! ${metin}` : `${nesneAd}!`;
          sonNesne = nesneAd;
          sonOkunan = metin;
        } else if (metin !== sonOkunan) {
          okunacak = metin;
          sonOkunan = metin;
        } else {
          return;
        }
        const klip = soruEl.dataset.sesKlip || '';
        if (soruTimer) clearTimeout(soruTimer);
        soruTimer = setTimeout(() => {
          soruTimer = null;
          CocukSes.soruOku(okunacak, klip, false);
        }, 280);
      };
      const obs = new MutationObserver(planlaOku);
      obs.observe(soruEl, { childList: true, characterData: true, subtree: true });
      if (nesneEl) {
        new MutationObserver(planlaOku).observe(nesneEl, { childList: true, characterData: true, subtree: true });
      }
      /* Oyun ekranı görünür olunca ilk soruyu kaçırma */
      const ekranOyun = document.getElementById('ekran-oyun');
      if (ekranOyun) {
        new MutationObserver(() => {
          if (ekranOyun.classList.contains('gizli')) {
            sonOkunan = '';
            sonNesne = '';
            bekleyenSoru = null;
          } else {
            planlaOku();
          }
        }).observe(ekranOyun, { attributes: true, attributeFilter: ['class'] });
      }
    }

    /* 3. doga ve saat oyunlarında metinli seçenek kartlarına 🔊 köşe butonu ekle */
    if (oyunId === 'doga' || oyunId === 'saat') {
      const izgara = document.getElementById('secenek-izgara');
      if (izgara) {
        const butonlariZenginlestir = () => {
          izgara.querySelectorAll('.secenek-btn').forEach((btn) => {
            if (btn.querySelector('.secenek-ses-btn')) return;
            const etiket = btn.getAttribute('aria-label') || btn.textContent || '';
            const temiz = metinOkumayaHazirla(etiket);
            if (!temiz) return;
            btn.classList.add('secenek-sesli-kart');
            const sp = document.createElement('span');
            sp.className = 'secenek-ses-btn';
            sp.setAttribute('role', 'button');
            sp.setAttribute('tabindex', '0');
            sp.setAttribute('aria-label', `${temiz} seçeneğini dinle`);
            sp.textContent = '🔊';
            const oku = (e) => {
              e.preventDefault();
              e.stopPropagation();
              CocukSes.soruOku(temiz, '', true);
            };
            sp.addEventListener('click', oku);
            sp.addEventListener('keydown', (e) => {
              if (e.key === 'Enter' || e.key === ' ') oku(e);
            });
            btn.appendChild(sp);
          });
        };
        new MutationObserver(butonlariZenginlestir).observe(izgara, { childList: true });
        butonlariZenginlestir();
      }
    }
  }

  document.addEventListener('DOMContentLoaded', soruOkuyucuKur);
})(window);
