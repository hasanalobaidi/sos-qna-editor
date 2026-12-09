// v3.11.20 — Undo (Cmd/Ctrl+Z) or redo (Shift+Cmd/Ctrl+Z) one canvas edit. direction: 'undo' | 'redo'.
// Returns true when something was undone / redone.
function stepBuilderCanvasHistory(direction) {
  const QNA = window.QNA || {};
  const h = QNA.builderCanvasHistory;
  if (!h) return false;
  const from = direction === 'redo' ? h.redo : h.undo;
  const to = direction === 'redo' ? h.undo : h.redo;
  const entry = from.pop();
  if (!entry) return false;
  if (entry.addedObjects) { QNA.stepAddedBuilderObjectsHistory(entry, direction); to.push(entry); return true; }
  if (entry.group) { QNA.stepBuilderCanvasGroupHistory(entry, direction); to.push(entry); return true; } // v3.11.47
  if (entry.extras) { QNA.stepBuilderExtrasHistory(entry, direction); to.push(entry); return true; } // v3.11.21: copies
  QNA.commitBuilderCanvasChange(entry.key, direction === 'redo' ? entry.after : entry.before, { record: false });
  to.push(entry);
  QNA.selectBuilderCanvasKey?.(entry.key);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.stepBuilderCanvasHistory = stepBuilderCanvasHistory;
}
if (typeof module !== 'undefined' && module.exports) module.exports = stepBuilderCanvasHistory;
