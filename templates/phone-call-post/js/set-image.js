window.QNA.setImage = function(dataUrlOrPath) {
  const photo = document.getElementById('userPhoto');
  const ph = document.getElementById('placeholder');
  const wrap = document.getElementById('photoWrap');
  if (!dataUrlOrPath) {
    if (photo) {
      photo.style.display = 'none';
      photo.removeAttribute('src');
    }
    if (wrap) wrap.classList.add('no-image');
    if (ph) ph.style.display = '';
    return;
  }
  if (photo) {
    photo.onload = function() {
      // Read current scale and update frame shifting variables based on the new image aspect ratio
      const picScaleEl = window.parent.document.getElementById('picScale');
      const scaleVal = picScaleEl ? (parseFloat(picScaleEl.value) || 100) : 100;
      if (window.QNA.setPhotoFrame) {
        window.QNA.setPhotoFrame(0, scaleVal, 0);
      }
    };
    photo.src = dataUrlOrPath;
    photo.style.display = '';
  }
  if (wrap) wrap.classList.remove('no-image');
  if (ph) ph.style.display = 'none';
};
