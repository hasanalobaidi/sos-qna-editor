import { state } from './state.js';
import { selectLayer } from './select-layer.js';
import { renderLayersList } from './render-layers-list.js';
import { setupLayerDragging } from './setup-layer-dragging.js';
import { updateLayerTransform } from './update-layer-transform.js';
import { applyLayerMaskStyles } from './apply-layer-mask-styles.js';

export function addShapeLayer(shapeType = 'square', defaultFill = '#8a1538', defaultStroke = '#f0d7a8') {
  let width = 180;
  let height = 180;
  let borderRadius = 0;
  let name = 'مربع (Square)';

  if (shapeType === 'rectangle') {
    width = 260;
    height = 140;
    borderRadius = 0;
    name = 'مستطيل (Rectangle)';
  } else if (shapeType === 'circle') {
    width = 180;
    height = 180;
    borderRadius = 50;
    name = 'دائرة (Circle)';
  }

  const x = Math.round((800 - width) / 2);
  const y = Math.round((600 - height) / 2);

  const container = document.getElementById('canvasContainer');
  const layerEl = document.createElement('div');
  const layerId = Date.now() + Math.random().toString(36).substr(2, 5);

  layerEl.className = 'layer-element layer-shape-element';
  layerEl.id = `layer-el-${layerId}`;
  layerEl.style.width = `${width}px`;
  layerEl.style.height = `${height}px`;
  layerEl.style.left = `${x}px`;
  layerEl.style.top = `${y}px`;
  layerEl.style.zIndex = state.layers.length + 1;
  layerEl.style.borderRadius = `${borderRadius}%`;

  const innerShape = document.createElement('div');
  innerShape.className = 'shape-inner';
  innerShape.style.width = '100%';
  innerShape.style.height = '100%';
  innerShape.style.borderRadius = 'inherit';
  innerShape.style.backgroundColor = defaultFill;
  innerShape.style.boxSizing = 'border-box';
  layerEl.appendChild(innerShape);
  container.appendChild(layerEl);

  const newLayer = {
    id: layerId,
    type: 'shape',
    shapeType: shapeType,
    name: name,
    src: '',
    originalWidth: width,
    originalHeight: height,
    x: x,
    y: y,
    width: width,
    height: height,
    scale: 100,
    fitScale: 1.0,
    rotate: 0,
    opacity: 100,
    fillColor: defaultFill,
    fillOpacity: 100,
    strokeWidth: 3,
    strokeColor: defaultStroke,
    strokeRoundness: borderRadius,
    borderRadius: borderRadius,
    flipX: false,
    flipY: false,
    cropTop: 0,
    cropBottom: 0,
    cropLeft: 0,
    cropRight: 0,
    featherTop: 0,
    featherBottom: 0,
    featherLeft: 0,
    featherRight: 0,
    featherRadial: 0,
    shadowBlur: 0,
    shadowColor: '#000000',
    shadowOpacity: 50,
    shadowX: 0,
    shadowY: 4,
    invert: 0,
    brightness: 100,
    contrast: 100,
    grayscale: 0,
    zIndex: state.layers.length + 1,
    el: layerEl
  };

  state.layers.push(newLayer);
  setupLayerDragging(newLayer);
  updateLayerTransform(layerId, {});
  applyLayerMaskStyles(newLayer);

  selectLayer(layerId);
  renderLayersList();

  return newLayer;
}
