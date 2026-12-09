function resolveVideoArchiveLinkForItem(item) {
  const check = (typeof window !== 'undefined' && window.QNA && window.QNA.isLanguagesUnitVideoItem)
    || (typeof require === 'function' ? require('./is-languages-unit-video-item') : null);
  if (check && check(item)) {
    return '/video-archive?page=languages';
  }
  return '/video-archive';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.resolveVideoArchiveLinkForItem = resolveVideoArchiveLinkForItem;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = resolveVideoArchiveLinkForItem;
}
