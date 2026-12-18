// v3.11.50 — Hasan (2026-10-19): every logo beside QNA without any white — white areas removed / hidden, the logo keeps
// its real colours, no whites. Replaces the v3.10.97 cut (processInfographicLogo) for new choices: that cut made
// near-white pixels transparent but left the pale anti-aliased edge pixels light, so a white halo stayed around the
// shapes (measured on the 70 library logos: 60 kept 1–6 % light pixels).
// The background colour is measured on the picture's border (many library logos sit on light grey, e.g. #EAEAEA, not
// pure white); without a light border it is white. Each pixel is decided from its neighbourhood (radius 2): near-white
// (darkest channel ≥ 238) or close to the background colour, or light with only light pixels around it (JPEG noise),
// is background → transparent. Every other light pixel is an edge or
// a real colour: its "ink" = the darkest pixel around it; if it is about as dark as that ink it is a solid colour (kept
// exactly — light-grey or silver lettering stays grey), else it is ink mixed with white → it gets the ink's colour and the
// matching transparency against the background colour (no white / grey halo). Then the empty margins are trimmed.
// Returns a PNG Blob (null on failure or when nothing is left).
async function removeInfographicLogoWhite(src) {
  if (!src) return null;
  try {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    await new Promise((resolve, reject) => { img.onload = resolve; img.onerror = () => reject(new Error('logo failed to load')); img.src = src; });
    const w = img.naturalWidth, h = img.naturalHeight;
    if (!w || !h) return null;
    const canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0);
    const data = ctx.getImageData(0, 0, w, h);
    const px = data.data;
    const WHITE = 238;      // darkest channel at or above this = white
    const NEAR_BG = 18;     // this close to the measured background colour (largest channel difference) = background
    const NOISE = 30;       // this close to the background, with the whole neighbourhood this close = noise on it
    const R = 2;            // neighbourhood radius (px)
    const src0 = new Uint8ClampedArray(px); // decisions read the ORIGINAL pixels
    const mn = (i) => Math.min(src0[i], src0[i + 1], src0[i + 2]);
    // background colour from the border (light, opaque pixels); white when the border is mostly not light / transparent
    let bg = [255, 255, 255];
    {
      let n = 0, total = 0; const sum = [0, 0, 0];
      const take = (xx, yy) => { const j = (yy * w + xx) * 4; total++; if (src0[j + 3] >= 128 && mn(j) >= 200) { n++; sum[0] += src0[j]; sum[1] += src0[j + 1]; sum[2] += src0[j + 2]; } };
      for (let xx = 0; xx < w; xx++) { take(xx, 0); take(xx, h - 1); }
      for (let yy = 1; yy < h - 1; yy++) { take(0, yy); take(w - 1, yy); }
      if (n > total * 0.5) bg = sum.map((v) => Math.round(v / n));
    }
    const dist = (i) => Math.max(Math.abs(src0[i] - bg[0]), Math.abs(src0[i + 1] - bg[1]), Math.abs(src0[i + 2] - bg[2]));
    const bgMin = Math.min(bg[0], bg[1], bg[2]);
    let x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        if (src0[i + 3] > 0) {
          const m = mn(i);
          if (m >= WHITE || dist(i) <= NEAR_BG) px[i + 3] = 0;
          else if (m >= Math.min(185, bgMin - 40)) {
            // darkest neighbour = the ink this pixel may be mixed from
            let best = i, bm = m;
            let allNear = dist(i) <= NOISE;
            for (let dy = -R; dy <= R; dy++) {
              const yy = y + dy; if (yy < 0 || yy >= h) continue;
              for (let dx = -R; dx <= R; dx++) {
                const xx = x + dx; if (xx < 0 || xx >= w) continue;
                const j = (yy * w + xx) * 4;
                if (src0[j + 3] < 128) continue;
                const mj = mn(j);
                if (mj < bm) { bm = mj; best = j; }
                if (allNear && dist(j) > NOISE && mn(j) < WHITE) allNear = false;
              }
            }
            if (allNear) px[i + 3] = 0; // noise on the background
            else if (m - bm > 12) {
              // ink mixed with the background: alpha from the channel with the most room, colour = the ink
              let a = 0;
              for (let c = 0; c < 3; c++) { const room = bg[c] - src0[best + c]; if (room > 20) a = Math.max(a, (bg[c] - src0[i + c]) / room); }
              a = Math.max(0, Math.min(1, a));
              if (a < 0.08) px[i + 3] = 0;
              else { px[i] = src0[best]; px[i + 1] = src0[best + 1]; px[i + 2] = src0[best + 2]; px[i + 3] = Math.round(src0[i + 3] * a); }
            }
            // else: a solid light colour of the logo — kept exactly
          }
        }
        if (px[i + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      }
    }
    if (x1 < 0) return null; // a white-only picture
    ctx.putImageData(data, 0, 0);
    const out = document.createElement('canvas');
    out.width = x1 - x0 + 1; out.height = y1 - y0 + 1;
    out.getContext('2d').drawImage(canvas, x0, y0, out.width, out.height, 0, 0, out.width, out.height);
    return await new Promise((resolve) => out.toBlob(resolve, 'image/png'));
  } catch (error) {
    console.warn('[QNA] logo white removal failed', src, error);
    return null;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.removeInfographicLogoWhite = removeInfographicLogoWhite;
}
if (typeof module !== 'undefined' && module.exports) module.exports = removeInfographicLogoWhite;
