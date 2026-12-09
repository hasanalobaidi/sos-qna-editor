// Renders the قوالب الأمم المتحدة (UN Templates) optgroup from the registry.
window.QNA = window.QNA || {};

window.QNA.renderUnTemplatesGroup = function(templates, lang) {
  const registered = Array.isArray(window.QNA.unTemplateOptions) ? window.QNA.unTemplateOptions : [];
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
    if (!exists) {
      const pending = isAr ? 'قيد الانجاز' : 'in progress';
      return '<option value="' + entry.id + '" disabled>' + label + ' / ' + pending + '</option>';
    }
    return '<option value="' + entry.id + '">' + label + '</option>';
  });

  if (!options.length) return '';

  return '<optgroup label="' + (isAr ? 'قوالب الأمم المتحدة' : 'UN Templates') + '">' + options.join('') + '</optgroup>';
};
