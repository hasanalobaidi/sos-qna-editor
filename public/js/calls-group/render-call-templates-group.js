// Renders the الاتصالات (Calls) optgroup from a registry.
//
// This file belongs to the GROUP, not to either template — that is why it lives in its own
// folder. Each call template registers its own option from its own folder
// (register-amir-call-option.js, register-excellency-call-option.js), so adding or removing
// a template never means editing another template's code or this file.
//
// Options are rendered in registration order, which is the script order in index.html.
window.QNA = window.QNA || {};
window.QNA.renderCallTemplatesGroup = function(templates, lang) {
  const registered = Array.isArray(window.QNA.callTemplateOptions) ? window.QNA.callTemplateOptions : [];
  if (!registered.length) return '';
  const isAr = lang === 'ar';
  const available = templates || [];
  const contentLang = (window.QNA && window.QNA.contentLang) || 'ar';
  const matrix = window.QNA && window.QNA.templateAvailabilityMatrix;

  const options = registered.filter(function(entry) {
    if (!matrix) return true;
    if (typeof window.QNA.filterAvailableTemplatesForLang === 'function') {
      return window.QNA.filterAvailableTemplatesForLang(entry.id, contentLang, matrix);
    }
    return true;
  }).map(function(entry) {
    const exists = available.some(function(tpl) { return tpl.id === entry.id; });
    const label = isAr ? entry.ar : entry.en;
    // A registered template whose folder is missing is shown disabled rather than vanishing
    if (!exists) {
      const pending = isAr ? (entry.pendingAr || 'قيد الانجاز') : (entry.pendingEn || 'in progress');
      return '<option value="' + entry.id + '" disabled>' + label + ' / ' + pending + '</option>';
    }
    return '<option value="' + entry.id + '">' + label + '</option>';
  });

  if (!options.length) return '';

  return '<optgroup label="' + (isAr ? 'الاتصالات' : 'Calls') + '">' + options.join('') + '</optgroup>';
};
