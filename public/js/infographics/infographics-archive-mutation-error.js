window.QNA = window.QNA || {};

window.QNA.infographicsArchiveMutationError = function infographicsArchiveMutationError(message) {
  if (typeof window.QNA.showInfographicsArchiveToast !== 'function') {
    console.warn('[QNA] Infographics archive toast helper missing');
    return;
  }
  window.QNA.showInfographicsArchiveToast(message);
};
