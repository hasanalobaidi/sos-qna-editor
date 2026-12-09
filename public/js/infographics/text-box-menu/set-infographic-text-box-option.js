// v3.10.99 — stores one text box option (<key>Hidden / BoxSize / BoxX / BoxY) like any other
// infographic value and redraws the preview. '' = back to the template default.
function setInfographicTextBoxOption(key, suffix, value) {
  if (!key || !suffix || !window.infographicValues) { console.warn('[QNA] text box option: missing key / values'); return; }
  const name = key + suffix;
  const v = value === null || value === undefined ? '' : String(value);
  window.infographicValues[name] = v;
  const templateId = window.state?.template;
  if (templateId) {
    window.infographicValuesByTemplate ||= {};
    window.infographicValuesByTemplate[templateId] ||= {};
    window.infographicValuesByTemplate[templateId][name] = v;
  }
  const api = document.getElementById('previewFrame')?.contentWindow?.QNA;
  if (api?.setAll) api.setAll(window.infographicValues);
  else console.warn('[QNA] text box option: preview frame not ready');
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.setInfographicTextBoxOption = setInfographicTextBoxOption;
}
if (typeof module !== 'undefined' && module.exports) module.exports = setInfographicTextBoxOption;
