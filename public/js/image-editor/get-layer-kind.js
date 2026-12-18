// The property group a layer belongs to: 'text', 'shape' or 'image'.
//
// Image layers are the original type and carry no explicit marker — they are
// simply everything that is not a shape or text — so this is the one place that
// assumption lives rather than being repeated at every call site.
export function getLayerKind(layer) {
  if (!layer) return '';
  if (layer.type === 'text') return 'text';
  if (layer.type === 'shape') return 'shape';
  if (layer.type === 'line') return 'line';
  if (layer.type === 'frame') return 'frame';
  return 'image';
}
