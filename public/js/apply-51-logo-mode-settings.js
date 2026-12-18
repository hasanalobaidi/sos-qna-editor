// Applies 51-template specific Logo Mode settings.
window.QNA = window.QNA || {};

window.QNA.apply51LogoModeSettings = async function apply51LogoModeSettings(options) {
  const state = options && options.state ? options.state : window.state;
  if (!state) return false;

  const templateId = String(options && options.templateId ? options.templateId : state.template || '');
  const is51 = templateId.startsWith('new-templates-51');
  if (!is51) return false;

  state.logoMode = true;
  state.imageFormatVerified = true;
  state.imageFormatKind = 'white-logo';
  state.pendingLowHeightWarning = false;

  const section = templateId.replace('new-templates-51-', '');
  state.logoVariant = (section === 'gray') ? 'white' : 'anabi';

  if (options && typeof options.setLogoVariantState === 'function') {
    options.setLogoVariantState(state.logoVariant);
  }

  // If the image is not yet fixed to Full HD 1920x1080 canvas for 51 templates,
  // invoke fixLogoImage to format the 200px safe zones if available.
  const imageUrl = String(state.imageUrl || '');
  const isAlreadyFixed = imageUrl.includes('fixed_logo_') || (state.imageWidth === 1920 && state.imageHeight === 1080);
  if (!isAlreadyFixed && options && typeof options.fixLogoImage === 'function' && imageUrl) {
    try {
      await options.fixLogoImage();
    } catch (err) {
      console.warn('apply51LogoModeSettings fixLogoImage error:', err);
    }
  }

  if (options && typeof options.applyTemplateUi === 'function') {
    options.applyTemplateUi();
  }
  if (options && typeof options.syncPreview === 'function') {
    options.syncPreview();
  }

  return true;
};
