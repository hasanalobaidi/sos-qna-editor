import { state } from './state.js';
import { applyLayerMaskStyles } from './apply-layer-mask-styles.js';

export function setFeatherLength(layerId, lengthVal) {
  const layer = state.layers.find(l => l.id === layerId);
  if (!layer) return;

  const val = Math.max(1, Math.min(100, Math.round(lengthVal)));
  layer.featherLength = val;

  applyLayerMaskStyles(layer);

  if (state.selectedLayerId === layerId) {
    const slider = document.getElementById('sliderFeatherLength');
    const input = document.getElementById('inputFeatherLength');
    const label = document.getElementById('valFeatherLength');

    if (slider) slider.value = val;
    if (input) input.value = val;
    if (label) label.textContent = `${val} %`;
  }
}
