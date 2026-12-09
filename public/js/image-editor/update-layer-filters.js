import { state } from './state.js';
import { updateLayerTransform } from './update-layer-transform.js';

export function updateLayerFilters(layerId, props) {
  const layer = state.layers.find(l => l.id === layerId);
  if (!layer) return;

  if (props.invert !== undefined) layer.invert = Math.max(0, Math.min(100, props.invert));
  if (props.brightness !== undefined) layer.brightness = Math.max(0, Math.min(200, props.brightness));
  if (props.contrast !== undefined) layer.contrast = Math.max(0, Math.min(200, props.contrast));
  if (props.grayscale !== undefined) layer.grayscale = Math.max(0, Math.min(100, props.grayscale));

  updateLayerTransform(layer.id, {});

  if (state.selectedLayerId === layerId) {
    const sliderInvert = document.getElementById('sliderInvert');
    const inputInvert = document.getElementById('inputInvert');
    const valInvert = document.getElementById('valInvert');
    if (sliderInvert && props.invert !== undefined) sliderInvert.value = layer.invert;
    if (inputInvert && props.invert !== undefined) inputInvert.value = layer.invert;
    if (valInvert && props.invert !== undefined) valInvert.textContent = `${layer.invert} %`;

    const sliderBrightness = document.getElementById('sliderBrightness');
    const inputBrightness = document.getElementById('inputBrightness');
    const valBrightness = document.getElementById('valBrightness');
    if (sliderBrightness && props.brightness !== undefined) sliderBrightness.value = layer.brightness;
    if (inputBrightness && props.brightness !== undefined) inputBrightness.value = layer.brightness;
    if (valBrightness && props.brightness !== undefined) valBrightness.textContent = `${layer.brightness} %`;

    const sliderContrast = document.getElementById('sliderContrast');
    const inputContrast = document.getElementById('inputContrast');
    const valContrast = document.getElementById('valContrast');
    if (sliderContrast && props.contrast !== undefined) sliderContrast.value = layer.contrast;
    if (inputContrast && props.contrast !== undefined) inputContrast.value = layer.contrast;
    if (valContrast && props.contrast !== undefined) valContrast.textContent = `${layer.contrast} %`;

    const sliderGrayscale = document.getElementById('sliderGrayscale');
    const inputGrayscale = document.getElementById('inputGrayscale');
    const valGrayscale = document.getElementById('valGrayscale');
    if (sliderGrayscale && props.grayscale !== undefined) sliderGrayscale.value = layer.grayscale;
    if (inputGrayscale && props.grayscale !== undefined) inputGrayscale.value = layer.grayscale;
    if (valGrayscale && props.grayscale !== undefined) valGrayscale.textContent = `${layer.grayscale} %`;
  }
}
