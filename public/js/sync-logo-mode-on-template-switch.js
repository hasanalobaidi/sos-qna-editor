// Coordinates logo detection and applies template-specific logo/default mode on template switch.
window.QNA = window.QNA || {};

window.QNA.syncLogoModeOnTemplateSwitch = async function syncLogoModeOnTemplateSwitch(options) {
  const state = options && options.state ? options.state : window.state;
  if (!state) return { isLogo: false, logoMode: false };

  const toTemplate = String(options && options.toTemplate ? options.toTemplate : state.template || '');
  const isTo51 = toTemplate.startsWith('new-templates-51');
  const isToUnLogo = (window.QNA && typeof window.QNA.isUnLogoSupportingTemplate === 'function')
    ? window.QNA.isUnLogoSupportingTemplate(toTemplate)
    : (toTemplate === 'un-news-blue' || toTemplate === 'un-ameer-post');
  const isToAmir = window.QNA && typeof window.QNA.isAmirLogoCenteringTemplate === 'function'
    && window.QNA.isAmirLogoCenteringTemplate(toTemplate);

  const imageUrl = state.imageUrl;
  if (!imageUrl) {
    state.logoMode = false;
    return { isLogo: false, logoMode: false };
  }

  // Detect whether the current image is a logo with a white (or transparent) background
  let isLogo = false;
  if (window.QNA && typeof window.QNA.detectLogoWithWhiteBackground === 'function') {
    const thumb = options && options.thumb;
    const imageSource = (thumb && thumb.naturalWidth > 0) ? thumb : imageUrl;
    isLogo = await window.QNA.detectLogoWithWhiteBackground(imageSource);
  }

  if (!isLogo) {
    // Regular photographic image: always apply Default Mode
    state.logoMode = false;
    state.imageFormatKind = 'regular-image';
    state.imageFormatVerified = true;
    if (toTemplate === 'un-ameer-post' || (window.QNA && typeof window.QNA.isUnNewsBlueBased === 'function' ? window.QNA.isUnNewsBlueBased(toTemplate) : toTemplate === 'un-news-blue')) { // v3.13.45 + New Post Template
      state.textSize = 12;
    }
    return { isLogo: false, logoMode: false };
  }

  // Logo with white background detected: apply mode based on destination template type
  if (isTo51) {
    if (window.QNA && typeof window.QNA.apply51LogoModeSettings === 'function') {
      await window.QNA.apply51LogoModeSettings({
        state,
        templateId: toTemplate,
        fixLogoImage: options && options.fixLogoImage,
        setLogoVariantState: options && options.setLogoVariantState,
        applyTemplateUi: options && options.applyTemplateUi,
        syncPreview: options && options.syncPreview
      });
    } else {
      state.logoMode = true;
      state.imageFormatKind = 'white-logo';
      state.imageFormatVerified = true;
    }
    return { isLogo: true, logoMode: true };
  }

  if (isToUnLogo) {
    if (window.QNA && typeof window.QNA.applyUnLogoModeSettings === 'function') {
      window.QNA.applyUnLogoModeSettings({
        state,
        applyTemplateUi: options && options.applyTemplateUi,
        syncPreview: options && options.syncPreview
      });
    } else {
      state.logoMode = true;
      state.imageFormatKind = 'white-logo';
      state.imageFormatVerified = true;
      state.textSize = 12;
    }
    return { isLogo: true, logoMode: true };
  }

  if (isToAmir) {
    state.logoMode = true;
    state.imageFormatKind = 'white-logo';
    state.imageFormatVerified = true;
    state.pendingLowHeightWarning = false;
    return { isLogo: true, logoMode: true };
  }

  // «قوالب الموقع» general photo: logo mode (2/3 size); the logo is put on its white Full HD sheet first.
  if (typeof window.QNA.getWebsiteLogoSupport === 'function' && window.QNA.getWebsiteLogoSupport(toTemplate) === 'logo') {
    state.logoMode = true;
    state.imageFormatKind = 'white-logo';
    state.imageFormatVerified = true;
    state.pendingLowHeightWarning = false;
    if (!String(imageUrl).includes('fixed_logo_') && options && typeof options.fixLogoImage === 'function') await options.fixLogoImage();
    return { isLogo: true, logoMode: true };
  }

  // Destination template does not support logo mode (e.g. statement post)
  state.logoMode = false;
  return { isLogo: true, logoMode: false };
};
