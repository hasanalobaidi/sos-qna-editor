import { state } from './state.js';
import { updateLayerTransform } from './update-layer-transform.js';

export function updateLayerFill(layerId, props) {
  const layer = state.layers.find(l => l.id === layerId);
  if (!layer) return;

  if (props.color !== undefined) layer.fillColor = props.color;
  if (props.opacity !== undefined) layer.fillOpacity = Math.max(0, Math.min(100, props.opacity));

  updateLayerTransform(layer.id, {});

  if (state.selectedLayerId === layerId) {
    const inputColor = document.getElementById('inputFillColor');
    const inputColorHex = document.getElementById('inputFillColorHex');
    const sliderOpacity = document.getElementById('sliderFillOpacity');
    const inputOpacity = document.getElementById('inputFillOpacity');
    const valOpacity = document.getElementById('valFillOpacity');

    if (inputColor && props.color !== undefined) inputColor.value = layer.fillColor;
    if (inputColorHex && props.color !== undefined) inputColorHex.value = layer.fillColor;
    if (sliderOpacity && props.opacity !== undefined) sliderOpacity.value = layer.fillOpacity;
    if (inputOpacity && props.opacity !== undefined) inputOpacity.value = layer.fillOpacity;
    if (valOpacity && props.opacity !== undefined) valOpacity.textContent = `${layer.fillOpacity} %`;
  }
}
