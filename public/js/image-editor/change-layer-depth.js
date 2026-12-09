import { state } from './state.js';
import { renderLayersList } from './render-layers-list.js';

export function changeLayerDepth(layerId, direction) {
  const index = state.layers.findIndex(l => l.id === layerId);
  if (index === -1) return;
  
  const layer = state.layers[index];
  
  if (direction === 'bringToFront') {
    state.layers.splice(index, 1);
    state.layers.push(layer);
  } else if (direction === 'sendToBack') {
    state.layers.splice(index, 1);
    state.layers.unshift(layer);
  } else if (direction === 'moveUp') {
    if (index === state.layers.length - 1) return;
    state.layers[index] = state.layers[index + 1];
    state.layers[index + 1] = layer;
  } else if (direction === 'moveDown') {
    if (index === 0) return;
    state.layers[index] = state.layers[index - 1];
    state.layers[index - 1] = layer;
  }
  
  // Re-index all layers zIndex
  state.layers.forEach((l, idx) => {
    l.zIndex = idx + 1;
    if (l.el) {
      l.el.style.zIndex = l.zIndex;
    }
  });
  
  renderLayersList();
}
