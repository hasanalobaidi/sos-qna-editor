// v3.11.47 — 🗑 / Delete with several keys selected: originals are hidden together (one undo step), copies
// (Cmd/Ctrl+D) are removed for good as before. Clears the selection.
async function deleteBuilderCanvasKeys(keys) {
  const QNA = window.QNA || {};
  const copies = new Set(QNA.readBuilderExtras().map((e) => e.key));
  const changes = {};
  for (const k of keys || []) if (!copies.has(k)) changes[k] = { Hidden: true };
  QNA.commitBuilderCanvasGroupChange(changes);
  for (const k of keys || []) if (copies.has(k)) await QNA.removeBuilderCanvasCopy(k);
  QNA.selectBuilderCanvasKey('');
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.deleteBuilderCanvasKeys = deleteBuilderCanvasKeys;
}
if (typeof module !== 'undefined' && module.exports) module.exports = deleteBuilderCanvasKeys;
