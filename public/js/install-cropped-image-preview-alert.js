window.QNA = window.QNA || {};

window.QNA.installCroppedImagePreviewAlert = function installCroppedImagePreviewAlert() {
  const alert = document.getElementById('croppedImagePreviewAlert');
  const previewFrame = document.getElementById('previewFrame');
  if (!alert || !previewFrame) return;

  let lastSignature = '';
  let hideTimer = 0;

  function hasVisibleNotificationWindow() {
    return Array.from(document.querySelectorAll('.modal-overlay, #inactivityModal')).some(el => {
      const style = window.getComputedStyle(el);
      return !el.hidden && style.display !== 'none' && style.visibility !== 'hidden';
    });
  }

  window.setInterval(() => {
    const current = window.state || {};
    if (hasVisibleNotificationWindow()) {
      lastSignature = '';
      window.clearTimeout(hideTimer);
      alert.hidden = true;
      return;
    }
    const verifiedDefaultImage = current.imageFormatVerified === true
      && current.imageFormatKind === 'regular-image'
      && !current.logoMode;
    if (!current.imageUrl || !verifiedDefaultImage) {
      lastSignature = '';
      alert.hidden = true;
      return;
    }

    const frameDocument = previewFrame.contentDocument;
    const frameWindow = previewFrame.contentWindow;
    const wrap = frameDocument && frameDocument.getElementById('photoWrap');
    const photo = frameDocument && frameDocument.getElementById('userPhoto');
    if (!frameDocument || !frameWindow || !wrap || !photo || !photo.naturalWidth || !photo.naturalHeight) return;

    const frameWidth = wrap.clientWidth || 0;
    const frameHeight = wrap.clientHeight || 0;
    if (!frameWidth || !frameHeight) return;

    const style = frameWindow.getComputedStyle(photo);
    const fit = style.objectFit || 'cover';
    const zoom = Math.max(0.01, (Number(current.picScale) || 100) / 100);
    let baseScale = Math.max(frameWidth / photo.naturalWidth, frameHeight / photo.naturalHeight);
    if (fit === 'contain') baseScale = Math.min(frameWidth / photo.naturalWidth, frameHeight / photo.naturalHeight);
    if (fit === 'fill') baseScale = 0;
    if (fit === 'none') baseScale = 1;
    if (fit === 'scale-down') baseScale = Math.min(1, frameWidth / photo.naturalWidth, frameHeight / photo.naturalHeight);

    const drawWidth = fit === 'fill' ? frameWidth * zoom : photo.naturalWidth * baseScale * zoom;
    const drawHeight = fit === 'fill' ? frameHeight * zoom : photo.naturalHeight * baseScale * zoom;
    const isCropped = drawWidth > frameWidth + 1 || drawHeight > frameHeight + 1;
    const imageKey = `${String(current.imageUrl).length}:${String(current.imageUrl).slice(-48)}`;
    const signature = [imageKey, current.template, frameWidth, frameHeight, photo.naturalWidth, photo.naturalHeight, zoom, current.imageX, current.imageY, fit].join('|');
    if (signature === lastSignature) return;
    lastSignature = signature;

    window.clearTimeout(hideTimer);
    if (!isCropped) {
      alert.hidden = true;
      return;
    }

    const upperSpace = Math.max(0, Number(current.imageY) || 0);
    alert.style.top = `${Math.max(80, upperSpace + frameHeight / 2)}px`;
    alert.hidden = false;
    hideTimer = window.setTimeout(() => {
      alert.hidden = true;
    }, 7000);
  }, 250);
};
