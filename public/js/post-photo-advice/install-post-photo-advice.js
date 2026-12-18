window.QNA = window.QNA || {};
window.QNA.installPostPhotoAdvice = function installPostPhotoAdvice() {
  const panel = document.getElementById('postPhotoAdvicePanel');
  if (!panel) { console.warn('[QNA] Photo advice panel missing'); return; }
  window.QNA.postPhotoAdvice = { enabled: false, references: [], referenceVersion: 0, folderGeneration: 0, generation: 0, lastKey: '', checkTimer: null, toastTimer: null };
  document.getElementById('postPhotoAdviceEnabled').addEventListener('change', window.QNA.togglePhotoAdvice);
  document.getElementById('postPhotoReferenceChoose').addEventListener('click', window.QNA.choosePhotoReferenceFolder);
  document.getElementById('postPhotoReferenceClear').addEventListener('click', window.QNA.clearPhotoReferences);
  document.getElementById('postPhotoReferenceFolder').addEventListener('change', window.QNA.loadPhotoReferenceFolder);
  window.QNA.syncPostPhotoAdvice();
};
window.QNA.installPostPhotoAdvice();
