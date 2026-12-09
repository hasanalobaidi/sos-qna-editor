// The logo editor opens in its own tab, so it cannot inherit the interface
// language through the page it was launched from. It reads the same
// qnaEditorLang key the main editor writes, which is what makes the two windows
// agree instead of the logo editor always starting in Arabic.
//
// The page already has a full translation table and a language switcher - only
// the starting language was hard-coded, which is why opening this editor from
// an English interface produced an Arabic panel.
export function getLogoEditorStartLanguage() {
  try {
    return localStorage.getItem('qnaEditorLang') === 'en' ? 'en' : 'ar';
  } catch (_) {
    return 'ar';
  }
}
