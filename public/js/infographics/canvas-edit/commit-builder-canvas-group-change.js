// v3.11.47 — Saves one edit of several selected keys at once (moved / sized / hidden together):
// changes = { <key>: { BoxX, BoxY, BoxSize, Hidden } }. ONE undo step for all of them
// (history entry { key, group: [{ key, before, after }] }, undone by stepBuilderCanvasGroupHistory).
function commitBuilderCanvasGroupChange(changes) {
  const QNA = window.QNA || {};
  const list = [];
  for (const [key, after] of Object.entries(changes || {})) {
    const before = QNA.readBuilderBoxOptions(key);
    QNA.commitBuilderCanvasChange(key, after, { record: false });
    const now = QNA.readBuilderBoxOptions(key);
    if (JSON.stringify(now) !== JSON.stringify(before)) list.push({ key, before, after: now });
  }
  if (!list.length) return false;
  QNA.builderCanvasHistory ||= { undo: [], redo: [] };
  QNA.builderCanvasHistory.undo.push({ key: list[0].key, group: list, keys: QNA.getBuilderCanvasSelectedKeys() });
  if (QNA.builderCanvasHistory.undo.length > 200) QNA.builderCanvasHistory.undo.shift();
  QNA.builderCanvasHistory.redo = [];
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.commitBuilderCanvasGroupChange = commitBuilderCanvasGroupChange;
}
if (typeof module !== 'undefined' && module.exports) module.exports = commitBuilderCanvasGroupChange;
