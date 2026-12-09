window.QNA = window.QNA || {};
window.QNA.closeTextTemplateAdvice = function closeTextTemplateAdvice() {
  clearTimeout(window.QNA.postTextAdvice?.toastTimer);
  document.getElementById('postTextAdviceToast')?.remove();
};
