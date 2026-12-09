import { state } from './state.js';
import { updateLayerTransform } from './update-layer-transform.js';

export function updateLayerStroke(layerId, props) {
  const layer = state.layers.find(l => l.id === layerId);
  if (!layer) return;

  if (props.width !== undefined) layer.strokeWidth = Math.max(0, Math.min(40, props.width));
  if (props.color !== undefined) layer.strokeColor = props.color;
  if (props.roundness !== undefined) {
    layer.strokeRoundness = Math.max(0, Math.min(50, props.roundness));
    layer.borderRadius = layer.strokeRoundness; // sync border radius
  }

  updateLayerTransform(layer.id, {});

  if (state.selectedLayerId === layerId) {
    const sliderWidth = document.getElementById('sliderStrokeWidth');
    const inputWidth = document.getElementById('inputStrokeWidth');
    const valWidth = document.getElementById('valStrokeWidth');
    if (sliderWidth && props.width !== undefined) sliderWidth.value = layer.strokeWidth;
    if (inputWidth && props.width !== undefined) inputWidth.value = layer.strokeWidth;
    if (valWidth && props.width !== undefined) valWidth.textContent = `${layer.strokeWidth} px`;

    const inputColor = document.getElementById('inputStrokeColor');
    const inputColorHex = document.getElementById('inputStrokeColorHex');
    if (inputColor && props.color !== undefined) inputColor.value = layer.strokeColor;
    if (inputColorHex && props.color !== undefined) inputColorHex.value = layer.strokeColor;

    const sliderRound = document.getElementById('sliderStrokeRoundness');
    const inputRound = document.getElementById('inputStrokeRoundness');
    const valRound = document.getElementById('valStrokeRoundness');
    if (sliderRound && props.roundness !== undefined) sliderRound.value = layer.strokeRoundness;
    if (inputRound && props.roundness !== undefined) inputRound.value = layer.strokeRoundness;
    if (valRound && props.roundness !== undefined) valRound.textContent = `${layer.strokeRoundness} %`;
  }
}
