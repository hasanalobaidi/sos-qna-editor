// «التداولات العقارية الأسبوعية» (infographic-realestate-weekly): write the week's 11 values into the editor's inputs,
// dispatching 'input' and 'change' on each so the form, preview iframe and export state stay in sync.
// Returns { ok, count, missing:[keys] }. One function per file (Rule A1).

function applyRealestateWeeklyFields(fields) {
  const allowed = [
    'week_range',
    'total_value',
    'total_deals',
    'top_value_municipality',
    'top_value_amount',
    'top_deals_municipality',
    'top_deals_count',
    'vacant_land',
    'residence',
    'mixed_building',
    'residential_units'
  ];
  const keys = Object.keys(fields || {}).filter(key => allowed.includes(key));
  let count = 0;
  const missing = [];
  for (const key of keys) {
    const input = document.getElementById('info_field_' + key);
    if (!input) {
      missing.push(key);
      console.warn('[QNA] «التداولات العقارية الأسبوعية» input missing: ' + key);
      continue;
    }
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
  window.QNA.applyRealestateWeeklyFields = applyRealestateWeeklyFields;
}
if (typeof module !== 'undefined' && module.exports) module.exports = applyRealestateWeeklyFields;
