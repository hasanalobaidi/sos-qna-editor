window.QNA = window.QNA || {};
window.QNA.choosePhotoReferenceFolder = function choosePhotoReferenceFolder() {
  const input = document.getElementById('postPhotoReferenceFolder');
  if (!input) { console.warn('[QNA] Photo reference folder picker missing'); return; }
  input.value = ''; input.click();
};
