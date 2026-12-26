import { state } from './state.js';
import { selectLayer } from './select-layer.js';
import { renderLayersList } from './render-layers-list.js';

export function removeLayer(layerId) {
  const index = state.layers.findIndex(l => l.id === layerId);
  if (index === -1) return;
  
  const layer = state.layers[index];
  if (layer.el && layer.el.parentNode) {
    layer.el.parentNode.removeChild(layer.el);
  }
  
  state.layers.splice(index, 1);
  
  if (state.selectedLayerId === layerId) {
    selectLayer(null);
  }
  
  renderLayersList();
}
