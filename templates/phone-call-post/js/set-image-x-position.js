window.QNA.setImageXPosition = function(xPercent) {
  const photo = document.getElementById('userPhoto');
  if (!photo) return;
  const x = Math.max(0, Math.min(100, parseFloat(xPercent)));
  const pct = isNaN(x) ? 50 : x;
  photo.setAttribute('data-x-pct', pct);

  // Read current scale from parent slider or default to 100
  const picScaleEl = window.parent.document.getElementById('picScale');
  const scaleVal = picScaleEl ? (parseFloat(picScaleEl.value) || 100) : 100;
  const scale = scaleVal / 100;

  // Calculate shift in pixels using aspect-ratio-scaled width (height is 258px)
  const aspect = (photo.naturalWidth && photo.naturalHeight) ? (photo.naturalWidth / photo.naturalHeight) : (365 / 258);
  const renderedWidth = 258 * aspect;
  const shiftX = (0.5 - pct / 100) * Math.max(0, renderedWidth * scale - 365);
  photo.style.setProperty('--image-shift-x', shiftX + 'px');
};
