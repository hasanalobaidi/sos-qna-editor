// v3.11.47 — All selected canvas keys (Shift+click selects more than one): the main selection first, then the
// others, only those still on the canvas. [] when nothing is selected.
function getBuilderCanvasSelectedKeys() {
  const QNA = window.QNA || {};
  const main = QNA.builderCanvasSelection || '';
  if (!main) return [];
  const doc = QNA.getBuilderCanvasDoc?.();
  const live = new Set(doc ? QNA.listBuilderCanvasTargets(doc).map((t) => t.key) : []);
  const keys = [main, ...(QNA.builderCanvasSelectionKeys || [])];
  return [...new Set(keys)].filter((k) => k && live.has(k));
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getBuilderCanvasSelectedKeys = getBuilderCanvasSelectedKeys;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getBuilderCanvasSelectedKeys;
