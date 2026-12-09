// v3.11.79 — Hasan (2026-10-20): a «وسط» picture sometimes comes back with the subject pasted as a photo STRIP — a
// straight, hard horizontal edge above and below it on an otherwise even background. Pure calculation (no DOM):
// finds those edges so soften-ai-background-hard-seams.js can melt them into the background.
// A seam = a row where the brightness steps sharply across (almost) the whole width, while the rows just above and
// just below it are smooth, AND one side of it is the picture's even clean area (it matches the colour at the top
// edge for an upper seam, or at the bottom edge for a lower seam, is flat and light). A natural line inside the scene (a
// horizon, a roof) does not have the clean area on one side, so it is left alone.
// img = { data: RGBA bytes, width, height }. Returns [{ y, clean: 'above' | 'below', strength }] — y is the first
// row of the band side, top to bottom.
function findAiBackgroundHardSeams(img, options) {
  const opts = options || {};
  if (!img || !img.data || !img.width || !img.height) return [];
  const { data, width: w, height: h } = img;
  const chunks = opts.chunks || 12;
  const minStep = opts.minStep || 6;
  const share = opts.share || 0.75;
  const step = Math.max(1, Math.floor(w / 270));
  const L = new Array(h); // brightness per row and column chunk
  const RGB = new Array(h); // colour per row and chunk (r, g, b) — a seam can be a change of hue at equal brightness
  for (let y = 0; y < h; y++) {
    const row = new Float32Array(chunks);
    const col = new Float32Array(chunks * 3);
    const count = new Uint16Array(chunks);
    for (let x = 0; x < w; x += step) {
      const i = (y * w + x) * 4;
      const c = Math.min(chunks - 1, Math.floor((x / w) * chunks));
      row[c] += 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
      col[c * 3] += data[i]; col[c * 3 + 1] += data[i + 1]; col[c * 3 + 2] += data[i + 2];
      count[c] += 1;
    }
    for (let c = 0; c < chunks; c++) {
      const n = Math.max(1, count[c]);
      row[c] /= n; col[c * 3] /= n; col[c * 3 + 1] /= n; col[c * 3 + 2] /= n;
    }
    L[y] = row;
    RGB[y] = col;
  }
  // the largest change of any colour channel between two rows in one chunk
  const colourStep = (a, b, c) => Math.max(Math.abs(RGB[a][c * 3] - RGB[b][c * 3]), Math.abs(RGB[a][c * 3 + 1] - RGB[b][c * 3 + 1]), Math.abs(RGB[a][c * 3 + 2] - RGB[b][c * 3 + 2]));
  const edgeRows = Math.max(2, Math.round(h * 0.03));
  const ref = (from, to) => {
    const out = new Float32Array(chunks);
    for (let y = from; y < to; y++) for (let c = 0; c < chunks; c++) out[c] += L[y][c] / (to - from);
    return out;
  };
  const topRef = ref(0, edgeRows);
  const bottomRef = ref(h - edgeRows, h);
  // How close a stretch of rows is to a reference colour, and how flat it is (mean row-to-row change).
  const cleanness = (from, to, reference) => {
    let diff = 0; let flat = 0; let n = 0;
    for (let y = Math.max(1, from); y < Math.min(h, to); y++) {
      for (let c = 0; c < chunks; c++) { diff += Math.abs(L[y][c] - reference[c]); flat += Math.abs(L[y][c] - L[y - 1][c]); }
      n += chunks;
    }
    return n ? { diff: diff / n, flat: flat / n } : { diff: 255, flat: 255 };
  };
  const margin = Math.round(h * 0.06);
  const candidates = [];
  for (let y = Math.max(margin, 6); y < h - Math.max(margin, 6); y++) {
    let hits = 0; let sum = 0;
    for (let c = 0; c < chunks; c++) {
      const jump = Math.min(colourStep(y - 3, y + 2, c), colourStep(y - 4, y + 3, c));
      const sideNoise = Math.max(colourStep(y - 4, y - 6, c), colourStep(y + 5, y + 3, c));
      if (jump >= minStep && jump >= 2.5 * sideNoise + 1) hits += 1;
      sum += jump;
    }
    if (hits >= chunks * share) candidates.push({ y, strength: sum / chunks });
  }
  const seams = [];
  for (const cand of candidates) {
    const last = seams[seams.length - 1];
    if (last && cand.y - last.y <= 6) { if (cand.strength > last.strength) Object.assign(last, cand); continue; }
    seams.push({ ...cand });
  }
  const span = Math.max(8, Math.round(h * 0.08));
  const out = [];
  for (const seam of seams) {
    const above = cleanness(seam.y - span, seam.y - 6, topRef);
    const below = cleanness(seam.y + 6, seam.y + span, bottomRef);
    // the clean area must reach right up to the seam (a step inside the band, a few rows further, is not a seam)
    const nearAbove = cleanness(seam.y - 14, seam.y - 5, topRef);
    const nearBelow = cleanness(seam.y + 5, seam.y + 14, bottomRef);
    // and it is LIGHT (the clean area is kept light for dark text) — dark sea / ground / night sky never counts
    const light = (reference) => reference.reduce((a, b) => a + b, 0) / chunks >= 150;
    const aboveClean = above.diff <= 10 && above.flat <= 1.5 && nearAbove.diff <= 10 && light(topRef);
    const belowClean = below.diff <= 10 && below.flat <= 1.5 && nearBelow.diff <= 10 && light(bottomRef);
    if (!aboveClean && !belowClean) continue;
    const clean = aboveClean && (!belowClean || above.diff <= below.diff) ? 'above' : 'below';
    out.push({ y: seam.y, clean, strength: Math.round(seam.strength * 10) / 10 });
  }
  return out;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.findAiBackgroundHardSeams = findAiBackgroundHardSeams;
}
if (typeof module !== 'undefined' && module.exports) module.exports = findAiBackgroundHardSeams;
