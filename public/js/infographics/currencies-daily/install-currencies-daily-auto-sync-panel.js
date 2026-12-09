// v3.12.16 — «أسعار أهم العملات»: the right-panel data card is the SAME one «أسعار العملات» uses — same data,
// new design. Wraps the registered renderInfographicsAutoSyncPanel once (add-don't-edit rule, as qse-index /
// qse-closing / metals-daily do); every other template goes to the previous renderer unchanged.
// Load order: after render-infographics-auto-sync-panel.js and the metals-daily panel wrapper.
// The wrapper itself is built by make-currencies-daily-auto-sync-panel-wrapper.js. One function per file (Rule A1).

function installCurrenciesDailyAutoSyncPanel() {
  if (typeof window === 'undefined') return false;
  window.QNA = window.QNA || {};
  const original = window.QNA.renderInfographicsAutoSyncPanel || window.renderInfographicsAutoSyncPanel;
  if (typeof original !== 'function') {
    console.warn('[QNA] renderInfographicsAutoSyncPanel missing; «أسعار أهم العملات» data card not installed');
    return false;
  }
  if (original.qnaCurrenciesDailyWrapped) return true;
  if (typeof window.QNA.makeCurrenciesDailyAutoSyncPanelWrapper !== 'function') {
    console.warn('[QNA] makeCurrenciesDailyAutoSyncPanelWrapper missing — load it before install-currencies-daily-auto-sync-panel.js');
    return false;
  }
  const wrapped = window.QNA.makeCurrenciesDailyAutoSyncPanelWrapper(original);
  wrapped.qnaCurrenciesDailyWrapped = true;
  wrapped.qnaMetalsDailyWrapped = !!original.qnaMetalsDailyWrapped;
  wrapped.qnaQseClosingWrapped = !!original.qnaQseClosingWrapped;
  wrapped.qnaQseIndexWrapped = !!original.qnaQseIndexWrapped;
  wrapped.qnaStockWeeklyWrapped = !!original.qnaStockWeeklyWrapped;
  window.QNA.renderInfographicsAutoSyncPanel = wrapped;
  window.renderInfographicsAutoSyncPanel = wrapped;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installCurrenciesDailyAutoSyncPanel = installCurrenciesDailyAutoSyncPanel;
  installCurrenciesDailyAutoSyncPanel();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installCurrenciesDailyAutoSyncPanel;
