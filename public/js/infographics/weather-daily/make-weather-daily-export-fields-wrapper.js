// v3.12.18 — «الطقس الصباحي» / «الطقس المسائي»: the attachInfographicExportFields that
// install-weather-daily-export-fields.js installs. Same protection «أسعار العملات» has: when the auto-fill stored a
// temperature and a sidebar box still shows an older value, the stored one goes to the export, the archive and the
// editable copy. Runs after the original; every other template unchanged. One function per file (Rule A1).

function makeWeatherDailyExportFieldsWrapper(original) {
  return function (item, state) {
    const result = original(item, state);
    const templateId = (item && item.template) || (state && state.template) || '';
    if (!window.QNA.getWeatherDailyPeriod(templateId) || !item || !item.infographicFields) return result;
    const stored = window.infographicValues || {};
    for (const key of Object.keys(stored)) {
      if (!/^(doha|ruwais|khor|wakra|mesaieed|dukhan|abusamra)_(high|low)$/.test(key) || stored[key] === undefined) continue;
      const input = document.getElementById('info_field_' + key);
      if (input && String(stored[key]) !== input.value) item.infographicFields[key] = String(stored[key]);
    }
    return result;
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.makeWeatherDailyExportFieldsWrapper = makeWeatherDailyExportFieldsWrapper;
}
if (typeof module !== 'undefined' && module.exports) module.exports = makeWeatherDailyExportFieldsWrapper;
