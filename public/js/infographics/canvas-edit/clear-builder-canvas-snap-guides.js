// v3.11.60 — End of a canvas drag: removes the snap guide lines and forgets the boxes read for that drag.
function clearBuilderCanvasSnapGuides(doc) {
  const QNA = window.QNA || {};
  QNA.builderCanvasSnapSession = null;
  doc?.getElementById('qnaSnapGuides')?.remove();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.clearBuilderCanvasSnapGuides = clearBuilderCanvasSnapGuides;
}
if (typeof module !== 'undefined' && module.exports) module.exports = clearBuilderCanvasSnapGuides;
