// QND 2026 statements: the design's own boxes (from Hasan's IDML files) for the layers the shared UN statement layout
// places at fixed UN positions. meta.layerOverrides = { <layer id>: { x, y, width, height, boxWidth } }; only those
// geometry keys are taken. Runs right after adjustUnTemplateLayers, before the name plate is fitted.
const KEYS = ['x', 'y', 'width', 'height', 'boxWidth'];

// v3.14.125 — LTR content: meta.layerOverridesLtr (the design mirrored inside the QND area) wins, box by box.
export function applyQndLayerOverrides(meta, layers, isLtr = false) {
  const base = (meta && meta.layerOverrides) || null;
  const ltr = isLtr && meta && meta.layerOverridesLtr ? meta.layerOverridesLtr : null;
  const overrides = ltr ? { ...(base || {}), ...ltr } : base;
  if (!overrides || !Array.isArray(layers)) return layers;
  return layers.map(layer => {
    const box = layer && layer.id ? overrides[layer.id] : null;
    if (!box) return layer;
    const next = { ...layer };
    KEYS.forEach(key => { const v = box[key]; if (v != null && v !== '' && Number.isFinite(Number(v))) next[key] = Number(v); });
    return next;
  });
}
