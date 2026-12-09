// The content-language toggle is an English-interface control only.
//
// Hiding a control that still holds state is a trap: an editor who picks
// English text, switches the interface to Arabic, and then sees the toggle
// vanish would be left producing English posts with no visible way to change
// it. So hiding the toggle also forces the content language to Arabic.
//
// The forced value is applied with persist: false, which means the editor's own
// saved choice survives untouched. Switching the interface back to English
// restores whatever they had selected rather than silently resetting them to
// Arabic. In short: the Arabic interface *overrides* the setting, it does not
// *overwrite* it.
function applyUiLanguageToContentToggle(uiLang, onChanged) {
  const field = document.querySelector('.content-language-field');
  const isArabicUi = uiLang === 'ar';

  if (field) field.hidden = isArabicUi;
  document.querySelectorAll('[data-content-lang-choice]').forEach(btn => {
    btn.disabled = isArabicUi;
  });

  if (isArabicUi) {
    window.QNA.setContentLanguage('ar', onChanged, { persist: false });
    return 'ar';
  }

  // In the English interface / Languages Unit: default is ALWAYS LTR ('en' or active LTR language).
  const restored = window.QNA.getDefaultContentLanguage
    ? window.QNA.getDefaultContentLanguage(localStorage, uiLang)
    : 'en';
  window.QNA.setContentLanguage(restored, onChanged);
  if (window.QNA.applyContentLanguageToInputs) {
    window.QNA.applyContentLanguageToInputs(restored);
  }
  return restored;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyUiLanguageToContentToggle = applyUiLanguageToContentToggle;
}
