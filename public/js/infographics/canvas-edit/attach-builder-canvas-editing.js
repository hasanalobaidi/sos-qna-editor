// v3.11.20 — Hooks the direct canvas editing into the builder preview page once per page load:
// mouse down (select / move / resize / bar), keys, and re-drawing the selection frame on scroll / resize.
function attachBuilderCanvasEditing(doc) {
  const QNA = window.QNA || {};
  if (!doc || doc.__qnaCanvasEdit) return false;
  doc.__qnaCanvasEdit = true;
  QNA.ensureBuilderCanvasEditStyle(doc);
  doc.addEventListener('mousedown', (e) => QNA.handleBuilderCanvasPointerDown(e), true);
  doc.addEventListener('keydown', (e) => QNA.handleBuilderCanvasKey(e), true);
  const redraw = () => QNA.refreshBuilderCanvasSelection();
  doc.defaultView.addEventListener('scroll', redraw, { passive: true });
  doc.defaultView.addEventListener('resize', redraw);
  QNA.builderCanvasSelection = '';
  QNA.renderBuilderHiddenObjectsNote?.();
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.attachBuilderCanvasEditing = attachBuilderCanvasEditing;
}
if (typeof module !== 'undefined' && module.exports) module.exports = attachBuilderCanvasEditing;
