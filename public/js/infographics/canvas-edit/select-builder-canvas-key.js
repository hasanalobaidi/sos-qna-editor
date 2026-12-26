// v3.11.20 — Selects one key on the canvas (or clears the selection with '' / null) and draws the frame.
function selectBuilderCanvasKey(key) {
  const QNA = window.QNA || {};
  key = QNA.getLinkedPortraitCanvasKey?.(key) || key;
  QNA.builderCanvasSelection = key || '';
  QNA.builderCanvasSelectionKeys = key ? [key] : []; // v3.11.47: a plain select = one object
  QNA.refreshBuilderCanvasSelection?.();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.selectBuilderCanvasKey = selectBuilderCanvasKey;
}
if (typeof module !== 'undefined' && module.exports) module.exports = selectBuilderCanvasKey;
