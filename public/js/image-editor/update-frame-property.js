import { state } from './state.js';
import { applyFrameLayerStyles } from './apply-frame-layer-styles.js';

// One setter for every frame property. Clamps live here so no control can store a value
// the renderer cannot honour — a zero zoom would make the picture vanish and read as a
// broken tool, and a negative border throws in canvas.
export function updateFrameProperty(layerId, key, value) {
  const layer = state.layers.find(l => l.id === layerId);
  if (!layer || layer.type !== 'frame') return null;

  let next = value;
  if (key === 'imgZoom') next = Math.max(10, Math.min(400, Number(value) || 100));
  if (key === 'frameRadius') next = Math.max(0, Math.min(400, Number(value) || 0));
  if (key === 'borderWidth') next = Math.max(0, Math.min(60, Number(value) || 0));
  if (key === 'shadowBlur') next = Math.max(0, Math.min(100, Number(value) || 0));
  if (key === 'shadowOpacity') next = Math.max(0, Math.min(100, Number(value) || 0));
  if (key === 'imgOffsetX' || key === 'imgOffsetY') next = Math.round(Number(value) || 0);
  if (key === 'fitMode' && !['cover', 'contain', 'stretch'].includes(String(value))) next = 'cover';
  if (key === 'gradStrength') next = Math.max(0, Math.min(100, Number(value) || 0));
  if (key === 'gradStart') next = Math.max(0, Math.min(99, Number(value) || 0));
  // Angle wraps rather than clamping: 370 is 10, not 360.
  if (key === 'gradAngle') next = ((Math.round(Number(value) || 0) % 360) + 360) % 360;
  if (key === 'frameShape' && !['rect', 'circle'].includes(String(value))) next = 'rect';

  layer[key] = next;
  applyFrameLayerStyles(layer);
  return next;
}
