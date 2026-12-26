// Honours a field's show/hide checkbox: a field switched off renders as if it were empty.
//
// «اللقب» on the UN portrait is the first of these. Not every speaker has one - a plain «الاسم»
// with no «الدكتور» or «سعادة» above it is a normal post - and before this the only way to leave
// it out was an empty box, which the preview then filled with its own sample wording and the
// export guard flagged as forgotten.
//
// Configured per field in meta.json:
//   "hideToggle": { "valueKey": "titleHidden", "label": "إظهار اللقب", "labelEn": "Show title" }
// The stored value is the HIDDEN state, so a post that was never touched (and every archived post
// made before this existed) carries nothing and shows the field, exactly as it always did.
//
// Applied to the VALUES, before the layers are built, so it wins over the preview's sample text
// and lands identically in the preview and in the export.
export function applyFieldVisibility(meta, values = {}) {
  const fields = (meta && meta.fields) || {};
  let next = values;
  for (const [name, field] of Object.entries(fields)) {
    const toggle = field && field.hideToggle;
    if (!toggle) continue;
    const key = toggle.valueKey || `${name}Hidden`;
    const hidden = values[key] === true || values[key] === 'true' || values[key] === 1 || values[key] === '1';
    if (!hidden) continue;
    if (next === values) next = { ...values };
    next[name] = '';
  }
  return next;
}
