// «التداولات العقارية الأسبوعية» (infographic-realestate-weekly): mount its data card (installRealestateWeeklySyncBar)
// in the right-panel data area by wrapping renderInfographicsAutoSyncPanel once (add-don't-edit; exact id, Rule C6).
// Every other template goes to the renderer it wraps unchanged; every «qna*» marker of that renderer is kept.
// One function per file (Rule A1).

function installRealestateWeeklyAutoSyncPanel() {
  if (typeof window === 'undefined') return false;
  window.QNA = window.QNA || {};
  const original = window.QNA.renderInfographicsAutoSyncPanel || window.renderInfographicsAutoSyncPanel;
  if (typeof original !== 'function') {
    console.warn('[QNA] renderInfographicsAutoSyncPanel missing; «التداولات العقارية الأسبوعية» data card not installed');
    return false;
  }
  if (original.qnaRealestateWeeklyWrapped) return true;
  const wrapped = function (container, templateId) {
    const id = templateId || (window.state && window.state.template) || '';
    if (id !== 'infographic-realestate-weekly') return original(container, templateId);
    if (!container) return undefined;
    container.style.display = '';
    if (container.querySelector('#qna-realestate-weekly-bar')) return undefined;
    container.replaceChildren();
    if (typeof window.QNA.installRealestateWeeklySyncBar === 'function') window.QNA.installRealestateWeeklySyncBar(container);
    else console.warn('[QNA] installRealestateWeeklySyncBar missing');
    return undefined;
  };
  for (const key of Object.keys(original)) if (/^qna/.test(key)) wrapped[key] = original[key];
  wrapped.qnaRealestateWeeklyWrapped = true;
  window.QNA.renderInfographicsAutoSyncPanel = wrapped;
  window.renderInfographicsAutoSyncPanel = wrapped;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installRealestateWeeklyAutoSyncPanel = installRealestateWeeklyAutoSyncPanel;
  installRealestateWeeklyAutoSyncPanel();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installRealestateWeeklyAutoSyncPanel;
