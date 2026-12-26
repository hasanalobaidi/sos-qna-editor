// v3.12.16 — «أسعار أهم العملات»: the renderInfographicsAutoSyncPanel that
// install-currencies-daily-auto-sync-panel.js installs. On «أسعار أهم العملات» it mounts the SAME card as
// «أسعار العملات» (installCurrencyRatesPasteBar: «جلب من نشرة وكالة قنا الرسمية», «تحديث فوري», paste a QNA
// article); every other template goes to the previous renderer unchanged. One function per file (Rule A1).

function makeCurrenciesDailyAutoSyncPanelWrapper(original) {
  return function (container, templateId) {
    const id = templateId || (window.state && window.state.template) || '';
    if (id !== 'infographic-currencies-daily') return original(container, templateId);
    if (!container) return undefined;
    container.style.display = '';
    if (container.querySelector('#qna-currency-rates-paste-bar')) return undefined;
    container.replaceChildren();
    if (typeof window.QNA.installCurrencyRatesPasteBar === 'function') window.QNA.installCurrencyRatesPasteBar(container);
    else console.warn('[QNA] installCurrencyRatesPasteBar missing');
    return undefined;
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.makeCurrenciesDailyAutoSyncPanelWrapper = makeCurrenciesDailyAutoSyncPanelWrapper;
}
if (typeof module !== 'undefined' && module.exports) module.exports = makeCurrenciesDailyAutoSyncPanelWrapper;
