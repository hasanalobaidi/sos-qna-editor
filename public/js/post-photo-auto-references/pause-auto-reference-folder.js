window.QNA = window.QNA || {};
window.QNA.pauseAutoReferenceFolder = function pauseAutoReferenceFolder(event) {
  if (event?.target?.id === 'postPhotoReferenceFolder' && !event.target.files?.length) return;
  const cfg = window.QNA.postPhotoAdvice?.autoReferences;
  if (!cfg) return;
  cfg.enabled = false; cfg.serial++;
  const checkbox = document.getElementById('postPhotoAutoReferences'); if (checkbox) checkbox.checked = false;
};
