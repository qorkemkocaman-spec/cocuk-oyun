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

  function metinOkuDahili(metin, onEnd) {
    if (!enabled || !metin) return;
    try {
      if (!global.speechSynthesis || typeof global.SpeechSynthesisUtterance !== 'function') {
        if (typeof onEnd === 'function') onEnd();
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
      if (typeof onEnd === 'function') {
        u.onend = onEnd;
        u.onerror = onEnd;
      }
      global.speechSynthesis.speak(u);
    } catch (_) {
      if (typeof onEnd === 'function') onEnd();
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
    if (!enabled) return;
    if (!url) {
      if (yedekMetin) metinOkuDahili(yedekMetin, onEnd);
      else if (typeof onEnd === 'function') onEnd();
      return;
    }
    try {
      const audio = oynaticiAl();
      audio.muted = false;
      audio.onended = null;
      audio.onerror = null;
      audio.pause();
      audio.src = url;
      try { audio.currentTime = 0; } catch (_) {}

      const bitir = () => {
        if (myToken !== siraToken) return;
        if (typeof onEnd === 'function') onEnd();
      };

      audio.onended = bitir;
      audio.onerror = () => {
        if (myToken !== siraToken) return;
        if (yedekMetin) metinOkuDahili(yedekMetin, bitir);
        else bitir();
      };
      aktifAudio = audio;
      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch((err) => {
          if (myToken !== siraToken) return;
          if (err && err.name === 'AbortError') return;
          if (yedekMetin) metinOkuDahili(yedekMetin, bitir);
          else bitir();
        });
      }
    } catch (_) {
      if (yedekMetin) metinOkuDahili(yedekMetin, onEnd);
      else if (typeof onEnd === 'function') onEnd();
    }
  }

  function calTekKlip(klipId, onEnd, yedekMetin, myToken) {
    const url = klipId ? klipUrl(klipId) : '';
    calUrlDahili(url, onEnd, yedekMetin, myToken);
  }

  const CocukSes = {
    acikMi() {
      return enabled;
    },

    sustur() {
      siraToken += 1;
      if (aktifAudio) {
        try {
          aktifAudio.onended = null;
          aktifAudio.onerror = null;
          aktifAudio.pause();
        } catch (_) {}
        aktifAudio = null;
      }
      try {
        if (global.speechSynthesis) global.speechSynthesis.cancel();
      } catch (_) {}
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
      if (!enabled || (!klipId && !yedekMetin)) return;
      this.sustur();
      const myToken = siraToken;
      calTekKlip(klipId, null, yedekMetin, myToken);
    },

    /* Sadece metin okuma (yedek) */
    metinOku(metin) {
      if (!enabled || !metin) return;
      this.sustur();
      metinOkuDahili(metin, null);
    },

    /* Doğrudan göreceli ses URL'si çal (ör. günlük otomatik Halp MP3'leri) */
    urlCal(url, yedekMetin) {
      if (!enabled || (!url && !yedekMetin)) return;
      this.sustur();
      const myToken = siraToken;
      calUrlDahili(url, null, yedekMetin, myToken);
    },

    /* Halp birden fazla klibi art arda doğal akışla söylesin (ör. zafer + günün bilgisi) */
    halpSiraliKonus(klipListesi) {
      if (!enabled || !Array.isArray(klipListesi) || klipListesi.length === 0) return;
      this.sustur();
      const myToken = siraToken;
      let idx = 0;

      function siradaki() {
        if (!enabled || myToken !== siraToken || idx >= klipListesi.length) return;
        const oge = klipListesi[idx++];
        if (!oge) {
          siradaki();
          return;
        }
        const id = typeof oge === 'string' ? oge : oge.klip;
        const yedek = typeof oge === 'object' ? oge.metin : '';
        calTekKlip(id, () => {
          if (myToken === siraToken && idx < klipListesi.length) {
            setTimeout(siradaki, 260);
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
})(window);
