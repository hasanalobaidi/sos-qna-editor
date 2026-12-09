// v3.10.67 — «بورصة قطر في أسبوع»: write a fetched week into the editor's input fields.
// Every field is written through its own input + an 'input' event, so the panel, window.infographicValues,
// the per-template store, the preview and the export all see exactly the same values.
// All ranking rows are emptied first: if a week has fewer than five winners/losers, a row from the
// previously shown week can never survive under the new week.
// Returns { ok, count, missing:[keys] }; count must equal the number of values supplied.
// One function per file (QNA rule).

function applyStockWeeklyData(data) {
  if (!data || typeof data !== 'object' || !data.fields) {
    console.warn('[QNA] applyStockWeeklyData: no data');
    return { ok: false, count: 0, missing: [] };
  }
  var values = {};
  for (var i = 0; i < 5; i++) {
    values['gainer_name_' + i] = '';
    values['gainer_pct_' + i] = '';
    values['loser_name_' + i] = '';
    values['loser_pct_' + i] = '';
  }
  Object.keys(data.fields).forEach(function (key) { values[key] = String(data.fields[key]); });
  (Array.isArray(data.gainers) ? data.gainers : []).slice(0, 5).forEach(function (row, index) {
    values['gainer_name_' + index] = String(row.name || '');
    values['gainer_pct_' + index] = String(row.pct || '');
  });
  (Array.isArray(data.losers) ? data.losers : []).slice(0, 5).forEach(function (row, index) {
    values['loser_name_' + index] = String(row.name || '');
    values['loser_pct_' + index] = String(row.pct || '');
  });

  var count = 0;
  var missing = [];
  Object.keys(values).forEach(function (key) {
    var input = document.getElementById('info_field_' + key);
    if (!input) {
      missing.push(key);
      console.warn('[QNA] Stock weekly input missing: ' + key);
      return;
    }
    input.value = values[key];
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
    if (values[key] !== '') count++;
  });
  if (typeof window.syncInfographicFrame === 'function') {
    try { window.syncInfographicFrame(); } catch (error) { console.warn('[QNA] syncInfographicFrame failed', error); }
  }
  return { ok: missing.length === 0 && count > 0, count: count, missing: missing };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyStockWeeklyData = applyStockWeeklyData;
}
if (typeof module !== 'undefined' && module.exports) module.exports = applyStockWeeklyData;
