window.QNA = window.QNA || {};

window.QNA.installLowHeightT2AlertIndicator = function installLowHeightT2AlertIndicator() {
  const indicator = document.getElementById('lowHeightT2AlertIndicator');
  if (!indicator) return;

  indicator.hidden = true;
  function isSecondaryPostState(current) {
    return current.secondary === true
      || current.secondary === 'true'
      || current.secondary === '1'
      || current.logoMode === 'secondary'
      || current.template === 'post-image';
  }

  window.setInterval(() => {
    const current = window.state || {};
    const width = Number(current.imageWidth) || 0;
    const height = Number(current.imageHeight) || 0;
    const calculatedHeight = width && height ? Math.round(1080 * (height / width)) : 0;
    const rawHeight = Number(current.lowHeightRawFrameHeight) || calculatedHeight;
    const verifiedDefaultImage = current.imageFormatVerified === true
      && current.imageFormatKind === 'regular-image'
      && !current.logoMode;
    indicator.hidden = !(String(current.template || '').startsWith('new-templates-51')
      && !isSecondaryPostState(current)
      && Boolean(current.imageUrl)
      && verifiedDefaultImage
      && rawHeight > 0
      && rawHeight <= 630);
  }, 250);
};
