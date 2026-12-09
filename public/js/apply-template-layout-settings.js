window.QNA = window.QNA || {};

window.QNA.applyTemplateLayoutSettings = function applyTemplateLayoutSettings(settings, setters) {
  if (!settings || !setters) return false;
  setters.setPhotoHeight(settings.photoHeight);
  if (typeof settings.photoBaseHeight === 'number') {
    window.state.photoBaseHeight = settings.photoBaseHeight;
  }
  setters.setPicScale(settings.picScale);
  setters.setImageY(settings.imageY);
  setters.setImageX(settings.imageX);
  setters.setTextGap(settings.textGap);
  setters.setTextSize(settings.textSize);
  setters.setHeadlineYOffset(settings.headlineYOffset);
  setters.setT2Size(settings.t2Size);
  setters.setT2YOffset(settings.t2YOffset);
  setters.setT2Hide(settings.t2Hide);
  window.state.logoMode = !!settings.logoMode;
  window.state.logoVariant = settings.logoVariant || window.state.logoVariant || 'anabi';
  window.state.imageFormatVerified = !!settings.imageFormatVerified;
  window.state.imageFormatKind = settings.imageFormatKind || window.state.imageFormatKind || '';
  if (typeof setters.setLogoVariantState === 'function') {
    setters.setLogoVariantState(window.state.logoVariant);
  }
  if (typeof setters.applyTemplateUi === 'function') {
    setters.applyTemplateUi();
  }
  return true;
};
