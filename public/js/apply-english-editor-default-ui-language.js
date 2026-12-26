// Single-function helper to set default English UI and Content language for English Section (القسم الإنجليزي) editors upon login.
window.QNA = window.QNA || {};

window.QNA.applyEnglishEditorDefaultUiLanguage = function applyEnglishEditorDefaultUiLanguage(profile, applyLanguageFunc, setContentLangFunc) {
  if (!profile || !profile.name) return false;
  const isEnglish = window.QNA.isEnglishEditor && window.QNA.isEnglishEditor(profile.name, profile.email);
  const isLanguages = window.QNA.isLanguagesEditor && window.QNA.isLanguagesEditor(profile.name, profile.email);
  const onChanged = (window.QNA && typeof window.QNA.onContentLanguageChanged === 'function')
    ? window.QNA.onContentLanguageChanged
    : undefined;

  if (isLanguages) {
    const contentLang = window.QNA.getLanguagesUnitContentLang
      ? window.QNA.getLanguagesUnitContentLang(profile.name, profile.email)
      : 'de';

    try {
      localStorage.setItem('qnaEditorArabicDefault20260701', '1');
      localStorage.setItem('qnaEditorLang', 'en');
      localStorage.setItem('qnaContentLang', contentLang);
    } catch (_) {}

    if (typeof applyLanguageFunc === 'function') {
      applyLanguageFunc('en');
    }

    if (typeof setContentLangFunc === 'function') {
      setContentLangFunc(contentLang, onChanged);
    } else if (window.QNA && typeof window.QNA.setContentLanguage === 'function') {
      window.QNA.setContentLanguage(contentLang, onChanged);
    }

    if (window.QNA && typeof window.QNA.updateForeignLangUiState === 'function') {
      window.QNA.updateForeignLangUiState(contentLang);
    }

    const headlineInput = typeof document !== 'undefined' ? document.getElementById('headlineInput') : null;
    if (headlineInput && window.QNA && typeof window.QNA.getForeignHeadlineInputPlaceholder === 'function') {
      const ph = window.QNA.getForeignHeadlineInputPlaceholder(contentLang);
      if (ph) headlineInput.placeholder = ph;
    }
    return true;
  } else if (isEnglish) {
    try {
      localStorage.setItem('qnaEditorArabicDefault20260701', '1');
      localStorage.setItem('qnaEditorLang', 'en');
      localStorage.setItem('qnaContentLang', 'en');
    } catch (_) {}

    if (window.QNA && typeof window.QNA.updateForeignLangUiState === 'function') {
      window.QNA.updateForeignLangUiState('');
    }

    if (typeof applyLanguageFunc === 'function') {
      applyLanguageFunc('en');
    }

    if (typeof setContentLangFunc === 'function') {
      setContentLangFunc('en', onChanged);
    } else if (window.QNA && typeof window.QNA.setContentLanguage === 'function') {
      window.QNA.setContentLanguage('en', onChanged);
    }

    return true;
  } else {
    const selectedCat = (typeof sessionStorage !== 'undefined' && sessionStorage.getItem('qnaSelectedCategoryId') || '').toLowerCase();
    if (!selectedCat || (selectedCat !== 'english' && selectedCat !== 'languages_unit')) {
      try {
        localStorage.setItem('qnaEditorArabicDefault20260701', '1');
        localStorage.setItem('qnaEditorLang', 'ar');
        localStorage.setItem('qnaContentLang', 'ar');
      } catch (_) {}

      if (window.QNA && typeof window.QNA.updateForeignLangUiState === 'function') {
        window.QNA.updateForeignLangUiState('');
      }

      if (typeof applyLanguageFunc === 'function') {
        applyLanguageFunc('ar');
      }

      if (typeof setContentLangFunc === 'function') {
        setContentLangFunc('ar', onChanged);
      } else if (window.QNA && typeof window.QNA.setContentLanguage === 'function') {
        window.QNA.setContentLanguage('ar', onChanged);
      }
    }
  }
  return false;
};
