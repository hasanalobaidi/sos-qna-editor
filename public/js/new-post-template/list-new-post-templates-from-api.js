window.QNA = window.QNA || {};

// v3.13.45 — the templates made with «🆕 New Post Template», picked out of the /api/templates answer
// (source 'generated' + categoryGroup 'new-post-template'). The server already leaves drafts out for
// everyone but the Admin.
window.QNA.listNewPostTemplatesFromApi = function listNewPostTemplatesFromApi(templates) {
  return (Array.isArray(templates) ? templates : [])
    .filter(tpl => tpl && tpl.source === 'generated' && tpl.categoryGroup === 'new-post-template'
      && /^un-npt-[a-z0-9-]+$/.test(String(tpl.id || '')));
};
