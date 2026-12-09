window.QNA = window.QNA || {};
window.QNA.findPhotoCopy = function findPhotoCopy(reference, upload) {
  if (!reference?.pixels || !upload?.pixels) return false;
  const pairs = [[reference, upload], [upload, reference]];
  for (const [large, small] of pairs) {
    let best = { score: Infinity, x: 0, y: 0, w: 1, h: 1 };
    for (const w of [1, 0.95, 0.9, 0.85, 0.8, 0.75]) {
      const h = w * large.width / large.height / (small.width / small.height);
      if (h > 1.01 || h <= 0 || w * h < 0.55) continue;
      const height = Math.min(1, h);
      const nx = Math.ceil((1 - w) / 0.025), ny = Math.ceil((1 - height) / 0.025);
      for (let ix = 0; ix <= nx; ix++) for (let iy = 0; iy <= ny; iy++) {
        const x = nx ? ix / nx * (1 - w) : 0, y = ny ? iy / ny * (1 - height) : 0;
        const score = window.QNA.comparePhotoWindow(large, small, x, y, w, height);
        if (score < 0.035) return true;
        if (score < best.score) best = { score, x, y, w, h: height };
      }
    }
    // Refine around the best whole-composition crop; retain at least 55% of the photo.
    if (best.score < 1.17) {
      for (let dw = -0.025; dw <= 0.026; dw += 0.005) {
        const w = best.w + dw, h = w * large.width / large.height / (small.width / small.height);
        if (w > 1 || h > 1 || w * h < 0.55) continue;
        for (let dx = -0.025; dx <= 0.026; dx += 0.005) for (let dy = -0.025; dy <= 0.026; dy += 0.005) {
          const x = best.x + dx, y = best.y + dy;
          if (x < 0 || y < 0 || x + w > 1.00001 || y + h > 1.00001) continue;
          if (window.QNA.comparePhotoWindow(large, small, x, y, w, h) < 0.035) return true;
        }
      }
    }
  }
  return false;
};
