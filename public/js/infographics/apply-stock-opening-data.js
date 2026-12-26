// v3.09.75 — Helper for «افتتاحية البورصة»: populates extracted or live market data into sidebar fields and triggers sync.
// One function per file (QNA rule).

function applyStockOpeningData(data, container) {
  if (!data || typeof data !== 'object') {
    console.warn('[QNA Stock Opening] No data provided to applyStockOpeningData');
    return false;
  }

  // Auto-fill controls are in the right panel; fields are in the left sidebar.
  var root = document;
  var keys = ['direction', 'change', 'arrow', 'index', 'sector0', 'sector1', 'sector2', 'sector3', 'sector4', 'sector5', 'sector6'];
  var updatedCount = 0;

  keys.forEach(function(key) {
    if (data[key] !== undefined && data[key] !== null && data[key] !== '') {
      var input = root.querySelector('#info_field_' + key);
      if (input) {
        input.value = data[key];
        if (window.infographicValues) {
          window.infographicValues[key] = data[key];
        }
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
        updatedCount++;
      } else {
        console.warn('[QNA] Stock opening input missing: ' + key);
      }
    }
  });

  if (typeof window.syncInfographicFrame === 'function') {
    window.syncInfographicFrame();
  }

  return { ok: true, count: updatedCount };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyStockOpeningData = applyStockOpeningData;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = applyStockOpeningData;
}
