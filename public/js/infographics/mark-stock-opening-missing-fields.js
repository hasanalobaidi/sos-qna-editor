// v3.14.138 — «افتتاح البورصة» / «افتتاحية البورصة»: after a QNA article pull, empties and marks in red every
// field the article did NOT give (9 Dec 2026: points under the arrow stayed «00.00» with no warning).
// Same pattern as mark-fuel-prices-missing-fields.js. Marks from a previous pull are cleared first.
// Returns the Arabic names of the fields left for the editor.
// One function per file (QNA rule).

function markStockOpeningMissingFields(missing, container) {
  var LABELS = {
    direction: 'اتجاه المؤشر',
    change: 'عدد النقاط (تحت السهم)',
    index: 'مستوى المؤشر العام',
    sector0: 'قطاع النقل',
    sector1: 'قطاع الصناعة',
    sector2: 'القطاع العقاري',
    sector3: 'قطاع الخدمات والسلع الاستهلاكية',
    sector4: 'قطاع البنوك والخدمات المالية',
    sector5: 'قطاع التأمين',
    sector6: 'قطاع الاتصالات'
  };
  var root = container || document;
  Array.prototype.forEach.call(document.querySelectorAll('.qna-stock-opening-missing-note'), function(n) { n.remove(); });
  Object.keys(LABELS).forEach(function(key) {
    var input = document.getElementById('info_field_' + key);
    if (input && input.getAttribute('aria-invalid') === 'true') { input.style.outline = ''; input.removeAttribute('aria-invalid'); }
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
    note.className = 'qna-stock-opening-missing-note';
    note.dir = 'rtl';
    note.style.cssText = 'color:#c5192d;font-size:12px;font-weight:600;margin:4px 0 8px';
    note.textContent = 'خبر قنا لا يتضمن ' + LABELS[key] + ' — أدخله يدوياً';
    input.insertAdjacentElement('afterend', note);
    names.push(LABELS[key]);
  });
  if (root && typeof window.syncInfographicFrame === 'function') window.syncInfographicFrame();
  return names;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.markStockOpeningMissingFields = markStockOpeningMissingFields;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = markStockOpeningMissingFields;
}
