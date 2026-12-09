window.QNA = window.QNA || {};

// Final alpha per pixel: edge softness (100 = model's own soft edge, 0 = hard edge) plus the manual brush layer
// (brush[p] = -1 erased, 1 restored, 0 untouched).
window.QNA.buildCutoutAlpha = function buildCutoutAlpha(mask, brush, softness) {
  const k = 1 + (100 - Math.max(0, Math.min(100, Number(softness)))) / 20;
  const alpha = new Uint8ClampedArray(mask.length);
  for (let p = 0; p < mask.length; p++) {
    if (brush[p] === -1) { alpha[p] = 0; continue; }
    if (brush[p] === 1) { alpha[p] = 255; continue; }
    alpha[p] = (mask[p] - 128) * k + 128;
  }
  return alpha;
};
