import { state } from './state.js';
import { updateLayerTransform } from './update-layer-transform.js';
import { applyFrameLayerStyles } from './apply-frame-layer-styles.js';

// Sets ONE corner's radius, or all four together.
//
// One setter for shapes and frames, because the difference between them is only which field
// holds the uniform value — and a second setter would have to repeat the clamping, the
// re-render and the "unlink" rule, then drift from this one.
//
// Passing `corner === 'all'` writes the uniform field and DELETES `cornerRadii`, so the old
// single slider still means "every corner" and a design goes back to being describable by one
// number. Leaving a stale per-corner object behind would make the slider appear to do nothing.
//
// Unlinking seeds every corner from the current uniform value first. Without that, touching one
// corner would silently reset the other three to zero — the control would destroy work rather
// than refine it.
export function updateLayerCornerRadius(layerId, corner, value) {
  const layer = state.layers.find(l => l.id === layerId);
  if (!layer) return null;

  const isFrame = layer.type === 'frame';
  const max = isFrame ? 500 : 50;                 // px for a frame, percent for a shape
  const num = Math.max(0, Math.min(max, parseFloat(value) || 0));

  if (corner === 'all') {
    delete layer.cornerRadii;
    if (isFrame) layer.frameRadius = num; else layer.borderRadius = num;
  } else {
    if (!layer.cornerRadii) {
      const uniform = Math.max(0, Number(isFrame ? layer.frameRadius : layer.borderRadius) || 0);
      layer.cornerRadii = { tl: uniform, tr: uniform, br: uniform, bl: uniform };
    }
    if (!['tl', 'tr', 'br', 'bl'].includes(corner)) return null;
    layer.cornerRadii[corner] = num;
  }

  // A frame paints from its own fields and a shape from the transform, so each is re-rendered
  // the way its own type already is — no new render path.
  if (isFrame) applyFrameLayerStyles(layer); else updateLayerTransform(layer.id, {});
  return layer;
}
