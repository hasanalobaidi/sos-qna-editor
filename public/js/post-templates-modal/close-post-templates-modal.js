// Single-function file: Closes the post templates selector modal
window.QNA = window.QNA || {};

window.QNA.closePostTemplatesModal = function closePostTemplatesModal() {
  const overlay = document.getElementById('qnaPostTemplatesOverlay');
  if (overlay) {
    overlay.classList.remove('is-visible');
  }
  document.body.classList.remove('qna-post-templates-open');
};
