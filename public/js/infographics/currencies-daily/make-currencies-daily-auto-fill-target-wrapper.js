// v3.12.16 — «أسعار أهم العملات»: the isCurrentAutoFillTarget that install-currencies-daily-auto-fill-target.js
// installs. A list that accepts «أسعار العملات» ('infographic-daily-currency') also accepts «أسعار أهم العملات»
// ('infographic-currencies-daily'); every other list goes to the original unchanged. Exact ids only (Rule C6).
// One function per file (Rule A1).

function makeCurrenciesDailyAutoFillTargetWrapper(original) {
  return function (templates, requestedDate) {
    const list = Array.isArray(templates) && templates.includes('infographic-daily-currency') && !templates.includes('infographic-currencies-daily')
      ? templates.concat('infographic-currencies-daily')
      : templates;
    return original(list, requestedDate);
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.makeCurrenciesDailyAutoFillTargetWrapper = makeCurrenciesDailyAutoFillTargetWrapper;
}
if (typeof module !== 'undefined' && module.exports) module.exports = makeCurrenciesDailyAutoFillTargetWrapper;
