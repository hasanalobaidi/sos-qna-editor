window.QNA = window.QNA || {};

/**
 * getCurrentArchiveNavId
 * Maps an archive page path to its nav link id. Exact path match only
 * ("/archive" must not match "/infographics-archive" or "/design-archive").
 *
 * @param {string} [pathname] Defaults to location.pathname
 * @returns {string} 'posts' | 'infographics' | 'video' | 'website' | 'design' | ''
 */
function getCurrentArchiveNavId(pathname) {
  const given = typeof pathname === 'string' ? pathname : '';
  // v3.14.167 (Carbon review): a given URL may carry its query («/archive?kind=website») — split it off here.
  const qIdx = given.indexOf('?');
  const raw = typeof pathname === 'string' ? (qIdx >= 0 ? given.slice(0, qIdx) : given) : (typeof location !== 'undefined' ? location.pathname : '');
  const givenSearch = qIdx >= 0 ? given.slice(qIdx) : '';
  const path = String(raw || '').replace(/\/+$/, '').replace(/\.html$/, '');
  const map = {
    '/archive': 'posts',
    '/sos-qna-editor/public/archive-view': 'posts',
    '/infographics-archive': 'infographics',
    '/sos-qna-editor/public/infographics-archive-view': 'infographics',
    '/video-archive': 'video',
    '/sos-qna-editor/public/video-archive': 'video',
    '/design-archive': 'design',
    '/sos-qna-editor/public/design-archive-view': 'design'
  };
  // v3.14.161: «ارشيف الموقع» = /archive?kind=website (exact value) — only when reading the live page (no path given).
  if (map[path] === 'posts' && givenSearch && new URLSearchParams(givenSearch).get('kind') === 'website') return 'website';
  if (map[path] === 'posts' && typeof pathname !== 'string' && typeof location !== 'undefined'
    && new URLSearchParams(location.search || '').get('kind') === 'website') return 'website';
  return map[path] || '';
}

window.QNA.getCurrentArchiveNavId = getCurrentArchiveNavId;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = getCurrentArchiveNavId;
}
