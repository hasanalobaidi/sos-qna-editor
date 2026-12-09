// v3.12.08 — «افتتاح البورصة»: the right-panel data card is the SAME one «افتتاحية البورصة» uses
// (installStockOpeningLiveBar: «جلب من نشرة وكالة قنا الرسمية» + paste a QNA article) — same data, new design.
// Wraps the registered renderInfographicsAutoSyncPanel once (add-don't-edit rule, as v3.10.67 did for the
// weekly template); every other template goes to the original renderer unchanged.
// Load order: after render-infographics-auto-sync-panel.js and install-stock-weekly-auto-sync-panel.js.
// One function per file (Rule A1).

function installQseIndexAutoSyncPanel() {
  if (typeof window === 'undefined') return false;
  window.QNA = window.QNA || {};
  const original = window.QNA.renderInfographicsAutoSyncPanel || window.renderInfographicsAutoSyncPanel;
  if (typeof original !== 'function') {
    console.warn('[QNA] renderInfographicsAutoSyncPanel missing; «افتتاح البورصة» data card not installed');
    return false;
  }
  if (original.qnaQseIndexWrapped) return true;
  const wrapped = function (container, templateId) {
    const id = templateId || (window.state && window.state.template) || '';
    if (id !== 'infographic-qse-index') return original(container, templateId);
    if (!container) return undefined;
    container.style.display = '';
    if (container.querySelector('#qna-stock-opening-live-bar')) return undefined;
    container.replaceChildren();
    if (typeof window.QNA.installStockOpeningLiveBar === 'function') window.QNA.installStockOpeningLiveBar(container);
    else console.warn('[QNA] installStockOpeningLiveBar missing');
    return undefined;
  };
  wrapped.qnaQseIndexWrapped = true;
  wrapped.qnaStockWeeklyWrapped = !!original.qnaStockWeeklyWrapped;
  window.QNA.renderInfographicsAutoSyncPanel = wrapped;
  window.renderInfographicsAutoSyncPanel = wrapped;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installQseIndexAutoSyncPanel = installQseIndexAutoSyncPanel;
  installQseIndexAutoSyncPanel();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installQseIndexAutoSyncPanel;
