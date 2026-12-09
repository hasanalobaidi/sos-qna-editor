import { state } from './state.js';
import { renderLayersToCanvas } from './render-layers-to-canvas.js';

// Flattens the current page into the `background.png` a generated template is made of.
//
// Everything that must still be able to MOVE is left out, and everything else is burned in.
//
// That is a wider rule than "everything editable". Text fields, image slots and the date are
// left out because their content changes per post. FIXED ELEMENTS — the QNA mark, the footer —
// are left out because their POSITION changes per language: an Arabic layout puts the mark in
// one corner and an English one puts it in the other. Flatten it and the only way to move it
// is a second piece of artwork per language, which is precisely the trap the six older
// built-in templates are in.
//
// The background is therefore what is true of every post on this template, in every language.
//
// It composites through renderLayersToCanvas(), the ONE place layers become a flat image.
// Writing a second compositor here is the single most expensive mistake this feature could
// make: every export bug this project has had (v2.40, v2.72.3, v2.74.1, v2.76.1) came from
// two copies of the same drawing maths drifting apart. A background drawn by a private copy
// would agree with the design today and disagree the week a new layer type is added.
//
// The marked layers are hidden by temporarily emptying them OUT OF state.layers rather than
// by any DOM change, because the compositor reads state.layers and never reads the DOM. The
// workspace therefore looks untouched while this runs. state.layers is a LIVE REFERENCE to
// the current page's array, so it is spliced in place and spliced back — never reassigned,
// which would detach the page (the v2.51 rule).
//
// Restoration is in a `finally`: this borrows the admin's real design for the duration of an
// async render, and a throw between the two splices would leave marked layers deleted from a
// design they spent an hour on.
//
// The PNG comes out at state.exportWidth x state.exportHeight, so the CALLER must already
// have the canvas at the template's size (1080x1350). Meta coordinates are copied verbatim
// from the same layers; a background at a different size would move every field by the ratio.
export async function buildTemplateBackground() {
  const original = state.layers.slice();
  const KEPT_AS_LAYERS = ['text-field', 'image-slot', 'date-field', 'fixed-element'];
  const flattened = original.filter(layer => !KEPT_AS_LAYERS.includes(layer.templateRole));

  try {
    state.layers.splice(0, state.layers.length, ...flattened);
    const canvas = await renderLayersToCanvas();
    return await new Promise((resolve, reject) => {
      canvas.toBlob(
        blob => (blob ? resolve(blob) : reject(new Error('Background PNG could not be encoded.'))),
        'image/png'
      );
    });
  } finally {
    state.layers.splice(0, state.layers.length, ...original);
  }
}
