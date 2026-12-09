// v3.11.81 — Hasan (2026-10-20): a lower part may sit on a generated picture when the picture is in the MIDDLE (or the
// top) of the infographic — its lower third is the clean background. Measures the background picture: the area where
// the lower parts sit (from 64 % of the height to the bottom; the parts start at y ≈ 897–945 of 1350) must be light
// (average brightness ≥ 195) and even (small changes between neighbouring samples, faint decoration allowed).
// A picture whose scene fills the bottom is not free. Resolves to true / false; cached per picture.
async function hasFreeLowerAreaInBackground(backgroundId) {
  const QNA = window.QNA = window.QNA || {};
  const id = String(backgroundId === undefined ? ((window.infographicValues || {}).backgroundId || '') : backgroundId || '');
  if (!id || id === 'clean' || id.startsWith('color-')) return true; // no picture at all
  const item = typeof QNA.findInfographicBackground === 'function' ? QNA.findInfographicBackground(id) : null;
  const url = item && (item.url || item.file);
  if (!url || (item.id && item.id !== id && item.url !== id)) { console.warn('[QNA] free lower area: background not found', id); return false; }
  QNA.freeLowerAreaCache = QNA.freeLowerAreaCache || {};
  if (QNA.freeLowerAreaCache[url] !== undefined) return QNA.freeLowerAreaCache[url];
  try {
    const img = await new Promise((resolve, reject) => { const i = new Image(); i.onload = () => resolve(i); i.onerror = reject; i.src = url; });
    const W = 108, H = 135;
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');
    const s = Math.max(W / img.naturalWidth, H / img.naturalHeight); // cover, like the infographic
    ctx.drawImage(img, (W - img.naturalWidth * s) / 2, (H - img.naturalHeight * s) / 2, img.naturalWidth * s, img.naturalHeight * s);
    const top = Math.round(H * 0.64);
    const data = ctx.getImageData(0, top, W, H - top).data;
    const rows = H - top;
    const lum = (x, y) => { const k = (y * W + x) * 4; return 0.299 * data[k] + 0.587 * data[k + 1] + 0.114 * data[k + 2]; };
    let sum = 0, change = 0, n = 0, m = 0;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < W; x++) {
        const v = lum(x, y);
        sum += v; n += 1;
        if (x > 0) { change += Math.abs(v - lum(x - 1, y)); m += 1; }
        if (y > 0) { change += Math.abs(v - lum(x, y - 1)); m += 1; }
      }
    }
    const free = sum / n >= 195 && change / m <= 4;
    QNA.freeLowerAreaCache[url] = free;
    return free;
  } catch (error) {
    console.warn('[QNA] free lower area: picture could not be read', error);
    return false;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.hasFreeLowerAreaInBackground = hasFreeLowerAreaInBackground;
}
if (typeof module !== 'undefined' && module.exports) module.exports = hasFreeLowerAreaInBackground;
