// A QNA closing bulletin gives market totals but may omit company rankings.
// Reject untouched sample percentages so they cannot be exported as market data.
function validateStockClosingExportRows(values) {
  if (!values || typeof values !== 'object') {
    console.warn('[QNA] Stock closing export fields missing');
    return false;
  }
  for (let index = 0; index < 5; index++) {
    for (const kind of ['gainer', 'loser']) {
      const name = String(values[kind + '_name_' + index] || '').trim();
      const percentage = String(values[kind + '_pct_' + index] || '').trim();
      const numeric = Number(percentage.replace(/[+%\s]/g, '').replace(/−/g, '-'));
      if (!name || !percentage || !Number.isFinite(numeric) || numeric === 0) {
        console.warn('[QNA] Stock closing ranking needs verification: ' + kind + ' ' + (index + 1));
        return false;
      }
    }
  }
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.validateStockClosingExportRows = validateStockClosingExportRows;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = validateStockClosingExportRows;
}
