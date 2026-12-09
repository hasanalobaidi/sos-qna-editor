window.QNA.setPhotoFrame = function(heightPx, scalePercent, gapPx) {
  const wrap = document.getElementById('photoWrap');
  if (!wrap) return;
  const scale = Math.max(0.5, Math.min(2.0, (parseFloat(scalePercent) || 100) / 100));
  
  // Outer frame dimensions must remain fixed to perfectly fit the background white space
  wrap.style.setProperty('--photo-width', '365px');
  wrap.style.setProperty('--photo-height', '258px');
  wrap.style.setProperty('--photo-left', '52px');
  wrap.style.setProperty('--photo-top', '331px');
  
  // Dynamic scale is applied as a CSS transform scale inside the fixed frame container
  wrap.style.setProperty('--image-scale', scale);
  
  // Also recalculate shift X and Y based on new scale
  const photo = document.getElementById('userPhoto');
  if (photo) {
    const xPct = parseFloat(photo.getAttribute('data-x-pct')) || 50;
    const yPct = parseFloat(photo.getAttribute('data-y-pct')) || 50;
    const aspect = (photo.naturalWidth && photo.naturalHeight) ? (photo.naturalWidth / photo.naturalHeight) : (365 / 258);
    const renderedWidth = 258 * aspect;
    const shiftX = (0.5 - xPct / 100) * Math.max(0, renderedWidth * scale - 365);
    const shiftY = (0.5 - yPct / 100) * Math.max(0, 258 * scale - 258);
    photo.style.setProperty('--image-shift-x', shiftX + 'px');
    photo.style.setProperty('--image-shift-y', shiftY + 'px');
  }
};
