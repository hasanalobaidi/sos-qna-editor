import { state } from './state.js';
import { updateLayerTransform } from './update-layer-transform.js';

export function updateLayerShadow(layerId, props) {
  const layer = state.layers.find(l => l.id === layerId);
  if (!layer) return;

  if (props.blur !== undefined) layer.shadowBlur = Math.max(0, Math.min(60, props.blur));
  if (props.color !== undefined) layer.shadowColor = props.color;
  if (props.opacity !== undefined) layer.shadowOpacity = Math.max(0, Math.min(100, props.opacity));
  if (props.x !== undefined) layer.shadowX = Math.max(-50, Math.min(50, props.x));
  if (props.y !== undefined) layer.shadowY = Math.max(-50, Math.min(50, props.y));

  updateLayerTransform(layer.id, {});

  if (state.selectedLayerId === layerId) {
    const sliderBlur = document.getElementById('sliderShadowBlur');
    const inputBlur = document.getElementById('inputShadowBlur');
    const valBlur = document.getElementById('valShadowBlur');
    if (sliderBlur && props.blur !== undefined) sliderBlur.value = layer.shadowBlur;
    if (inputBlur && props.blur !== undefined) inputBlur.value = layer.shadowBlur;
    if (valBlur && props.blur !== undefined) valBlur.textContent = `${layer.shadowBlur} px`;

    const inputColor = document.getElementById('inputShadowColor');
    const inputColorHex = document.getElementById('inputShadowColorHex');
    if (inputColor && props.color !== undefined) inputColor.value = layer.shadowColor;
    if (inputColorHex && props.color !== undefined) inputColorHex.value = layer.shadowColor;

    const sliderOpacity = document.getElementById('sliderShadowOpacity');
    const inputOpacity = document.getElementById('inputShadowOpacity');
    const valOpacity = document.getElementById('valShadowOpacity');
    if (sliderOpacity && props.opacity !== undefined) sliderOpacity.value = layer.shadowOpacity;
    if (inputOpacity && props.opacity !== undefined) inputOpacity.value = layer.shadowOpacity;
    if (valOpacity && props.opacity !== undefined) valOpacity.textContent = `${layer.shadowOpacity} %`;

    const sliderX = document.getElementById('sliderShadowX');
    const inputX = document.getElementById('inputShadowX');
    const valX = document.getElementById('valShadowX');
    if (sliderX && props.x !== undefined) sliderX.value = layer.shadowX;
    if (inputX && props.x !== undefined) inputX.value = layer.shadowX;
    if (valX && props.x !== undefined) valX.textContent = `${layer.shadowX} px`;

    const sliderY = document.getElementById('sliderShadowY');
    const inputY = document.getElementById('inputShadowY');
    const valY = document.getElementById('valShadowY');
    if (sliderY && props.y !== undefined) sliderY.value = layer.shadowY;
    if (inputY && props.y !== undefined) inputY.value = layer.shadowY;
    if (valY && props.y !== undefined) valY.textContent = `${layer.shadowY} px`;
  }
}
