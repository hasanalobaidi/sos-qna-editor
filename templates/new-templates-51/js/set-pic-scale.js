window.QNA.setPicScale = function setPicScale(scalePercent) {
  const photo = document.getElementById('userPhoto');
  if (photo) {
    const val = parseFloat(scalePercent) || 100;
    const scaleFactor = val / 100;
    photo.style.setProperty('--pic-scale-factor', scaleFactor);
    photo.style.transform = `scale(${scaleFactor})`;
    
    // Dynamically match transform-origin to object-position:
    const xPct = photo.style.getPropertyValue('--image-x') || '50%';
    const yPct = photo.style.getPropertyValue('--image-y') || '0%';
    photo.style.transformOrigin = `${xPct} ${yPct}`;
  }
};
