import { buildKashidaJustifiedLines } from './build-kashida-justified-lines.js';
import { detectTextDirection } from './detect-text-direction.js';

// Shows the kashida-justified form in the preview, while the MODEL keeps the plain text.
//
// The layer's own text is never touched. Kashida are presentation - inserted to fill a line at
// one particular width - and writing them into layer.text would bake them into the archive, into
// the export, and into the box the next editor tries to retype. Change the font or the box width
// and the saved tatweel would be in the wrong places for ever.
//
// IT REFUSES TO RUN WHILE THE BOX IS BEING EDITED. Replacing textContent destroys the caret, so
// a redraw mid-sentence would throw the typist back to the start of the box on every keystroke.
// The edit guard swaps the plain text back in before typing begins.
export function applyKashidaTextPreview(layer) {
  if (!layer || layer.type !== 'text' || !layer.textEl) return;
  const el = layer.textEl;

  if (layer.isEditing) return;

  const dir = layer.direction === 'auto' ? detectTextDirection(layer.text) : layer.direction;
  const wanted = layer.align === 'justify' && dir === 'rtl';

  if (!wanted) {
    // Put the plain text back if this box was showing a justified form a moment ago.
    if (el.dataset.kashidaPreview === '1') {
      el.textContent = layer.text || '';
      el.style.textAlign = layer.align;
      delete el.dataset.kashidaPreview;
    }
    return;
  }

  const lines = buildKashidaJustifiedLines(layer, layer.text);
  if (!lines) return;

  // Joined with real newlines and shown in a pre-wrap box, so the browser draws exactly these
  // lines. Letting it re-wrap would undo the measurement the kashidas were fitted to.
  const justified = lines.join('\n');
  if (el.textContent !== justified) el.textContent = justified;

  // CSS JUSTIFY IS TURNED OFF once the kashidas are in. The line is already filled to the box by
  // the tatweel; leaving text-align: justify on would have the browser stretch the word gaps as
  // well, and the result is worse than either method alone - wide gaps AND extended letters.
  //
  // 'start' also gives the last line the alignment it should have: the right, in Arabic. That is
  // what "justify, last line right" means, and it now costs nothing extra.
  el.style.textAlign = 'start';
  el.dataset.kashidaPreview = '1';
}
