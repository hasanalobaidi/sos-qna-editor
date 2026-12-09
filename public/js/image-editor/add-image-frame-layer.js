import { state } from './state.js';
import { selectLayer } from './select-layer.js';
import { renderLayersList } from './render-layers-list.js';
import { setupLayerDragging } from './setup-layer-dragging.js';
import { applyFrameLayerStyles } from './apply-frame-layer-styles.js';

// Adds an EMPTY image frame — the second way to put a picture on the canvas.
//
// Upload-direct still works exactly as before and creates a plain image layer. A frame is
// different: it owns the shape and size, and the picture lives inside it and can be
// replaced without disturbing anything the editor has already arranged. That is the point
// of a frame — the layout is decided once, the content can change afterwards.
//
// An empty frame is a real, selectable layer with its own properties, not a placeholder.
// It shows a prompt and imports an image when clicked.
export function addImageFrameLayer(shape = 'rect') {
  // A circular frame starts SQUARE. Anything else is an oval on screen and a stadium in the
  // export, and the editor would have to fix the height by hand before it looked like the tool
  // they pressed. Rect keeps the 4:3 it has always had.
  const round = shape === 'circle';
  const width = round ? 300 : 320;
  const height = round ? 300 : 240;
  const x = Math.round((800 - width) / 2);
  const y = Math.round((600 - height) / 2);

  const container = document.getElementById('canvasContainer');
  const layerEl = document.createElement('div');
  const layerId = Date.now() + Math.random().toString(36).substr(2, 5);

  layerEl.className = 'layer-element layer-frame-element';
  layerEl.id = `layer-el-${layerId}`;
  layerEl.style.width = `${width}px`;
  layerEl.style.height = `${height}px`;
  layerEl.style.left = `${x}px`;
  layerEl.style.top = `${y}px`;
  layerEl.style.zIndex = state.layers.length + 1;
  container.appendChild(layerEl);

  const layer = {
    id: layerId,
    type: 'frame',
    name: round ? 'إطار دائري (Circle frame)' : 'إطار صورة (Image frame)',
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
    // the frame itself
    frameRadius: 0,
    frameShape: round ? 'circle' : 'rect',
    borderWidth: 0,
    borderColor: '#8a1538',
    bgColor: '#2f2f2f',
    shadowBlur: 0,
    shadowColor: '#000000',
    shadowOpacity: 50,
    shadowX: 0,
    shadowY: 4,
    // gradient overlay - fades the frame into a COLOUR, unlike feather which fades to
    // transparent. Off by default (strength 0) so an added frame looks like its picture.
    gradStrength: 0,
    gradColor: '#000000',
    gradAngle: 180,
    gradStart: 40,
    // the picture inside it
    src: '',
    naturalWidth: 0,
    naturalHeight: 0,
    fitMode: 'cover',
    imgZoom: 100,
    imgOffsetX: 0,
    imgOffsetY: 0,
    zIndex: state.layers.length + 1,
    el: layerEl
  };

  state.layers.push(layer);
  applyFrameLayerStyles(layer);
  setupLayerDragging(layer);
  selectLayer(layerId);
  renderLayersList();
  return layer;
}
