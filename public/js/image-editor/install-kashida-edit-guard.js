import { applyKashidaTextPreview } from './apply-kashida-text-preview.js';
import { state } from './state.js';

// Swaps the plain text back in before the editor types, and the justified form back after.
//
// The preview shows a kashida-filled version of the text; the model holds the plain one. If the
// editor started typing into the justified form they would be editing tatweel they never wrote -
// deleting a character would remove a stretch mark rather than a letter, and the model would take
// whatever was left as the real text.
//
// So focus restores the plain text, and losing focus rebuilds the justified form.
//
// Delegated from the document because text boxes are created, duplicated and restored from the
// archive in several places; binding at creation would have to be remembered at every one.
export function installKashidaEditGuard() {
  // '.layer-element' is the wrapper's real class - '.layer' matches nothing, which is how the
  // first version of this silently did nothing at all while every other test still passed.
  const findLayer = (el) => {
    const wrapper = el && el.closest && el.closest('.layer-element');
    if (!wrapper) return null;
    return state.layers.find(layer => layer.el === wrapper) || null;
  };

  document.addEventListener('focusin', (event) => {
    const box = event.target && event.target.closest && event.target.closest('.text-inner');
    if (!box || box.dataset.kashidaPreview !== '1') return;
    const layer = findLayer(box);
    if (!layer) return;
    // Back to what the editor actually wrote, before a single key is pressed.
    box.textContent = layer.text || '';
    box.style.textAlign = layer.align;
    delete box.dataset.kashidaPreview;
  });

  document.addEventListener('focusout', (event) => {
    const box = event.target && event.target.closest && event.target.closest('.text-inner');
    if (!box) return;
    const layer = findLayer(box);
    if (!layer) return;
    // isEditing is cleared by the editing binding on blur, but the order of the two listeners is
    // not guaranteed - so it is cleared here too rather than relying on which ran first.
    layer.isEditing = false;
    applyKashidaTextPreview(layer);
  });
}
