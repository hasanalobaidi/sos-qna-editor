window.QNA.setImage = function setImage(dataUrlOrPath) {
  const photo = document.getElementById('userPhoto');
  const placeholder = document.getElementById('placeholder');
  const wrap = document.getElementById('photoWrap');
  if (!dataUrlOrPath) {
    photo.onload = null;
    // v3.13.42 — vector drawing (≈4 KB) instead of the 290 KB photo; preview only (Hasan, 3 Nov 2026). The .jpg stays as a fallback.
    photo.src = '/sos-qna-editor/templates/new-templates-51/assets/default_placeholder.svg';
    photo.style.display = '';
    wrap.classList.add('no-image');
    placeholder.style.display = '';
    return;
  }
  photo.onload = function() {
    const currentY = window.QNA.hasOwnProperty('currentImageY') ? window.QNA.currentImageY : (photo.style.getPropertyValue('--image-y') || '0%');
    if (window.QNA.setImagePosition) {
      window.QNA.setImagePosition(currentY);
    }
  };
  photo.src = dataUrlOrPath;
  photo.style.display = '';
  wrap.classList.remove('no-image');
  placeholder.style.display = 'none';
};
