// QND 2026 — «شعار QND (نص فقط)» (Hasan, 2026-12-07: «it will have no image to upload or use: it will have text only»).
// A template whose meta has `textOnly` is laid out like the logo mode of a Doha / QND news post (T2 + main text with
// every Doha gap rule), but nothing is uploaded: the QND art is part of the background. Forces logo mode, no picture,
// never a secondary slide. Every other template gets its values back untouched.
export function applyTextOnlyTemplateValues(meta, values) {
  if (!meta || !meta.textOnly) return values;
  return { ...values, logoMode: true, image: '', secondary: false, isSecondary: false };
}
