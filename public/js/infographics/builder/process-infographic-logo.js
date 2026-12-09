// v3.10.97 — Hasan (2026-10-16): "any logo used beside the QNA logo: remove the white background,
// the logo fits its box, no whites". Draws the logo on a canvas, makes near-white pixels transparent
// (darkest-channel test with a soft band so anti-aliased edges keep no white fringe) and trims the
// empty margins, so the picture is exactly the mark. Returns a PNG Blob (null on failure).
async function processInfographicLogo(src, options = {}) {
  if (!src) return null;
  const tolerance = options.tolerance ?? 12;
  const softness = options.softness ?? 10;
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
    const cut = 255 - (tolerance / 100) * 255;
    const band = (softness / 100) * 255;
    let x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        if (px[i + 3] !== 0) {
          const min = Math.min(px[i], px[i + 1], px[i + 2]);
          if (min >= cut) px[i + 3] = 0;
          else if (min >= cut - band) px[i + 3] = Math.round(px[i + 3] * (1 - (min - (cut - band)) / band));
        }
        if (px[i + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      }
    }
    if (x1 < 0) return null; // nothing left: a white-only picture
    ctx.putImageData(data, 0, 0);
    const out = document.createElement('canvas');
    out.width = x1 - x0 + 1; out.height = y1 - y0 + 1;
    out.getContext('2d').drawImage(canvas, x0, y0, out.width, out.height, 0, 0, out.width, out.height);
    return await new Promise((resolve) => out.toBlob(resolve, 'image/png'));
  } catch (error) {
    console.warn('[QNA] logo processing failed', src, error);
    return null;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.processInfographicLogo = processInfographicLogo;
}
if (typeof module !== 'undefined' && module.exports) module.exports = processInfographicLogo;
