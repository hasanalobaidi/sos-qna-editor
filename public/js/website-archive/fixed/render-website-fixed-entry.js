// v3.14.271 (Hasan, 2026-12-26: «when we open the website archive, we will see the button») — the «ثوابت الموقع» button under
// the line of the archives, only inside «ارشيف الموقع»; marked as open on its own page. One function per file (QNA rule).
window.QNA = window.QNA || {};

window.QNA.renderWebsiteFixedEntry = function renderWebsiteFixedEntry(grid, section, uiLang, langs) {
  if (document.getElementById('websiteFixedEntry')) return;
  const link = document.createElement('a');
  link.id = 'websiteFixedEntry';
  link.className = 'website-fixed-entry' + (section ? ' is-active' : '');
  link.href = window.QNA.getWebsiteArchivePageUrl(langs, 'general'); // v3.14.279: the fixed posts of the open language section
  if (section) link.setAttribute('aria-current', 'page');
  link.textContent = uiLang === 'en' ? '📌 Fixed website posts' : '📌 ثوابت الموقع';
  grid.parentNode.insertBefore(link, grid);
};
