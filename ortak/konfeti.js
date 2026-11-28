/* ==========================================================================
   Çocuk Oyun — Canvas Konfeti Kutlaması (ortak/konfeti.js)
   Harici bağımlılık olmadan renkli konfeti patlaması oluşturur.
   ========================================================================== */
(function (global) {
  'use strict';

  const COLORS = ['#FF9F1C', '#2EC4B6', '#FF6B6B', '#FFD166', '#3D8BFF', '#8A6CE8', '#2EC982'];
  let activeRaf = null;
  let canvas = null;

  function temizle() {
    if (activeRaf) {
      cancelAnimationFrame(activeRaf);
      activeRaf = null;
    }
    if (canvas && canvas.parentNode) {
      canvas.parentNode.removeChild(canvas);
    }
    canvas = null;
  }

  function patlat(adet) {
    temizle();

    canvas = document.createElement('canvas');
    canvas.className = 'konfeti-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      temizle();
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    function resize() {
      if (!canvas) return;
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();

    const w = window.innerWidth;
    const h = window.innerHeight;
    const count = adet || 90;
    const particles = [];

    for (let i = 0; i < count; i++) {
      const fromLeft = i % 2 === 0;
      const originX = fromLeft ? w * 0.25 : w * 0.75;
      const originY = h * 0.35;
      const angle = (Math.random() * Math.PI * 1.4) - Math.PI * 1.2;
      const speed = 5 + Math.random() * 10;

      particles.push({
        x: originX + (Math.random() - 0.5) * 100,
        y: originY + (Math.random() - 0.5) * 60,
        vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 4,
        vy: Math.sin(angle) * speed - Math.random() * 4,
        size: 7 + Math.random() * 8,
        color: COLORS[i % COLORS.length],
        shape: i % 3, // 0: rect, 1: circle, 2: star
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.24,
        gravity: 0.22 + Math.random() * 0.1,
        drag: 0.985,
        alpha: 1
      });
    }

    let frame = 0;
    const maxFrames = 175;

    function drawStar(c, r) {
      c.beginPath();
      for (let k = 0; k < 5; k++) {
        const a = (k * 4 * Math.PI) / 5 - Math.PI / 2;
        const x = Math.cos(a) * r;
        const y = Math.sin(a) * r;
        if (k === 0) c.moveTo(x, y);
        else c.lineTo(x, y);
      }
      c.closePath();
      c.fill();
    }

    function step() {
      frame += 1;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      let alive = 0;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;

        if (frame > 110) {
          p.alpha = Math.max(0, p.alpha - 0.018);
        }

        if (p.alpha > 0.02 && p.y < window.innerHeight + 40) {
          alive += 1;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;

          if (p.shape === 0) {
            ctx.fillRect(-p.size * 0.5, -p.size * 0.3, p.size, p.size * 0.6);
          } else if (p.shape === 1) {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
            ctx.fill();
          } else {
            drawStar(ctx, p.size * 0.55);
          }
          ctx.restore();
        }
      }

      if (alive > 0 && frame < maxFrames) {
        activeRaf = requestAnimationFrame(step);
      } else {
        temizle();
      }
    }

    activeRaf = requestAnimationFrame(step);
  }

  global.CocukKonfeti = {
    patlat,
    temizle
  };
})(window);
