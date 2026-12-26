// «أسعار المعادن في الأسبوع»: exporting the Arabic Instagram / X copy (infographic-metals-weekly) also exports the Arabic
// Story 1080×1920 (infographic-metals-weekly-story) with the SAME fields — the Instagram copy's export snapshot, typed
// edits included; the Story never fetches. Exact ids (Rule C6); a Story already in the list is not added twice.
// Returns the same array. One function per file (Rule A1).

function appendMetalsWeeklyStoryExport(items) {
  if (!Array.isArray(items)) { console.warn('[QNA] «أسعار المعادن في الأسبوع» Story: export items missing'); return items; }
  const main = items.find(item => item && item.template === 'infographic-metals-weekly');
  if (!main || items.some(item => item && item.template === 'infographic-metals-weekly-story')) return items;
  items.push({ ...main, template: 'infographic-metals-weekly-story',
    filename: String(main.filename || 'qna_metals_weekly').replace(/_(story|en)$/, '') + '_story', isStory: true,
    infographicFields: { ...(main.infographicFields || {}) } });
  return items;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.appendMetalsWeeklyStoryExport = appendMetalsWeeklyStoryExport;
}
if (typeof module !== 'undefined' && module.exports) module.exports = appendMetalsWeeklyStoryExport;
