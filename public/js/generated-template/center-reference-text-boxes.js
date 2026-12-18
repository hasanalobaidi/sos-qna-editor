import { measureTextLayerLines } from '../image-editor/measure-text-layer-lines.js';

// Center fitted text inside explicitly opted-in InDesign reference boxes, before anchoring Q1/Q2.
export function centerReferenceTextBoxes(layers, scale = 1) {
  const ctx = document.createElement('canvas').getContext('2d');
  return layers.map(layer => {
    if (layer.type !== 'text' || layer.referenceVerticalAlign !== 'center') return layer;
    const layout = measureTextLayerLines(ctx, layer, scale);
    const contentHeight = layout.lines.length * layout.lineHeight / scale;
    return { ...layer, y: layer.y + Math.max(0, (layer.height - contentHeight) / 2) };
  });
}
