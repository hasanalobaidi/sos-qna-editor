import { state } from './state.js';
import { getLayerCornerRadii } from './get-layer-corner-radii.js';
import { applyFrameLayerStyles } from './apply-frame-layer-styles.js';
import { applyLineLayerStyles } from './apply-line-layer-styles.js';

export function updateLayerTransform(layerId, props) {
  const layer = state.layers.find(l => l.id === layerId);
  if (!layer) return;
  
  // Merge coordinates/settings
  if (props.x !== undefined) layer.x = props.x;
  if (props.y !== undefined) layer.y = props.y;
  if (props.scale !== undefined) layer.scale = props.scale;
  if (props.rotate !== undefined) layer.rotate = props.rotate;
  if (props.opacity !== undefined) layer.opacity = props.opacity;
  
  // Calculate rendering size relative to scale
  const scaleMultiplier = layer.scale / 100;
  layer.width = Math.round(layer.originalWidth * layer.fitScale * scaleMultiplier);
  layer.height = Math.round(layer.originalHeight * layer.fitScale * scaleMultiplier);
  
  // Apply changes to DOM styles
  const el = layer.el;
  if (el) {
    el.style.left = `${layer.x}px`;
    el.style.top = `${layer.y}px`;
    el.style.width = `${layer.width}px`;
    el.style.height = `${layer.height}px`;

    const scaleX = layer.flipX ? -1 : 1;
    const scaleY = layer.flipY ? -1 : 1;
    el.style.transform = `rotate(${layer.rotate}deg) scale(${scaleX}, ${scaleY})`;
    el.style.opacity = layer.opacity / 100;

    // PIXELS, not a percentage: a percentage border-radius is elliptical on a
    // non-square box, so a rectangle got oval corners that also failed to match the
    // circular ones the exporter drew. Shared with the exporter so both agree.
    // Four radii, in CSS order, from the one descriptor the exporter also uses.
    const radii = getLayerCornerRadii(layer, layer.width, layer.height);
    const radPx = radii.map(r => `${r}px`).join(' ');
    el.style.borderRadius = radPx;

    const innerShape = el.querySelector('.shape-inner');
    if (innerShape) {
      innerShape.style.borderRadius = radPx;
      innerShape.style.backgroundColor = layer.fillColor || '#8a1538';
      innerShape.style.opacity = (layer.fillOpacity !== undefined ? layer.fillOpacity : 100) / 100;
    }

    const sWidth = layer.strokeWidth || 0;
    const sColor = layer.strokeColor || '#8a1538';
    if (sWidth > 0) {
      el.style.boxShadow = `0 0 0 ${sWidth}px ${sColor}`;
    } else {
      el.style.boxShadow = 'none';
    }

    // Filters & Drop Shadow
    const filters = [];
    if ((layer.shadowBlur || 0) > 0) {
      const sX = layer.shadowX || 0;
      const sY = layer.shadowY || 4;
      const sB = layer.shadowBlur || 0;
      const sC = layer.shadowColor || '#000000';
      const sOp = (layer.shadowOpacity !== undefined ? layer.shadowOpacity : 50) / 100;
      // Convert hex to rgba if needed
      filters.push(`drop-shadow(${sX}px ${sY}px ${sB}px ${sC})`);
    }
    if ((layer.invert || 0) > 0) {
      filters.push(`invert(${layer.invert}%)`);
    }
    if (layer.brightness !== undefined && layer.brightness !== 100) {
      filters.push(`brightness(${layer.brightness}%)`);
    }
    if (layer.contrast !== undefined && layer.contrast !== 100) {
      filters.push(`contrast(${layer.contrast}%)`);
    }
    if ((layer.grayscale || 0) > 0) {
      filters.push(`grayscale(${layer.grayscale}%)`);
    }

    el.style.filter = filters.length > 0 ? filters.join(' ') : 'none';
  }
  
  // Sync input controls in right sidebar if the active selection changed
  if (state.selectedLayerId === layerId) {
    const sliderX = document.getElementById('sliderX');
    const inputX = document.getElementById('inputX');
    const valX = document.getElementById('valX');
    if (sliderX && props.x !== undefined) sliderX.value = layer.x;
    if (inputX && props.x !== undefined) inputX.value = layer.x;
    if (valX && props.x !== undefined) valX.textContent = `${layer.x} px`;
    
    const sliderY = document.getElementById('sliderY');
    const inputY = document.getElementById('inputY');
    const valY = document.getElementById('valY');
    if (sliderY && props.y !== undefined) sliderY.value = layer.y;
    if (inputY && props.y !== undefined) inputY.value = layer.y;
    if (valY && props.y !== undefined) valY.textContent = `${layer.y} px`;
    
    const sliderScale = document.getElementById('sliderScale');
    const inputScale = document.getElementById('inputScale');
    const valScale = document.getElementById('valScale');
    if (sliderScale && props.scale !== undefined) sliderScale.value = layer.scale;
    if (inputScale && props.scale !== undefined) inputScale.value = layer.scale;
    if (valScale && props.scale !== undefined) valScale.textContent = `${layer.scale} %`;
    
    const sliderRotate = document.getElementById('sliderRotate');
    const inputRotate = document.getElementById('inputRotate');
    const valRotate = document.getElementById('valRotate');
    if (sliderRotate && props.rotate !== undefined) sliderRotate.value = layer.rotate;
    if (inputRotate && props.rotate !== undefined) inputRotate.value = layer.rotate;
    if (valRotate && props.rotate !== undefined) valRotate.textContent = `${layer.rotate}°`;
    
    const sliderOpacity = document.getElementById('sliderOpacity');
    const inputOpacity = document.getElementById('inputOpacity');
    const valOpacity = document.getElementById('valOpacity');
    if (sliderOpacity && props.opacity !== undefined) sliderOpacity.value = layer.opacity;
    if (inputOpacity && props.opacity !== undefined) inputOpacity.value = layer.opacity;
    if (valOpacity && props.opacity !== undefined) valOpacity.textContent = `${layer.opacity} %`;
  }

  // A frame paints its picture at a size derived from the frame box, and a line draws an
  // SVG sized to its box, so both must be re-rendered after the box changes - otherwise a
  // resized frame keeps the old crop and a resized line keeps the old length.
  if (layer && layer.type === 'frame') applyFrameLayerStyles(layer);
  if (layer && layer.type === 'line') applyLineLayerStyles(layer);
}
