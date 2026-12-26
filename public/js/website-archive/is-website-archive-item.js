// v3.14.161 — An archive item made on a QND «قوالب الموقع» website template (Hasan, 2026-12-11: these go to
// «ارشيف الموقع» only). Decided by the saved template id — exact ids, never a substring.
window.QNA = window.QNA || {};

window.QNA.isWebsiteArchiveItem = function isWebsiteArchiveItem(item) {
  const template = item && item.metadata && item.metadata.template;
  return ['qnd2026-website-news', 'qnd2026-website-amir',
  'website-general', 'website-amir', 'website-amir-call', 'website-pm-call', 'website-flags'].includes(String(template || ''));
};

if (typeof module !== 'undefined' && module.exports) module.exports = window.QNA.isWebsiteArchiveItem;
