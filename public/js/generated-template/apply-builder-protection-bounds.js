// Enforces Post Template Builder protection bounds (image-to-text gap and footer safe zone),
// hides companion badge shapes when a field is toggled off, and applies image frame height/position sliders.
export function applyBuilderProtectionBounds(meta, layers, values = {}, scale = 1) {
  const isBuilder = Boolean(
    (meta && meta.protection) ||
    (meta && meta.source && meta.source.tool === 'post-template-builder')
  );
  if (!isBuilder || !Array.isArray(layers)) return layers;

  const safeScale = Number(scale) || 1;
  const fields = (meta && meta.fields) || {};
  const hiddenFields = {};
  const fieldNames = Object.keys(fields);

  for (let i = 0; i < fieldNames.length; i += 1) {
    const fName = fieldNames[i];
    const fDef = fields[fName];
    const toggle = fDef && fDef.hideToggle;
    if (!toggle) continue;
    const key = toggle.valueKey || `${fName}Hidden`;
    const rawVal = values[key];
    const isHidden = rawVal === true || rawVal === 'true' || rawVal === 1 || rawVal === '1' ||
      (rawVal === undefined && toggle.defaultHidden === true);
    if (isHidden) {
      hiddenFields[fName] = true;
    }
  }

  let subtitleOriginalY = null;
  for (let i = 0; i < layers.length; i += 1) {
    const l = layers[i];
    if (l && l.type === 'text' && (l.fieldName === 'subtitle' || l.fieldName === 'badge')) {
      subtitleOriginalY = Number(l.y) || 0;
      break;
    }
  }

  let result = [];
  for (let i = 0; i < layers.length; i += 1) {
    const layer = layers[i];
    if (!layer) continue;
    if (layer.hidden === true) continue;
    if (layer.fieldName && hiddenFields[layer.fieldName]) continue;
    if (layer.linkedToField && hiddenFields[layer.linkedToField]) continue;

    let nextLayer = { ...layer };

    if (nextLayer.templateRole === 'image-slot') {
      const fName = nextLayer.fieldName || 'image';
      const fDef = fields[fName] || fields.image || {};
      if (fDef.frameHeightSlider) {
        const hKey = fDef.frameHeightSlider.valueKey || `${fName}FrameHeight`;
        const rawH = parseFloat(values[hKey]);
        if (Number.isFinite(rawH) && rawH > 40) {
          const minH = Number(fDef.frameHeightSlider.min) || 100;
          const maxH = Number(fDef.frameHeightSlider.max) || 1200;
          const clampedH = Math.max(minH, Math.min(maxH, rawH)) / safeScale;
          nextLayer.height = clampedH;
          nextLayer.originalHeight = clampedH;
        }
      }
      if (fDef.verticalSlider) {
        const yKey = fDef.verticalSlider.valueKey || `${fName}YOffset`;
        const rawYShift = parseFloat(values[yKey]) || 0;
        if (rawYShift) {
          nextLayer.y = (Number(nextLayer.y) || 0) + (rawYShift / safeScale);
        }
      }
    }

    result.push(nextLayer);
  }

  const prot = (meta && meta.protection) || {};
  const footerProtectHeight = Math.max(0, Number(prot.footerProtectHeight !== undefined ? prot.footerProtectHeight : 150) || 0);
  const imageTextProtectGap = Math.max(0, Number(prot.imageTextProtectGap !== undefined ? prot.imageTextProtectGap : 35) || 0);
  const expandWhenSubtitleHidden = prot.expandMainTextWhenSubtitleHidden !== false;

  const canvasHeight = Number(meta && meta.canvas && meta.canvas.height) || 1350;
  const footerTopY = (canvasHeight - footerProtectHeight) / safeScale;

  let primaryImageBottom = null;
  for (let i = 0; i < result.length; i += 1) {
    const l = result[i];
    if (l && l.templateRole === 'image-slot') {
      const bottom = (Number(l.y) || 0) + (Number(l.height) || 0);
      if (primaryImageBottom === null || l.fieldName === 'image') {
        primaryImageBottom = bottom;
        if (l.fieldName === 'image') break;
      }
    }
  }

  const safeTopY = primaryImageBottom !== null
    ? primaryImageBottom + (imageTextProtectGap / safeScale)
    : 0;

  const subtitleIsHidden = Boolean(hiddenFields.subtitle || hiddenFields.badge);
  const shiftByField = {};

  for (let i = 0; i < result.length; i += 1) {
    const layer = result[i];
    if (!layer || layer.type !== 'text' || !layer.fieldName) continue;
    if (layer.templateRole === 'date-field' || layer.respectProtection === false) continue;

    let y = Number(layer.y) || 0;
    let maxH = Number(layer.maxHeight || layer.height || 160);
    const oldY = y;

    if (
      subtitleIsHidden &&
      expandWhenSubtitleHidden &&
      (layer.fieldName === 'headline' || layer.fieldName === 'quote') &&
      subtitleOriginalY !== null &&
      subtitleOriginalY < y
    ) {
      const targetY = Math.max(safeTopY, subtitleOriginalY);
      const gained = Math.max(0, y - targetY);
      y = targetY;
      maxH += gained;
    }

    if (primaryImageBottom !== null && y >= (primaryImageBottom - (80 / safeScale)) && y < safeTopY) {
      const pushDown = safeTopY - y;
      y = safeTopY;
      maxH = Math.max(40 / safeScale, maxH - pushDown);
    }

    if (y + maxH > footerTopY) {
      maxH = Math.max(40 / safeScale, footerTopY - y);
    }

    shiftByField[layer.fieldName] = y - oldY;
    result[i] = {
      ...layer,
      y,
      height: maxH,
      maxHeight: maxH
    };

    const fDef = fields[layer.fieldName];
    if (fDef && fDef.verticalSlider) {
      fDef.verticalSlider.protectTop = Math.round(safeTopY * safeScale);
      fDef.verticalSlider.protectBottom = Math.round(footerTopY * safeScale);
    }
  }

  for (let i = 0; i < result.length; i += 1) {
    const layer = result[i];
    if (layer && layer.linkedToField && shiftByField[layer.linkedToField]) {
      result[i] = {
        ...layer,
        y: (Number(layer.y) || 0) + shiftByField[layer.linkedToField]
      };
    }
  }

  return result;
}
