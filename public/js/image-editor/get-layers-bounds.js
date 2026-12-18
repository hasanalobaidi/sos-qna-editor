// The bounding box enclosing a set of layers.
//
// Alignment needs a reference frame: one layer aligns against the CANVAS, but two
// or more align against each other, and that is this box. Returning null for an
// empty set lets callers fall back to the canvas without a separate emptiness check.
export function getLayersBounds(layers) {
  if (!layers || !layers.length) return null;
  let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
  for (const layer of layers) {
    const x = layer.x || 0;
    const y = layer.y || 0;
    const w = layer.width || 0;
    const h = layer.height || 0;
    if (x < left) left = x;
    if (y < top) top = y;
    if (x + w > right) right = x + w;
    if (y + h > bottom) bottom = y + h;
  }
  return { left, top, right, bottom, width: right - left, height: bottom - top };
}
