// v3.11.60 — Called on every mouse move of a canvas drag (one object or a Shift group): returns the move
// { dx, dy } (canvas pixels) snapped to the nearest row / column / canvas centre, and shows the guide lines.
// The object boxes are read on the first move of the drag (before anything moved); Alt held = no snapping.
// clearBuilderCanvasSnapGuides ends the drag.
function snapBuilderCanvasMove(doc, keys, dx, dy, off) {
  const QNA = window.QNA || {};
  let s = QNA.builderCanvasSnapSession;
  if (!s || s.doc !== doc || s.keys !== keys.join('|')) {
    s = QNA.builderCanvasSnapSession = { doc, keys: keys.join('|'), rects: QNA.readBuilderCanvasSnapRects(doc, keys) };
  }
  if (off || !s.rects) { QNA.drawBuilderCanvasSnapGuides?.(doc, []); return { dx, dy }; }
  const m = s.rects.moving;
  const snap = QNA.findBuilderCanvasSnap({ x: m.x + dx, y: m.y + dy, w: m.w, h: m.h }, s.rects.others, s.rects.threshold);
  QNA.drawBuilderCanvasSnapGuides?.(doc, snap.guides);
  return { dx: dx + snap.dx, dy: dy + snap.dy };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.snapBuilderCanvasMove = snapBuilderCanvasMove;
}
if (typeof module !== 'undefined' && module.exports) module.exports = snapBuilderCanvasMove;
