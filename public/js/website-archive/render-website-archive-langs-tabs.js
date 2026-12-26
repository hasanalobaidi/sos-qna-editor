// v3.14.279 (Hasan, 2026-12-26) — The two main tabs of «ارشيف الموقع»: «القسم العربي» and «اللغات الأخرى». In «ثوابت الموقع»
// they keep its open section (each language section has its own fixed posts). Also sets the cards' direction.
// Drawn again by the caller when the open fixed section changes. One function per file (QNA rule).
window.QNA = window.QNA || {};

window.QNA.renderWebsiteArchiveLangsTabs = function renderWebsiteArchiveLangsTabs(grid, langs, fixedSection, uiLang) {
  const en = uiLang === 'en';
  let bar = document.getElementById('websiteLangsTabs');
  if (!bar) {
    bar = document.createElement('nav');
    bar.id = 'websiteLangsTabs';
    bar.className = 'website-langs-tabs';
    bar.setAttribute('aria-label', en ? 'Website archive sections' : 'أقسام ارشيف الموقع');
    grid.parentNode.insertBefore(bar, document.getElementById('websiteFixedEntry') || grid);
  }
  bar.textContent = '';
  [
    { id: 'ar', title: en ? 'Arabic section' : 'القسم العربي', note: 'العربية' },
    { id: 'other', title: en ? 'Other languages' : 'اللغات الأخرى', note: 'English · Français · Español · Deutsch · Русский' }
  ].forEach((tab) => {
    const link = document.createElement('a');
    link.className = 'website-langs-tabs__tab' + (tab.id === langs ? ' is-active' : '');
    link.dataset.langs = tab.id;
    link.href = window.QNA.getWebsiteArchivePageUrl(tab.id, fixedSection);
    if (tab.id === langs) link.setAttribute('aria-current', 'page');
    const title = document.createElement('span');
    title.className = 'website-langs-tabs__title';
    title.textContent = tab.title;
    const note = document.createElement('span');
    note.className = 'website-langs-tabs__note';
    note.dir = tab.id === 'ar' ? 'rtl' : 'ltr';
    note.textContent = tab.note;
    link.append(title, note);
    bar.appendChild(link);
  });
  grid.dir = langs === 'other' ? 'ltr' : 'rtl';
};
