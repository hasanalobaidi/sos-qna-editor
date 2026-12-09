// v3.12.18 — «الطقس الصباحي» / «الطقس المسائي»: wraps attachInfographicExportFields once (export protection, see
// make-weather-daily-export-fields-wrapper.js). Chain flags of the earlier wrappers are carried over. Load order:
// after attach-infographic-export-fields.js and currencies-daily/install-currencies-daily-export-fields.js.
// One function per file (Rule A1).

function installWeatherDailyExportFields() {
  if (typeof window === 'undefined') return false;
  window.QNA = window.QNA || {};
  const original = window.QNA.attachInfographicExportFields || window.attachInfographicExportFields;
  if (typeof original !== 'function') {
    console.warn('[QNA] attachInfographicExportFields missing; «الطقس» export protection not installed');
    return false;
  }
  if (original.qnaWeatherDailyWrapped) return true;
  if (typeof window.QNA.makeWeatherDailyExportFieldsWrapper !== 'function') {
    console.warn('[QNA] makeWeatherDailyExportFieldsWrapper missing — load it before install-weather-daily-export-fields.js');
    return false;
  }
  const wrapped = window.QNA.makeWeatherDailyExportFieldsWrapper(original);
  for (const flag of ['qnaCurrenciesDailyWrapped', 'qnaQseClosingWrapped']) wrapped[flag] = !!original[flag];
  wrapped.qnaWeatherDailyWrapped = true;
  window.QNA.attachInfographicExportFields = wrapped;
  window.attachInfographicExportFields = wrapped;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installWeatherDailyExportFields = installWeatherDailyExportFields;
  installWeatherDailyExportFields();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installWeatherDailyExportFields;
