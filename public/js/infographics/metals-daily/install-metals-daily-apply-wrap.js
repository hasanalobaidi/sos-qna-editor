// v3.12.11 — «أسعار المعادن اليوم»: compute «نسبة التغير» whenever today's prices are filled.
// Both ways of filling the metals card — «جلب من نشرة وكالة قنا» / «تحديث فوري» (fetchMetalPricesAutoClient)
// and «استخراج وتعبئة المعادن من النص» (the paste box) — end in window.QNA.applyMetalPricesData. This wraps it
// once: the original runs unchanged and returns its own count (fetchMetalPricesAutoClient checks it), then,
// only on «أسعار المعادن اليوم» and only when the payload carried sell prices, fillMetalsDailyChanges runs.
// A payload of changes alone (sent by fillMetalsDailyChanges itself) passes straight through.
// The wrapper itself is built by make-metals-daily-apply-wrapper.js (one function per file). Add-don't-edit rule. Load order: after apply-metal-prices-data.js. One function per file (Rule A1).

function installMetalsDailyApplyWrap() {
  if (typeof window === 'undefined') return false;
  window.QNA = window.QNA || {};
  const original = window.QNA.applyMetalPricesData;
  if (typeof original !== 'function') {
    console.warn('[QNA] applyMetalPricesData missing; «أسعار المعادن اليوم» change fill not installed');
    return false;
  }
  if (original.qnaMetalsDailyWrapped) return true;
  if (typeof window.QNA.makeMetalsDailyApplyWrapper !== 'function') {
    console.warn('[QNA] makeMetalsDailyApplyWrapper missing — load it before install-metals-daily-apply-wrap.js');
    return false;
  }
  const wrapped = window.QNA.makeMetalsDailyApplyWrapper(original);
  wrapped.qnaMetalsDailyWrapped = true;
  window.QNA.applyMetalPricesData = wrapped;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installMetalsDailyApplyWrap = installMetalsDailyApplyWrap;
  installMetalsDailyApplyWrap();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installMetalsDailyApplyWrap;
