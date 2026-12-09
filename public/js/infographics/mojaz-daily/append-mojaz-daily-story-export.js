// Companion Story export for «موجز الأخبار»: exporting infographic-mojaz-daily (X & Instagram 1080×1350)
// automatically appends infographic-mojaz-daily-story (Story 1080×1920) with the exact same fields.
// Exact template ID match only (Rule C6); never runs on secondary Post items.
// One function per file (Rule A1).

function appendMojazDailyStoryExport(items) {
  if (!Array.isArray(items)) {
    console.warn('[QNA] appendMojazDailyStoryExport: items array missing');
    return items;
  }
  var main = null;
  for (var i = 0; i < items.length; i++) {
    var item = items[i];
    if (item && item.template === 'infographic-mojaz-daily-story') return items;
    if (item && item.template === 'infographic-mojaz-daily' && !item.secondary && !main) {
      main = item;
    }
  }
  if (!main) return items;
  var baseName = String(main.filename || 'qna_mojaz_daily').replace(/_(story|en)$/, '');
  items.push(Object.assign({}, main, {
    template: 'infographic-mojaz-daily-story',
    filename: baseName + '_story',
    isStory: true,
    secondary: false,
    infographicFields: Object.assign({}, main.infographicFields || {})
  }));
  return items;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.appendMojazDailyStoryExport = appendMojazDailyStoryExport;
}
if (typeof module !== 'undefined' && module.exports) module.exports = appendMojazDailyStoryExport;
