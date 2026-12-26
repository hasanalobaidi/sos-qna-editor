// v3.11.47 — Keys with several objects selected (Shift+click): arrows move them all (Shift = 10 px), Delete /
// Backspace hides them all, Esc clears the selection, Cmd/Ctrl+D duplicates the main one. One undo step each.
// Runs before handleBuilderCanvasKey; returns true when it handled the key (false with 0 or 1 selected).
function handleBuilderCanvasGroupKey(event) {
  const QNA = window.QNA || {};
  const keys = QNA.getBuilderCanvasSelectedKeys?.() || [];
  if (keys.length < 2) return false;
  const mod = event.metaKey || event.ctrlKey;
  if (mod) return false; // undo / redo / duplicate: the normal handler
  if (event.key === 'Escape') { QNA.selectBuilderCanvasKey(''); event.preventDefault(); return true; }
  if (event.key === 'Delete' || event.key === 'Backspace') { event.preventDefault(); QNA.deleteBuilderCanvasKeys(keys); return true; }
  const step = event.shiftKey ? 10 : 1;
  const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[event.key];
  if (!d) return false;
  const changes = {};
  for (const k of keys) { const o = QNA.readBuilderBoxOptions(k); changes[k] = { BoxX: o.BoxX + d[0], BoxY: o.BoxY + d[1] }; }
  QNA.commitBuilderCanvasGroupChange(changes);
  event.preventDefault();
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.handleBuilderCanvasGroupKey = handleBuilderCanvasGroupKey;
}
if (typeof module !== 'undefined' && module.exports) module.exports = handleBuilderCanvasGroupKey;
