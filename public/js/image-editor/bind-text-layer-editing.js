import { applyTextLayerStyles } from './apply-text-layer-styles.js';
import { toWesternDigits } from './to-western-digits.js';
import { renderLayersList } from './render-layers-list.js';

// Keeps a text layer's model in step with what is actually typed into it.
//
// Dragging is bound on the same element (setup-layer-dragging), so a mousedown
// meant to place the caret would otherwise start a drag and the box would run away
// from the pointer. Editing therefore only begins on a deliberate double-click,
// and while it is active the drag handler is told to stand down via .is-editing.
export function bindTextLayerEditing(layer) {
  if (!layer || layer.type !== 'text' || !layer.textEl) return;
  const el = layer.textEl;
  const wrapper = layer.el;

  const stopEditing = () => {
    wrapper.classList.remove('is-editing');
    layer.isEditing = false;
    el.blur();
  };

  wrapper.addEventListener('dblclick', () => {
    if (layer.isLocked) return;
    wrapper.classList.add('is-editing');
    layer.isEditing = true;
    el.focus();
  });

  el.addEventListener('input', () => {
    // Pasted headlines arrive from wire stories and Word carrying ٢٠٢٦; the agency publishes
    // 2026. Converting here, as it lands, means what is on screen is already what will export —
    // rather than a preview that disagrees with the PNG.
    //
    // Rewriting the box under a live caret is only safe because the substitution is one
    // character for one: the offsets do not move, so the caret is restored exactly. It is done
    // ONLY when something actually changed, or every keystroke would reset the selection.
    const typed = el.textContent || '';
    const western = toWesternDigits(typed);
    if (western !== typed) {
      const selection = window.getSelection();
      const offset = selection && selection.rangeCount ? selection.getRangeAt(0).startOffset : null;
      el.textContent = western;
      if (offset != null && el.firstChild) {
        const range = document.createRange();
        range.setStart(el.firstChild, Math.min(offset, western.length));
        range.collapse(true);
        selection.removeAllRanges();
        selection.addRange(range);
      }
    }
    layer.text = el.textContent || '';
    // Direction is re-derived on every keystroke so an empty box that starts in
    // Arabic flips the moment Latin is typed, rather than at some later refresh.
    applyTextLayerStyles(layer);
  });

  el.addEventListener('blur', () => {
    stopEditing();
    layer.name = (layer.text || '').trim().slice(0, 24) || layer.name;
    renderLayersList();
  });

  // Escape leaves the box without committing focus elsewhere first.
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); stopEditing(); }
  });
}
