window.QNA = window.QNA || {};
window.QNA.installPostCompletionNotice = function installPostCompletionNotice() {
  if (window.QNA.postCompletionNoticeInstalled) return;
  window.QNA.postCompletionNoticeInstalled = true;
  document.addEventListener('click', window.QNA.handlePostCompletionAction, true);
  document.getElementById('templateSelect')?.addEventListener('change', window.QNA.closePostCompletionNotice);
  document.getElementById('infographicSectionSelect')?.addEventListener('change', window.QNA.closePostCompletionNotice);
};
window.QNA.installPostCompletionNotice();
