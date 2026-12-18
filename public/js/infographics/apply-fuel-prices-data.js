// v3.09.75 — Helper for «أسعار الوقود»: populates parsed fuel data into sidebar fields and triggers sync.
// One function per file (QNA rule).

function applyFuelPricesData(data, container) {
  if (!data || typeof data !== 'object') {
    console.warn('[QNA Fuel Prices] No data provided to applyFuelPricesData');
    return false;
  }

  var keys = ['month', 'price95', 'price91', 'priceDiesel', 'summary'];
  var updatedCount = 0;
  window.infographicValues = window.infographicValues || {};

  keys.forEach(function(key) {
    if (data[key] !== undefined && data[key] !== null && data[key] !== '') {
      var input = document.getElementById('info_field_' + key);
      if (input) {
        input.value = String(data[key]);
        window.infographicValues[key] = String(data[key]);
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
        updatedCount++;
      } else {
        console.warn('[QNA] Fuel input missing: ' + key);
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
  window.QNA.applyFuelPricesData = applyFuelPricesData;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = applyFuelPricesData;
}
