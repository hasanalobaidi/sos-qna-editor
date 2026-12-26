// «إزالة شعار قنا» — puts ONLY the edited area of the model's picture into the original cut-out (pure, on RGBA pixels).
// before / after: { data, width, height } of the same size; area = px inside them.
// limits: { maxShift, logoSpread (px; set = logo job → only the strokes of the logo are replaced) }. Steps: 1) find the small shift the model may have
// added, on the pixels outside the area; 2) match colour / light along the edge of the area; 3) soft edge.
// Returns { data (RGBA patch: transparent outside the area), mismatch (mean difference outside the area, 0–255; Infinity = nothing to compare), shift }.
function blendLogoRemoverPatch(before, after, area, limits) {
  const W = before.width;
  const H = before.height;
  const A = before.data;
  const B = after.data;
  const opts = limits || {};
  const maxShift = opts.maxShift === undefined ? Math.max(2, Math.round(Math.max(W, H) * 0.012)) : opts.maxShift;
  const feather = Math.max(2, Math.round(Math.min(area.w, area.h) * 0.05));
  const distance = (x, y) => Math.max(area.x - x, x - (area.x + area.w - 1), area.y - y, y - (area.y + area.h - 1), 0);

  // 1) shift: compare ~5000 pixels near (not in) the area, without their mean light difference
  const points = [];
  const step = Math.max(1, Math.floor(Math.sqrt((W * H) / 9000)));
  const margin = maxShift + 1;
  for (let y = margin; y < H - margin; y += step) {
    for (let x = margin; x < W - margin; x += step) if (distance(x, y) > feather) points.push(x, y);
  }
  const light = (data, x, y) => { const i = (y * W + x) * 4; return data[i] * 0.3 + data[i + 1] * 0.59 + data[i + 2] * 0.11; };
  const score = (dx, dy) => {
    let sum = 0;
    let squares = 0;
    const n = points.length / 2;
    for (let i = 0; i < points.length; i += 2) {
      const d = light(A, points[i], points[i + 1]) - light(B, points[i] + dx, points[i + 1] + dy);
      sum += d;
      squares += d * d;
    }
    return n ? squares / n - (sum / n) * (sum / n) : 0;
  };
  let shift = { x: 0, y: 0, score: score(0, 0) };
  for (let size = Math.max(1, Math.ceil(maxShift / 2)); points.length; size = Math.floor(size / 2)) {
    for (let moved = true; moved;) {
      moved = false;
      for (const [dx, dy] of [[size, 0], [-size, 0], [0, size], [0, -size], [size, size], [-size, -size], [size, -size], [-size, size]]) {
        const x = shift.x + dx;
        const y = shift.y + dy;
        if (Math.abs(x) > maxShift || Math.abs(y) > maxShift) continue;
        const value = score(x, y);
        if (value < shift.score * 0.98 - 0.01) { shift = { x, y, score: value }; moved = true; }
      }
    }
    if (size <= 1) break;
  }
  const from = (x, y) => (Math.max(0, Math.min(H - 1, y + shift.y)) * W + Math.max(0, Math.min(W - 1, x + shift.x))) * 4;

  // 2) colour difference at places just outside the area
  const samples = [];
  const reach = Math.max(2, Math.round(feather * 0.8));
  const sampleAt = (cx, cy) => {
    const total = [0, 0, 0];
    let n = 0;
    for (let y = cy - reach; y <= cy + reach; y += 1) {
      for (let x = cx - reach; x <= cx + reach; x += 1) {
        if (x < 0 || y < 0 || x >= W || y >= H || distance(x, y) === 0) continue;
        const a = (y * W + x) * 4;
        const b = from(x, y);
        for (let c = 0; c < 3; c += 1) total[c] += A[a + c] - B[b + c];
        n += 1;
      }
    }
    if (n >= reach * reach) samples.push({ x: cx, y: cy, d: total.map((value) => value / n) });
  };
  const around = 18;
  for (let i = 0; i <= around; i += 1) {
    const x = Math.round(area.x + (area.w * i) / around);
    const y = Math.round(area.y + (area.h * i) / around);
    if (area.y - reach >= 0) sampleAt(x, area.y - reach);
    if (area.y + area.h + reach < H) sampleAt(x, area.y + area.h + reach);
    if (area.x - reach >= 0) sampleAt(area.x - reach, y);
    if (area.x + area.w + reach < W) sampleAt(area.x + area.w + reach, y);
  }
  // the correction is smooth: computed on a coarse grid, read in between
  const cell = Math.max(4, Math.round(Math.max(area.w, area.h) / 40));
  const left = Math.max(0, area.x - feather);
  const top = Math.max(0, area.y - feather);
  const right = Math.min(W, area.x + area.w + feather);
  const bottom = Math.min(H, area.y + area.h + feather);
  const cols = Math.ceil((right - left) / cell) + 2;
  const rows = Math.ceil((bottom - top) / cell) + 2;
  const grid = new Float32Array(cols * rows * 3);
  for (let r = 0; r < rows; r += 1) {
    for (let k = 0; k < cols; k += 1) {
      let weights = 0;
      const sum = [0, 0, 0];
      for (const s of samples) {
        const dx = left + k * cell - s.x;
        const dy = top + r * cell - s.y;
        const weight = 1 / (dx * dx + dy * dy + cell * cell);
        weights += weight;
        for (let c = 0; c < 3; c += 1) sum[c] += s.d[c] * weight;
      }
      for (let c = 0; c < 3; c += 1) grid[(r * cols + k) * 3 + c] = weights ? sum[c] / weights : 0;
    }
  }

  // 3) the patch
  const data = new Uint8ClampedArray(W * H * 4);
  for (let y = top; y < bottom; y += 1) {
    for (let x = left; x < right; x += 1) {
      const t = 1 - distance(x, y) / (feather + 1);
      if (t <= 0) continue;
      const gx = (x - left) / cell;
      const gy = (y - top) / cell;
      const k = Math.floor(gx);
      const r = Math.floor(gy);
      const fx = gx - k;
      const fy = gy - r;
      const b = from(x, y);
      const o = (y * W + x) * 4;
      for (let c = 0; c < 3; c += 1) {
        const g = (row, col) => grid[(row * cols + col) * 3 + c];
        data[o + c] = B[b + c] + (g(r, k) * (1 - fx) + g(r, k + 1) * fx) * (1 - fy) + (g(r + 1, k) * (1 - fx) + g(r + 1, k + 1) * fx) * fy;
      }
      data[o + 3] = Math.round(255 * t * t * (3 - 2 * t));
    }
  }
  // logo jobs: keep only the logo's own strokes of the patch; all other pixels of the area stay the original photo
  let strokeShare = 1;
  if (opts.logoSpread) {
    const findStrokes = typeof window !== 'undefined' ? window.QNA.maskLogoRemoverStrokes : require('./mask-logo-remover-strokes');
    const strokes = findStrokes(A, data, W, H, area, opts.logoSpread, opts.strokesOnly);
    strokeShare = strokes.share;
    for (let i = 0; i < strokes.mask.length; i += 1) data[i * 4 + 3] = Math.round(data[i * 4 + 3] * strokes.mask[i]);
  }
  return { data, mismatch: points.length >= 100 ? Math.sqrt(Math.max(0, shift.score)) : Infinity, strokeShare, shift: { x: shift.x, y: shift.y } };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.blendLogoRemoverPatch = blendLogoRemoverPatch;
}
if (typeof module !== 'undefined' && module.exports) module.exports = blendLogoRemoverPatch;
