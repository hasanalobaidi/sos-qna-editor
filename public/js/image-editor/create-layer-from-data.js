import { addTextLayer } from './add-text-layer.js';
import { addShapeLayer } from './add-shape-layer.js';
import { addLineLayer } from './add-line-layer.js';
import { addImageFrameLayer } from './add-image-frame-layer.js';
import { applyFrameLayerStyles } from './apply-frame-layer-styles.js';
import { addImage } from './add-image.js';
import { applyTextLayerStyles } from './apply-text-layer-styles.js';
import { bindTextLayerEditing } from './bind-text-layer-editing.js';
import { applyLayerMaskStyles } from './apply-layer-mask-styles.js';
import { updateLayerTransform } from './update-layer-transform.js';

// Builds a live layer from a plain data object, through the SAME add* functions the
// editor uses when you click the buttons.
//
// Shared by "duplicate" and by restoring an archived design, because both need
// exactly this and hand-building the DOM in either place produces a layer the rest
// of the editor does not fully recognise. duplicate-layer.js used to do that: it
// always created an <img>, never copied `type`, and copied only image properties —
// so duplicating a shape or a text box produced an empty, typeless image layer.
//
// `id` and the DOM references are deliberately NOT copied: the new layer owns its
// own. Everything else is carried over verbatim.
const SKIP_KEYS = new Set(['id', 'type', 'el', 'textEl']);

export async function createLayerFromData(data, overrides = {}) {
  if (!data) return null;

  let layer = null;
  if (data.type === 'text') {
    layer = addTextLayer(data.text || '');
  } else if (data.type === 'shape') {
    layer = addShapeLayer(data.shapeType || 'square', data.fillColor, data.strokeColor);
  } else if (data.type === 'line') {
    layer = addLineLayer(data.lineColor, data.lineThickness);
  } else if (data.type === 'frame') {
    // The picture rides along on `src` with its natural size, so a rebuilt frame keeps
    // its content as well as its shape.
    layer = addImageFrameLayer();
  } else if (data.src) {
    // addImage() takes a File and owns image-layer construction, so the stored or
    // copied data URL is turned back into one rather than rebuilding that path.
    const blob = await fetch(data.src).then(r => r.blob());
    layer = await addImage(new File([blob], data.name || 'layer.png', { type: blob.type || 'image/png' }));
  }
  if (!layer) return null;

  for (const [key, value] of Object.entries(data)) {
    if (SKIP_KEYS.has(key) || typeof value === 'function') continue;
    layer[key] = value;
  }
  Object.assign(layer, overrides);

  // A frame paints from its own fields, so it must be re-rendered AFTER they are copied
  // - otherwise a duplicated or undone frame comes back empty.
  if (layer.type === 'frame') applyFrameLayerStyles(layer);

  if (layer.type === 'text') {
    if (layer.textEl) layer.textEl.textContent = layer.text || '';
    layer.el.style.width = `${layer.boxWidth || layer.width}px`;
    applyTextLayerStyles(layer);
    bindTextLayerEditing(layer);
  } else {
    applyLayerMaskStyles(layer);
  }
  updateLayerTransform(layer.id, {});
  return layer;
}
