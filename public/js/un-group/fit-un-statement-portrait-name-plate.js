// Makes the UN portrait name plate follow the rendered name while keeping its right edge fixed.
export function fitUnStatementPortraitNamePlate(meta, layers) {
  if (!meta || meta.name !== 'un-statement-portrait') return layers;

  const nameLayer = layers.find(layer => layer.fieldName === 'name');
  const imageLayer = layers.find(layer => layer.templateRole === 'image-slot');
  if (!nameLayer || !imageLayer) return layers;

  const name = String(nameLayer.text || '').trim();
  const isLtr = nameLayer.direction === 'ltr';
  const photoIsOnRight = imageLayer.x > nameLayer.x;
  let maximumWidth = 0;
  let plateLeft = 0;
  let plateWidth = 0;

  if (photoIsOnRight || isLtr) {
    const maxRightEdge = (imageLayer.x > nameLayer.x) ? (imageLayer.x - 30) : (nameLayer.x + nameLayer.width);
    maximumWidth = Math.max(0, maxRightEdge - nameLayer.x);
    if (name) {
      let measuredWidth = 0;
      if (typeof document !== 'undefined' && typeof document.createElement === 'function') {
        const context = document.createElement('canvas').getContext('2d');
        if (context) {
          context.font = `${nameLayer.fontSize || 42.815956}px '${nameLayer.fontFamily || 'DINNextArabic-Regular'}'`;
          context.direction = 'ltr';
          measuredWidth = context.measureText(name).width;
        }
      }
      if (!measuredWidth || Number.isNaN(measuredWidth)) {
        measuredWidth = name.length * (nameLayer.fontSize || 42.815956) * 0.55;
      }
      plateWidth = Math.min(maximumWidth, Math.max(120, Math.ceil(measuredWidth + 48)));
    }
    plateLeft = nameLayer.x;
  } else {
    const fixedRight = nameLayer.x + nameLayer.width;
    const protectedLeft = imageLayer.x + imageLayer.width + 30;
    maximumWidth = Math.max(0, fixedRight - protectedLeft);
    if (name) {
      let measuredWidth = 0;
      if (typeof document !== 'undefined' && typeof document.createElement === 'function') {
        const context = document.createElement('canvas').getContext('2d');
        if (context) {
          context.font = `${nameLayer.fontSize || 42.815956}px '${nameLayer.fontFamily || 'DINNextArabic-Regular'}'`;
          context.direction = 'rtl';
          measuredWidth = context.measureText(name).width;
        }
      }
      if (!measuredWidth || Number.isNaN(measuredWidth)) {
        measuredWidth = name.length * (nameLayer.fontSize || 42.815956) * 0.55;
      }
      plateWidth = Math.min(maximumWidth, Math.max(120, Math.ceil(measuredWidth + 48)));
    }
    plateLeft = fixedRight - plateWidth;
  }
  return layers.map(layer => {
    if (layer.id === 'un-sp-name-badge-bg' || layer.id === 'un-sp-name-line') {
      return {
        ...layer,
        x: plateLeft,
        width: plateWidth,
        originalWidth: plateWidth,
        opacity: name ? layer.opacity : 0
      };
    }
    if (layer.fieldName === 'name') {
      return {
        ...layer,
        x: plateLeft,
        width: plateWidth,
        boxWidth: plateWidth,
        align: 'start'
      };
    }
    return layer;
  });
}
