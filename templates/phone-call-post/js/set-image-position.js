window.QNA.setImagePosition = function(yPercent) {
  const photo = document.getElementById('userPhoto');
  if (!photo) return;
  const y = Math.max(0, Math.min(100, parseFloat(yPercent)));
  const pct = isNaN(y) ? 50 : y;
  photo.setAttribute('data-y-pct', pct);

  // Read current scale from parent slider or default to 100
  const picScaleEl = window.parent.document.getElementById('picScale');
  const scaleVal = picScaleEl ? (parseFloat(picScaleEl.value) || 100) : 100;
  const scale = scaleVal / 100;

  // Calculate shift in pixels (height is 258px)
  const shiftY = (0.5 - pct / 100) * Math.max(0, 258 * scale - 258);
  photo.style.setProperty('--image-shift-y', shiftY + 'px');
};
