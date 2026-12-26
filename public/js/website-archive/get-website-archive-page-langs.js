// v3.14.279 — The open section of «ارشيف الموقع»: 'ar' or 'other' from /archive?kind=website&langs=…, '' on every other page.
// Without langs in the address: Arabic, or the other languages when the interface is English. One function per file (QNA rule).
window.QNA = window.QNA || {};

window.QNA.getWebsiteArchivePageLangs = function getWebsiteArchivePageLangs(search, uiLang) {
  const params = new URLSearchParams((typeof search === 'string' ? search : (typeof location !== 'undefined' ? location.search : '')) || '');
  if (params.get('kind') !== 'website') return '';
  const asked = params.get('langs');
  if (asked === 'ar' || asked === 'other') return asked;
  const ui = uiLang || (typeof localStorage !== 'undefined' ? localStorage.getItem('qnaEditorLang') : '');
  return ui === 'en' ? 'other' : 'ar';
};

if (typeof module !== 'undefined' && module.exports) module.exports = window.QNA.getWebsiteArchivePageLangs;
