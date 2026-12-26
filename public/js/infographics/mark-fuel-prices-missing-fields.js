// v3.10.24 — After an automatic fuel prices pull, empties and marks in red every field the source did
// NOT provide, so last month's value can never stay in place looking current.
// `missing` = keys among month, price95, price91, priceDiesel, summary. Marks from a previous pull
// are cleared first. Returns the Arabic names of the fields left for the editor.
// One function per file (QNA rule).

function markFuelPricesMissingFields(missing, container) {
  var LABELS = { month: 'الشهر', price95: 'سعر سوبر 95', price91: 'سعر ممتاز 91', priceDiesel: 'سعر الديزل', summary: 'البيان السفلي' };
  var root = container || document;
  Array.prototype.forEach.call(root.querySelectorAll('.qna-fuel-missing-note'), function(n) { n.remove(); });
  Object.keys(LABELS).forEach(function(key) {
    var input = document.getElementById('info_field_' + key);
    if (input) { input.style.outline = ''; input.removeAttribute('aria-invalid'); }
  });

  var names = [];
  (missing || []).forEach(function(key) {
    if (!LABELS[key]) return;
    var input = document.getElementById('info_field_' + key);
    if (!input) return;
    input.value = '';
    window.infographicValues = window.infographicValues || {};
    window.infographicValues[key] = '';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
    input.style.outline = '2px solid #c5192d';
    input.setAttribute('aria-invalid', 'true');
    var note = document.createElement('div');
    note.className = 'qna-fuel-missing-note';
    note.dir = 'rtl';
    note.style.cssText = 'color:#c5192d;font-size:12px;font-weight:600;margin:4px 0 8px';
    note.textContent = 'لم يُعثر على ' + LABELS[key] + ' — أدخله يدوياً';
    input.insertAdjacentElement('afterend', note);
    names.push(LABELS[key]);
  });
  if (typeof window.syncInfographicFrame === 'function') window.syncInfographicFrame();
  return names;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.markFuelPricesMissingFields = markFuelPricesMissingFields;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = markFuelPricesMissingFields;
}
