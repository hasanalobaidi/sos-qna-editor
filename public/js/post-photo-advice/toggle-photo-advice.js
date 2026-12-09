window.QNA = window.QNA || {};
window.QNA.togglePhotoAdvice = function togglePhotoAdvice(event) {
  window.QNA.postPhotoAdvice.enabled = event.target.checked;
  window.QNA.syncPostPhotoAdvice();
};
