// Computes the horizontal date position for amir-post on client-side canvas drawing.
// In LTR English mode, mirrors the date from left: 53px to left: 913px (1080 - 53 - 114).
function getAmirDateCoords(meta, item, defaultLeft) {
  if (!meta || meta.name !== 'amir-post') {
    return defaultLeft;
  }

  const contentLang = (item && item.contentLang)
    || (typeof window !== 'undefined' && window.QNA && typeof window.QNA.getContentLanguage === 'function' ? window.QNA.getContentLanguage() : 'ar');

  const isLtr = typeof window !== 'undefined' && window.QNA && typeof window.QNA.isLtrContent === 'function'
    ? window.QNA.isLtrContent(contentLang)
    : ['en', 'fr', 'de', 'es', 'ru'].includes(String(contentLang || '').toLowerCase());

  if (isLtr) {
    const boxWidth = parseFloat(meta.fields && meta.fields.date && meta.fields.date.width) || 114;
    return 1080 - defaultLeft - boxWidth;
  }

  return defaultLeft;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getAmirDateCoords = getAmirDateCoords;
  window.getAmirDateCoords = getAmirDateCoords;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = getAmirDateCoords;
}
