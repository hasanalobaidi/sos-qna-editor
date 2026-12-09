// v3.09.77 — Applies parsed metal prices data to sidebar input fields and canvas state.
// One function per file (QNA rule).

function applyMetalPricesData(data, container) {
  if (!data || !data.metals) {
    console.warn('[QNA] Metal prices data missing');
    return 0;
  }
  var metals = data.metals;
  var updatedCount = 0;

  window.infographicValues = window.infographicValues || {};
  if (window.infographicValuesByTemplate && window.state && window.state.template) {
    window.infographicValuesByTemplate[window.state.template] = window.infographicValuesByTemplate[window.state.template] || {};
  }

  // Iterate over all keys in metals object
  for (var key in metals) {
    if (!Object.prototype.hasOwnProperty.call(metals, key)) continue;
    var val = metals[key];
    if (val === undefined || val === null || val === '') continue;

    // The source toolbar is on the right; editable fields are in the left sidebar.
    var input = document.getElementById('info_field_' + key);
    if (input) {
      input.value = String(val);
      input.dispatchEvent(new Event('input', { bubbles: true }));
      window.infographicValues[key] = String(val);
      if (window.infographicValuesByTemplate && window.state && window.state.template) {
        window.infographicValuesByTemplate[window.state.template][key] = String(val);
      }
      updatedCount++;
    } else {
      console.warn('[QNA] Metal input missing: ' + key);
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
  window.QNA.applyMetalPricesData = applyMetalPricesData;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = applyMetalPricesData;
}
