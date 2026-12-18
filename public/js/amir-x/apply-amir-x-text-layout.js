import { resolveAmirXTextDirection } from './resolve-amir-x-text-direction.js?v=20261016_amir_x_ltr_3';

export function applyAmirXTextLayout(meta, layers, values = {}) {
  if (meta.name !== 'amir-x-post') return layers;
  const result = [];
  const size = Math.max(24, Math.min(72, Number(values.xFontSize) || 48));
  const offset = Math.max(-20, Math.min(80, Number(values.xTextY) || 0));
  const isLtr = resolveAmirXTextDirection(values);
  for (const layer of layers) {
    if (layer.fieldName !== 'postText') {
      result.push(layer);
      continue;
    }
    result.push({
      ...layer,
      text: String(layer.text || '').replace(/[^\S\n]+/g, ' '),
      fontSize: size,
      minFontSize: 12,
      align: isLtr ? 'left' : 'justify',
      direction: isLtr ? 'ltr' : 'rtl',
      y: 382 + offset,
      height: 646 - offset,
      maxHeight: 646 - offset,
      referenceFirstBaseline: null
    });
  }
  return result;
}
