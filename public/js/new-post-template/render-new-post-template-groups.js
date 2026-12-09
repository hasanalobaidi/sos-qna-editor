window.QNA = window.QNA || {};

// v3.13.45 — the editor's template dropdown: one <optgroup> per group name chosen in «🆕 New Post Template»
// (e.g. «الانتخابات الأمريكية»), in the order the groups were made. `isEnabled` is the editor's own
// per-language availability check. Returns '' when there is nothing to show.
window.QNA.renderNewPostTemplateGroups = function renderNewPostTemplateGroups(templates, uiLang, isEnabled) {
  const list = typeof window.QNA.listNewPostTemplatesFromApi === 'function'
    ? window.QNA.listNewPostTemplatesFromApi(templates) : [];
  const isAr = uiLang === 'ar';
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const groups = new Map();
  list.forEach(tpl => {
    if (typeof isEnabled === 'function' && !isEnabled(tpl.id)) return;
    const label = isAr ? (tpl.categoryAr || tpl.categoryEn) : (tpl.categoryEn || tpl.categoryAr);
    if (!groups.has(label)) groups.set(label, []);
    const name = isAr ? (tpl.displayNameAr || tpl.displayName || tpl.id) : (tpl.displayName || tpl.displayNameAr || tpl.id);
    const draft = tpl.status === 'draft' ? (isAr ? ' (مخفي)' : ' (hidden)') : '';
    groups.get(label).push(`<option value="${esc(tpl.id)}">${esc(name + draft)}</option>`);
  });
  let html = '';
  groups.forEach((options, label) => {
    html += `<optgroup label="${esc(label)}">${options.join('')}</optgroup>`;
  });
  return html;
};
