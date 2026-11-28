/* ==========================================================================
   Çocuk Oyun — Web Audio API Ses ve Türkçe Sesli Geri Bildirim (ortak/ses.js)
   Harici MP3/WAV olmadan efektleri sentezler ve tarayıcının yerel Türkçe
   konuşma motoru (Web Speech API) ile çocuklara sesli rehberlik eder.
   ========================================================================== */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'cocuk_oyun_ses_acik';
  let audioCtx = null;
  let seciliTurkceSes = null;

  function loadEnabled() {
    try {
      const val = localStorage.getItem(STORAGE_KEY);
      return val === null ? true : val === '1';
    } catch (_) {
      return true;
    }
  }

  let enabled = loadEnabled();

  function turkceSesBul() {
    try {
      if (!('speechSynthesis' in global) || !global.speechSynthesis) return null;
      const voices = global.speechSynthesis.getVoices() || [];
      const trVoices = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith('tr'));
      if (trVoices.length === 0) return null;
      /* Sıcak ve akıcı yerel Türkçe ses tercih et */
      return trVoices.find((v) => /yelda|emel|filiz|google|natural|female/i.test(v.name)) || trVoices[0];
    } catch (_) {
      return null;
    }
  }

  try {
    if ('speechSynthesis' in global && global.speechSynthesis) {
      seciliTurkceSes = turkceSesBul();
      if (typeof global.speechSynthesis.addEventListener === 'function') {
        global.speechSynthesis.addEventListener('voiceschanged', () => {
          seciliTurkceSes = turkceSesBul();
        });
      }
    }
  } catch (_) {}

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

  const CocukSes = {
    acikMi() {
      return enabled;
    },

    sustur() {
      try {
        if ('speechSynthesis' in global && global.speechSynthesis) {
          global.speechSynthesis.cancel();
        }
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

    /* Çocuk dostu Türkçe sesli geri bildirim (okuma bilmeyen 4–8 yaş için) */
    konus(metin, secenekler) {
      if (!enabled || !metin) return;
      try {
        if (!('speechSynthesis' in global) || !global.speechSynthesis || typeof global.SpeechSynthesisUtterance !== 'function') {
          return;
        }
        const opts = secenekler || {};
        if (!opts.kuyruk) {
          global.speechSynthesis.cancel();
        }
        const utterance = new global.SpeechSynthesisUtterance(String(metin));
        utterance.lang = 'tr-TR';
        utterance.rate = typeof opts.hiz === 'number' ? opts.hiz : 0.96;
        utterance.pitch = typeof opts.ton === 'number' ? opts.ton : 1.12;
        utterance.volume = 1;

        if (!seciliTurkceSes) {
          seciliTurkceSes = turkceSesBul();
        }
        if (seciliTurkceSes) {
          utterance.voice = seciliTurkceSes;
        }
        global.speechSynthesis.speak(utterance);
      } catch (_) {}
    },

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
