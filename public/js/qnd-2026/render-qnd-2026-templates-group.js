// QND 2026 — Renders the «قوالب اليوم الوطني 2026» optgroup of the template dropdown (right before Doha Forum).
window.QNA = window.QNA || {};

window.QNA.renderQndTemplatesGroup = function renderQndTemplatesGroup(templates, lang, isEnabled) {
  const registered = Array.isArray(window.QNA.qndTemplateOptions) ? window.QNA.qndTemplateOptions : [];
  const available = Array.isArray(templates) ? templates : [];
  const isAr = lang === 'ar';
  const options = registered
    .filter(entry => available.some(tpl => tpl && tpl.id === entry.id))
    .filter(entry => typeof isEnabled !== 'function' || isEnabled(entry.id))
    .map(entry => `<option value="${entry.id}">${isAr ? entry.ar : entry.en}</option>`);
  if (!options.length) return '';
  return `<optgroup label="${isAr ? 'قوالب اليوم الوطني 2026' : 'Qatar National Day 2026 Templates'}">${options.join('')}</optgroup>`;
};
