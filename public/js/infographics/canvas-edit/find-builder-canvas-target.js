// v3.11.20 — The editable thing under a point of the preview page (client coordinates of the frame).
// The builder layers have pointer-events: none, so this tests the boxes itself: texts / units before
// free objects, and among overlapping ones the smallest box wins (a bar's text before a big frame).
function findBuilderCanvasTarget(doc, x, y) {
  const list = window.QNA.listBuilderCanvasTargets(doc);
  let best = null;
  for (const t of list) {
    const r = t.el.getBoundingClientRect();
    const pad = r.width < 16 || r.height < 16 ? 6 : 0; // thin lines stay clickable
    if (x < r.left - pad || x > r.right + pad || y < r.top - pad || y > r.bottom + pad) continue;
    const rank = (t.kind === 'object' ? 1 : 0) * 1e9 + Math.max(1, r.width) * Math.max(1, r.height);
    if (!best || rank < best.rank) best = { ...t, rank };
  }
  return best;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.findBuilderCanvasTarget = findBuilderCanvasTarget;
}
if (typeof module !== 'undefined' && module.exports) module.exports = findBuilderCanvasTarget;
