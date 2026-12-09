window.QNA = window.QNA || {};

/**
 * getCurrentArchiveNavId
 * Maps an archive page path to its nav link id. Exact path match only
 * ("/archive" must not match "/infographics-archive" or "/design-archive").
 *
 * @param {string} [pathname] Defaults to location.pathname
 * @returns {string} 'posts' | 'infographics' | 'video' | 'design' | ''
 */
function getCurrentArchiveNavId(pathname) {
  const raw = typeof pathname === 'string' ? pathname : (typeof location !== 'undefined' ? location.pathname : '');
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
  return map[path] || '';
}

window.QNA.getCurrentArchiveNavId = getCurrentArchiveNavId;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = getCurrentArchiveNavId;
}
