// v3.11.20 — Wiring only. Hasan (2026-10-18): every object on the «عام» builder canvas can be edited
// directly, by everyone — select, drag, arrows, resize, delete, «الافتراضي», undo / redo.
// Checks every second whether the builder preview page is open and attaches to it (a new page after
// each template load); keys typed on the editor page reach the canvas too; switching template clears
// the selection and the undo history.
function installBuilderCanvasEditing() {
  const QNA = window.QNA = window.QNA || {};
  if (QNA.builderCanvasEditingInstalled) return;
  QNA.builderCanvasEditingInstalled = true;
  let lastDoc = null;
  setInterval(() => {
    const doc = QNA.getBuilderCanvasDoc();
    if (doc !== lastDoc) {
      if (!doc) { QNA.builderCanvasSelection = ''; QNA.builderCanvasHistory = { undo: [], redo: [] }; QNA.renderBuilderHiddenObjectsNote?.(); }
      lastDoc = doc;
    }
    if (doc) QNA.attachBuilderCanvasEditing(doc);
  }, 1000);
  document.addEventListener('keydown', (e) => QNA.handleBuilderCanvasKey(e));
  const frame = document.getElementById('previewFrame');
  if (frame) frame.addEventListener('load', () => { QNA.builderCanvasSelection = ''; });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installBuilderCanvasEditing = installBuilderCanvasEditing;
  installBuilderCanvasEditing();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installBuilderCanvasEditing;
