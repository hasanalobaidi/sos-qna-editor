window.QNA = window.QNA || {};

// National Day splash: plays the fixed fireworks show (9 bursts, white + Anabi shades) on one canvas,
// repeating it every 4.2 s for `seconds`, then stops (the canvas fades clear). Seeded random. Returns stop().
window.QNA.runSplashFireworks = function runSplashFireworks(canvas, seconds) {
  const ctx = canvas.getContext('2d');
  const DPR = Math.min(window.devicePixelRatio || 1, 2);
  let W = 0, H = 0;
  const resize = () => {
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = Math.round(W * DPR); canvas.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize);

  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const PALETTE = ['#FFFFFF', '#D9577E', '#B8325A', '#8A1538', '#FFFFFF'];
  // [launch s, x 0..1, burst height 0..1, colour, size] — bursts after 1.8 s stay at the sides (logo/slogan in the middle)
  const SHOW = [[0.35, .24, .30, 1, 1], [0.7, .76, .26, 2, 1.1], [0.95, .62, .44, 0, 1.15], [1.6, .16, .32, 3, 1],
    [2.05, .84, .30, 1, 1.05], [2.6, .12, .22, 4, .95], [2.9, .88, .20, 0, 1], [3.3, .22, .38, 2, .9], [3.6, .78, .36, 1, .9]];
  const rockets = [], parts = [];
  let fired = 0, t0 = 0, raf = 0, stopped = false;

  const burst = (x, y, color, size) => {
    const n = Math.round(90 * size);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + rnd() * 0.2;
      const s = (1.9 + rnd() * 2.4) * size * Math.min(W, 1400) / 700;
      parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, decay: 0.012 + rnd() * 0.01, c: rnd() < 0.2 ? '#FFFFFF' : color });
    }
  };

  const tick = (now) => {
    if (stopped) return;
    if (!t0) t0 = now;
    const t = (now - t0) / 1000;
    const CYCLE = 4.2;
    let launchAt;
    while ((launchAt = SHOW[fired % SHOW.length][0] + Math.floor(fired / SHOW.length) * CYCLE) <= t && t < seconds - 1.5) {
      const [, fx, fy, ci, sz] = SHOW[fired++ % SHOW.length];
      if (t - launchAt > 1) continue; // tab was in the background: skip missed bursts, no pile-up
      rockets.push({ x: fx * W, y: H * 0.78, ty: fy * H, c: PALETTE[ci], sz });
    }
    ctx.globalCompositeOperation = 'destination-out';   // fade the last frame → trails
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'source-over';       // true palette colours (no pink/white hot spots)
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.y -= Math.max(4, (r.y - r.ty) * 0.09);
      ctx.globalAlpha = 1; ctx.fillStyle = '#FFFFFF'; ctx.fillRect(r.x - 1, r.y, 2, 6);
      if (r.y - r.ty < 6) { burst(r.x, r.y, r.c, r.sz); rockets.splice(i, 1); }
    }
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.vx *= 0.975; p.vy = p.vy * 0.975 + 0.035; p.x += p.vx; p.y += p.vy; p.life -= p.decay;
      if (p.life <= 0) { parts[i] = parts[parts.length - 1]; parts.pop(); continue; }
      ctx.fillStyle = p.c;
      ctx.globalAlpha = p.life * 0.22; ctx.fillRect(p.x - 3.5, p.y - 3.5, 7, 7);   // soft glow
      ctx.globalAlpha = p.life;        ctx.fillRect(p.x - 1.6, p.y - 1.6, 3.2, 3.2); // core
    }
    ctx.globalAlpha = 1;
    if (t < seconds || parts.length || rockets.length) raf = requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, W, H);
  };
  raf = requestAnimationFrame(tick);

  return function stop() {
    stopped = true;
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', resize);
  };
};
