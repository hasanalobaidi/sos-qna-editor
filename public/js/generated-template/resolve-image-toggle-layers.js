import { resolveImageToggleOption } from './resolve-image-toggle-option.js';

// Preview and PNG export use the same selected artwork, including restored archive values.
export function resolveImageToggleLayers(meta, layers) {
  return layers.map(layer => {
    if (layer.direction === 'ltr' || layer.type === 'image') return layer;
    const field = meta.fields && meta.fields[layer.fieldName];
    if (!field || field.control !== 'image-toggle') return layer;
    const option = resolveImageToggleOption(field, layer.text);
    return { ...layer, type: 'image', src: option.src, opacity: 100, shadowBlur: 0 };
  });
}
