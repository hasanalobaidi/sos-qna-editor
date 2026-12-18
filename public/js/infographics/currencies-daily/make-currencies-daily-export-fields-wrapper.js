// v3.12.16 — «أسعار أهم العملات»: the attachInfographicExportFields that install-currencies-daily-export-fields.js
// installs. attachInfographicExportFields protects the prices of «أسعار العملات» only: when the QNA auto-fill
// has stored a price and a sidebar box still shows an older value, the stored price wins (a stale box must not
// erase it). This gives «أسعار أهم العملات» the same protection, with the same test, after the original has run.
// Every other template is unchanged. One function per file (Rule A1).

function makeCurrenciesDailyExportFieldsWrapper(original) {
  return function (item, state) {
    const result = original(item, state);
    const templateId = (item && item.template) || (state && state.template) || '';
    if (templateId !== 'infographic-currencies-daily' || !item || !item.infographicFields) return result;
    const stored = window.infographicValues || {};
    for (const key of Object.keys(stored)) {
      if (!/^(buy|sell)_[a-z]{3}$/.test(key) || stored[key] === undefined) continue;
      const input = document.getElementById('info_field_' + key);
      if (input && String(stored[key]) !== input.value) item.infographicFields[key] = String(stored[key]);
    }
    return result;
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.makeCurrenciesDailyExportFieldsWrapper = makeCurrenciesDailyExportFieldsWrapper;
}
if (typeof module !== 'undefined' && module.exports) module.exports = makeCurrenciesDailyExportFieldsWrapper;
