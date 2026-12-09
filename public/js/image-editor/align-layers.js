import { getLayersBounds } from './get-layers-bounds.js';

// Aligns layers within a reference frame and returns their new positions.
//
// Pure geometry, deliberately: it takes layers and a frame and returns
// {id, x, y} — it touches no DOM and no state, so it can be reasoned about and
// tested on its own, and the caller decides how to apply the result.
//
// One layer aligns against the CANVAS; two or more align against their own
// bounding box, which is what "align these to each other" means in every design
// tool. Passing the canvas frame explicitly for a multi-selection is how
// "align selection to canvas" would be expressed.
export function alignLayers(layers, mode, frame) {
  if (!layers || !layers.length || !frame) return [];

  return layers.map(layer => {
    const w = layer.width || 0;
    const h = layer.height || 0;
    let x = layer.x || 0;
    let y = layer.y || 0;

    switch (mode) {
      case 'left':    x = frame.left; break;
      case 'centerH': x = frame.left + (frame.width - w) / 2; break;
      case 'right':   x = frame.right - w; break;
      case 'top':     y = frame.top; break;
      case 'middleV': y = frame.top + (frame.height - h) / 2; break;
      case 'bottom':  y = frame.bottom - h; break;
      default: break;
    }
    return { id: layer.id, x: Math.round(x), y: Math.round(y) };
  });
}

// Spreads layers so the gaps between them are equal. Needs three or more: with
// two there is nothing between to even out, and the outermost layers stay put so
// distributing never changes the overall span.
export function distributeLayers(layers, axis) {
  if (!layers || layers.length < 3) return [];
  const horizontal = axis === 'horizontal';
  const sorted = [...layers].sort((a, b) =>
    horizontal ? (a.x || 0) - (b.x || 0) : (a.y || 0) - (b.y || 0));

  const bounds = getLayersBounds(sorted);
  const totalSize = sorted.reduce((sum, l) => sum + (horizontal ? (l.width || 0) : (l.height || 0)), 0);
  const span = horizontal ? bounds.width : bounds.height;
  const gap = (span - totalSize) / (sorted.length - 1);

  let cursor = horizontal ? bounds.left : bounds.top;
  return sorted.map(layer => {
    const pos = { id: layer.id, x: layer.x || 0, y: layer.y || 0 };
    if (horizontal) pos.x = Math.round(cursor); else pos.y = Math.round(cursor);
    cursor += (horizontal ? (layer.width || 0) : (layer.height || 0)) + gap;
    return pos;
  });
}
