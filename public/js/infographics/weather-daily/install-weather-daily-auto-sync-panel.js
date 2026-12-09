// v3.12.18 — «الطقس الصباحي» / «الطقس المسائي»: their own data card in the right panel. Wraps the registered
// renderInfographicsAutoSyncPanel once (add-don't-edit rule, as qse-index / qse-closing / metals-daily /
// currencies-daily do); chain flags of the earlier wrappers are carried over. Load order: after the
// currencies-daily panel wrapper. The wrapper is built by make-weather-daily-auto-sync-panel-wrapper.js.
// One function per file (Rule A1).

function installWeatherDailyAutoSyncPanel() {
  if (typeof window === 'undefined') return false;
  window.QNA = window.QNA || {};
  const original = window.QNA.renderInfographicsAutoSyncPanel || window.renderInfographicsAutoSyncPanel;
  if (typeof original !== 'function') {
    console.warn('[QNA] renderInfographicsAutoSyncPanel missing; «الطقس» data card not installed');
    return false;
  }
  if (original.qnaWeatherDailyWrapped) return true;
  if (typeof window.QNA.makeWeatherDailyAutoSyncPanelWrapper !== 'function') {
    console.warn('[QNA] makeWeatherDailyAutoSyncPanelWrapper missing — load it before install-weather-daily-auto-sync-panel.js');
    return false;
  }
  const wrapped = window.QNA.makeWeatherDailyAutoSyncPanelWrapper(original);
  for (const flag of ['qnaCurrenciesDailyWrapped', 'qnaMetalsDailyWrapped', 'qnaQseClosingWrapped', 'qnaQseIndexWrapped', 'qnaStockWeeklyWrapped']) wrapped[flag] = !!original[flag];
  wrapped.qnaWeatherDailyWrapped = true;
  window.QNA.renderInfographicsAutoSyncPanel = wrapped;
  window.renderInfographicsAutoSyncPanel = wrapped;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installWeatherDailyAutoSyncPanel = installWeatherDailyAutoSyncPanel;
  installWeatherDailyAutoSyncPanel();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installWeatherDailyAutoSyncPanel;
