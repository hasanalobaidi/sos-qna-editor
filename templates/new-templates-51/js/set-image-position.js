window.QNA.setImagePosition = function setImagePosition(yPercent) {
  const wrap = document.getElementById('photoWrap');
  const photo = document.getElementById('userPhoto');
  const canvas = document.getElementById('canvas');
  const isSecondary = canvas && canvas.classList.contains('secondary-page');
  
  const value = Math.max(-100, Math.min(100, parseFloat(yPercent)));
  const val = isNaN(value) ? 0 : value;
  
  // Store the last set value globally to prevent onload race conditions
  window.QNA.currentImageY = val;
  
  const xPct = photo ? (photo.style.getPropertyValue('--image-x') || '50%') : '50%';
  const scaleFactor = photo ? (photo.style.getPropertyValue('--pic-scale-factor') || '1') : '1';
  
  if (isSecondary) {
    if (window.QNA.setSecondaryPage) window.QNA.setSecondaryPage(true);
    return;
  }
  
  // Main post layout:
  if (val >= 0) {
    if (wrap) {
      // Shift the entire photo-wrap down by val pixels (up to 100px)
      wrap.style.transform = `translateY(${val}px)`;
      
      // Apply 50px upper feather if shifted (val > 0)
      if (val > 0) {
        const maskStr = 'linear-gradient(to bottom, transparent 0px, #000 50px, #000 calc(100% - 70px), transparent 100%)';
        wrap.style.maskImage = maskStr;
        wrap.style.webkitMaskImage = maskStr;
      } else {
        const maskStr = 'linear-gradient(to bottom, #000 0px, #000 calc(100% - 70px), transparent 100%)';
        wrap.style.maskImage = maskStr;
        wrap.style.webkitMaskImage = maskStr;
      }
    }
    if (photo) {
      // Keep image aligned to the top inside the frame
      photo.style.objectPosition = `${xPct} 0%`;
      photo.style.transformOrigin = `${xPct} 0%`;
      photo.style.transform = `scale(${scaleFactor})`;
      photo.style.setProperty('--image-y', '0%');
      photo.style.maskImage = '';
      photo.style.webkitMaskImage = '';
    }
  } else {
    // Negative val: shift the image itself UP inside the frame
    if (wrap) {
      wrap.style.transform = 'translateY(0px)';
      
      const maskStr = 'linear-gradient(to bottom, #000 0px, #000 calc(100% - 70px), transparent 100%)';
      wrap.style.maskImage = maskStr;
      wrap.style.webkitMaskImage = maskStr;
    }
    if (photo) {
      const absVal = Math.abs(val);
      photo.style.objectPosition = `${xPct} ${absVal}%`;
      photo.style.transformOrigin = `${xPct} ${absVal}%`;
      photo.style.transform = `scale(${scaleFactor})`;
      photo.style.setProperty('--image-y', absVal + '%');
      photo.style.maskImage = '';
      photo.style.webkitMaskImage = '';
    }
  }
};
