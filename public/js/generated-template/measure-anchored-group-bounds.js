import { measureTextLayerLines } from '../image-editor/measure-text-layer-lines.js';

// The visible vertical extent of a text field TOGETHER WITH everything anchored to it - for the
// statement, the text and its opening and closing quotation marks - in CANVAS pixels.
//
// Measured from the laid-out lines (first ascent to last descent), not from the layer's box:
// the box is the room the design allows, while a protection area has to be kept clear of what is
// actually drawn. The marks are included because they are part of the block the editor sees
// moving; a quote whose text clears the footer while its closing mark sits on it is not clear.
//
// Returns null when the field is empty or absent - there is nothing to keep anywhere.
export function measureAnchoredGroupBounds(layers, fieldName, scale = 1) {
  const target = layers.find(layer => layer && layer.type === 'text' && layer.fieldName === fieldName);
  if (!target) return null;
  const ctx = document.createElement('canvas').getContext('2d');
  const layout = measureTextLayerLines(ctx, target, scale);
  if (!layout.lines.length) return null;

  let top = layout.lines[0].baselineY - layout.ascent;
  let bottom = layout.lines[layout.lines.length - 1].baselineY + layout.descent;
  for (const layer of layers) {
    if (!layer || !layer.anchor || layer.anchor.field !== fieldName) continue;
    top = Math.min(top, layer.y * scale);
    bottom = Math.max(bottom, (layer.y + (layer.height || 0)) * scale);
  }
  return { top, bottom };
}
