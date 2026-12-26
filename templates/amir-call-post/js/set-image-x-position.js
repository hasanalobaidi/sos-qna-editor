// تحريك الصورة أفقياً — pans the image along the horizontal axis.
//
// With object-fit: cover the browser already crops whichever axis overflows, so panning is
// just object-position. 50% is centred, which is the default. If the width is NOT the
// cropped axis there is nothing to move and this has no visible effect — the editor
// disables the slider in that case.
window.QNA.setImageXPosition = function(xPercent) {
  const photo = document.getElementById('userPhoto');
  if (!photo) return;
  const x = parseFloat(xPercent);
  const pct = isNaN(x) ? 50 : Math.max(0, Math.min(100, x));
  photo.setAttribute('data-x-pct', pct);
  photo.style.setProperty('--image-pos-x', pct + '%');
};
