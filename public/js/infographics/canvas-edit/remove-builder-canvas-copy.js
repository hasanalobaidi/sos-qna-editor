// v3.11.21 — Delete on a COPY removes it for good (with its member texts) instead of hiding it —
// a copy has no design place to come back to. Undo brings it back. Returns false for an original.
async function removeBuilderCanvasCopy(key) {
  const QNA = window.QNA || {};
  const before = QNA.readBuilderExtras();
  if (!before.some((e) => e.key === key)) return false;
  const after = before.filter((e) => e.key !== key && e.group !== key);
  await QNA.writeBuilderExtras(after);
  QNA.builderCanvasHistory ||= { undo: [], redo: [] };
  QNA.builderCanvasHistory.undo.push({ key, extras: { before, after } });
  QNA.builderCanvasHistory.redo = [];
  QNA.selectBuilderCanvasKey('');
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.removeBuilderCanvasCopy = removeBuilderCanvasCopy;
}
if (typeof module !== 'undefined' && module.exports) module.exports = removeBuilderCanvasCopy;
