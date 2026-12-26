// «بورصة قطر في أسبوع» (infographic-qse-weekly): mount its data card (installQseWeeklySyncBar) in the right-panel data
// area (#infographicsAutoSyncSection) by wrapping the registered renderInfographicsAutoSyncPanel once — the same
// add-don't-edit pattern as qse-closing/install-qse-closing-auto-sync-panel.js. Exact id only (Rule C6); every other
// template goes to the renderer it wraps unchanged.
// Load order: after render-infographics-auto-sync-panel.js and the other install-*-auto-sync-panel.js wrappers.
// One function per file (Rule A1).

function installQseWeeklyAutoSyncPanel() {
  if (typeof window === 'undefined') return false;
  window.QNA = window.QNA || {};
  const original = window.QNA.renderInfographicsAutoSyncPanel || window.renderInfographicsAutoSyncPanel;
  if (typeof original !== 'function') {
    console.warn('[QNA] renderInfographicsAutoSyncPanel missing; «بورصة قطر في أسبوع» data card not installed');
    return false;
  }
  if (original.qnaQseWeeklyWrapped) return true;
  const wrapped = function (container, templateId) {
    const id = templateId || (window.state && window.state.template) || '';
    if (id !== 'infographic-qse-weekly') return original(container, templateId);
    if (!container) return undefined;
    container.style.display = '';
    if (container.querySelector('#qna-qse-weekly-bar')) return undefined;
    container.replaceChildren();
    if (typeof window.QNA.installQseWeeklySyncBar === 'function') window.QNA.installQseWeeklySyncBar(container);
    else console.warn('[QNA] installQseWeeklySyncBar missing');
    return undefined;
  };
  // Keep the markers of the wrappers underneath (other code checks them), so none of them wraps twice.
  for (const key of Object.keys(original)) if (/^qna/.test(key)) wrapped[key] = original[key]; // every marker (qnaXWrapped, qnaTemplateOpenData…)
  wrapped.qnaQseWeeklyWrapped = true;
  window.QNA.renderInfographicsAutoSyncPanel = wrapped;
  window.renderInfographicsAutoSyncPanel = wrapped;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installQseWeeklyAutoSyncPanel = installQseWeeklyAutoSyncPanel;
  installQseWeeklyAutoSyncPanel();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installQseWeeklyAutoSyncPanel;
