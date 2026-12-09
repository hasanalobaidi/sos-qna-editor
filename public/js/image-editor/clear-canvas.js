import { state } from './state.js';
import { selectLayer } from './select-layer.js';
import { renderLayersList } from './render-layers-list.js';

export function clearCanvas() {
  if (state.layers.length === 0) return;
  
  const confirmClear = state.lang === 'ar' 
    ? confirm('هل أنت متأكد من تفريغ مساحة العمل بالكامل؟') 
    : confirm('Are you sure you want to clear the workspace?');
    
  if (!confirmClear) return;
  
  state.layers.forEach(layer => {
    if (layer.el && layer.el.parentNode) {
      layer.el.parentNode.removeChild(layer.el);
    }
  });
  
  state.layers = [];
  selectLayer(null);
  renderLayersList();
}
