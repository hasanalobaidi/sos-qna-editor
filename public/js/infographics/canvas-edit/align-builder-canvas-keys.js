// v3.11.60 — Aligns / spreads the Shift-selected canvas objects (mode: see computeBuilderCanvasAlignment).
// Moves them through the same box values as dragging (<key>BoxX / BoxY), as ONE undo step; the selection stays.
function alignBuilderCanvasKeys(keys, mode) {
  const QNA = window.QNA || {};
  const doc = QNA.getBuilderCanvasDoc?.();
  const canvas = doc && doc.getElementById('canvas');
  if (!canvas || !Array.isArray(keys) || keys.length < 2) { console.warn('[QNA] align: canvas or selection missing'); return false; }
  const c = canvas.getBoundingClientRect();
  const scale = c.width / 1080 || 1;
  const targets = QNA.listBuilderCanvasTargets(doc);
  const rects = keys.map((key) => {
    const t = targets.find((x) => x.key === key);
    if (!t) return null;
    const r = t.el.getBoundingClientRect();
    return { key, x: (r.left - c.left) / scale, y: (r.top - c.top) / scale, w: r.width / scale, h: r.height / scale };
  }).filter(Boolean);
  const moves = QNA.computeBuilderCanvasAlignment(rects, mode);
  const changes = {};
  for (const [key, m] of Object.entries(moves)) {
    if (Math.abs(m.dx) < 0.5 && Math.abs(m.dy) < 0.5) continue;
    const base = QNA.readBuilderBoxOptions(key);
    changes[key] = { BoxX: Math.round(base.BoxX + m.dx), BoxY: Math.round(base.BoxY + m.dy) };
  }
  if (!Object.keys(changes).length) return false;
  const done = QNA.commitBuilderCanvasGroupChange(changes);
  QNA.refreshBuilderCanvasSelection?.();
  return done;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.alignBuilderCanvasKeys = alignBuilderCanvasKeys;
}
if (typeof module !== 'undefined' && module.exports) module.exports = alignBuilderCanvasKeys;
