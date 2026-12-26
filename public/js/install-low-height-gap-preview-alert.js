window.QNA = window.QNA || {};

window.QNA.installLowHeightGapPreviewAlert = function installLowHeightGapPreviewAlert() {
  const alert = document.getElementById('lowHeightTextPreviewAlert');
  if (!alert) return;

  let lastSignature = '';
  let hideTimer = 0;

  function hasVisibleNotificationWindow() {
    return Array.from(document.querySelectorAll('.modal-overlay, #inactivityModal')).some(el => {
      const style = window.getComputedStyle(el);
      return !el.hidden && style.display !== 'none' && style.visibility !== 'hidden';
    });
  }

  function isSecondaryPostState(current) {
    return current.secondary === true
      || current.secondary === 'true'
      || current.secondary === '1'
      || current.logoMode === 'secondary'
      || current.template === 'post-image';
  }

  window.setInterval(() => {
    const current = window.state || {};
    if (hasVisibleNotificationWindow()) {
      lastSignature = '';
      window.clearTimeout(hideTimer);
      alert.hidden = true;
      return;
    }
    const width = Number(current.imageWidth) || 0;
    const height = Number(current.imageHeight) || 0;
    const rawHeight = Number(current.lowHeightRawFrameHeight) || (width && height ? Math.round(1080 * (height / width)) : 0);
    const frameHeight = Math.max(0, Number(current.photoHeight) || 0);
    const upperSpace = Math.max(0, Number(current.imageY) || 0);
    const gapBeforeT2 = 692 - (upperSpace + frameHeight);
    const verifiedDefaultImage = current.imageFormatVerified === true
      && current.imageFormatKind === 'regular-image'
      && !current.logoMode;
    const shouldShow = String(current.template || '').startsWith('new-templates-51')
      && !isSecondaryPostState(current)
      && Boolean(current.imageUrl)
      && verifiedDefaultImage
      && current.t2Hide !== true
      && rawHeight > 0
      && rawHeight <= 630
      && gapBeforeT2 > 1;
    const imageKey = `${String(current.imageUrl || '').length}:${String(current.imageUrl || '').slice(-48)}`;
    const signature = [imageKey, current.template, rawHeight, frameHeight, upperSpace, gapBeforeT2, current.t2Hide].join('|');
    if (signature === lastSignature) return;
    lastSignature = signature;

    window.clearTimeout(hideTimer);
    if (!shouldShow) {
      alert.hidden = true;
      return;
    }

    alert.style.top = `${Math.max(170, upperSpace + frameHeight / 2 + 90)}px`;
    alert.hidden = false;
    hideTimer = window.setTimeout(() => {
      alert.hidden = true;
    }, 7000);
  }, 250);
};
