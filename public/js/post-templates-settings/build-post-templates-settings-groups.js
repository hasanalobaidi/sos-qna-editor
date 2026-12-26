window.QNA = window.QNA || {};

// v3.13.46 — «Post Templates Settings»: every post template, in the same groups as the posts-section gallery
// (51, Amir / ruling family, calls, UN, then the «🆕 New Post Template» groups, the Post Template Builder group,
// and «أخرى» for any other post template the server lists). `templates` = the /api/templates answer.
// Each item: { id, nameAr, nameEn, thumb, kind: 'builtin' | 'builder' | 'npt' }.
window.QNA.buildPostTemplatesSettingsGroups = function buildPostTemplatesSettingsGroups(templates, uiLang) {
  const list = Array.isArray(templates) ? templates : [];
  const thumb = (url) => (typeof window.QNA.getPostTemplateThumbUrl === 'function' ? window.QNA.getPostTemplateThumbUrl(url) : url) || '';
  const seen = new Set();
  const groups = [];
  const push = (key, titleAr, titleEn, items, kind) => {
    const rows = (items || []).filter((t) => t && t.id && !seen.has(t.id)).map((t) => {
      seen.add(t.id);
      return { id: t.id, nameAr: t.nameAr || t.id, nameEn: t.nameEn || t.nameAr || t.id, thumb: thumb(t.previewImg || t.bg), kind: kind(t) };
    });
    if (rows.length) groups.push({ key, titleAr, titleEn, templates: rows });
  };
  const isNpt = (t) => /^un-npt-[a-z0-9-]+$/.test(String(t.id || ''));
  const catalog = typeof window.QNA.getPostTemplateCatalog === 'function' ? window.QNA.getPostTemplateCatalog(uiLang) : [];
  catalog.forEach((g) => push(g.key, g.titleAr, g.titleEn, g.templates, () => 'builtin'));
  const npt = typeof window.QNA.buildNewPostTemplateModalGroups === 'function' ? window.QNA.buildNewPostTemplateModalGroups(list, uiLang) : [];
  npt.forEach((g) => push(g.key, '🆕 ' + g.titleAr, '🆕 ' + g.titleEn, g.templates, () => 'npt'));
  const builder = typeof window.QNA.buildGeneratedTemplatesGroup === 'function' ? window.QNA.buildGeneratedTemplatesGroup(list, uiLang) : null;
  if (builder) push('generated', builder.titleAr, builder.titleEn, builder.templates, () => 'builder');
  const others = list
    .filter((t) => t && t.id && !seen.has(t.id) && !String(t.id).startsWith('infographic-') && t.id !== 'new-templates-51')
    .map((t) => ({ id: t.id, nameAr: t.displayNameAr || t.displayName || t.id, nameEn: t.displayName || t.id, previewImg: t.previewImg || '', source: t.source }));
  push('other', 'قوالب أخرى', 'Other templates', others, (t) => (isNpt(t) ? 'npt' : (t.source === 'generated' ? 'builder' : 'builtin')));
  return groups;
};
