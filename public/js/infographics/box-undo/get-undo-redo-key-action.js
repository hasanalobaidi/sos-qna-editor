// v3.14.80 — Reads a keydown event and answers 'undo', 'redo' or null for the box undo of
// «موجز الأخبار» / «افتتاحيات الصحف» (Hasan, 27 Nov 2026: «control+z , command + z»).
//   Undo: Ctrl+Z (Windows) / ⌘+Z (Mac).   Redo: Ctrl+Shift+Z / ⌘+Shift+Z, or Ctrl+Y.
// Uses ev.code (the physical key), so it also works with the Arabic keyboard layout, where ev.key is «ئ».
// Pure — no DOM access. One function per file (Rule A1).

function getUndoRedoKeyAction(ev) {
  if (!ev || ev.altKey) return null;
  var mod = Boolean(ev.ctrlKey || ev.metaKey);
  if (!mod) return null;
  var code = String(ev.code || '');
  var key = String(ev.key || '').toLowerCase();
  if (code === 'KeyZ' || (!code && key === 'z')) return ev.shiftKey ? 'redo' : 'undo';
  if (ev.ctrlKey && !ev.shiftKey && (code === 'KeyY' || (!code && key === 'y'))) return 'redo';
  return null;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getUndoRedoKeyAction = getUndoRedoKeyAction;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getUndoRedoKeyAction;
