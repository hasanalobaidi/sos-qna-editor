// v3.14.87 — «أسعار الوقود» (الشهري) takes the same data as the old «أسعار الوقود» (QatarEnergy X / QNA article).
// fetchFuelPricesAutoClient refuses to fill when the open template is not 'infographic-fuel-prices'
// (the «template changed while fetching» guard). This wraps that guard once, like
// metals-daily/install-metals-daily-auto-fill-target.js. Chains with any earlier wrapper.
// Load order: after is-current-auto-fill-target.js. One function per file (Rule A1).

function installFuelMonthlyAutoFillTarget() {
  if (typeof window === 'undefined') return false;
  window.QNA = window.QNA || {};
  const original = window.QNA.isCurrentAutoFillTarget;
  if (typeof original !== 'function') {
    console.warn('[QNA] isCurrentAutoFillTarget missing; «أسعار الوقود» (الشهري) auto-fill guard not installed');
    return false;
  }
  if (original.qnaFuelMonthlyWrapped) return true;
  if (typeof window.QNA.makeFuelMonthlyAutoFillTargetWrapper !== 'function') {
    console.warn('[QNA] makeFuelMonthlyAutoFillTargetWrapper missing — load it before install-fuel-monthly-auto-fill-target.js');
    return false;
  }
  const wrapped = window.QNA.makeFuelMonthlyAutoFillTargetWrapper(original);
  Object.keys(original).forEach(k => { if (/^qna\w+Wrapped$/.test(k)) wrapped[k] = original[k]; });
  wrapped.qnaFuelMonthlyWrapped = true;
  window.QNA.isCurrentAutoFillTarget = wrapped;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installFuelMonthlyAutoFillTarget = installFuelMonthlyAutoFillTarget;
  installFuelMonthlyAutoFillTarget();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installFuelMonthlyAutoFillTarget;
