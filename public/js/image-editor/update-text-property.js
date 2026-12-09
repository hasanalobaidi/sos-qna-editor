import { state } from './state.js';
import { applyTextLayerStyles } from './apply-text-layer-styles.js';
import { updateLayerTransform } from './update-layer-transform.js';

// Sets one character or paragraph property on a text layer and re-renders it.
//
// A single setter rather than one module per control: every text property follows
// the identical path (clamp → store on the layer → re-apply styles), so splitting
// it into a dozen near-identical files would duplicate the clamping rules and let
// them drift. The panel wiring supplies the key; the clamps live here so no caller
// can store a value the renderer cannot honour.
const LIMITS = {
  fontSize: [8, 400],
  letterSpacing: [-20, 60],
  lineHeight: [0.6, 4],
  spaceBefore: [0, 200],
  spaceAfter: [0, 200],
  firstLineIndent: [-200, 200],
  boxWidth: [40, 3000],
  opacity: [0, 100]
};

export function updateTextProperty(layerId, key, value) {
  const layer = state.layers.find(l => l.id === layerId);
  if (!layer || layer.type !== 'text') return null;

  let next = value;
  if (LIMITS[key]) {
    const [min, max] = LIMITS[key];
    const num = parseFloat(value);
    if (!Number.isFinite(num)) return null;
    next = Math.max(min, Math.min(max, num));
  }

  layer[key] = next;

  // The box width is the layer's real width: paragraph wrapping and justification
  // are meaningless without it, so the two must never disagree.
  if (key === 'boxWidth') {
    layer.width = next;
    layer.originalWidth = next;
    layer.el.style.width = `${next}px`;
    updateLayerTransform(layer.id, {});
  }

  applyTextLayerStyles(layer);
  return next;
}
