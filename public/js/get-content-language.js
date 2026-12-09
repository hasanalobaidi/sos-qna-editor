// Reads the current content language, falling back to Arabic so that any code
// path reaching this before the toggle is installed behaves exactly as the
// editor did before English support existed.
function getContentLanguage() {
  const validLangs = ['en', 'ar', 'fr', 'de', 'es', 'ru'];
  if (window.QNA && validLangs.includes(String(window.QNA.contentLang || '').toLowerCase())) {
    return String(window.QNA.contentLang).toLowerCase();
  }
  try {
    const stored = String(localStorage.getItem('qnaContentLang') || '').toLowerCase();
    return validLangs.includes(stored) ? stored : 'ar';
  } catch (_) {
    return 'ar';
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getContentLanguage = getContentLanguage;
}
