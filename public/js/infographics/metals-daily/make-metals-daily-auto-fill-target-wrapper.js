// v3.12.11 — «أسعار المعادن اليوم»: the isCurrentAutoFillTarget that install-metals-daily-auto-fill-target.js
// installs. A list that accepts «أسعار المعادن» ('infographic-metal-prices') also accepts «أسعار المعادن اليوم»
// ('infographic-metals-daily'); every other list goes to the original unchanged. Exact ids only (Rule C6).
// One function per file (Rule A1).

function makeMetalsDailyAutoFillTargetWrapper(original) {
  return function (templates, requestedDate) {
    const list = Array.isArray(templates) && templates.includes('infographic-metal-prices') && !templates.includes('infographic-metals-daily')
      ? templates.concat('infographic-metals-daily')
      : templates;
    return original(list, requestedDate);
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.makeMetalsDailyAutoFillTargetWrapper = makeMetalsDailyAutoFillTargetWrapper;
}
if (typeof module !== 'undefined' && module.exports) module.exports = makeMetalsDailyAutoFillTargetWrapper;
