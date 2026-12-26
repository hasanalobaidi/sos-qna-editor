// The «قوالب الموقع» optgroup of the template dropdown, right after «القوالب الجديدة 51» (Hasan, 2026-12-20).
window.QNA = window.QNA || {};

window.QNA.renderWebsiteTemplatesGroup = function renderWebsiteTemplatesGroup(templates, lang, isEnabled) {
  const registered = Array.isArray(window.QNA.websiteTemplateOptions) ? window.QNA.websiteTemplateOptions : [];
  const available = Array.isArray(templates) ? templates : [];
  const isAr = lang === 'ar';
  const options = registered
    .filter(entry => available.some(tpl => tpl && tpl.id === entry.id))
    .filter(entry => typeof isEnabled !== 'function' || isEnabled(entry.id))
    .map(entry => `<option value="${entry.id}">${isAr ? entry.ar : entry.en}</option>`);
  if (!options.length) return '';
  return `<optgroup label="${isAr ? 'قوالب الموقع' : 'Website Templates'}">${options.join('')}</optgroup>`;
};
