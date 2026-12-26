// v3.10.97 — Turns the chosen part definitions into the { fields } shape the existing panel
// renderers read (renderInfographicTextFields / renderInfographicImageInputs).
function buildInfographicBuilderMeta(parts, options = {}) {
  const fields = {};
  for (const part of parts || []) {
    if (!part) continue;
    if (options.area && part.area !== options.area) continue;
    if (options.kind !== 'images') {
      for (const t of part.texts || []) {
        fields[t.key] = { label: t.label, type: 'text', multiline: t.lines > 1, default: t.default };
        if (t.group) fields[t.key].hiddenWith = t.group; // v3.11.01: hidden together with its number
      }
    }
    if (options.kind !== 'texts') {
      for (const im of part.images || []) {
        fields[im.key] = { label: im.label, type: 'image', default: '', supportsOffsetY: true };
      }
    }
  }
  // v3.11.06: the export check stops an infographic with no part chosen at all
  const chosenParts = (parts || []).filter(Boolean).length;
  // v3.11.18: areas left «⬜ فارغ» — no export until every area has a part
  const blankAreas = !options.area && !options.kind && typeof window !== 'undefined' && window.QNA && window.QNA.findInfographicBuilderBlankAreas
    ? window.QNA.findInfographicBuilderBlankAreas(parts) : [];
  return { name: 'infographic-builder', section: 'عام', fields, chosenParts, blankAreas };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.buildInfographicBuilderMeta = buildInfographicBuilderMeta;
}
if (typeof module !== 'undefined' && module.exports) module.exports = buildInfographicBuilderMeta;
