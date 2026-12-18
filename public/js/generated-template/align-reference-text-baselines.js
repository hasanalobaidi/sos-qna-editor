import { measureTextLayerLines } from '../image-editor/measure-text-layer-lines.js';

// Opted-in PDF reference baselines remain independent of browser font ascent/half-leading.
export function alignReferenceTextBaselines(layers, scale = 1) {
  const ctx = document.createElement('canvas').getContext('2d');
  return layers.map(layer => {
    if (layer.type !== 'text' || !Number.isFinite(layer.referenceFirstBaseline)) return layer;
    const layout = measureTextLayerLines(ctx, layer, scale);
    if (!layout.lines.length) return layer;
    return { ...layer, y: layer.y + layer.referenceFirstBaseline - layout.lines[0].baselineY / scale };
  });
}
