// v3.14.87 — «أسعار الوقود» (الشهري): the right-panel data card is the SAME one the old «أسعار الوقود» uses.
// Wraps the registered renderInfographicsAutoSyncPanel once (add-don't-edit rule, as metals-daily does);
// every other template goes to the previous renderer unchanged.
// Load order: after render-infographics-auto-sync-panel.js and the earlier panel wrappers. One function per file (Rule A1).

function installFuelMonthlyAutoSyncPanel() {
  if (typeof window === 'undefined') return false;
  window.QNA = window.QNA || {};
  const original = window.QNA.renderInfographicsAutoSyncPanel || window.renderInfographicsAutoSyncPanel;
  if (typeof original !== 'function') {
    console.warn('[QNA] renderInfographicsAutoSyncPanel missing; «أسعار الوقود» (الشهري) data card not installed');
    return false;
  }
  if (original.qnaFuelMonthlyWrapped) return true;
  if (typeof window.QNA.makeFuelMonthlyAutoSyncPanelWrapper !== 'function') {
    console.warn('[QNA] makeFuelMonthlyAutoSyncPanelWrapper missing — load it before install-fuel-monthly-auto-sync-panel.js');
    return false;
  }
  const wrapped = window.QNA.makeFuelMonthlyAutoSyncPanelWrapper(original);
  Object.keys(original).forEach(k => { if (/^qna\w+Wrapped$/.test(k)) wrapped[k] = original[k]; });
  wrapped.qnaFuelMonthlyWrapped = true;
  window.QNA.renderInfographicsAutoSyncPanel = wrapped;
  window.renderInfographicsAutoSyncPanel = wrapped;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installFuelMonthlyAutoSyncPanel = installFuelMonthlyAutoSyncPanel;
  installFuelMonthlyAutoSyncPanel();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installFuelMonthlyAutoSyncPanel;
