// v3.11.45 — Hasan (2026-10-19): in the «عام» builder every portrait starts as the CIRCLE style; the cut-out figure
// («تفريغ الأرضية») is the second option. Writes <photo key>Style for each portrait of the chosen parts when it is
// still missing: 'circle' when no photo is set yet, 'cutout' when a photo is already there without a style (an
// infographic saved before v3.11.45 — it must reopen exactly as it was saved). Returns the portrait image specs.
function ensureBuilderPortraitStyleValues(parts) {
  window.infographicValues ||= {};
  const v = window.infographicValues;
  const portraits = [];
  for (const part of parts || []) {
    for (const im of (part && part.images) || []) {
      if (im.kind !== 'portrait') continue;
      portraits.push(im);
      if (v[im.key + 'Style'] === 'circle' || v[im.key + 'Style'] === 'cutout') continue;
      const hasPhoto = typeof v[im.key] === 'string' && v[im.key].trim();
      v[im.key + 'Style'] = hasPhoto ? 'cutout' : 'circle';
    }
  }
  return portraits;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.ensureBuilderPortraitStyleValues = ensureBuilderPortraitStyleValues;
}
if (typeof module !== 'undefined' && module.exports) module.exports = ensureBuilderPortraitStyleValues;
