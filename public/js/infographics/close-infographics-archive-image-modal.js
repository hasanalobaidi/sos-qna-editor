window.QNA = window.QNA || {};

window.QNA.closeInfographicsArchiveImageModal = function closeInfographicsArchiveImageModal(event) {
  const overlay = document.getElementById('infographicsArchiveImageModal');
  if (!overlay) {
    console.warn('[QNA] Infographics archive image modal missing');
    return;
  }
  if (event.target === overlay || (event.target.closest && event.target.closest('[data-close-archive-image]'))) {
    overlay.remove();
  }
};
