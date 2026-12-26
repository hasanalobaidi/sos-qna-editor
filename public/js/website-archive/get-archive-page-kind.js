// v3.14.161 — «ارشيف الموقع» (Hasan, 2026-12-11): the posts archive page in website mode is /archive?kind=website.
// Returns 'website' there, 'posts' everywhere else. Exact value only (kind=website, not «website-x»).
window.QNA = window.QNA || {};

window.QNA.getArchivePageKind = function getArchivePageKind(search) {
  const raw = typeof search === 'string' ? search : (typeof location !== 'undefined' ? location.search : '');
  let kind = '';
  try { kind = new URLSearchParams(raw || '').get('kind') || ''; } catch (_) { kind = ''; }
  return kind === 'website' ? 'website' : 'posts';
};

if (typeof module !== 'undefined' && module.exports) module.exports = window.QNA.getArchivePageKind;
