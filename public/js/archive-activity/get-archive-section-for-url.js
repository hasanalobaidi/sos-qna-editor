// v3.11.37 — Which archive a page or file URL belongs to: 'infographics' (/infographics-archive…),
// 'posts' (/archive…), or '' for anything else. Exact path prefixes, not substrings.
// One function per file (QNA rule).
function getArchiveSectionForUrl(url) {
  let path = '';
  let u = null;
  try { u = new URL(String(url || ''), window.location.href); path = u.pathname; } catch (_) { return ''; }
  // v3.14.168: «ارشيف الموقع» = /archive?kind=website (page) and /website-archive/… (its files).
  if (path === '/website-archive' || path.startsWith('/website-archive/')) return 'website';
  if ((path === '/archive' || path === '/archive/') && u.searchParams.get('kind') === 'website') return 'website';
  if (path === '/infographics-archive' || path.startsWith('/infographics-archive/')) return 'infographics';
  if (path === '/archive' || path.startsWith('/archive/')) return 'posts';
  return '';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getArchiveSectionForUrl = getArchiveSectionForUrl;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getArchiveSectionForUrl;
