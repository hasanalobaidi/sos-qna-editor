window.QNA = window.QNA || {};

window.QNA.infographicsArchiveMutationSuccess = function infographicsArchiveMutationSuccess(message, id) {
  if (typeof window.QNA.showInfographicsArchiveToast !== 'function' || typeof window.QNA.loadInfographicsArchiveView !== 'function') {
    console.warn('[QNA] Infographics archive update helpers missing');
    return;
  }
  window.QNA.showInfographicsArchiveToast(message);
  const card = document.getElementById(`card-${id}`);
  if (card) card.remove();
  window.QNA.loadInfographicsArchiveView(true);
};
