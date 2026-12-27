/* ==========================================================================
   Lightweight 3D Real-Photo Crossfade + Pre-Rendered Sprite Particle Engine
   ========================================================================== */

(function () {
  function makeRadialSprite(size, stops) {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const gctx = c.getContext('2d');
    const half = size / 2;
    const grad = gctx.createRadialGradient(half, half, 0, half, half, half);
    for (const [offset, color] of stops) {
      grad.addColorStop(offset, color);
    }
    gctx.fillStyle = grad;
    gctx.fillRect(0, 0, size, size);
    return c;
  }

  function makeLanternSprite() {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 76;
    const gctx = c.getContext('2d');

    // Warm outer halo
    const grad = gctx.createRadialGradient(32, 38, 2, 32, 38, 30);
    grad.addColorStop(0, 'rgba(255, 204, 102, 0.52)');
    grad.addColorStop(0.55, 'rgba(245, 140, 48, 0.16)');
    grad.addColorStop(1, 'rgba(255, 180, 60, 0)');
    gctx.fillStyle = grad;
    gctx.fillRect(0, 0, 64, 76);

    // Paper lantern body
    gctx.fillStyle = 'rgba(240, 146, 48, 0.92)';
    gctx.beginPath();
    gctx.moveTo(23, 24);
    gctx.lineTo(41, 24);
    gctx.lineTo(39, 48);
    gctx.lineTo(25, 48);
    gctx.closePath();
    gctx.fill();

    // Candle core
    gctx.fillStyle = 'rgba(255, 248, 212, 0.96)';
    gctx.beginPath();
    gctx.arc(32, 42, 3.2, 0, Math.PI * 2);
    gctx.fill();
    return c;
  }

  class SceneRenderer {
    constructor(canvasId, imgAId, imgBId, starsId) {
      this.canvas = document.getElementById(canvasId);
      this.ctx = this.canvas ? this.canvas.getContext('2d', { alpha: true }) : null;
      this.imgA = document.getElementById(imgAId);
      this.imgB = document.getElementById(imgBId);
      this.activeSlot = 'a';
      this.starsLayer = document.getElementById(starsId);

      this.theme = 'jp';
      this.particles = [];
      this.time = 0;
      this.scrollProgress = 0;
      this.camX = 0;
      this.camY = 0;
      this.lastFrame = performance.now();

      // Pre-render reusable offscreen sprites once (0 gradient allocations per frame)
      this.sprites = {
        lantern: makeLanternSprite(),
        diya: makeRadialSprite(32, [
          [0, 'rgba(255, 228, 140, 1)'],
          [0.35, 'rgba(245, 168, 52, 0.45)'],
          [1, 'rgba(245, 168, 52, 0)']
        ]),
        sparkle: makeRadialSprite(32, [
          [0, 'rgba(255, 246, 190, 1)'],
          [0.4, 'rgba(245, 200, 82, 0.42)'],
          [1, 'rgba(245, 200, 82, 0)']
        ]),
        fog: makeRadialSprite(128, [
          [0, 'rgba(255, 248, 240, 0.22)'],
          [0.55, 'rgba(255, 248, 240, 0.08)'],
          [1, 'rgba(255, 248, 240, 0)']
        ])
      };

      this.buildStars();
      this.resize();
      window.addEventListener('resize', () => this.resize());
      requestAnimationFrame((t) => this.animate(t));
    }

    buildStars() {
      if (!this.starsLayer) return;
      const parts = [];
      for (let i = 0; i < 64; i++) {
        const x = (Math.random() * 1440).toFixed(1);
        const y = (Math.random() * 480).toFixed(1);
        const r = (Math.random() * 1.5 + 0.4).toFixed(2);
        const tw = (Math.random() * 4.2).toFixed(2);
        parts.push(`<circle class="star" cx="${x}" cy="${y}" r="${r}" fill="#fff8e8" style="--tw:${tw}s"/>`);
      }
      this.starsLayer.innerHTML = parts.join('');
    }

    resize() {
      if (!this.canvas || !this.ctx) return;
      // 1x resolution for soft atmospheric particles keeps GPU fill rate ultra-fast
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.canvas.width = this.width;
      this.canvas.height = this.height;
      this.initParticles();
    }

    setState(p, camX, camY) {
      this.scrollProgress = p;
      this.camX = camX;
      this.camY = camY;
    }

    setTheme(themeId) {
      const themes = window.PORTFOLIO_THEMES || {};
      const nextTheme = themes[themeId] ? themeId : 'global';
      const themeObj = themes[nextTheme];
      this.theme = nextTheme;

      if (this.imgA && this.imgB && themeObj && themeObj.image) {
        const currentImg = this.activeSlot === 'a' ? this.imgA : this.imgB;
        const incomingImg = this.activeSlot === 'a' ? this.imgB : this.imgA;

        if (currentImg.dataset.src !== themeObj.image) {
          const swap = () => {
            incomingImg.style.objectPosition = themeObj.objectPos || '50% 50%';
            incomingImg.dataset.src = themeObj.image;
            incomingImg.classList.add('is-active');
            currentImg.classList.remove('is-active');
            this.activeSlot = this.activeSlot === 'a' ? 'b' : 'a';
          };

          if (incomingImg.dataset.src === themeObj.image && incomingImg.complete) {
            swap();
          } else {
            incomingImg.onload = swap;
            incomingImg.src = themeObj.image;
          }
        }
      }

      this.initParticles();
    }

    initParticles() {
      const w = this.width || window.innerWidth;
      const h = this.height || window.innerHeight;
      this.particles = [];

      if (this.theme === 'jp') {
        for (let i = 0; i < 24; i++) {
          const z = 0.45 + Math.random() * 1.1;
          this.particles.push({
            x: Math.random() * w,
            y: Math.random() * h,
            z,
            vx: -(0.5 + Math.random() * 0.75) * z,
            vy: (0.42 + Math.random() * 0.7) * z,
            size: (4.5 + Math.random() * 4.5) * z,
            rot: Math.random() * Math.PI * 2,
            vr: (Math.random() - 0.5) * 0.035,
            sway: Math.random() * Math.PI * 2
          });
        }
      } else if (this.theme === 'th') {
        for (let i = 0; i < 16; i++) {
          const z = 0.38 + Math.random() * 1.05;
          this.particles.push({
            x: Math.random() * w,
            y: Math.random() * h,
            z,
            vx: (Math.random() - 0.5) * 0.2 * z,
            vy: -(0.35 + Math.random() * 0.45) * z,
            sway: Math.random() * Math.PI * 2
          });
        }
      } else if (this.theme.startsWith('in')) {
        for (let i = 0; i < 26; i++) {
          const z = 0.4 + Math.random() * 1.15;
          this.particles.push({
            x: Math.random() * w,
            y: Math.random() * h,
            z,
            vx: (Math.random() - 0.5) * 0.28 * z,
            vy: -(0.18 + Math.random() * 0.38) * z,
            size: (12 + Math.random() * 14) * z,
            ph: Math.random() * Math.PI * 2
          });
        }
      } else if (this.theme === 'us') {
        for (let i = 0; i < 8; i++) {
          const z = 0.5 + Math.random() * 0.9;
          this.particles.push({
            x: Math.random() * w,
            y: h * (0.48 + Math.random() * 0.28),
            z,
            vx: (0.22 + Math.random() * 0.34) * z,
            w: (280 + Math.random() * 240) * z,
            h: (65 + Math.random() * 55) * z
          });
        }
      } else if (this.theme === 'fr') {
        for (let i = 0; i < 26; i++) {
          const z = 0.4 + Math.random() * 1.1;
          this.particles.push({
            x: Math.random() * w,
            y: Math.random() * (h * 0.82),
            z,
            size: (14 + Math.random() * 16) * z,
            ph: Math.random() * Math.PI * 2,
            sp: 0.025 + Math.random() * 0.04
          });
        }
      } else if (this.theme === 'uk') {
        for (let i = 0; i < 46; i++) {
          const z = 0.45 + Math.random() * 1.05;
          this.particles.push({
            x: Math.random() * w,
            y: Math.random() * h,
            z,
            len: (10 + Math.random() * 12) * z,
            vy: (4.8 + Math.random() * 4.2) * z,
            vx: -1.35 * z
          });
        }
      }
    }

    drawParticles(dt) {
      if (!this.ctx) return;
      const ctx = this.ctx;
      const p = this.scrollProgress;
      const step = Math.min(2, dt / 16.667);
      ctx.clearRect(0, 0, this.width, this.height);

      if (this.theme === 'jp') {
        ctx.fillStyle = 'rgba(255, 206, 220, 0.78)';
        for (const k of this.particles) {
          k.sway += 0.02 * step;
          k.x += (k.vx + Math.sin(k.sway) * 0.4) * step;
          k.y += k.vy * step;
          k.rot += k.vr * step;
          if (k.y > this.height + 24 || k.x < -24) {
            k.x = Math.random() * (this.width + 140);
            k.y = -20;
          }
          const px = k.x - this.camX * 20 * k.z;
          const py = k.y - this.camY * 10 * k.z;
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(k.rot);
          ctx.beginPath();
          ctx.ellipse(0, 0, k.size, k.size * 0.56, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      } else if (this.theme === 'th') {
        const boost = 0.45 + p * 0.55;
        const spr = this.sprites.lantern;
        ctx.globalAlpha = boost;
        for (const k of this.particles) {
          k.sway += 0.014 * step;
          k.y += k.vy * step;
          k.x += (k.vx + Math.sin(k.sway) * 0.2) * step;
          if (k.y < -60) {
            k.y = this.height + 36;
            k.x = Math.random() * this.width;
          }
          const px = k.x - this.camX * 18 * k.z;
          const py = k.y - this.camY * 10 * k.z;
          const dw = 36 * k.z;
          const dh = 43 * k.z;
          ctx.drawImage(spr, px - dw * 0.5, py - dh * 0.5, dw, dh);
        }
        ctx.globalAlpha = 1;
      } else if (this.theme.startsWith('in')) {
        const boost = 0.42 + p * 0.58;
        const spr = this.sprites.diya;
        for (const k of this.particles) {
          k.ph += 0.036 * step;
          k.x += (k.vx + Math.sin(k.ph) * 0.22) * step;
          k.y += k.vy * step;
          if (k.y < -20) {
            k.y = this.height + 18;
            k.x = Math.random() * this.width;
          }
          const px = k.x - this.camX * 16 * k.z;
          const py = k.y - this.camY * 10 * k.z;
          ctx.globalAlpha = (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(k.ph))) * boost;
          ctx.drawImage(spr, px - k.size * 0.5, py - k.size * 0.5, k.size, k.size);
        }
        ctx.globalAlpha = 1;
      } else if (this.theme === 'us') {
        const spr = this.sprites.fog;
        ctx.globalAlpha = 0.55;
        for (const k of this.particles) {
          k.x += k.vx * step;
          if (k.x - k.w > this.width) k.x = -k.w;
          const px = k.x - this.camX * 14 * k.z;
          const py = k.y - this.camY * 6 * k.z;
          ctx.drawImage(spr, px, py - k.h * 0.5, k.w, k.h);
        }
        ctx.globalAlpha = 1;
      } else if (this.theme === 'fr') {
        const boost = 0.28 + p * 0.72;
        const spr = this.sprites.sparkle;
        for (const k of this.particles) {
          k.ph += k.sp * step;
          const s = Math.max(0, Math.sin(k.ph));
          if (s < 0.08) continue;
          const px = k.x - this.camX * 14 * k.z;
          const py = k.y - this.camY * 8 * k.z;
          ctx.globalAlpha = s * boost;
          ctx.drawImage(spr, px - k.size * 0.5, py - k.size * 0.5, k.size, k.size);
        }
        ctx.globalAlpha = 1;
      } else if (this.theme === 'uk') {
        ctx.strokeStyle = p > 0.55 ? 'rgba(218, 232, 248, 0.22)' : 'rgba(80, 96, 120, 0.18)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (const k of this.particles) {
          k.x += k.vx * step;
          k.y += k.vy * step;
          if (k.y > this.height) {
            k.y = -20;
            k.x = Math.random() * (this.width + 100);
          }
          ctx.moveTo(k.x, k.y);
          ctx.lineTo(k.x + k.vx * 1.4, k.y + k.len);
        }
        ctx.stroke();
      } else {
        // Global Aurora Borealis subtle living shimmer
        this.time += 0.01 * step;
        const vis = 0.22 + p * 0.45;
        ctx.fillStyle = `rgba(52, 211, 153, ${(0.12 * vis).toFixed(2)})`;
        ctx.beginPath();
        const y0 = this.height * 0.22;
        ctx.moveTo(0, y0);
        for (let x = 0; x <= this.width; x += 48) {
          ctx.lineTo(x, y0 + Math.sin(x * 0.004 + this.time) * 28);
        }
        ctx.lineTo(this.width, y0 + 110);
        ctx.lineTo(0, y0 + 110);
        ctx.closePath();
        ctx.fill();
      }
    }

    animate(now) {
      const dt = Math.min(50, Math.max(8, now - this.lastFrame));
      this.lastFrame = now;
      this.drawParticles(dt);
      requestAnimationFrame((t) => this.animate(t));
    }
  }

  window.SceneRenderer = SceneRenderer;
})();
