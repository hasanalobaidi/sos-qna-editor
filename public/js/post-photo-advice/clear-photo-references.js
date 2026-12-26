window.QNA = window.QNA || {};
window.QNA.clearPhotoReferences = function clearPhotoReferences() {
  const s = window.QNA.postPhotoAdvice;
  s.references = []; s.referenceVersion++; s.folderGeneration++; s.generation++;
  document.getElementById('postPhotoReferenceFolder').value = '';
  document.getElementById('postPhotoAdviceStatus').textContent = 'اختر مجلد الصور المرجعية. لا تُرفع هذه الصور ولا تدخل في المنشور.';
  window.QNA.syncPostPhotoAdvice();
};
