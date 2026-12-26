// v3.11.60 — Boxes for snapping, in canvas pixels (1080 wide), read from the page as it is now:
// moving = one box around the selected keys; others = every other visible canvas object plus the canvas
// itself (its edges and centre lines); threshold = 8 screen pixels in canvas pixels. Read once per drag.
function readBuilderCanvasSnapRects(doc, keys) {
  const QNA = window.QNA || {};
  const canvas = doc && doc.getElementById('canvas');
  if (!canvas) { console.warn('[QNA] snap: canvas missing'); return null; }
  const c = canvas.getBoundingClientRect();
  const scale = c.width / 1080 || 1;
  const box = (el) => {
    const r = el.getBoundingClientRect();
    return { x: (r.left - c.left) / scale, y: (r.top - c.top) / scale, w: r.width / scale, h: r.height / scale };
  };
  const targets = QNA.listBuilderCanvasTargets?.(doc) || [];
  const own = targets.filter((t) => keys.includes(t.key)).map((t) => box(t.el)).filter((b) => b.w > 0 && b.h > 0);
  if (!own.length) return null;
  const x = Math.min(...own.map((b) => b.x)), y = Math.min(...own.map((b) => b.y));
  const moving = { x, y, w: Math.max(...own.map((b) => b.x + b.w)) - x, h: Math.max(...own.map((b) => b.y + b.h)) - y };
  const others = targets.filter((t) => !keys.includes(t.key)).map((t) => box(t.el)).filter((b) => b.w > 0 && b.h > 0);
  others.push({ x: 0, y: 0, w: 1080, h: c.height / scale });
  return { moving, others, threshold: 8 / scale };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.readBuilderCanvasSnapRects = readBuilderCanvasSnapRects;
}
if (typeof module !== 'undefined' && module.exports) module.exports = readBuilderCanvasSnapRects;
