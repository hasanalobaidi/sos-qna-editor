// QND 2026 — text-only templates (meta.textOnly) draw no picture: drops the image slot (and its frame) the logo-mode
// layout placed, so neither the grey sample nor an old upload can show. Other templates: layers unchanged.
export function removeTextOnlyImageSlot(meta, layers) {
  if (!meta || !meta.textOnly || !Array.isArray(layers)) return layers;
  return layers.filter(layer => !(layer && (layer.templateRole === 'image-slot' || String(layer.id || '').endsWith('photo-frame'))));
}
