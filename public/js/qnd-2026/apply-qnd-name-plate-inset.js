// QND 2026 portrait statement (Hasan's design: the Anabi name pill reaches 16 px past the name on the right): after
// fit-un-statement-portrait-name-plate.js (pill = name + 48 px, right edge = the name's right edge), the name moves
// `meta.namePlateInset` px left and the pill loses the same on its left, so the name sits inset on both sides.
// v3.14.125 — LTR (the design mirrored): the pill's LEFT edge is the name's left edge, so the name moves `inset` px right
// and the pill loses the same on its right.
export function applyQndNamePlateInset(meta, layers) {
  const inset = Number(meta && meta.namePlateInset) || 0;
  if (!inset || !Array.isArray(layers)) return layers;
  const nameLayer = layers.find(layer => layer && layer.fieldName === 'name');
  const isLtr = Boolean(nameLayer && nameLayer.direction === 'ltr');
  return layers.map(layer => {
    if (layer && /name-badge-bg$/.test(String(layer.id || '')) && Number(layer.width) > inset * 4) {
      return isLtr
        ? { ...layer, width: layer.width - inset, originalWidth: layer.width - inset }
        : { ...layer, x: layer.x + inset, width: layer.width - inset, originalWidth: layer.width - inset };
    }
    if (layer && layer.fieldName === 'name') return { ...layer, x: layer.x + (isLtr ? inset : -inset) };
    return layer;
  });
}
