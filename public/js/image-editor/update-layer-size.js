import { state } from './state.js';
import { updateLayerTransform } from './update-layer-transform.js';

export function updateLayerSize(layerId, props) {
  const layer = state.layers.find(l => l.id === layerId);
  if (!layer) return;

  if (props.width !== undefined) {
    const w = Math.max(10, Math.min(3000, Math.round(props.width)));
    layer.originalWidth = Math.round(w / (layer.fitScale * (layer.scale / 100 || 1)));
  }

  if (props.height !== undefined) {
    const h = Math.max(10, Math.min(3000, Math.round(props.height)));
    layer.originalHeight = Math.round(h / (layer.fitScale * (layer.scale / 100 || 1)));
  }

  // A text layer's width IS its paragraph box width; letting the Transform panel
  // change one without the other would leave the Paragraph panel showing a stale
  // number and wrapping computed against the wrong width.
  if (layer.type === 'text' && props.width !== undefined) {
    layer.boxWidth = Math.max(40, Math.min(3000, Math.round(props.width)));
    const badge = document.getElementById('valTextBoxWidth');
    const slider = document.getElementById('textBoxWidth');
    if (badge) badge.textContent = layer.boxWidth;
    if (slider) slider.value = layer.boxWidth;
  }

  updateLayerTransform(layer.id, {});

  if (state.selectedLayerId === layerId) {
    const sliderW = document.getElementById('sliderWidth');
    const inputW = document.getElementById('inputWidth');
    const valW = document.getElementById('valWidth');

    const sliderH = document.getElementById('sliderHeight');
    const inputH = document.getElementById('inputHeight');
    const valH = document.getElementById('valHeight');

    if (sliderW) sliderW.value = layer.width;
    if (inputW) inputW.value = layer.width;
    if (valW) valW.textContent = `${layer.width} px`;

    if (sliderH) sliderH.value = layer.height;
    if (inputH) inputH.value = layer.height;
    if (valH) valH.textContent = `${layer.height} px`;
  }
}
