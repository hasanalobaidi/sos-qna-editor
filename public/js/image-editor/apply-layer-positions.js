import { state } from './state.js';
import { updateLayerTransform } from './update-layer-transform.js';

// Writes computed positions back onto layers and their elements.
//
// The alignment maths returns plain {id, x, y} and touches nothing; this is the
// one place those results become visible, so the geometry stays testable on its own.
export function applyLayerPositions(positions) {
  let moved = 0;
  for (const pos of positions || []) {
    const layer = state.layers.find(l => l.id === pos.id);
    if (!layer || layer.isLocked) continue;
    layer.x = pos.x;
    layer.y = pos.y;
    if (layer.el) {
      layer.el.style.left = `${pos.x}px`;
      layer.el.style.top = `${pos.y}px`;
    }
    updateLayerTransform(layer.id, {});
    moved++;
  }
  return moved;
}
