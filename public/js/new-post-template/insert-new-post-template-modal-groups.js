window.QNA = window.QNA || {};

// v3.13.45 — puts the «🆕 New Post Template» groups into the posts-section gallery catalogue right after the
// UN group (or at the end when there is none). Changes `catalog` in place.
window.QNA.insertNewPostTemplateModalGroups = function insertNewPostTemplateModalGroups(catalog, templates, uiLang) {
  if (!Array.isArray(catalog) || typeof window.QNA.buildNewPostTemplateModalGroups !== 'function') return;
  const groups = window.QNA.buildNewPostTemplateModalGroups(templates, uiLang)
    .filter(group => !catalog.some(existing => existing && existing.key === group.key));
  if (!groups.length) return;
  const unIndex = catalog.findIndex(group => group && group.key === 'un');
  catalog.splice(unIndex >= 0 ? unIndex + 1 : catalog.length, 0, ...groups);
};
