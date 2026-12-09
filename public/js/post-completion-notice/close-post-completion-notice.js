window.QNA = window.QNA || {};
window.QNA.closePostCompletionNotice = function closePostCompletionNotice() {
  clearTimeout(window.QNA.postCompletionNoticeTimer);
  document.getElementById('postCompletionNotice')?.remove();
};
