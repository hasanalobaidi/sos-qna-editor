// «بورصة قطر في أسبوع»: exporting the Arabic Instagram / X copy (infographic-qse-weekly) also exports the Arabic Story
// 1080×1920 (infographic-qse-weekly-story) with the SAME fields — the Instagram copy's export snapshot, typed edits
// included; the Story never fetches. Same rule as the daily «اغلاق البورصة» Story (append-qse-closing-story-export.js).
// Exact ids only (Rule C6); a Story already in the list is not added twice. Returns the same array.
// One function per file (Rule A1).

function appendQseWeeklyStoryExport(items) {
  if (!Array.isArray(items)) { console.warn('[QNA] «بورصة قطر في أسبوع» Story: export items missing'); return items; }
  const main = items.find(item => item && item.template === 'infographic-qse-weekly');
  if (!main || items.some(item => item && item.template === 'infographic-qse-weekly-story')) return items;
  items.push({ ...main, template: 'infographic-qse-weekly-story',
    filename: String(main.filename || 'qna_qse_weekly').replace(/_(story|en)$/, '') + '_story', isStory: true,
    infographicFields: { ...(main.infographicFields || {}) } });
  return items;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.appendQseWeeklyStoryExport = appendQseWeeklyStoryExport;
}
if (typeof module !== 'undefined' && module.exports) module.exports = appendQseWeeklyStoryExport;
