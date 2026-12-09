// v3.11.37 — Which archive a page or file URL belongs to: 'infographics' (/infographics-archive…),
// 'posts' (/archive…), or '' for anything else. Exact path prefixes, not substrings.
// One function per file (QNA rule).
function getArchiveSectionForUrl(url) {
  let path = '';
  try { path = new URL(String(url || ''), window.location.href).pathname; } catch (_) { return ''; }
  if (path === '/infographics-archive' || path.startsWith('/infographics-archive/')) return 'infographics';
  if (path === '/archive' || path.startsWith('/archive/')) return 'posts';
  return '';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getArchiveSectionForUrl = getArchiveSectionForUrl;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getArchiveSectionForUrl;
