// v3.09.74 — Helper for «ختام البورصة»: populates extracted or live market data into sidebar fields and updates the template.
// One function per file (QNA rule).

function applyStockClosingData(data, container) {
  if (!data || typeof data !== 'object') {
    console.warn('[QNA Stock Closing] No data provided to applyStockClosingData');
    return false;
  }

  // The source toolbar is on the right; the editable fields are on the left.
  var root = document;
  window.infographicValues = window.infographicValues || {};
  var keys = [
    'index',
    'change_points',
    'change_percent',
    'volume',
    'value',
    'trades',
    'gainers_count',
    'losers_count',
    'unchanged_count'
  ];

  var updatedCount = 0;

  // A new bulletin may contain market totals but no company rankings. Remove
  // rows from the previous article before applying the rows supplied here, so
  // an old nonzero ranking cannot pass export validation under the new date.
  var savedValues = window.infographicValuesByTemplate?.[window.state?.template];
  for (var rankIndex = 0; rankIndex < 5; rankIndex++) {
    for (var rankKind of ['gainer', 'loser']) {
      var nameKey = rankKind + '_name_' + rankIndex;
      var pctKey = rankKind + '_pct_' + rankIndex;
      var nameInput = root.querySelector('#info_field_' + nameKey);
      var pctInput = root.querySelector('#info_field_' + pctKey);
      var picker = window.QNA?.stockClosingControllers?.find(controller => controller.fieldKey === nameKey);
      if (picker) {
        picker.isCustom = false;
        picker.setValue('');
      }
      if (nameInput) nameInput.value = '';
      else console.warn('[QNA] Stock closing input missing: ' + nameKey);
      if (pctInput) pctInput.value = '';
      else console.warn('[QNA] Stock closing input missing: ' + pctKey);
      window.infographicValues[nameKey] = '';
      window.infographicValues[pctKey] = '';
      if (savedValues) {
        savedValues[nameKey] = '';
        savedValues[pctKey] = '';
      }
    }
  }

  // 1. Populate primary market metrics
  keys.forEach(function(key) {
    if (data[key] !== undefined && data[key] !== null) {
      var input = root.querySelector('#info_field_' + key);
      if (input) {
        input.value = data[key];
        window.infographicValues[key] = String(data[key]);
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
        updatedCount++;
      } else {
        console.warn('[QNA] Stock closing input missing: ' + key);
      }
    }
  });

  // 2. Populate Gainers (up to 5)
  if (Array.isArray(data.gainers) && data.gainers.length > 0) {
    data.gainers.forEach(function(g, i) {
      if (i > 4) return;
      var nameInput = root.querySelector('#info_field_gainer_name_' + i);
      var pctInput = root.querySelector('#info_field_gainer_pct_' + i);
      if (nameInput && g.name) {
        const nameKey = 'gainer_name_' + i;
        const picker = window.QNA?.stockClosingControllers?.find(controller => controller.fieldKey === nameKey);
        if (picker) picker.setValue(g.name);
        else nameInput.value = g.name;
        window.infographicValues[nameKey] = g.name;
        if (window.infographicValuesByTemplate?.[window.state?.template]) {
          window.infographicValuesByTemplate[window.state.template][nameKey] = g.name;
        }
        if (!picker) nameInput.dispatchEvent(new Event('input', { bubbles: true }));
        updatedCount++;
      }
      if (pctInput && g.pct) {
        pctInput.value = g.pct;
        window.infographicValues['gainer_pct_' + i] = g.pct;
        pctInput.dispatchEvent(new Event('input', { bubbles: true }));
        pctInput.dispatchEvent(new Event('change', { bubbles: true }));
        updatedCount++;
      }
    });
  }

  // 3. Populate Losers (up to 5)
  if (Array.isArray(data.losers) && data.losers.length > 0) {
    data.losers.forEach(function(l, i) {
      if (i > 4) return;
      var nameInput = root.querySelector('#info_field_loser_name_' + i);
      var pctInput = root.querySelector('#info_field_loser_pct_' + i);
      if (nameInput && l.name) {
        const nameKey = 'loser_name_' + i;
        const picker = window.QNA?.stockClosingControllers?.find(controller => controller.fieldKey === nameKey);
        if (picker) picker.setValue(l.name);
        else nameInput.value = l.name;
        window.infographicValues[nameKey] = l.name;
        if (window.infographicValuesByTemplate?.[window.state?.template]) {
          window.infographicValuesByTemplate[window.state.template][nameKey] = l.name;
        }
        if (!picker) nameInput.dispatchEvent(new Event('input', { bubbles: true }));
        updatedCount++;
      }
      if (pctInput && l.pct) {
        pctInput.value = l.pct;
        window.infographicValues['loser_pct_' + i] = l.pct;
        pctInput.dispatchEvent(new Event('input', { bubbles: true }));
        pctInput.dispatchEvent(new Event('change', { bubbles: true }));
        updatedCount++;
      }
    });
  }

  // 4. Synchronize stock dropdown menus
  if (window.QNA && typeof window.QNA.syncStockClosingDropdowns === 'function') {
    try {
      window.QNA.syncStockClosingDropdowns(window.QNA.stockClosingControllers, window.QNA.getStockClosingCompanies?.());
    } catch (e) {
      console.warn('[QNA Stock Closing] Error syncing dropdowns:', e);
    }
  }

  // 5. Trigger Infographic Preview Refresh
  if (typeof window.syncInfographicFrame === 'function') {
    try {
      window.syncInfographicFrame();
    } catch (_) {}
  }

  console.info('[QNA Stock Closing] Successfully applied ' + updatedCount + ' fields from source.');
  return { ok: updatedCount > 0, count: updatedCount };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyStockClosingData = applyStockClosingData;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = applyStockClosingData;
}
