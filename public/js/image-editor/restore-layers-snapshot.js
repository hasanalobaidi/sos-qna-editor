import { state } from './state.js';
import { selectLayer } from './select-layer.js';
import { renderLayersList } from './render-layers-list.js';
import { getHistoryStore } from './get-history-store.js';
import { createLayerFromData } from './create-layer-from-data.js';

// Rebuilds the current page from a snapshot.
//
// Layers are recreated through createLayerFromData — the SAME path duplicate and archive
// restore use — so an undone layer is a fully-formed layer, not a hand-built approximation.
// That is the lesson of v2.50, where duplicate's own builder produced typeless, broken
// layers.
//
// The `restoring` flag is held for the whole rebuild: adding layers mutates the canvas,
// and the history tracker watches the canvas, so without it every undo would record
// itself as a new action and you could never step back twice.
//
// state.layers is emptied with splice, NOT reassigned. It is a LIVE REFERENCE to the
// current page's array (see state.js); assigning a fresh [] would silently detach the
// page from the editor and every later edit would land on an orphaned array.
export async function restoreLayersSnapshot(snapshot) {
  if (!Array.isArray(snapshot)) return 0;

  const store = getHistoryStore();
  store.restoring = true;

  try {
    for (const layer of state.layers) {
      if (layer.el && layer.el.parentNode) layer.el.parentNode.removeChild(layer.el);
    }
    state.layers.splice(0, state.layers.length);

    let restored = 0;
    for (const data of snapshot) {
      if (await createLayerFromData(data)) restored++;
    }

    // Selection is not part of the snapshot: the layer ids are new after a rebuild, so a
    // remembered id would point at nothing. Clearing is honest and resets the panels.
    selectLayer(null);
    renderLayersList();
    return restored;
  } finally {
    store.restoring = false;
  }
}
