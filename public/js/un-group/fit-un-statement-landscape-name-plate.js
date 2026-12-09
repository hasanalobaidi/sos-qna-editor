// Makes the UN LANDSCAPE name plate follow the rendered name, growing from the centre.
//
// The design drew «اسم المتحدث وصفته» as a fixed 528px maroon plate, so a short name floated in a
// bar far too wide for it and a long one was shrunk to fit a bar that had room to spare on both
// sides. The plate now hugs the text and grows symmetrically — the post is centred, so its centre
// is what must stay put — until it reaches the protection margins the design keeps on both edges
// (`fields.name.protectedBox` in meta.json: the same left and right the statement text uses).
//
// The portrait has the same rule with a different anchor (fit-un-statement-portrait-name-plate.js
// keeps its RIGHT edge, because there the plate is part of a right-aligned column).
export function fitUnStatementLandscapeNamePlate(meta, layers) {
  if (!meta || meta.name !== 'un-statement-landscape') return layers;
  const box = (meta.fields && meta.fields.name && meta.fields.name.protectedBox) || null;
  const nameLayer = layers.find(layer => layer.fieldName === 'name');
  if (!box || !nameLayer) return layers;

  const name = String(nameLayer.text || '').trim();
  const centre = box.left + box.width / 2;
  let plateWidth = 0;
  if (name) {
    let measured = 0;
    if (typeof document !== 'undefined' && typeof document.createElement === 'function') {
      const context = document.createElement('canvas').getContext('2d');
      if (context) {
        context.font = `${nameLayer.fontSize || 42.815956}px '${nameLayer.fontFamily || 'DINNextArabic-Regular'}'`;
        context.direction = nameLayer.direction === 'ltr' ? 'ltr' : 'rtl';
        measured = context.measureText(name).width;
      }
    }
    if (!measured || Number.isNaN(measured)) measured = name.length * (nameLayer.fontSize || 42.815956) * 0.55;
    const padding = Number(box.padding) > 0 ? Number(box.padding) : 48;
    const minimum = Number(box.minWidth) > 0 ? Number(box.minWidth) : 120;
    plateWidth = Math.min(box.width, Math.max(minimum, Math.ceil(measured + padding)));
  }
  const plateLeft = centre - plateWidth / 2;

  return layers.map(layer => {
    if (layer.id === (box.plateId || 'un-sl-name-badge-bg')) {
      return { ...layer, x: plateLeft, width: plateWidth, originalWidth: plateWidth, opacity: name ? layer.opacity : 0 };
    }
    if (layer.fieldName === 'name') {
      return { ...layer, x: plateLeft, width: plateWidth, boxWidth: plateWidth, align: 'center' };
    }
    return layer;
  });
}
