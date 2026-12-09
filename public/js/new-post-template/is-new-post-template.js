// v3.13.47 — true only for templates created with the Admin tool «🆕 New Post Template» (ids «un-npt-…»).
// Used where «New Post Template» differs from built-in «un-news-blue» (such as shifting the locked upper edge of
// the photo frame 20 px upward from y=210 to y=190 and expanding the default height from 568 to 588).
export function isNewPostTemplate(idOrMeta) {
  const id = idOrMeta && typeof idOrMeta === 'object'
    ? String(idOrMeta.name || idOrMeta.template || idOrMeta.id || '')
    : String(idOrMeta || '');
  return /^un-npt-[a-z0-9-]+$/.test(id);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.isNewPostTemplate = isNewPostTemplate;
}
