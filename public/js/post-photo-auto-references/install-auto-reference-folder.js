window.QNA = window.QNA || {};
window.QNA.installAutoReferenceFolder = function installAutoReferenceFolder() {
  const s = window.QNA.postPhotoAdvice, checkbox = document.getElementById('postPhotoAutoReferences');
  if (!s || !checkbox) { console.warn('[QNA] Automatic reference panel missing'); return; }
  if (s.autoReferences) return;
  s.autoReferences = { enabled: true, busy: false, serial: 0, revision: '', cache: new Map() };
  checkbox.addEventListener('change', window.QNA.toggleAutoReferenceFolder);
  document.getElementById('postPhotoReferenceFolder').addEventListener('change', window.QNA.pauseAutoReferenceFolder);
  document.getElementById('postPhotoReferenceClear').addEventListener('click', window.QNA.pauseAutoReferenceFolder);
  window.addEventListener('focus', window.QNA.checkAutoReferenceFolder);
  document.addEventListener('visibilitychange', window.QNA.checkAutoReferenceFolder);
  document.getElementById('postPhotoAdviceEnabled').addEventListener('change', window.QNA.checkAutoReferenceFolder);
  s.autoReferences.timer = setInterval(window.QNA.checkAutoReferenceFolder, 15 * 60 * 1000);
  window.QNA.checkAutoReferenceFolder();
};
window.QNA.installAutoReferenceFolder();
