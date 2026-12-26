// Single-function file: Builds the picker group for templates made in Design Studio
window.QNA = window.QNA || {};

// The one group in the gallery that nobody writes by hand.
//
// get-post-template-catalog.js lists the built-in templates literally — id, Arabic name,
// category, colour, tile — which is fine for eight templates that change twice a year and
// hopeless for templates a designer makes on a Tuesday afternoon: the template would exist,
// render correctly, and still be invisible in the picker until someone edited that file and
// deployed it. Since the picker became the way into the gallery, invisible there means
// unusable.
//
// So this group is derived from /api/templates instead. Everything a tile needs is already in
// meta.json (the Arabic name, the English name) or produced by the conversion (preview.png), so
// a published template appears here by existing — and a template pulled back to draft
// disappears the same way, because the server stops listing it.
window.QNA.buildGeneratedTemplatesGroup = function buildGeneratedTemplatesGroup(templates, uiLang) {
  const list = (Array.isArray(templates) ? templates : [])
    // `source`, not `variant`. Several BUILT-IN templates (the UN pair, statements-post) carry
    // variant 'generated' in their own meta.json because they were authored the same way, and
    // filtering on that put them in this group a second time, under the wrong name and with no
    // tile. `source` is set by the server from the folder the template was actually found in,
    // which is the only thing that distinguishes a template made this afternoon from one that
    // shipped in the repository.
    .filter(tpl => tpl && tpl.source === 'generated' && tpl.status === 'published'
      // v3.13.45 — «🆕 New Post Template» templates get their own groups (insert-new-post-template-modal-groups.js).
      && tpl.categoryGroup !== 'new-post-template');
  if (!list.length) return null;

  const isAr = uiLang === 'ar';

  return {
    key: 'generated',
    titleAr: 'Post Template Builder',
    titleEn: 'Post Template Builder',
    icon: '🧩',
    badgeAr: 'مخصص',
    badgeEn: 'Custom',
    color: '#8A1538',
    templates: list.map(tpl => ({
      id: tpl.id,
      nameAr: tpl.displayNameAr || tpl.displayName || tpl.id,
      nameEn: tpl.displayName || tpl.displayNameAr || tpl.id,
      categoryGroup: tpl.categoryGroup || 'generated',
      categoryAr: tpl.categoryAr || 'Post Template Builder',
      categoryEn: tpl.categoryEn || 'Post Template Builder',
      color: '#8A1538',
      icon: '🧩',
      // Generated at conversion time and served from the same folder as the template. A
      // template converted before thumbnails existed has no preview.png; the tile's own
      // error handling is what covers that, not a guess made here.
      bg: tpl.previewImg || '',
      previewImg: tpl.previewImg || '',
      tag: isAr ? 'جديد' : 'New',
      previewUrl: `/sos-qna-editor/preview/${tpl.id}`
    }))
  };
};
