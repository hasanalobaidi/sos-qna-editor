// v3.13.62 — «أسعار المعادن في الأسبوع» (redesign): write the week's 11 values (headline, week_date, and per metal
// pct / start / end) into the editor's inputs, each with 'input' + 'change' so panel, preview and export see the same
// values. Only the keys given are written. Returns { ok, count, missing:[keys] }. One function per file (Rule A1).

function applyMetalsWeeklyRangeFields(fields) {
  const allowed = ['headline', 'week_date', 'pct1', 'start1', 'end1', 'pct2', 'start2', 'end2', 'pct0', 'start0', 'end0'];
  const keys = Object.keys(fields || {}).filter(key => allowed.includes(key));
  let count = 0;
  const missing = [];
  for (const key of keys) {
    const input = document.getElementById('info_field_' + key);
    if (!input) { missing.push(key); console.warn('[QNA] «أسعار المعادن في الأسبوع» input missing: ' + key); continue; }
    input.value = String(fields[key] == null ? '' : fields[key]);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
    count++;
  }
  if (typeof window.syncInfographicFrame === 'function') {
    try { window.syncInfographicFrame(); } catch (error) { console.warn('[QNA] syncInfographicFrame failed', error); }
  }
  return { ok: keys.length > 0 && missing.length === 0, count, missing };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyMetalsWeeklyRangeFields = applyMetalsWeeklyRangeFields;
}
if (typeof module !== 'undefined' && module.exports) module.exports = applyMetalsWeeklyRangeFields;
