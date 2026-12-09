// إظهار الصورة كاملة for the الاتصالات templates.
// The portrait window is a fixed 365x435, so "full image" cannot mean resizing the
// frame (as it does on the 51 templates) — it means switching the fit from cover to
// contain so nothing is cropped. Clicking again returns to the default cover fit.
// Scale and position are reset either way, so the result is predictable.
window.QNA = window.QNA || {};
window.QNA.toggleCallTemplateFullImage = function(state) {
  if (!state) return 'cover';
  const next = state.imageFit === 'contain' ? 'cover' : 'contain';
  state.imageFit = next;
  state.picScale = 100;
  state.imageX = 50;
  state.imageY = 50;
  return next;
};
