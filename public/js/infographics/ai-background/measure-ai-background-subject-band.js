// v3.10.84 — How tall the subject really is in a «صورة كاملة» picture. Image models do not always keep
// the asked height (Hasan: 35 % asked, GPT Image 2.5 drew ~45–50 %), so the window measures it and
// fits the picture to the asked height (composite-full-ai-background-plate.js, genBand = measured).
// Method: the clean side of the picture (top for «أسفل», bottom for «أعلى», both for «وسط») gives the
// backdrop colour; rows are scanned from the clean side until a row has enough pixels clearly different
// from it (the soft haze counts as clean, the subject does not; v3.10.85 stricter so glow / sparkles
// are not read as subject).
// options: { src, position ('bottom' | 'middle' | 'top') }
// Returns { band (0.1–0.95 of the height), found } — found false when no clear edge was seen.
async function measureAiBackgroundSubjectBand(options) {
  const opts = options || {};
  const QNA = window.QNA || {};
  const img = await QNA.loadImageElement(opts.src);
  const W = 90;
  const H = 112;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, W, H);
  const data = ctx.getImageData(0, 0, W, H).data;
  const position = opts.position === 'top' || opts.position === 'middle' ? opts.position : 'bottom';
  const rowMean = (rows) => {
    const sum = [0, 0, 0];
    let count = 0;
    rows.forEach((y) => {
      for (let x = 0; x < W; x += 1) {
        const i = (y * W + x) * 4;
        sum[0] += data[i]; sum[1] += data[i + 1]; sum[2] += data[i + 2];
        count += 1;
      }
    });
    return sum.map((value) => value / count);
  };
  const busy = (y, ref) => {
    let differing = 0;
    for (let x = 0; x < W; x += 1) {
      const i = (y * W + x) * 4;
      const d = Math.abs(data[i] - ref[0]) + Math.abs(data[i + 1] - ref[1]) + Math.abs(data[i + 2] - ref[2]);
      if (d > 90) differing += 1;
    }
    // v3.10.85: stricter — soft haze, glow and sparkles («بوكيه») are not the subject.
    return differing / W > 0.18;
  };
  // First row (walking from `start` in `step`) where this and the next two rows are all «busy».
  const edge = (start, step, ref) => {
    for (let y = start; y >= 0 && y < H; y += step) {
      const a = y + step;
      const b = y + step * 2;
      if (busy(y, ref) && a >= 0 && a < H && b >= 0 && b < H && busy(a, ref) && busy(b, ref)) return y;
    }
    return -1;
  };
  const topRows = [0, 1, 2, 3, 4, 5];
  const bottomRows = [H - 1, H - 2, H - 3, H - 4, H - 5, H - 6];
  let band = 0;
  let found = false;
  if (position === 'bottom') {
    const y = edge(0, 1, rowMean(topRows));
    if (y >= 0) { band = (H - y) / H; found = true; }
  } else if (position === 'top') {
    const y = edge(H - 1, -1, rowMean(bottomRows));
    if (y >= 0) { band = (y + 1) / H; found = true; }
  } else {
    const yTop = edge(0, 1, rowMean(topRows));
    const yBottom = edge(H - 1, -1, rowMean(bottomRows));
    if (yTop >= 0 && yBottom > yTop) { band = (yBottom - yTop + 1) / H; found = true; }
  }
  return { band: found ? Math.max(0.1, Math.min(0.95, band)) : 0, found };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.measureAiBackgroundSubjectBand = measureAiBackgroundSubjectBand;
}
if (typeof module !== 'undefined' && module.exports) module.exports = measureAiBackgroundSubjectBand;
