// Persists the chosen content language and pushes it to every consumer:
// the editor's own text inputs, the toggle chips, and the live preview.
//
// The preview is refreshed through the caller-supplied render callback rather
// than reloaded directly, so this function stays independent of how any given
// template rebuilds itself.
// `persist: false` applies a language for this session without recording it as
// the user's choice. That is what the Arabic interface uses: it forces content
// to Arabic while leaving a saved English preference intact, so switching the
// interface back to English restores the editor's own setting rather than
// silently resetting it.
function setContentLanguage(lang, onChanged, options = {}) {
  const validLangs = ['en', 'ar', 'fr', 'de', 'es', 'ru'];
  const next = validLangs.includes(String(lang || '').toLowerCase()) ? String(lang || '').toLowerCase() : 'ar';
  const persist = options.persist !== false;
  window.QNA = window.QNA || {};
  window.QNA.contentLang = next;

  if (persist) {
    try {
      localStorage.setItem('qnaContentLang', next);
    } catch (_) {
      // A blocked storage must not stop the language from applying this session.
    }
  }

  document.querySelectorAll('[data-content-lang-choice]').forEach(btn => {
    btn.classList.toggle('is-active', btn.dataset.contentLangChoice === next);
  });

  if (window.QNA.applyContentLanguageToInputs) {
    window.QNA.applyContentLanguageToInputs(next);
  }

  // The date printed on the post is generated text, not something the editor
  // typed, so it has to be regenerated in the new language rather than left as
  // whatever the previous language produced.
  if (typeof onChanged === 'function') onChanged(next);
  return next;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.setContentLanguage = setContentLanguage;
}
