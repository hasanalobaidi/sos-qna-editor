// Applies UN-template specific Logo Mode settings.
window.QNA = window.QNA || {};

window.QNA.applyUnLogoModeSettings = function applyUnLogoModeSettings(options) {
  const state = options && options.state ? options.state : window.state;
  if (!state) return false;

  state.logoMode = true;
  state.imageFormatVerified = true;
  state.imageFormatKind = 'white-logo';
  state.pendingLowHeightWarning = false;
  state.textSize = 12;

  if (options && typeof options.applyTemplateUi === 'function') {
    options.applyTemplateUi();
  }
  if (options && typeof options.syncPreview === 'function') {
    options.syncPreview();
  }

  return true;
};
