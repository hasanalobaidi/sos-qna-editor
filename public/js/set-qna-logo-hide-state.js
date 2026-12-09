function setQnaLogoHideState(hide, opts = {}) {
  state.qnaLogoHide = hide === true || hide === '1' || hide === 'true';
  document.querySelectorAll('[data-qna-logo-hide]').forEach(btn => {
    btn.classList.toggle('is-active', (btn.dataset.qnaLogoHide === '1') === state.qnaLogoHide);
  });
  syncPreview();
  // opts.user marks a real user click on the إظهار / إخفاء chips; reset and archive
  // load are tagged auto so admin Telegram alerts only show user edits.
  logActivity('qna_logo_hide_changed', { qnaLogoHide: state.qnaLogoHide, template: state.template, ...(opts.user ? {} : { auto: true }) }, opts.user ? { user: true } : {});
}
