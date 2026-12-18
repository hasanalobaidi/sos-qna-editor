// v3.10.96 — auto-rendered Amir X posts are archived in Arabic. When an editor who works in the
// English UI opens one from the archive to translate it, keep the English UI and an LTR content
// language instead of switching the whole editor to Arabic. Returns the languages to apply.
window.QNA = window.QNA || {};
window.QNA.keepAmirXArchiveLtrLanguages = function keepAmirXArchiveLtrLanguages(metadata, uiLang, contentLang) {
  const VALID_CONTENT = ['ar', 'en', 'fr', 'de', 'es', 'ru'];
  const bootUiLang = String(window.QNA._bootEditCloudUiLang || '').toLowerCase();
  const bootContentLang = String(window.QNA._bootEditCloudContentLang || '').toLowerCase();
  window.QNA._bootEditCloudUiLang = '';
  window.QNA._bootEditCloudContentLang = '';
  if (!metadata || metadata.template !== 'amir-x-post') return { uiLang, contentLang };
  let storedUi = '';
  try { storedUi = localStorage.getItem('qnaEditorLang') || ''; } catch (_) { storedUi = ''; }
  const editorInEnUi = bootUiLang === 'en' || storedUi === 'en'
    || (document.body && document.body.classList.contains('ui-en'));
  if (!editorInEnUi || (uiLang && uiLang !== 'ar') || (contentLang && contentLang !== 'ar')) return { uiLang, contentLang };
  const currentContent = typeof window.QNA.getContentLanguage === 'function'
    ? String(window.QNA.getContentLanguage() || '').toLowerCase() : '';
  const preferred = (VALID_CONTENT.includes(currentContent) && currentContent !== 'ar')
    ? currentContent
    : ((VALID_CONTENT.includes(bootContentLang) && bootContentLang !== 'ar') ? bootContentLang : 'en');
  return { uiLang: 'en', contentLang: preferred };
};
