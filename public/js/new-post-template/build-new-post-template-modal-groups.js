window.QNA = window.QNA || {};

// v3.13.45 — the posts-section gallery («القوالب») groups for «🆕 New Post Template»: one group per group name,
// each tile showing the real template (preview.png captured by the Admin page when it was saved).
window.QNA.buildNewPostTemplateModalGroups = function buildNewPostTemplateModalGroups(templates, uiLang) {
  const list = typeof window.QNA.listNewPostTemplatesFromApi === 'function'
    ? window.QNA.listNewPostTemplatesFromApi(templates) : [];
  const isAr = uiLang === 'ar';
  const groups = [];
  const byKey = new Map();
  list.forEach(tpl => {
    const titleAr = tpl.categoryAr || tpl.categoryEn || tpl.displayNameAr || tpl.id;
    const titleEn = tpl.categoryEn || tpl.categoryAr || tpl.displayName || tpl.id;
    let hash = 5381;
    for (const ch of titleAr) hash = ((hash * 33) ^ ch.codePointAt(0)) >>> 0;
    const key = 'npt-' + hash.toString(36);
    if (!byKey.has(key)) {
      const group = { key, titleAr, titleEn, icon: '🆕', badgeAr: titleAr, badgeEn: titleEn, color: '#0f59a4', templates: [] };
      byKey.set(key, group);
      groups.push(group);
    }
    byKey.get(key).templates.push({
      id: tpl.id,
      nameAr: tpl.displayNameAr || tpl.displayName || tpl.id,
      nameEn: tpl.displayName || tpl.displayNameAr || tpl.id,
      categoryGroup: key,
      categoryAr: titleAr,
      categoryEn: titleEn,
      color: '#0f59a4',
      icon: '🔹',
      bg: tpl.previewImg || '',
      previewImg: tpl.previewImg || '',
      tag: tpl.status === 'draft' ? (isAr ? 'مخفي' : 'Hidden') : (isAr ? 'جديد' : 'New'),
      previewUrl: `/sos-qna-editor/preview/${encodeURIComponent(tpl.id)}`
    });
  });
  return groups;
};
