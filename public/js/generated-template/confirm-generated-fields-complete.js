window.QNA = window.QNA || {};

// Stops an export that would publish a generated template with an EMPTY text box, and points at
// the box.
//
// The panel has marked its boxes required since generated templates arrived
// (`input.dataset.required`), but nothing ever read the mark, so an empty «الاسم» or «نص
// التصريح» exported as blank artwork with no warning. Since v3.08.48 the preview fills an empty
// box with the template's sample wording, which makes a forgotten box even easier to miss - the
// preview looks finished and the export comes out blank.
//
// Returns true to go ahead. When something is missing it outlines those boxes, scrolls to the
// first one and asks - the editor can still export deliberately, because a design with a
// genuinely empty line is theirs to judge, not this function's.
window.QNA.confirmGeneratedFieldsComplete = function confirmGeneratedFieldsComplete(meta, lang) {
  if (!meta || meta.variant !== 'generated') return true;
  const section = document.getElementById('generatedFieldsSection');
  if (!section) return true;

  for (const box of section.querySelectorAll('textarea')) box.classList.remove('field-missing');

  const values = (window.QNA.collectGeneratedFieldsPayload
    ? (window.QNA.collectGeneratedFieldsPayload(meta) || {}).generatedFields
    : null) || {};
  const missing = [];
  for (const [name, field] of Object.entries(meta.fields || {})) {
    if (!field || field.type !== 'text' || field.required === false) continue;
    if (field.control === 'image-toggle') continue;
    // A field switched off by its checkbox is not missing, it is not part of the post.
    if (field.hideToggle) {
      const key = field.hideToggle.valueKey || `${name}Hidden`;
      if (values[key] === true || values[key] === 'true') continue;
    }
    const value = values[name];
    if (value != null && String(value).trim() !== '') continue;
    missing.push({ name, label: field.label || name });
  }
  if (!missing.length) return true;

  let first = null;
  for (const { name } of missing) {
    const box = section.querySelector(`textarea[data-field-name="${name}"]`);
    if (!box) continue;
    box.classList.add('field-missing');
    if (!first) first = box;
  }
  if (first) {
    first.scrollIntoView({ block: 'center', behavior: 'smooth' });
    first.focus({ preventScroll: true });
  }

  const labels = missing.map(item => item.label).join('، ');
  const message = lang === 'en'
    ? `These boxes are empty: ${missing.map(item => item.label).join(', ')}\n\nExport anyway?`
    : `الحقول التالية فارغة: ${labels}\n\nهل تريد التصدير رغم ذلك؟`;
  return window.confirm(message);
};
