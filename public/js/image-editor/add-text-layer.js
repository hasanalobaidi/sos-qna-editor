import { state } from './state.js';
import { selectLayer } from './select-layer.js';
import { renderLayersList } from './render-layers-list.js';
import { setupLayerDragging } from './setup-layer-dragging.js';
import { updateLayerTransform } from './update-layer-transform.js';

// Adds an editable text box to the canvas.
//
// The element is a plain contenteditable inside the same .layer-element wrapper the
// images and shapes use, so dragging, selection, z-order, lock and delete all work
// through the existing layer machinery rather than a parallel implementation.
//
// The layer carries its full character/paragraph model from the start even though
// Phase 1 only exposes a few of the values: the export renderer and the Character
// and Paragraph panels both read these fields, and adding them later would mean
// migrating layers that already exist in a user's session.
export function addTextLayer(initialText = '') {
  const width = 420;
  const height = 90;
  const x = Math.round(((state.workspaceWidth || 800) - width) / 2);
  const y = Math.round(((state.workspaceHeight || 600) - height) / 2);

  const container = document.getElementById('canvasContainer');
  const layerId = Date.now() + Math.random().toString(36).substr(2, 5);

  const layerEl = document.createElement('div');
  layerEl.className = 'layer-element layer-text-element';
  layerEl.id = `layer-el-${layerId}`;
  layerEl.style.width = `${width}px`;
  layerEl.style.height = `${height}px`;
  layerEl.style.left = `${x}px`;
  layerEl.style.top = `${y}px`;
  layerEl.style.zIndex = state.layers.length + 1;

  const inner = document.createElement('div');
  inner.className = 'text-inner';
  inner.contentEditable = 'true';
  inner.spellcheck = false;
  inner.dataset.placeholder = state.lang === 'en' ? 'Type your text…' : 'اكتب النص هنا…';
  inner.textContent = initialText;
  layerEl.appendChild(inner);
  container.appendChild(layerEl);

  const newLayer = {
    id: layerId,
    type: 'text',
    name: state.lang === 'en' ? 'Text (نص)' : 'نص (Text)',
    src: '',
    text: initialText,
    el: layerEl,
    textEl: inner,

    // ---- Character ----
    fontFamily: 'DINNextArabic-Bold',
    fontSize: 40,
    color: '#111111',
    letterSpacing: 0,
    lineHeight: 1.4,
    textTransform: 'none',
    underline: false,

    // ---- Paragraph ----
    direction: 'auto',
    align: 'start',
    justifyMethod: 'auto',
    spaceBefore: 0,
    spaceAfter: 0,
    firstLineIndent: 0,
    boxWidth: width,
    autoHeight: true,

    // ---- shared layer model (drives the existing tools) ----
    originalWidth: width,
    originalHeight: height,
    x, y, width, height,
    scale: 100,
    fitScale: 1.0,
    rotate: 0,
    opacity: 100,
    flipX: false,
    flipY: false,
    shadowBlur: 0,
    shadowColor: '#000000',
    shadowOpacity: 50,
    shadowX: 0,
    shadowY: 4,
    zIndex: state.layers.length + 1
  };

  state.layers.push(newLayer);
  setupLayerDragging(newLayer);
  updateLayerTransform(layerId, {});
  selectLayer(layerId);
  renderLayersList();

  return newLayer;
}
