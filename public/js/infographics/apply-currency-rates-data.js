// v3.09.77 — Applies parsed currency rates data to sidebar input fields and canvas state.
// One function per file (QNA rule).

function applyCurrencyRatesData(data, container) {
  if (!data || !data.currencies) {
    console.warn('[QNA] Currency rates data missing');
    return 0;
  }
  var currencies = data.currencies;
  var updatedCount = 0;
  var legacyCodes = ['usd', 'eur', 'gbp', 'sar', 'try', 'egp', 'inr', 'cny', 'jpy'];
  var legacyTemplate = window.state && window.state.template === 'infographic-currency-rates';

  window.infographicValues = window.infographicValues || {};
  if (window.infographicValuesByTemplate && window.state && window.state.template) {
    window.infographicValuesByTemplate[window.state.template] = window.infographicValuesByTemplate[window.state.template] || {};
  }

  // Iterate over all keys in currencies object
  for (var key in currencies) {
    if (!Object.prototype.hasOwnProperty.call(currencies, key)) continue;
    var val = currencies[key];
    if (val === undefined || val === null || val === '') continue;
    var targetKey = key;
    if (legacyTemplate && /^(buy|sell)_/.test(key)) {
      var codeIndex = legacyCodes.indexOf(key.slice(key.indexOf('_') + 1));
      if (codeIndex >= 0) targetKey = key.slice(0, key.indexOf('_')) + codeIndex;
    }

    // The update toolbar lives in the right panel; editable fields live in the left panel.
    var input = document.getElementById('info_field_' + targetKey);
    if (input) {
      input.value = String(val);
      input.dispatchEvent(new Event('input', { bubbles: true }));
      window.infographicValues[targetKey] = String(val);
      if (window.infographicValuesByTemplate && window.state && window.state.template) {
        window.infographicValuesByTemplate[window.state.template][targetKey] = String(val);
      }
      updatedCount++;
    } else {
      console.warn('[QNA] Currency input missing: ' + targetKey);
    }
  }

  // Update date if provided
  if (data.publishDateTime && window.getInfographicAutoDate) {
    try {
      var pubDate = new Date(data.publishDateTime);
      if (!isNaN(pubDate.getTime())) {
        var formattedDate = window.getInfographicAutoDate(window.state?.template, pubDate);
        if (formattedDate) {
          window.infographicValues['date'] = formattedDate;
          if (window.infographicValuesByTemplate && window.state && window.state.template) {
            window.infographicValuesByTemplate[window.state.template]['date'] = formattedDate;
          }
        }
      }
    } catch (_) {}
  }

  // Synchronize canvas live preview
  var frame = document.getElementById('previewFrame');
  if (frame && frame.contentWindow && frame.contentWindow.postMessage) {
    try {
      frame.contentWindow.postMessage({
        type: 'infographic:set-values',
        values: window.infographicValues
      }, '*');
    } catch (_) {}
  }

  if (typeof window.syncInfographicFrame === 'function') {
    try { window.syncInfographicFrame(); } catch (_) {}
  }

  return updatedCount;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyCurrencyRatesData = applyCurrencyRatesData;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = applyCurrencyRatesData;
}
