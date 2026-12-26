window.QNA = window.QNA || {};

window.QNA.refreshInfographicsArchiveManually = function refreshInfographicsArchiveManually() {
  if (typeof window.QNA.loadInfographicsArchiveView !== 'function') {
    console.warn('[QNA] Infographics archive loader missing');
    return;
  }
  window.QNA.loadInfographicsArchiveView(false);
};
