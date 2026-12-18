// Companion Story export for «افتتاحيات الصحف»: exporting infographic-editorials-daily (1080×1350)
// automatically appends infographic-editorials-daily-story (Story 1080×1920) with the exact same fields.
// Exact template ID match only (Rule C6); never runs on secondary Post items.
// One function per file (Rule A1).

function appendEditorialsDailyStoryExport(items) {
  if (!Array.isArray(items)) {
    console.warn('[QNA] appendEditorialsDailyStoryExport: items array missing');
    return items;
  }
  var main = null;
  for (var i = 0; i < items.length; i++) {
    var item = items[i];
    if (item && item.template === 'infographic-editorials-daily-story') return items;
    if (item && item.template === 'infographic-editorials-daily' && !item.secondary && !main) {
      main = item;
    }
  }
  if (!main) return items;
  var baseName = String(main.filename || 'qna_editorials_daily').replace(/_(story|en)$/, '');
  items.push(Object.assign({}, main, {
    template: 'infographic-editorials-daily-story',
    filename: baseName + '_story',
    isStory: true,
    secondary: false,
    infographicFields: Object.assign({}, main.infographicFields || {})
  }));
  return items;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.appendEditorialsDailyStoryExport = appendEditorialsDailyStoryExport;
}
if (typeof module !== 'undefined' && module.exports) module.exports = appendEditorialsDailyStoryExport;
