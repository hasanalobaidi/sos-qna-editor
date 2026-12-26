// v3.14.86 — «موجز الأخبار» editor preview only: when the boxes no longer fit above the ships because EMPTY boxes show
// the long grey sample text (the editor now lets staff add a box as long as real texts fit — Hasan: «the text size
// does allow to add more boxes»), the empty boxes show a short one-line sample without the sample city tab instead.
// Never used on renderMode=1 exports (empty boxes are not exported at all). Returns a new items list.
// Pure (Rule B1), one function per file (Rule A1).

function shrinkMojazPreviewItems(items) {
  return (Array.isArray(items) ? items : []).map(function (it, i) {
    if (!it || !it.__isPreviewBody) return it;
    return Object.assign({}, it, {
      text: Array(3).fill('نص الخبر ' + (i + 1)).join(' '), // v3.14.278: the box number
      city: it.__isPreviewCity ? '' : it.city
    });
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.shrinkMojazPreviewItems = shrinkMojazPreviewItems;
}
if (typeof module !== 'undefined' && module.exports) module.exports = shrinkMojazPreviewItems;
