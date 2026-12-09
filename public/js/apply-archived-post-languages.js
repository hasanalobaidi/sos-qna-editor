// Reopens an archived post in the languages it was authored in.
//
// Order matters and is not interchangeable: setUiLanguage() runs
// applyUiLanguageToContentToggle(), which re-derives the content language from
// localStorage. Restoring the content language first would therefore be undone a
// moment later. UI first, then content.
//
// Posts archived before these fields existed carry neither value; they are left
// on whatever the editor is currently using rather than being forced to a guess.
function applyArchivedPostLanguages(metadata, onContentLanguageChanged) {
  if (!metadata) return null;
  const VALID_UI = ['ar', 'en'];
  const VALID_CONTENT = ['ar', 'en', 'fr', 'de', 'es', 'ru'];
  let uiLang = String(metadata.uiLang || '').toLowerCase();
  let contentLang = String(metadata.contentLang || '').toLowerCase();

  // v3.10.96: an LTR editor re-opening an Arabic Amir X post stays in LTR (logic in its own file).
  if (window.QNA && typeof window.QNA.keepAmirXArchiveLtrLanguages === 'function') {
    ({ uiLang, contentLang } = window.QNA.keepAmirXArchiveLtrLanguages(metadata, uiLang, contentLang));
  }

  let appliedUi = '';
  if (VALID_UI.includes(uiLang) && window.QNA && typeof window.QNA.setUiLanguage === 'function') {
    window.QNA.setUiLanguage(uiLang);
    appliedUi = uiLang;
  }

  let appliedContent = '';
  if (VALID_CONTENT.includes(contentLang) && window.QNA && typeof window.QNA.setContentLanguage === 'function') {
    // An Arabic interface forces Arabic content, so a post authored as Arabic
    // text under an English interface is only restorable once the UI is set.
    window.QNA.setContentLanguage(contentLang, onContentLanguageChanged);
    appliedContent = contentLang;
  }

  return { uiLang: appliedUi, contentLang: appliedContent };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyArchivedPostLanguages = applyArchivedPostLanguages;
}
