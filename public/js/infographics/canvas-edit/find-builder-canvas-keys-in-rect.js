// v3.11.82 — Pure calculation for the drag-to-select box (start-builder-canvas-marquee.js): which canvas objects the box
// takes. An object is taken when at least `share` (default half) of its own area lies inside the box — dragging across
// objects selects them, while a big background shape whose edge the box only touches is left out.
// targets = [{ key, rect: { left, top, right, bottom } }], box = { left, top, right, bottom } (same coordinates).
// Returns the keys in the targets' order, without duplicates.
function findBuilderCanvasKeysInRect(targets, box, share) {
  if (!Array.isArray(targets) || !box) return [];
  const need = typeof share === 'number' ? share : 0.5;
  const out = [];
  for (const t of targets) {
    const r = t && t.rect;
    if (!t || !t.key || !r) continue;
    const w = r.right - r.left;
    const h = r.bottom - r.top;
    if (!(w > 0 && h > 0)) continue;
    const iw = Math.min(r.right, box.right) - Math.max(r.left, box.left);
    const ih = Math.min(r.bottom, box.bottom) - Math.max(r.top, box.top);
    if (iw <= 0 || ih <= 0) continue;
    if ((iw * ih) / (w * h) >= need && !out.includes(t.key)) out.push(t.key);
  }
  return out;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.findBuilderCanvasKeysInRect = findBuilderCanvasKeysInRect;
}
if (typeof module !== 'undefined' && module.exports) module.exports = findBuilderCanvasKeysInRect;
