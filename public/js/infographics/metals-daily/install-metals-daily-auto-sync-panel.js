// v3.12.11 — «أسعار المعادن اليوم»: the right-panel data card is the SAME one «أسعار المعادن» uses
// (installMetalPricesPasteBar: «جلب من نشرة وكالة قنا الرسمية», «تحديث فوري», paste a QNA article) — same
// data, new design. Wraps the registered renderInfographicsAutoSyncPanel once (add-don't-edit rule, as
// qse-index / qse-closing do); every other template goes to the previous renderer unchanged.
// Load order: after render-infographics-auto-sync-panel.js and the qse-index / qse-closing panel wrappers.
// The wrapper itself is built by make-metals-daily-auto-sync-panel-wrapper.js. One function per file (Rule A1).

function installMetalsDailyAutoSyncPanel() {
  if (typeof window === 'undefined') return false;
  window.QNA = window.QNA || {};
  const original = window.QNA.renderInfographicsAutoSyncPanel || window.renderInfographicsAutoSyncPanel;
  if (typeof original !== 'function') {
    console.warn('[QNA] renderInfographicsAutoSyncPanel missing; «أسعار المعادن اليوم» data card not installed');
    return false;
  }
  if (original.qnaMetalsDailyWrapped) return true;
  if (typeof window.QNA.makeMetalsDailyAutoSyncPanelWrapper !== 'function') {
    console.warn('[QNA] makeMetalsDailyAutoSyncPanelWrapper missing — load it before install-metals-daily-auto-sync-panel.js');
    return false;
  }
  const wrapped = window.QNA.makeMetalsDailyAutoSyncPanelWrapper(original);
  wrapped.qnaMetalsDailyWrapped = true;
  wrapped.qnaQseClosingWrapped = !!original.qnaQseClosingWrapped;
  wrapped.qnaQseIndexWrapped = !!original.qnaQseIndexWrapped;
  wrapped.qnaStockWeeklyWrapped = !!original.qnaStockWeeklyWrapped;
  window.QNA.renderInfographicsAutoSyncPanel = wrapped;
  window.renderInfographicsAutoSyncPanel = wrapped;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installMetalsDailyAutoSyncPanel = installMetalsDailyAutoSyncPanel;
  installMetalsDailyAutoSyncPanel();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installMetalsDailyAutoSyncPanel;
