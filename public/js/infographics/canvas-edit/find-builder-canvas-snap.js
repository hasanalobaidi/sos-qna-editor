// v3.11.60 — Hasan (2026-10-20): objects dragged near the same row / column snap onto it.
// Pure calculation (no DOM), canvas pixels. moving = {x, y, w, h} where the dragged object(s) would be now;
// others = [{x, y, w, h}] (other objects + the canvas itself). Each axis snaps on its own: the closest pair of
// edges / centres (start, centre, end) within `threshold` wins. Returns { dx, dy, guides } — dx / dy to add,
// guides = [{ axis: 'x' | 'y', pos, from, to }] lines through every box that shares the snapped edge / centre.
function findBuilderCanvasSnap(moving, others, threshold) {
  const none = { dx: 0, dy: 0, guides: [] };
  if (!moving || !Array.isArray(others) || !(threshold > 0)) return none;
  const lines = (b, axis) => (axis === 'x' ? [b.x, b.x + b.w / 2, b.x + b.w] : [b.y, b.y + b.h / 2, b.y + b.h]);
  const best = { x: null, y: null };
  for (const axis of ['x', 'y']) {
    const own = lines(moving, axis);
    for (const other of others) {
      if (!other || !(other.w >= 0) || !(other.h >= 0)) continue;
      for (const pos of lines(other, axis)) {
        for (const at of own) {
          const d = pos - at;
          if (Math.abs(d) <= threshold && (!best[axis] || Math.abs(d) < Math.abs(best[axis].d))) best[axis] = { d, pos };
        }
      }
    }
  }
  const dx = best.x ? best.x.d : 0, dy = best.y ? best.y.d : 0;
  const moved = { x: moving.x + dx, y: moving.y + dy, w: moving.w, h: moving.h };
  const guides = [];
  for (const axis of ['x', 'y']) {
    if (!best[axis]) continue;
    const pos = best[axis].pos;
    const on = [moved, ...others.filter((o) => o && lines(o, axis).some((p) => Math.abs(p - pos) < 0.5))];
    const from = Math.min(...on.map((b) => (axis === 'x' ? b.y : b.x)));
    const to = Math.max(...on.map((b) => (axis === 'x' ? b.y + b.h : b.x + b.w)));
    guides.push({ axis, pos, from, to });
  }
  return { dx, dy, guides };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.findBuilderCanvasSnap = findBuilderCanvasSnap;
}
if (typeof module !== 'undefined' && module.exports) module.exports = findBuilderCanvasSnap;
