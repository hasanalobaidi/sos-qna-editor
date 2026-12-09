// إظهار الصورة كاملة for اتصال معاليه — this template's OWN handler.
//
// It listens on the shared button but acts only when اتصال معاليه is active, so the shared
// install-show-full-image-button.js needs no branch and stays byte-identical to its
// original. That file already returns early for template ids it does not recognise.
window.QNA = window.QNA || {};
window.QNA.installExcellencyFullImageButton = function() {
  const button = document.getElementById('btnImageFullSize');
  if (!button) return;

  button.addEventListener('click', function() {
    const state = window.state || {};
    if (!window.QNA.isExcellencyCallTemplate || !window.QNA.isExcellencyCallTemplate(state.template)) return;
    if (!state.imageUrl) return;

    const fit = window.QNA.toggleExcellencyFullImage(state);
    if (typeof window.setPicScale === 'function') window.setPicScale(100);
    if (typeof window.setImageX === 'function') window.setImageX(50);
    if (typeof window.setImageY === 'function') window.setImageY(50);
    state.exImageFit = fit;
    if (typeof window.syncPreview === 'function') window.syncPreview();
    if (typeof window.logActivity === 'function') {
      window.logActivity('show_full_image_applied', { template: state.template, imageFit: fit });
    }
  });
};
