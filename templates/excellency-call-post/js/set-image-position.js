// تحريك الصورة عمودياً — pans the image along the vertical axis.
//
// With object-fit: cover the browser already crops whichever axis overflows, so panning is
// just object-position. 50% is centred, which is the default. If the height is NOT the
// cropped axis there is nothing to move and this has no visible effect — the editor
// disables the slider in that case.
window.QNA.setImagePosition = function(yPercent) {
  const photo = document.getElementById('userPhoto');
  if (!photo) return;
  const y = parseFloat(yPercent);
  const pct = isNaN(y) ? 50 : Math.max(0, Math.min(100, y));
  photo.setAttribute('data-y-pct', pct);
  photo.style.setProperty('--image-pos-y', pct + '%');
};
