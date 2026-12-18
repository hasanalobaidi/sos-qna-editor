// v3.10.67 — «بورصة قطر في أسبوع»: give the right-panel data area (#infographicsAutoSyncSection) a card for
// the weekly template WITHOUT editing renderInfographicsAutoSyncPanel (add-don't-edit rule): this wraps the
// registered renderer once. For 'infographic-stock-weekly' it mounts installStockWeeklySyncBar; every other
// template goes to the original renderer unchanged.
// Load order: after render-infographics-auto-sync-panel.js (index.html).
// One function per file (QNA rule).

function installStockWeeklyAutoSyncPanel() {
  if (typeof window === 'undefined') return false;
  window.QNA = window.QNA || {};
  var original = window.QNA.renderInfographicsAutoSyncPanel || window.renderInfographicsAutoSyncPanel;
  if (typeof original !== 'function') {
    console.warn('[QNA] renderInfographicsAutoSyncPanel missing; weekly stock card not installed');
    return false;
  }
  if (original.qnaStockWeeklyWrapped) return true;
  var wrapped = function (container, templateId) {
    var id = templateId || (window.state && window.state.template) || '';
    if (id !== 'infographic-stock-weekly') return original(container, templateId);
    if (!container) return undefined;
    container.style.display = '';
    if (container.querySelector('#qna-stock-weekly-bar')) return undefined;
    container.replaceChildren();
    if (typeof window.QNA.installStockWeeklySyncBar === 'function') window.QNA.installStockWeeklySyncBar(container);
    else console.warn('[QNA] installStockWeeklySyncBar missing');
    return undefined;
  };
  wrapped.qnaStockWeeklyWrapped = true;
  window.QNA.renderInfographicsAutoSyncPanel = wrapped;
  window.renderInfographicsAutoSyncPanel = wrapped;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installStockWeeklyAutoSyncPanel = installStockWeeklyAutoSyncPanel;
  installStockWeeklyAutoSyncPanel();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installStockWeeklyAutoSyncPanel;
