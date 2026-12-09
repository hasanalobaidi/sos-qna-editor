import { state } from './state.js';

// Adds or removes a layer from the multi-selection (shift-click).
//
// state.selectedLayerId is kept pointing at the most recently touched layer so the
// property panels, which are single-layer by nature, still have something sensible
// to show while several layers are selected.
export function toggleLayerInSelection(layerId) {
  if (!Array.isArray(state.selectedLayerIds)) state.selectedLayerIds = [];
  const index = state.selectedLayerIds.indexOf(layerId);

  if (index === -1) {
    state.selectedLayerIds.push(layerId);
    state.selectedLayerId = layerId;
  } else {
    state.selectedLayerIds.splice(index, 1);
    state.selectedLayerId = state.selectedLayerIds[state.selectedLayerIds.length - 1] || null;
  }

  for (const layer of state.layers) {
    if (layer.el) {
      layer.el.classList.toggle('is-multi-selected', state.selectedLayerIds.includes(layer.id));
    }
  }
  return state.selectedLayerIds.slice();
}
