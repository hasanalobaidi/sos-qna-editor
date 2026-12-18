// v3.12.10 — «اغلاق البورصة»: the right-panel data card is the SAME one «ختام البورصة» uses
// (installStockClosingLiveBar: QNA bulletin, Qatar Stock Exchange, Al Majmoua paste) — same data, new design.
// Wraps the registered renderInfographicsAutoSyncPanel once; every other template goes to the renderer
// it wraps unchanged (add-don't-edit rule, as v3.12.08 did for «افتتاح البورصة»).
// Load order: after render-infographics-auto-sync-panel.js and qse-index/install-qse-index-auto-sync-panel.js.
// One function per file (Rule A1).

function installQseClosingAutoSyncPanel() {
  if (typeof window === 'undefined') return false;
  window.QNA = window.QNA || {};
  const original = window.QNA.renderInfographicsAutoSyncPanel || window.renderInfographicsAutoSyncPanel;
  if (typeof original !== 'function') {
    console.warn('[QNA] renderInfographicsAutoSyncPanel missing; «اغلاق البورصة» data card not installed');
    return false;
  }
  if (original.qnaQseClosingWrapped) return true;
  const wrapped = function (container, templateId) {
    const id = templateId || (window.state && window.state.template) || '';
    if (id !== 'infographic-qse-closing') return original(container, templateId);
    if (!container) return undefined;
    container.style.display = '';
    if (container.querySelector('#qna-stock-closing-live-bar')) return undefined;
    container.replaceChildren();
    if (typeof window.QNA.installStockClosingLiveBar === 'function') window.QNA.installStockClosingLiveBar(container);
    else console.warn('[QNA] installStockClosingLiveBar missing');
    return undefined;
  };
  wrapped.qnaQseClosingWrapped = true;
  wrapped.qnaQseIndexWrapped = !!original.qnaQseIndexWrapped;
  wrapped.qnaStockWeeklyWrapped = !!original.qnaStockWeeklyWrapped;
  window.QNA.renderInfographicsAutoSyncPanel = wrapped;
  window.renderInfographicsAutoSyncPanel = wrapped;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installQseClosingAutoSyncPanel = installQseClosingAutoSyncPanel;
  installQseClosingAutoSyncPanel();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installQseClosingAutoSyncPanel;
