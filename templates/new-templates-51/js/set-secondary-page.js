window.QNA.setSecondaryPage = function setSecondaryPage(active) {
  const isSecondary = (active === true || active === 'true' || active === '1' || active === 'secondary');
  const canvas = document.getElementById('canvas');
  const wrap = document.getElementById('photoWrap');
  const photo = document.getElementById('userPhoto');
  if (canvas) {
    canvas.classList.toggle('secondary-page', isSecondary);
  }
  if (window.QNA.applyGraySecondaryBackground) {
    window.QNA.applyGraySecondaryBackground(document.body.dataset.section || 'local', isSecondary);
  }
  if (isSecondary) {
    const canvasW = 1080;
    const canvasH = 1350;
    const defaultHeight = 607.5;
    let frameHeight = defaultHeight;
    let frameTop = (canvasH - defaultHeight) / 2;
    if (photo && photo.naturalWidth && photo.naturalHeight) {
      const widthFitHeight = canvasW * (photo.naturalHeight / photo.naturalWidth);
      if (widthFitHeight <= canvasH) {
        frameHeight = widthFitHeight;
        frameTop = (canvasH - frameHeight) / 2;
      } else {
        frameHeight = canvasH;
        frameTop = 0;
      }
    }
    if (wrap) {
      const maskStr = 'linear-gradient(to bottom, transparent 0%, black 40px, black calc(100% - 40px), transparent 100%)';
      wrap.style.setProperty('--secondary-photo-height', `${frameHeight}px`);
      wrap.style.setProperty('--secondary-photo-top', `${frameTop}px`);
      wrap.style.transform = '';
      wrap.style.maskImage = maskStr;
      wrap.style.webkitMaskImage = maskStr;
    }
    if (photo) {
      photo.style.objectFit = 'contain';
      photo.style.objectPosition = '50% 50%';
      photo.style.transformOrigin = '50% 50%';
      photo.style.transform = 'none';
      photo.style.width = '100%';
      photo.style.height = '100%';
      photo.style.setProperty('--image-x', '50%');
      photo.style.setProperty('--image-y', '50%');
      photo.style.maskImage = '';
      photo.style.webkitMaskImage = '';
    }
  } else if (photo) {
    photo.style.objectFit = '';
    photo.style.objectPosition = '';
    photo.style.width = '';
    photo.style.height = '';
  }
  if (typeof window.QNA.applySecondaryFooterProtection === 'function') window.QNA.applySecondaryFooterProtection();
  if (canvas && canvas.dataset.qnaLogoHide !== undefined && typeof window.QNA.setQnaLogoHide === 'function') {
    window.QNA.setQnaLogoHide(canvas.dataset.qnaLogoHide === '1');
  }
};
