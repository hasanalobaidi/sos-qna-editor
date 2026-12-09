// v3.11.47 — Undo / redo of an edit made on several selected keys together (commitBuilderCanvasGroupChange):
// every key goes back (or forward) in one step, and the same keys are selected again.
function stepBuilderCanvasGroupHistory(entry, direction) {
  const QNA = window.QNA || {};
  if (!entry || !Array.isArray(entry.group)) return false;
  for (const g of entry.group) QNA.commitBuilderCanvasChange(g.key, direction === 'redo' ? g.after : g.before, { record: false });
  const keys = (entry.keys && entry.keys.length ? entry.keys : entry.group.map((g) => g.key));
  QNA.builderCanvasSelection = keys[0] || '';
  QNA.builderCanvasSelectionKeys = keys.slice();
  const fw = document.getElementById('previewFrame')?.contentWindow;
  Promise.resolve(fw && fw.__builderRendering).then(() => QNA.refreshBuilderCanvasSelection?.());
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.stepBuilderCanvasGroupHistory = stepBuilderCanvasGroupHistory;
}
if (typeof module !== 'undefined' && module.exports) module.exports = stepBuilderCanvasGroupHistory;
