// v3.12.18 — «الطقس»: put temperatures into the sidebar boxes and the live preview, by field key
// (doha_high, ruwais_low …). `clear` = keys to empty (a value that the new day's sources did not give — so an
// older day's number never stays on the design). Keys not in `values` or `clear` are left as they are (a number
// typed by hand survives a refresh). Returns how many boxes were written. One function per file (Rule A1).

function applyWeatherDailyValues(values, clear) {
  const template = (window.state && window.state.template) || '';
  window.infographicValues = window.infographicValues || {};
  let store = null;
  if (window.infographicValuesByTemplate && template) {
    store = window.infographicValuesByTemplate[template] = window.infographicValuesByTemplate[template] || {};
  }
  const writes = Object.assign({}, ...(clear || []).map(k => ({ [k]: '' })), values || {});
  let count = 0;
  for (const key of Object.keys(writes)) {
    const input = document.getElementById('info_field_' + key);
    if (!input) {
      console.warn('[QNA] «الطقس»: sidebar box missing for ' + key);
      continue;
    }
    const val = String(writes[key]);
    input.value = val;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    window.infographicValues[key] = val;
    if (store) store[key] = val;
    count++;
  }
  const frame = document.getElementById('previewFrame');
  if (frame && frame.contentWindow && frame.contentWindow.postMessage) {
    try { frame.contentWindow.postMessage({ type: 'infographic:set-values', values: window.infographicValues }, '*'); } catch (_) {}
  }
  if (typeof window.syncInfographicFrame === 'function') {
    try { window.syncInfographicFrame(); } catch (_) {}
  }
  return count;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyWeatherDailyValues = applyWeatherDailyValues;
}
if (typeof module !== 'undefined' && module.exports) module.exports = applyWeatherDailyValues;
