window.QNA = window.QNA || {};
window.QNA.installTemplateOpenDataFetch = function installTemplateOpenDataFetch() {
  const Q=window.QNA;
  const original=Q.renderInfographicsAutoSyncPanel;
  if (typeof original!=='function' || typeof Q.makeTemplateOpenDataPanel!=='function') { console.warn('[QNA] template-open data dependencies missing'); return false; }
  if (original.qnaTemplateOpenData) return true;
  const wrapped=Q.makeTemplateOpenDataPanel(original);
  Object.assign(wrapped,original);
  wrapped.qnaTemplateOpenData=true;
  Q.renderInfographicsAutoSyncPanel=wrapped;
  window.renderInfographicsAutoSyncPanel=wrapped;
  return true;
};
window.QNA.installTemplateOpenDataFetch();
