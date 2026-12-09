// إظهار الصورة كاملة for اتصال معاليه. The portrait window is a fixed 366x435, so
// "full image" means switching the fit from cover to contain rather than resizing the
// frame. Clicking again returns to cover.
window.QNA = window.QNA || {};
window.QNA.toggleExcellencyFullImage = function(state) {
  if (!state) return 'cover';
  const next = state.exImageFit === 'contain' ? 'cover' : 'contain';
  state.exImageFit = next;
  state.picScale = 100;
  state.imageX = 50;
  state.imageY = 50;
  return next;
};
