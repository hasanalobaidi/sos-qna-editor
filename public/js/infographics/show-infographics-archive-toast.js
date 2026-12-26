window.QNA = window.QNA || {};

window.QNA.showInfographicsArchiveToast = function showInfographicsArchiveToast(message) {
  const toast = document.getElementById('toast');
  if (!toast || typeof window.QNA.hideInfographicsArchiveToast !== 'function') {
    console.warn('[QNA] Infographics archive toast or hide helper missing');
    return;
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(window.QNA.hideInfographicsArchiveToast, 3000);
};
