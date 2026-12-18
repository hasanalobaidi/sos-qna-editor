// v3.11.20 — Keyboard for the canvas selection (from the preview page or the editor page, never while
// typing in a field): arrows move 1 px (Shift = 10 px), Delete / Backspace hides, Esc clears the
// selection, Cmd/Ctrl+Z undo, Shift+Cmd/Ctrl+Z (or Ctrl+Y) redo.
function handleBuilderCanvasKey(event) {
  const QNA = window.QNA || {};
  if (!QNA.getBuilderCanvasDoc()) return;
  const t = event.target;
  const tag = t && t.tagName ? t.tagName.toLowerCase() : '';
  if (tag === 'input' || tag === 'textarea' || tag === 'select' || (t && t.isContentEditable)) return;
  const mod = event.metaKey || event.ctrlKey;
  if (mod && (event.key === 'z' || event.key === 'Z' || event.key === 'y')) {
    const redo = event.key === 'y' || event.shiftKey;
    if (QNA.stepBuilderCanvasHistory(redo ? 'redo' : 'undo')) event.preventDefault();
    return;
  }
  if (QNA.handleBuilderCanvasGroupKey?.(event)) return; // v3.11.47: several selected
  const key = QNA.builderCanvasSelection;
  if (!key) return;
  if (mod && (event.key === 'd' || event.key === 'D')) { event.preventDefault(); QNA.duplicateBuilderCanvasKey(key); return; } // v3.11.21
  if (event.key === 'Escape') { QNA.selectBuilderCanvasKey(''); event.preventDefault(); return; }
  if (event.key === 'Delete' || event.key === 'Backspace') {
    if (QNA.readBuilderExtras().some((e) => e.key === key)) { event.preventDefault(); QNA.removeBuilderCanvasCopy(key); return; } // v3.11.21
    QNA.commitBuilderCanvasChange(key, { Hidden: true });
    QNA.selectBuilderCanvasKey('');
    event.preventDefault();
    return;
  }
  const step = event.shiftKey ? 10 : 1;
  const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[event.key];
  if (!d) return;
  const o = QNA.readBuilderBoxOptions(key);
  QNA.commitBuilderCanvasChange(key, { BoxX: o.BoxX + d[0], BoxY: o.BoxY + d[1] });
  event.preventDefault();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.handleBuilderCanvasKey = handleBuilderCanvasKey;
}
if (typeof module !== 'undefined' && module.exports) module.exports = handleBuilderCanvasKey;
