// The two languages a post was produced in, captured at export time so the
// archive can reopen it exactly as it was authored.
//
// They are separate on purpose: uiLang is the interface the editor was working
// in, contentLang is the language of the post text (and therefore of the printed
// date and the text direction). An editor can write an Arabic post from an
// English interface, so restoring one without the other would reopen the post
// wrong.
function getCurrentPostLanguages() {
  let uiLang = '';
  try {
    uiLang = String(localStorage.getItem('qnaEditorLang') || '').toLowerCase();
  } catch (_) {
    // Blocked storage: fall back to what the document is actually showing.
  }
  if (uiLang !== 'ar' && uiLang !== 'en') {
    uiLang = document.documentElement.lang === 'ar' ? 'ar' : 'en';
  }
  const getContent = window.QNA && window.QNA.getContentLanguage;
  const contentLang = String((typeof getContent === 'function' ? getContent() : '') || '').toLowerCase();
  return { uiLang, contentLang };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getCurrentPostLanguages = getCurrentPostLanguages;
}
