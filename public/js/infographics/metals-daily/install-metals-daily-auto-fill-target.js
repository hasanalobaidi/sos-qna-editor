// v3.12.11 — «أسعار المعادن اليوم» takes the same QNA metals bulletin as «أسعار المعادن».
// fetchMetalPricesAutoClient refuses to fill when the open template is not 'infographic-metal-prices'
// (isCurrentAutoFillTarget — the «template changed while fetching» guard). This wraps that guard once,
// the way qse-closing/install-qse-closing-auto-fill-target.js does: a list that accepts «أسعار المعادن» also
// accepts «أسعار المعادن اليوم». Exact ids only (Rule C6); every other list goes to the original unchanged.
// Chains with any earlier wrapper. Load order: after is-current-auto-fill-target.js.
// The wrapper itself is built by make-metals-daily-auto-fill-target-wrapper.js. One function per file (Rule A1).

function installMetalsDailyAutoFillTarget() {
  if (typeof window === 'undefined') return false;
  window.QNA = window.QNA || {};
  const original = window.QNA.isCurrentAutoFillTarget;
  if (typeof original !== 'function') {
    console.warn('[QNA] isCurrentAutoFillTarget missing; «أسعار المعادن اليوم» auto-fill guard not installed');
    return false;
  }
  if (original.qnaMetalsDailyWrapped) return true;
  if (typeof window.QNA.makeMetalsDailyAutoFillTargetWrapper !== 'function') {
    console.warn('[QNA] makeMetalsDailyAutoFillTargetWrapper missing — load it before install-metals-daily-auto-fill-target.js');
    return false;
  }
  const wrapped = window.QNA.makeMetalsDailyAutoFillTargetWrapper(original);
  wrapped.qnaMetalsDailyWrapped = true;
  wrapped.qnaQseClosingWrapped = !!original.qnaQseClosingWrapped;
  window.QNA.isCurrentAutoFillTarget = wrapped;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installMetalsDailyAutoFillTarget = installMetalsDailyAutoFillTarget;
  installMetalsDailyAutoFillTarget();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installMetalsDailyAutoFillTarget;
