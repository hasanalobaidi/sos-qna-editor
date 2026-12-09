// v3.10.55 — «افتتاحية البورصة»: when the export list holds the English Story copy
// (infographic-stock-opening-story-en — automatic companion or edited English), add the English
// Instagram copy (infographic-stock-opening-en, 1080x1350) with the SAME English fields, placed just
// before the Story. No English Story (skipped + warned) → no English Instagram either.
// Runs after formatEnglishFixedExportItems, so the numbers are already in English (LTR) order.
// One function per file (Rule A1).

function appendStockOpeningEnglishInstaExport(items) {
  if (!Array.isArray(items)) return items;
  if (items.some(function (item) { return item && item.template === 'infographic-stock-opening-en'; })) return items;
  var storyIndex = -1;
  items.forEach(function (item, i) { if (storyIndex === -1 && item && item.template === 'infographic-stock-opening-story-en') storyIndex = i; });
  if (storyIndex === -1) return items;
  var story = items[storyIndex];
  var base = String(story.filename || 'qna_stock_opening_story_en').replace(/_story_en$/, '').replace(/_en$/, '').replace(/_story$/, '');
  var insta = Object.assign({}, story, {
    template: 'infographic-stock-opening-en',
    filename: base + '_en',
    orientation: 'ltr',
    isStory: false,
    infographicFields: Object.assign({}, story.infographicFields || {})
  });
  items.splice(storyIndex, 0, insta);
  return items;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.appendStockOpeningEnglishInstaExport = appendStockOpeningEnglishInstaExport;
}
if (typeof module !== 'undefined' && module.exports) module.exports = appendStockOpeningEnglishInstaExport;
