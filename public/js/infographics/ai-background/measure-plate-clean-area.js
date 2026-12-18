// v3.10.77 — Checks that the clean text area of a finished plate is really light (the model paints
// it itself in the «صورة كاملة» layout). Samples the area outside the image band and returns
// { luminance (0–255 average), ok (≥ 205) }. Used only to warn the editor, never to block.
// options: { src, position ('bottom'|'middle'|'top'), band (0.2–0.6) }
async function measurePlateCleanArea(options) {
  const opts = options || {};
  const QNA = window.QNA || {};
  const img = await QNA.loadImageElement(opts.src);
  const W = 108;
  const H = 135;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, 0, 0, W, H);
  const band = Math.max(0.2, Math.min(0.6, Number(opts.band) || 1 / 3));
  const margin = 0.08; // keep away from the soft join
  const ranges = {
    bottom: [[0, 1 - band - margin]],
    top: [[band + margin, 1]],
    middle: [[0, (1 - band) / 2 - margin], [(1 + band) / 2 + margin, 1]]
  }[opts.position === 'top' || opts.position === 'middle' ? opts.position : 'bottom'];
  let sum = 0;
  let count = 0;
  ranges.forEach(([from, to]) => {
    const y0 = Math.max(0, Math.floor(from * H));
    const y1 = Math.min(H, Math.ceil(to * H));
    if (y1 <= y0) return;
    const data = ctx.getImageData(0, y0, W, y1 - y0).data;
    for (let i = 0; i < data.length; i += 4) {
      sum += 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
      count += 1;
    }
  });
  const luminance = count ? sum / count : 255;
  return { luminance, ok: luminance >= 205 };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.measurePlateCleanArea = measurePlateCleanArea;
}
if (typeof module !== 'undefined' && module.exports) module.exports = measurePlateCleanArea;
