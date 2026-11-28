/* ==========================================================================
   Çocuk Oyun — Üst Bar, Ses ve Tam Ekran Yardımcıları (ortak/ekran.js)
   ========================================================================== */
(function (global) {
  'use strict';

  const ICON_SOUND_ON = `
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M6 12.5H11.5L18.5 7V25L11.5 19.5H6C4.9 19.5 4 18.6 4 17.5V14.5C4 13.4 4.9 12.5 6 12.5Z" fill="#2EC4B6" stroke="#2B3044" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M22.5 11.5C24.2 13.2 24.2 18.8 22.5 20.5" stroke="#2B3044" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M26 8.5C29 11.8 29 20.2 26 23.5" stroke="#FF9F1C" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`;

  const ICON_SOUND_OFF = `
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M6 12.5H11.5L18.5 7V25L11.5 19.5H6C4.9 19.5 4 18.6 4 17.5V14.5C4 13.4 4.9 12.5 6 12.5Z" fill="#C9CFD9" stroke="#5B647A" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M22 12L28 20M28 12L22 20" stroke="#FF6B6B" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`;

  const ICON_FS_ENTER = `
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M6 12V7H11M21 7H26V12M26 20V25H21M11 25H6V20" stroke="#2B3044" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;

  const ICON_FS_EXIT = `
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M11 6V11H6M26 11H21V6M21 26V21H26M6 21H11V26" stroke="#2B3044" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;

  function guncelleSesButonu(btn) {
    if (!btn || !global.CocukSes) return;
    const acik = global.CocukSes.acikMi();
    btn.innerHTML = acik ? ICON_SOUND_ON : ICON_SOUND_OFF;
    btn.classList.toggle('ses-kapali', !acik);
    btn.setAttribute('aria-pressed', String(acik));
    btn.setAttribute('aria-label', acik ? 'Sesi kapat' : 'Sesi aç');
    btn.title = acik ? 'Sesi kapat' : 'Sesi aç';
  }

  function tamEkranAktifMi() {
    return Boolean(
      document.fullscreenElement ||
      document.webkitFullscreenElement ||
      document.msFullscreenElement
    );
  }

  function guncelleTamEkranButonu(btn) {
    if (!btn) return;
    const aktif = tamEkranAktifMi();
    btn.innerHTML = aktif ? ICON_FS_EXIT : ICON_FS_ENTER;
    btn.setAttribute('aria-pressed', String(aktif));
    btn.setAttribute('aria-label', aktif ? 'Tam ekrandan çık' : 'Tam ekran yap');
    btn.title = aktif ? 'Tam ekrandan çık' : 'Tam ekran yap';
  }

  function toggleFullscreen() {
    try {
      if (tamEkranAktifMi()) {
        const exitFn = document.exitFullscreen || document.webkitExitFullscreen || document.msExitFullscreen;
        if (exitFn) exitFn.call(document);
      } else {
        const el = document.documentElement;
        const reqFn = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
        if (reqFn) {
          const p = reqFn.call(el);
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
      }
    } catch (_) {}
  }

  function guncelleYildiz(toplam, animasyonlu) {
    const sayilar = document.querySelectorAll('[data-yildiz-sayi]');
    const rozetler = document.querySelectorAll('[data-yildiz-rozet]');
    sayilar.forEach((el) => {
      el.textContent = String(toplam);
    });
    if (animasyonlu) {
      rozetler.forEach((rozet) => {
        rozet.classList.remove('zipla');
        void rozet.offsetWidth;
        rozet.classList.add('zipla');
      });
    }
  }

  const CocukEkran = {
    baslat() {
      const sesBtn = document.getElementById('btn-ses');
      if (sesBtn) {
        guncelleSesButonu(sesBtn);
        sesBtn.addEventListener('click', () => {
          if (global.CocukSes) {
            global.CocukSes.degistir();
          }
          guncelleSesButonu(sesBtn);
        });
      }

      const fsBtn = document.getElementById('btn-tam-ekran');
      if (fsBtn) {
        guncelleTamEkranButonu(fsBtn);
        fsBtn.addEventListener('click', () => {
          if (global.CocukSes) global.CocukSes.tikla();
          toggleFullscreen();
        });
        document.addEventListener('fullscreenchange', () => guncelleTamEkranButonu(fsBtn));
        document.addEventListener('webkitfullscreenchange', () => guncelleTamEkranButonu(fsBtn));
      }

      if (global.CocukYildiz) {
        const bakiye = typeof global.CocukYildiz.bakiye === 'function'
          ? global.CocukYildiz.bakiye()
          : global.CocukYildiz.toplam();
        guncelleYildiz(bakiye, false);
        global.CocukYildiz.dinle((yeniBakiye, degisim) => {
          guncelleYildiz(yeniBakiye, degisim > 0);
        });
      }

      if (global.CocukOdul && typeof global.CocukOdul.bagla === 'function') {
        global.CocukOdul.bagla();
      }

      if (global.CocukBilgi && typeof global.CocukBilgi.bagla === 'function') {
        global.CocukBilgi.bagla();
      }
    }
  };

  global.CocukEkran = CocukEkran;
})(window);
