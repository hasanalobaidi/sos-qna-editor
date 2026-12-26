// v3.11.60 — Pure calculation (no DOM): how far each selected box must move to align / spread them.
// rects = [{ key, x, y, w, h }] in canvas pixels. mode:
//   align-right / align-center / align-left    same right edge / centre / left edge (one column)
//   align-top / align-middle / align-bottom    same top / middle / bottom (one row)
//   dist-h / dist-v                            equal gaps left-to-right / top-to-bottom (3 or more; ends stay)
// Returns { <key>: { dx, dy } }, or {} when the mode is unknown or there are too few boxes.
function computeBuilderCanvasAlignment(rects, mode) {
  const list = (Array.isArray(rects) ? rects : []).filter((r) => r && r.key && [r.x, r.y, r.w, r.h].every(Number.isFinite));
  if (list.length < 2) return {};
  const out = {};
  const set = (r, dx, dy) => { out[r.key] = { dx, dy }; };
  const left = Math.min(...list.map((r) => r.x)), right = Math.max(...list.map((r) => r.x + r.w));
  const top = Math.min(...list.map((r) => r.y)), bottom = Math.max(...list.map((r) => r.y + r.h));
  if (mode === 'align-right') list.forEach((r) => set(r, right - (r.x + r.w), 0));
  else if (mode === 'align-center') list.forEach((r) => set(r, (left + right) / 2 - (r.x + r.w / 2), 0));
  else if (mode === 'align-left') list.forEach((r) => set(r, left - r.x, 0));
  else if (mode === 'align-top') list.forEach((r) => set(r, 0, top - r.y));
  else if (mode === 'align-middle') list.forEach((r) => set(r, 0, (top + bottom) / 2 - (r.y + r.h / 2)));
  else if (mode === 'align-bottom') list.forEach((r) => set(r, 0, bottom - (r.y + r.h)));
  else if (mode === 'dist-h' || mode === 'dist-v') {
    if (list.length < 3) return {};
    const h = mode === 'dist-h';
    const sorted = [...list].sort((a, b) => (h ? a.x + a.w / 2 - (b.x + b.w / 2) : a.y + a.h / 2 - (b.y + b.h / 2)));
    const size = (r) => (h ? r.w : r.h);
    const start = h ? sorted[0].x : sorted[0].y;
    const end = h ? sorted.at(-1).x + sorted.at(-1).w : sorted.at(-1).y + sorted.at(-1).h;
    const gap = (end - start - sorted.reduce((s, r) => s + size(r), 0)) / (sorted.length - 1);
    let at = start;
    for (const r of sorted) {
      set(r, h ? at - r.x : 0, h ? 0 : at - r.y);
      at += size(r) + gap;
    }
  }
  return out;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.computeBuilderCanvasAlignment = computeBuilderCanvasAlignment;
}
if (typeof module !== 'undefined' && module.exports) module.exports = computeBuilderCanvasAlignment;
