// Applies a field's horizontal position slider offset (canvas px) to the matching layer and any linked background shape.
export function applyFieldHorizontalOffset(meta, layers, values = {}, scale = 1) {
  const fields = (meta && meta.fields) || {};
  let result = layers;
  const fieldNames = Object.keys(fields);
  for (let i = 0; i < fieldNames.length; i += 1) {
    const fieldName = fieldNames[i];
    const field = fields[fieldName];
    const slider = field && field.horizontalSlider;
    if (!slider) continue;
    const min = Number.isFinite(Number(slider.min)) ? Number(slider.min) : -100;
    const max = Number.isFinite(Number(slider.max)) ? Number(slider.max) : 100;
    const rawShift = parseFloat(values[slider.valueKey || `${fieldName}XOffset`]) || 0;
    const shiftCanvas = Math.max(min, Math.min(max, rawShift));
    if (!shiftCanvas) continue;
    const shift = shiftCanvas / (scale || 1);
    result = result.map((layer) => {
      if (!layer) return layer;
      const isField = layer.fieldName === fieldName;
      const isLinked = layer.linkedToField === fieldName || (layer.anchor && layer.anchor.field === fieldName);
      return isField || isLinked ? { ...layer, x: (Number(layer.x) || 0) + shift } : layer;
    });
  }
  return result;
}
