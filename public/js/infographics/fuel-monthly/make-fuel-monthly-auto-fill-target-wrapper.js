// v3.14.87 — «أسعار الوقود» (الشهري): the isCurrentAutoFillTarget that install-fuel-monthly-auto-fill-target.js
// installs. A list that accepts the old «أسعار الوقود» ('infographic-fuel-prices') also accepts the new monthly
// design ('infographic-fuel-monthly'); every other list goes to the original unchanged. Exact ids only (Rule C6).
// One function per file (Rule A1).

function makeFuelMonthlyAutoFillTargetWrapper(original) {
  return function (templates, requestedDate) {
    const list = Array.isArray(templates) && templates.includes('infographic-fuel-prices') && !templates.includes('infographic-fuel-monthly')
      ? templates.concat('infographic-fuel-monthly')
      : templates;
    return original(list, requestedDate);
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.makeFuelMonthlyAutoFillTargetWrapper = makeFuelMonthlyAutoFillTargetWrapper;
}
if (typeof module !== 'undefined' && module.exports) module.exports = makeFuelMonthlyAutoFillTargetWrapper;
