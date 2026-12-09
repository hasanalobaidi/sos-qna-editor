// v3.12.95 — «أسعار أهم العملات»: exporting the Arabic Instagram copy (infographic-currencies-daily) also exports the
// Arabic Story 1080×1920 (infographic-currencies-daily-story) with the SAME fields — one data snapshot, two sizes
// (as «افتتاح / اغلاق البورصة» do). The Story never fetches its own data. Exact ids only; a Story already in the list
// is not added twice. One function per file (Rule A1).

function appendCurrenciesDailyStoryExport(items) {
  if (!Array.isArray(items)) { console.warn('[QNA] «أسعار أهم العملات» Story: export items missing'); return items; }
  let main = null;
  for (const item of items) {
    if (item && item.template === 'infographic-currencies-daily-story') return items;
    if (item && item.template === 'infographic-currencies-daily' && !main) main = item;
  }
  if (!main) return items;
  items.push({ ...main, template: 'infographic-currencies-daily-story',
    filename: String(main.filename || 'qna_currencies_daily').replace(/_(story|en)$/, '') + '_story', isStory: true,
    infographicFields: { ...(main.infographicFields || {}) } });
  return items;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.appendCurrenciesDailyStoryExport = appendCurrenciesDailyStoryExport;
}
if (typeof module !== 'undefined' && module.exports) module.exports = appendCurrenciesDailyStoryExport;
