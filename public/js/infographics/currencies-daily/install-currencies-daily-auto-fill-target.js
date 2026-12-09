// v3.12.16 — «أسعار أهم العملات» takes the same QNA currency bulletin as «أسعار العملات».
// fetchCurrencyRatesAutoClient refuses to fill when the open template is not «أسعار العملات»
// (isCurrentAutoFillTarget — the «template changed while fetching» guard). This wraps that guard once, the way
// metals-daily / qse-closing do: a list that accepts «أسعار العملات» also accepts «أسعار أهم العملات».
// Chains with the earlier wrappers (their flags are carried over). Load order: after is-current-auto-fill-target.js
// and the qse-closing / metals-daily guards. The wrapper itself is built by
// make-currencies-daily-auto-fill-target-wrapper.js. Add-don't-edit rule. One function per file (Rule A1).

function installCurrenciesDailyAutoFillTarget() {
  if (typeof window === 'undefined') return false;
  window.QNA = window.QNA || {};
  const original = window.QNA.isCurrentAutoFillTarget;
  if (typeof original !== 'function') {
    console.warn('[QNA] isCurrentAutoFillTarget missing; «أسعار أهم العملات» auto-fill guard not installed');
    return false;
  }
  if (original.qnaCurrenciesDailyWrapped) return true;
  if (typeof window.QNA.makeCurrenciesDailyAutoFillTargetWrapper !== 'function') {
    console.warn('[QNA] makeCurrenciesDailyAutoFillTargetWrapper missing — load it before install-currencies-daily-auto-fill-target.js');
    return false;
  }
  const wrapped = window.QNA.makeCurrenciesDailyAutoFillTargetWrapper(original);
  wrapped.qnaCurrenciesDailyWrapped = true;
  wrapped.qnaMetalsDailyWrapped = !!original.qnaMetalsDailyWrapped;
  wrapped.qnaQseClosingWrapped = !!original.qnaQseClosingWrapped;
  window.QNA.isCurrentAutoFillTarget = wrapped;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installCurrenciesDailyAutoFillTarget = installCurrenciesDailyAutoFillTarget;
  installCurrenciesDailyAutoFillTarget();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installCurrenciesDailyAutoFillTarget;
