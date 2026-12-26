import { state } from './state.js';
import { updateLayerTransform } from './update-layer-transform.js';

export function updateLayerBorderRadius(layerId, radius) {
  const layer = state.layers.find(l => l.id === layerId);
  if (!layer) return;

  const num = Math.max(0, Math.min(50, parseFloat(radius) || 0));
  layer.borderRadius = num;

  updateLayerTransform(layer.id, {});

  if (state.selectedLayerId === layerId) {
    const slider = document.getElementById('sliderRadius');
    const input = document.getElementById('inputRadius');
    const val = document.getElementById('valRadius');
    if (slider) slider.value = num;
    if (input) input.value = num;
    if (val) val.textContent = `${num} %`;
  }
}
