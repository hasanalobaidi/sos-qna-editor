// «إزالة شعار قنا» — which pixels of the area are the logo itself (pure). before = the photo, clean = the model's picture already
// aligned and colour-matched (both RGBA, width × height). The logo is one flat colour (white, maroon, grey): its colour is read from the
// pixels the model changed; only pixels of that colour that really changed, their faint ends, a thin rim and the JPEG noise of the letters are marked. Everything between the
// letters stays the original photo, even when the model redrew it. spread = rim in px. strokesOnly = no noise cleaning (logo over a face: the skin stays the original).
// Returns { mask: Float32Array (0–1), colour: [r, g, b] | null, share (marked part of the area, 0–1) }.
function maskLogoRemoverStrokes(before, clean, width, height, area, spread, strokesOnly) {
  const mask = new Float32Array(width * height);
  const changed = [];
  const bins = new Map();
  for (let y = area.y; y < area.y + area.h; y += 1) {
    for (let x = area.x; x < area.x + area.w; x += 1) {
      const p = y * width + x;
      const i = p * 4;
      const d = Math.max(Math.abs(before[i] - clean[i]), Math.abs(before[i + 1] - clean[i + 1]), Math.abs(before[i + 2] - clean[i + 2]));
      if (d < 16) continue;
      changed.push(p);
      if (d < 20) continue;
      const key = (before[i] >> 5) * 64 + (before[i + 1] >> 5) * 8 + (before[i + 2] >> 5);
      const bin = bins.get(key) || { n: 0, sum: [0, 0, 0] };
      bin.n += 1;
      for (let c = 0; c < 3; c += 1) bin.sum[c] += before[i + c];
      bins.set(key, bin);
    }
  }
  const best = Array.from(bins.values()).reduce((a, b) => (!a || b.n > a.n ? b : a), null);
  const colour = best && best.n >= 12 ? best.sum.map((value) => value / best.n) : null;
  const marked = colour ? changed.filter((p) => Math.hypot(before[p * 4] - colour[0], before[p * 4 + 1] - colour[1], before[p * 4 + 2] - colour[2]) < 75) : [];
  // follow every stroke to its thin / faint ends (and where white lies on white): neighbours that are «clean picture + some logo colour»
  if (colour) {
    const seen = new Uint8Array(width * height);
    marked.forEach((p) => { seen[p] = 1; });
    for (let n = 0; n < marked.length; n += 1) {
      const p = marked[n];
      const x = p % width;
      const y = (p - x) / width;
      for (let dy = -2; dy <= 2; dy += 1) {
        for (let dx = -2; dx <= 2; dx += 1) {
          const qx = x + dx;
          const qy = y + dy;
          if (qx < area.x || qy < area.y || qx >= area.x + area.w || qy >= area.y + area.h) continue;
          const q = qy * width + qx;
          if (seen[q]) continue;
          seen[q] = 1;
          const full = [0, 1, 2].map((c) => colour[c] - clean[q * 4 + c]);
          const real = [0, 1, 2].map((c) => before[q * 4 + c] - clean[q * 4 + c]);
          const length = Math.hypot(...full);
          if (length < 6 || Math.hypot(...real) < 6) continue;
          const amount = (full[0] * real[0] + full[1] * real[1] + full[2] * real[2]) / (length * length);
          const rest = Math.hypot(...real.map((value, c) => value - amount * full[c]));
          if (amount <= 1.2 && amount * length >= Math.max(6, length * 0.12) && rest < Math.max(12, amount * length * 0.4)) marked.push(q);
        }
      }
    }
  }
  if (!marked.length) return { mask, colour, share: 0 };
  // distance (px) of every pixel to the nearest logo pixel, in two passes
  const far = new Float32Array(width * height).fill(1e6);
  marked.forEach((p) => { far[p] = 0; });
  const pass = (from, to, step, side) => {
    for (let p = from; p !== to; p += step) {
      const x = p % width;
      const back = side < 0 ? x > 0 : x < width - 1;
      const ahead = side < 0 ? x < width - 1 : x > 0;
      const row = p + side * width;
      const inside = row >= 0 && row < far.length;
      if (back) far[p] = Math.min(far[p], far[p + side] + 1, inside ? far[row + side] + 1.414 : 1e6);
      if (inside) far[p] = Math.min(far[p], far[row] + 1, ahead ? far[row - side] + 1.414 : 1e6);
    }
  };
  pass(0, far.length, 1, -1);
  pass(far.length - 1, -1, -1, 1);
  // 1) the strokes and their rim. 2) up to ~12 px around them: the faint JPEG noise the logo left there, replaced only where the photo
  // and the clean picture are nearly the same (5 × 5 mean difference < 6, none from 11, and the pixel itself < 14, none from 22) → a real detail always stays the original.
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const p = y * width + x;
      if (far[p] > 14) continue;
      let value = Math.max(0, Math.min(1, (spread + 1.5 - far[p]) / 1.5));
      if (!strokesOnly && value < 1 && x >= area.x && y >= area.y && x < area.x + area.w && y < area.y + area.h) {
        let sum = 0;
        let n = 0;
        for (let qy = Math.max(area.y, y - 2); qy <= Math.min(area.y + area.h - 1, y + 2); qy += 1) {
          for (let qx = Math.max(area.x, x - 2); qx <= Math.min(area.x + area.w - 1, x + 2); qx += 1) {
            const q = qy * width + qx;
            if (far[q] <= spread) continue; // the logo itself says nothing about the noise
            const i = q * 4;
            sum += Math.max(Math.abs(before[i] - clean[i]), Math.abs(before[i + 1] - clean[i + 1]), Math.abs(before[i + 2] - clean[i + 2]));
            n += 1;
          }
        }
        const o = p * 4;
        const own = Math.max(Math.abs(before[o] - clean[o]), Math.abs(before[o + 1] - clean[o + 1]), Math.abs(before[o + 2] - clean[o + 2]));
        const same = n ? Math.max(0, Math.min(1, (11 - sum / n) / 5, (22 - own) / 8)) : 0; // own: a small light or wire stays
        value = Math.max(value, same * Math.max(0, Math.min(1, (14 - far[p]) / 4)));
      }
      mask[p] = value;
    }
  }
  let total = 0;
  for (let i = 0; i < mask.length; i += 1) if (mask[i] > 0) total += 1;
  return { mask, colour, share: total / (area.w * area.h) };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.maskLogoRemoverStrokes = maskLogoRemoverStrokes;
}
if (typeof module !== 'undefined' && module.exports) module.exports = maskLogoRemoverStrokes;
