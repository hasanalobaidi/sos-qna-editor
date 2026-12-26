window.QNA.setAll = function setAll(data) {
  if ('section' in data) window.QNA.setSection(data.section);
  if ('image' in data) window.QNA.setImage(data.image);
  if ('t2' in data) window.QNA.setT2(data.t2);
  if ('headline' in data) window.QNA.setHeadline(data.headline);
  if ('date' in data) window.QNA.setDate(data.date);
  if (data.secondary !== undefined) window.QNA.setSecondaryPage(data.secondary);
  if ('photoHeight' in data || 'picScale' in data || 'textGap' in data) window.QNA.setPhotoFrame(data.photoHeight, data.picScale || 100, data.textGap || 50);
  if (data.secondary === true || data.secondary === 'true' || data.secondary === '1' || data.secondary === 'secondary') {
    window.QNA.setSecondaryPage(data.secondary);
  } else {
    if ('imageY' in data) window.QNA.setImagePosition(data.imageY);
    if ('imageX' in data) window.QNA.setImageXPosition(data.imageX);
    if ('picScale' in data) window.QNA.setPicScale(data.picScale);
  }
  if ('textSize' in data) window.QNA.setHeadlineSize(data.textSize);
  if (data.headlineYOffset !== undefined && typeof window.QNA.setHeadlineYOffset === 'function') window.QNA.setHeadlineYOffset(data.headlineYOffset);
  if ('t2Size' in data) window.QNA.setT2Size(data.t2Size);
  if (data.t2YOffset !== undefined) window.QNA.setT2YOffset(data.t2YOffset);
  if (data.t2Hide !== undefined) window.QNA.setT2Hide(data.t2Hide);
  if (data.logoVariant !== undefined) window.QNA.setLogoVariant(data.logoVariant);
  if (data.qnaLogoXOffset !== undefined && typeof window.QNA.setQnaLogoXOffset === 'function') window.QNA.setQnaLogoXOffset(data.qnaLogoXOffset);
  if (data.qnaLogoHide !== undefined && typeof window.QNA.setQnaLogoHide === 'function') window.QNA.setQnaLogoHide(data.qnaLogoHide);
  if ('logoMode' in data) window.QNA.setLogoMode(data.logoMode);
  if ('renderMode' in data) window.QNA.setRenderMode(data.renderMode);
  window.QNA.center51Texts();
};
