// «أسعار المعادن في الأسبوع» (infographic-metals-weekly): mount its data card (installMetalsWeeklySyncBar) in the
// right-panel data area by wrapping the registered renderInfographicsAutoSyncPanel once (add-don't-edit; exact id,
// Rule C6). Every other template goes to the renderer it wraps unchanged; every «qna*» marker of that renderer is kept
// (other code checks them — the v3.13.52 template-open-data lesson). One function per file (Rule A1).

function installMetalsWeeklyAutoSyncPanel() {
  if (typeof window === 'undefined') return false;
  window.QNA = window.QNA || {};
  const original = window.QNA.renderInfographicsAutoSyncPanel || window.renderInfographicsAutoSyncPanel;
  if (typeof original !== 'function') {
    console.warn('[QNA] renderInfographicsAutoSyncPanel missing; «أسعار المعادن في الأسبوع» data card not installed');
    return false;
  }
  if (original.qnaMetalsWeeklyWrapped) return true;
  const wrapped = function (container, templateId) {
    const id = templateId || (window.state && window.state.template) || '';
    if (id !== 'infographic-metals-weekly') return original(container, templateId);
    if (!container) return undefined;
    container.style.display = '';
    if (container.querySelector('#qna-metals-weekly-bar')) return undefined;
    container.replaceChildren();
    // v3.13.62: the redesign's card (Sunday → Thursday + QNA weekly article check)
    if (typeof window.QNA.installMetalsWeeklyRangeSyncBar === 'function') window.QNA.installMetalsWeeklyRangeSyncBar(container);
    else console.warn('[QNA] installMetalsWeeklyRangeSyncBar missing');
    return undefined;
  };
  for (const key of Object.keys(original)) if (/^qna/.test(key)) wrapped[key] = original[key];
  wrapped.qnaMetalsWeeklyWrapped = true;
  window.QNA.renderInfographicsAutoSyncPanel = wrapped;
  window.renderInfographicsAutoSyncPanel = wrapped;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installMetalsWeeklyAutoSyncPanel = installMetalsWeeklyAutoSyncPanel;
  installMetalsWeeklyAutoSyncPanel();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installMetalsWeeklyAutoSyncPanel;
