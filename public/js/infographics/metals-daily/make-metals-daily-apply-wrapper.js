// v3.12.11 — «أسعار المعادن اليوم»: the applyMetalPricesData that install-metals-daily-apply-wrap.js installs.
// The original runs unchanged and its own count is returned (fetchMetalPricesAutoClient checks it); then,
// only on «أسعار المعادن اليوم» and only when the payload carried sell prices, fillMetalsDailyChanges runs.
// A payload of changes alone (sent by fillMetalsDailyChanges itself) passes straight through.
// One function per file (Rule A1).

function makeMetalsDailyApplyWrapper(original) {
  return function (data, container) {
    const updated = original(data, container);
    const metals = data && data.metals;
    const onTemplate = window.state && window.state.template === 'infographic-metals-daily';
    const hasPrices = metals && (metals.sell0 || metals.sell1 || metals.sell2);
    if (onTemplate && hasPrices && updated && typeof window.QNA.fillMetalsDailyChanges === 'function') {
      window.QNA.fillMetalsDailyChanges().catch(err => console.warn('[QNA] «أسعار المعادن اليوم»: change fill failed', err));
    }
    return updated;
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.makeMetalsDailyApplyWrapper = makeMetalsDailyApplyWrapper;
}
if (typeof module !== 'undefined' && module.exports) module.exports = makeMetalsDailyApplyWrapper;
