// إظهار الصورة كاملة for اتصال الأمير — this template's OWN handler.
//
// It listens on the shared button but acts only when اتصال الأمير is active, so the
// shared install-show-full-image-button.js needs no branch for this template and stays
// untouched. That file already returns early for template ids it does not recognise.
//
// The portrait window is a fixed 365x435, so "full image" cannot mean resizing the frame
// the way it does on the 51 templates — it toggles the fit between cover (fills by
// height, sides cropped) and contain (whole image visible, nothing cropped).
window.QNA = window.QNA || {};
window.QNA.installAmirCallFullImageButton = function() {
  const button = document.getElementById('btnImageFullSize');
  if (!button) return;

  button.addEventListener('click', function() {
    const state = window.state || {};
    if (!window.QNA.isCallTemplate || !window.QNA.isCallTemplate(state.template)) return;
    if (!state.imageUrl) return;

    const fit = window.QNA.toggleCallTemplateFullImage(state);
    if (typeof window.setPicScale === 'function') window.setPicScale(100);
    if (typeof window.setImageX === 'function') window.setImageX(50);
    if (typeof window.setImageY === 'function') window.setImageY(50);
    state.imageFit = fit;
    if (typeof window.syncPreview === 'function') window.syncPreview();
    if (typeof window.logActivity === 'function') {
      window.logActivity('show_full_image_applied', { template: state.template, imageFit: fit });
    }
  });
};
