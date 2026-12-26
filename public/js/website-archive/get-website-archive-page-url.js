// v3.14.279 — Address of a page of «ارشيف الموقع»: langs 'ar' | 'other'; fixedSection = a «ثوابت الموقع» section id, or ''.
// One function per file (QNA rule).
window.QNA = window.QNA || {};

window.QNA.getWebsiteArchivePageUrl = function getWebsiteArchivePageUrl(langs, fixedSection) {
  return `/archive?kind=website&langs=${langs === 'other' ? 'other' : 'ar'}${fixedSection ? `&view=fixed&section=${encodeURIComponent(fixedSection)}` : ''}`;
};

if (typeof module !== 'undefined' && module.exports) module.exports = window.QNA.getWebsiteArchivePageUrl;
