import { state } from './state.js';
import { updateLayerFeather } from './update-layer-feather.js';

export function setUniformFeather(layerId, percent) {
  const layer = state.layers.find(l => l.id === layerId);
  if (!layer) return;

  const num = Math.max(0, Math.min(100, parseFloat(percent) || 0));
  updateLayerFeather(layer.id, {
    featherTop: num,
    featherBottom: num,
    featherLeft: num,
    featherRight: num
  });

  if (state.selectedLayerId === layerId) {
    const slider = document.getElementById('sliderUniformFeather');
    const input = document.getElementById('inputUniformFeather');
    const val = document.getElementById('valUniformFeather');
    if (slider) slider.value = num;
    if (input) input.value = num;
    if (val) val.textContent = `${num} %`;
  }
}
