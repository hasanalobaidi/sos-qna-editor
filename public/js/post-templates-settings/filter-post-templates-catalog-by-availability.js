window.QNA = window.QNA || {};

// v3.13.46 — the posts-section gallery («القوالب») leaves out every template that is OFF for the current content
// language in the availability matrix — which is where «Post Templates Settings» puts hidden and deleted
// templates (and where the Admin's per-language switches already lived; the dropdown always obeyed them).
// Changes `catalog` in place.
window.QNA.filterPostTemplatesCatalogByAvailability = function filterPostTemplatesCatalogByAvailability(catalog) {
  const matrix = window.QNA.templateAvailabilityMatrix;
  if (!Array.isArray(catalog) || !matrix) return;
  const lang = String(window.QNA.contentLang || 'ar').toLowerCase();
  const isOn = (id) => (typeof window.QNA.filterAvailableTemplatesForLang === 'function'
    ? window.QNA.filterAvailableTemplatesForLang(id, lang, matrix)
    : !(matrix[lang] && matrix[lang][id] === false));
  catalog.forEach((group) => {
    if (group && Array.isArray(group.templates)) group.templates = group.templates.filter((t) => t && isOn(t.id));
  });
};
