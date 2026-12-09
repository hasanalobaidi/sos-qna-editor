window.QNA = window.QNA || {};

window.QNA.resetQnaLogoHide = function resetQnaLogoHide(state) {
  // A new post always starts with the QNA mark visible.
  state.qnaLogoHide = false;
  for (const btn of document.querySelectorAll('[data-qna-logo-hide]')) {
    btn.classList.toggle('is-active', btn.dataset.qnaLogoHide === '0');
  }
};
