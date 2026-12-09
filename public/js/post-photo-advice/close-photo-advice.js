window.QNA = window.QNA || {};
window.QNA.closePhotoAdvice = function closePhotoAdvice() {
  const s = window.QNA.postPhotoAdvice;
  if (s) { clearTimeout(s.toastTimer); s.toastTimer = null; }
  document.getElementById('postPhotoAdviceToast')?.remove();
};
