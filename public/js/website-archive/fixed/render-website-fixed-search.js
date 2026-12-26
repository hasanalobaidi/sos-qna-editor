// v3.14.281 (Hasan, 2026-12-26) — The search box of «ثوابت الموقع › قطر › الوزارات», in both language sections. Finds a post by
// any part of its name, in Arabic or English, while typing. Called before and after the cards are drawn: the text stays
// during the page's automatic refresh. Removed in the other sections. One function per file (QNA rule).
window.QNA = window.QNA || {};

window.QNA.renderWebsiteFixedSearch = function renderWebsiteFixedSearch(grid, files, section, uiLang) {
  let box = document.getElementById('websiteFixedSearch');
  if (section !== 'ministries') { if (box) box.remove(); return; }
  const en = uiLang === 'en';
  if (!box) {
    box = document.createElement('div');
    box.id = 'websiteFixedSearch';
    box.className = 'website-fixed-search';
    const field = document.createElement('input');
    field.type = 'search';
    field.dir = 'auto';
    field.autocomplete = 'off';
    field.placeholder = en ? '🔍 Search for a ministry or government body…' : '🔍 ابحث عن وزارة أو جهة حكومية…';
    field.setAttribute('aria-label', en ? 'Search for a ministry or government body' : 'ابحث عن وزارة أو جهة حكومية');
    const status = document.createElement('p');
    status.className = 'website-fixed-search__none';
    status.setAttribute('role', 'status');
    box.append(field, status);
    grid.parentNode.insertBefore(box, grid);
  }
  const input = box.querySelector('input');
  const apply = () => {
    const words = window.QNA.normalizeWebsiteSearchText(input.value).split(' ').filter(Boolean);
    let shown = 0;
    files.filter(f => f.metadata && f.metadata.fixedSection === section).forEach((f) => {
      const m = f.metadata;
      const text = window.QNA.normalizeWebsiteSearchText([m.fixedName, m.headline, m.searchText].filter(Boolean).join(' '));
      const match = words.every(w => text.includes(w));
      const card = document.getElementById(`card-${f.id}`);
      if (card) card.classList.toggle('website-fixed-hidden', !match);
      if (match) shown += 1;
    });
    box.querySelector('p').textContent = shown ? '' : (en ? 'Nothing found with this name.' : 'لا توجد جهة بهذا الاسم.');
  };
  input.oninput = apply;
  apply();
};
