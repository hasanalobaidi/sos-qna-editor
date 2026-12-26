import { state } from './state.js';
import { selectLayer } from './select-layer.js';
import { renderLayersList } from './render-layers-list.js';
import { setupLayerDragging } from './setup-layer-dragging.js';
import { applyLineLayerStyles } from './apply-line-layer-styles.js';

// Adds a straight line as an ordinary box-shaped layer.
//
// The line is drawn from the LEFT-MIDDLE to the RIGHT-MIDDLE of the layer's own box, and
// any angle comes from the layer's existing `rotate`. That is deliberate: storing two
// endpoints would need its own dragging, its own resize handles and its own selection
// maths, none of which the editor has. As a box it inherits dragging, resizing, rotation,
// z-order, lock, duplicate, delete, alignment, undo and the archive with no new code —
// the same reasoning that puts icons on the image path rather than giving them a type.
//
// Width is therefore the line's LENGTH and height is just the hit area; thickness is its
// own property so a thin line stays easy to grab.
export function addLineLayer(color = '#8a1538', thickness = 4) {
  const width = 300;
  const height = 40;
  const x = Math.round((800 - width) / 2);
  const y = Math.round((600 - height) / 2);

  const container = document.getElementById('canvasContainer');
  const layerEl = document.createElement('div');
  const layerId = Date.now() + Math.random().toString(36).substr(2, 5);

  layerEl.className = 'layer-element layer-line-element';
  layerEl.id = `layer-el-${layerId}`;
  layerEl.style.width = `${width}px`;
  layerEl.style.height = `${height}px`;
  layerEl.style.left = `${x}px`;
  layerEl.style.top = `${y}px`;
  layerEl.style.zIndex = state.layers.length + 1;
  container.appendChild(layerEl);

  const layer = {
    id: layerId,
    type: 'line',
    name: 'خط (Line)',
    x, y, width, height,
    rotate: 0,
    opacity: 100,
    // The shared Transform maths divides by fitScale and scale (they are image-layer
    // fields set by addImage). Without them updateLayerSize produced NaN, the element
    // got width:NaNpx and the layer DISAPPEARED on any resize.
    fitScale: 1,
    scale: 100,
    originalWidth: width,
    originalHeight: height,
    lineColor: color,
    lineThickness: thickness,
    // 'butt' ends exactly at the layer edge; 'round' and 'square' extend past it by half
    // the thickness, which is what makes a rounded end look right rather than clipped.
    lineCap: 'round',
    lineDash: 0,
    lineGap: 0,
    zIndex: state.layers.length + 1,
    el: layerEl
  };

  state.layers.push(layer);
  applyLineLayerStyles(layer);
  setupLayerDragging(layer);
  selectLayer(layerId);
  renderLayersList();
  return layer;
}
