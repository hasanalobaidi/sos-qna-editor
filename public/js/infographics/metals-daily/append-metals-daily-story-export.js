// v3.12.96 — «أسعار المعادن اليوم»: exporting the Arabic Instagram copy (infographic-metals-daily) also exports the
// Arabic Story 1080×1920 (infographic-metals-daily-story) with the SAME fields (date, six prices, three changes) —
// one data snapshot, two sizes. The Story never fetches its own data. Exact ids only; a Story already in the list is
// not added twice. One function per file (Rule A1).

function appendMetalsDailyStoryExport(items) {
  if (!Array.isArray(items)) { console.warn('[QNA] «أسعار المعادن اليوم» Story: export items missing'); return items; }
  let main = null;
  for (const item of items) {
    if (item && item.template === 'infographic-metals-daily-story') return items;
    if (item && item.template === 'infographic-metals-daily' && !main) main = item;
  }
  if (!main) return items;
  items.push({ ...main, template: 'infographic-metals-daily-story',
    filename: String(main.filename || 'qna_metals_daily').replace(/_(story|en)$/, '') + '_story', isStory: true,
    infographicFields: { ...(main.infographicFields || {}) } });
  return items;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.appendMetalsDailyStoryExport = appendMetalsDailyStoryExport;
}
if (typeof module !== 'undefined' && module.exports) module.exports = appendMetalsDailyStoryExport;
