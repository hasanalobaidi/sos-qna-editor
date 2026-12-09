window.QNA = window.QNA || {};

window.QNA.hideInfographicsArchiveToast = function hideInfographicsArchiveToast() {
  const toast = document.getElementById('toast');
  if (!toast) {
    console.warn('[QNA] Infographics archive toast missing');
    return;
  }
  toast.classList.remove('show');
};
