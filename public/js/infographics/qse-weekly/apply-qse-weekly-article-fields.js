// «بورصة قطر في أسبوع»: write ONLY the figures read from QNA's weekly article (parseQseWeeklyArticle → change_points,
// change_percent, and index when exact) into the editor's inputs, each with an 'input' + 'change' event so the panel,
// preview and export see the same values. Every other field — the exchange's volume / value / trades / counters /
// companies, or what the editor typed — is left exactly as it is (unlike applyStockWeeklyData, which fills a whole week).
// Returns { ok, count, missing:[keys] }. One function per file (Rule A1).

function applyQseWeeklyArticleFields(fields) {
  const allowed = ['change_points', 'change_percent', 'index'];
  const keys = Object.keys(fields || {}).filter(key => allowed.includes(key) && String(fields[key] || '').trim());
  if (!keys.length) { console.warn('[QNA] «بورصة قطر في أسبوع»: no article figures to apply'); return { ok: false, count: 0, missing: [] }; }
  let count = 0;
  const missing = [];
  for (const key of keys) {
    const input = document.getElementById('info_field_' + key);
    if (!input) { missing.push(key); console.warn('[QNA] «بورصة قطر في أسبوع» input missing: ' + key); continue; }
    input.value = String(fields[key]);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
    count++;
  }
  if (typeof window.syncInfographicFrame === 'function') {
    try { window.syncInfographicFrame(); } catch (error) { console.warn('[QNA] syncInfographicFrame failed', error); }
  }
  return { ok: missing.length === 0 && count === keys.length, count, missing };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyQseWeeklyArticleFields = applyQseWeeklyArticleFields;
}
if (typeof module !== 'undefined' && module.exports) module.exports = applyQseWeeklyArticleFields;
