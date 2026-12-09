// Applies the «حجم خط نص التصريح» slider: the statement's font size, chosen by the editor.
//
// Configured in meta.json, per field:
//   "fontSizeSlider": { "valueKey": "quoteFontSize", "min": 44, "max": 64, "default": 54 }
// in CANVAS pixels (the 1080-wide post). The layer stores its size in workspace units, so the
// value is divided by the template scale here, once.
//
// It sets the size the text STARTS from, not the size it is guaranteed to get: this runs before
// shrink-text-fields-to-box.js, so a statement too long for its box at the chosen size is still
// shrunk to fit, exactly as it is at the design size. The box, the first baseline and the
// protection areas are therefore unchanged by this slider - only how big the words are.
//
// No value, or a value equal to the default, leaves the layer exactly as the design drew it.
export function applyFieldFontSize(meta, layers, values = {}, scale = 1) {
  const fields = (meta && meta.fields) || {};
  let result = layers;
  for (const [fieldName, field] of Object.entries(fields)) {
    const slider = field && field.fontSizeSlider;
    if (!slider) continue;
    const raw = parseFloat(values[slider.valueKey || `${fieldName}FontSize`]);
    if (!Number.isFinite(raw)) continue;
    const size = Math.max(Number(slider.min) || raw, Math.min(Number(slider.max) || raw, raw));
    if (size === Number(slider.default)) continue;
    result = result.map(layer => (layer && layer.type === 'text' && layer.fieldName === fieldName
      ? { ...layer, fontSize: size / scale }
      : layer));
  }
  return result;
}
