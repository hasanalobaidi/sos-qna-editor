// v3.14.125 — QND portrait statement: a long name never runs past its Anabi pill. The pill grows with the name up to the
// room beside the photo (fit-un-statement-portrait-name-plate.js) but the name itself was drawn at full size, so a long
// one ran out of the pill in white (invisible on the cream background). After the pill is fitted and inset
// (apply-qnd-name-plate-inset.js), the name's font shrinks until it fits inside the pill with `inset` px at each end.
// Arabic (pill fixed on the right) and LTR (pill fixed on the left) alike; a name that fits is untouched.
export function fitQndNameInPlate(meta, layers) {
  const inset = Number(meta && meta.namePlateInset) || 0;
  if (!inset || !Array.isArray(layers) || typeof document === 'undefined') return layers;
  const plate = layers.find(layer => layer && /name-badge-bg$/.test(String(layer.id || '')));
  const name = layers.find(layer => layer && layer.fieldName === 'name');
  const text = String((name && name.text) || '').trim();
  if (!plate || !name || !text || !(Number(plate.width) > 0)) return layers;
  const context = document.createElement('canvas').getContext('2d');
  if (!context) return layers;
  const size = Number(name.fontSize) || 42.815956;
  context.font = `${size}px '${name.fontFamily || 'DINNextArabic-Regular'}'`;
  context.direction = name.direction === 'ltr' ? 'ltr' : 'rtl';
  const width = context.measureText(text).width;
  const room = Number(plate.width) - inset * 2;
  if (!(width > room) || !(room > 0)) return layers;
  const fitted = Math.max(size * 0.5, Math.floor(size * room / width * 10) / 10);
  // The line keeps its box top, so a smaller line sits high: move it down half the size it lost (stays centred).
  return layers.map(layer => (layer === name ? { ...layer, fontSize: fitted, y: Number(layer.y) + (size - fitted) / 2 } : layer));
}
