import { undoLastAction } from './undo-last-action.js';
import { redoLastAction } from './redo-last-action.js';

// Binds undo/redo to the keyboard and to the toolbar buttons.
//
//   Undo   ⌘Z on Mac, Ctrl+Z on Windows
//   Redo   ⇧⌘Z on Mac, Ctrl+Y or Ctrl+Shift+Z on Windows
//
// metaKey OR ctrlKey rather than detecting the platform: the browser already reports
// which physical key was pressed, and accepting both means an external PC keyboard on a
// Mac — or the reverse — behaves the way the person typing expects.
//
// Never fires while typing. A text box on the canvas is contentEditable and an input in
// the sidebar is a field: in both, ⌘Z must undo the TYPING, which is the browser's own
// behaviour, not roll back the whole design. Stealing that would make text editing
// unusable.
export function installUndoRedoShortcuts() {
  const isTyping = () => {
    const el = document.activeElement;
    if (!el) return false;
    return el.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName);
  };

  window.addEventListener('keydown', async (e) => {
    if (!(e.metaKey || e.ctrlKey) || e.altKey) return;
    const key = String(e.key).toLowerCase();
    if (key !== 'z' && key !== 'y') return;
    if (isTyping()) return;

    const redo = key === 'y' || (key === 'z' && e.shiftKey);
    e.preventDefault();
    if (redo) await redoLastAction();
    else await undoLastAction();
  });

  document.getElementById('btnUndo')?.addEventListener('click', () => undoLastAction());
  document.getElementById('btnRedo')?.addEventListener('click', () => redoLastAction());
}
