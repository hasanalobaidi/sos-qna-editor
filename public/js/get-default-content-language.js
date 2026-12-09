// Seeds the content language on first run from the UI language, so an English
// interface starts producing English (LTR) posts and an Arabic interface starts
// producing Arabic (RTL) posts.
//
// Once the user touches the content-language toggle their explicit choice is
// stored under qnaContentLang and this function stops overriding it - the two
// languages are then independent, which is what lets an editor write an Arabic
// post while keeping the English interface.
function getDefaultContentLanguage(storage, uiLang) {
  const ltrLangs = ['en', 'fr', 'de', 'es', 'ru'];
  if (uiLang === 'en') {
    try {
      const saved = storage ? storage.getItem('qnaContentLang') : null;
      if (saved && ltrLangs.includes(saved)) return saved;
    } catch (_) {}
    return 'en';
  }
  try {
    const saved = storage ? storage.getItem('qnaContentLang') : null;
    if (saved === 'ar' || (saved && ltrLangs.includes(saved))) return saved;
  } catch (_) {}
  return 'ar';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getDefaultContentLanguage = getDefaultContentLanguage;
}
