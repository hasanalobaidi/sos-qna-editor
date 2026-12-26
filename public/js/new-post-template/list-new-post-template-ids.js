window.QNA = window.QNA || {};

// v3.13.45 — ids of the «🆕 New Post Template» templates, for the editor's list of valid template ids
// (without it the editor treats a chosen new template as unknown and falls back to the default template).
window.QNA.listNewPostTemplateIds = function listNewPostTemplateIds(templates) {
  return typeof window.QNA.listNewPostTemplatesFromApi === 'function'
    ? window.QNA.listNewPostTemplatesFromApi(templates).map(tpl => tpl.id)
    : [];
};
