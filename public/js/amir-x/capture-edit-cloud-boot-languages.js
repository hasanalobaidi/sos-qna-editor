// v3.10.96 — when the editor opens with ?editCloud= (✏️ from the archive page), remember the
// editor's own UI / content language BEFORE the archived post's languages are applied, so an
// LTR translator can be kept in LTR (see keep-amir-x-archive-ltr-languages.js).
window.QNA = window.QNA || {};
window.QNA.captureEditCloudBootLanguages = function captureEditCloudBootLanguages() {
  try {
    if (window.location && window.location.search && window.location.search.includes('editCloud=')) {
      window.QNA._bootEditCloudUiLang = localStorage.getItem('qnaEditorLang') || '';
      window.QNA._bootEditCloudContentLang = localStorage.getItem('qnaContentLang') || '';
    }
  } catch (_) { /* storage blocked: nothing to remember */ }
};
window.QNA.captureEditCloudBootLanguages();
