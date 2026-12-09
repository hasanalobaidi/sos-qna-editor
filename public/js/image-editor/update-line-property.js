import { state } from './state.js';
import { applyLineLayerStyles } from './apply-line-layer-styles.js';

// One setter for every line property, exactly as update-text-property.js is for text.
//
// The clamps live HERE rather than in each control, so no caller can store a value the
// renderer cannot honour — a zero-width line is invisible and reads as a broken tool, and
// a negative dash throws in canvas.
export function updateLineProperty(layerId, key, value) {
  const layer = state.layers.find(l => l.id === layerId);
  if (!layer || layer.type !== 'line') return null;

  let next = value;
  if (key === 'lineThickness') next = Math.max(0.5, Math.min(200, Number(value) || 0.5));
  if (key === 'lineDash' || key === 'lineGap') next = Math.max(0, Math.min(200, Number(value) || 0));
  if (key === 'lineCap' && !['butt', 'round', 'square'].includes(String(value))) next = 'round';

  layer[key] = next;
  applyLineLayerStyles(layer);
  return next;
}
