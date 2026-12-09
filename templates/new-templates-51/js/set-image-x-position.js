window.QNA.setImageXPosition = function setImageXPosition(xPercent) {
  const wrap = document.getElementById('photoWrap');
  const photo = document.getElementById('userPhoto');
  const value = Math.max(0, Math.min(100, parseFloat(xPercent)));
  const pct = (isNaN(value) ? 50 : value) + '%';
  if (wrap) wrap.style.setProperty('--image-x', pct);
  if (photo) {
    photo.style.setProperty('--image-x', pct);
    const yPct = photo.style.getPropertyValue('--image-y') || '0%';
    photo.style.objectPosition = `${pct} ${yPct}`;
    photo.style.transformOrigin = `${pct} ${yPct}`;
  }
};
