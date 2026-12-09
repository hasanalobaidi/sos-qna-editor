function setForeignContentLanguage(langCode, onChanged) {
  const code = String(langCode || '').toLowerCase();

  // Switch UI language to English LTR mode as requested by user
  if (window.QNA && typeof window.QNA.setUiLanguage === 'function') {
    window.QNA.setUiLanguage('en');
  }

  // Set content language to foreign language choice (fr, de, es, ru)
  if (window.QNA && typeof window.QNA.setContentLanguage === 'function') {
    window.QNA.setContentLanguage(code, onChanged);
  }

  // Refresh template select options for active language
  if (typeof renderTemplateOptions === 'function') {
    renderTemplateOptions();
  }

  // Update foreign language dropdown UI state
  if (window.QNA && typeof window.QNA.updateForeignLangUiState === 'function') {
    window.QNA.updateForeignLangUiState(code);
  }

  // Update headline input placeholder if localized placeholder exists
  const headlineInput = document.getElementById('headlineInput');
  if (headlineInput && window.QNA && typeof window.QNA.getForeignHeadlineInputPlaceholder === 'function') {
    const ph = window.QNA.getForeignHeadlineInputPlaceholder(code);
    if (ph) headlineInput.placeholder = ph;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.setForeignContentLanguage = setForeignContentLanguage;
}
