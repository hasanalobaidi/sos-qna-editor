// v3.14.95 — Renders the «قوالب منتدى الدوحة 2026» optgroup of the template dropdown (right after the UN group).
window.QNA = window.QNA || {};

window.QNA.renderDohaForumTemplatesGroup = function renderDohaForumTemplatesGroup(templates, lang, isEnabled) {
  const registered = Array.isArray(window.QNA.dohaForumTemplateOptions) ? window.QNA.dohaForumTemplateOptions : [];
  const available = Array.isArray(templates) ? templates : [];
  const isAr = lang === 'ar';
  const options = registered
    .filter(entry => available.some(tpl => tpl && tpl.id === entry.id))
    .filter(entry => typeof isEnabled !== 'function' || isEnabled(entry.id))
    .map(entry => `<option value="${entry.id}">${isAr ? entry.ar : entry.en}</option>`);
  if (!options.length) return '';
  return `<optgroup label="${isAr ? 'قوالب منتدى الدوحة 2026' : 'Doha Forum 2026 Templates'}">${options.join('')}</optgroup>`;
};
