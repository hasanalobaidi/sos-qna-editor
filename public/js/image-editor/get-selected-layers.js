import { state } from './state.js';

// Every layer currently selected.
//
// Selection is kept as a LIST even when only one layer is chosen, so alignment,
// nudging and deletion all take the same path whether one or several are selected.
// state.selectedLayerId stays in step for the ~15 modules that read it and know
// nothing about multi-select — it always points at the last layer chosen.
export function getSelectedLayers() {
  const ids = state.selectedLayerIds && state.selectedLayerIds.length
    ? state.selectedLayerIds
    : (state.selectedLayerId ? [state.selectedLayerId] : []);
  return ids.map(id => state.layers.find(l => l.id === id)).filter(Boolean);
}
