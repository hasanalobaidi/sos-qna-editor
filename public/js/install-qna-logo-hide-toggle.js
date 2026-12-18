window.QNA = window.QNA || {};

window.QNA.installQnaLogoHideToggle = function installQnaLogoHideToggle(setHideState) {
  for (const btn of document.querySelectorAll('[data-qna-logo-hide]')) {
    btn.addEventListener('click', () => {
      setHideState(btn.dataset.qnaLogoHide === '1', { user: true });
    });
  }
};
