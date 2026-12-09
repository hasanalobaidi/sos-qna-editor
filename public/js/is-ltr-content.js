// Single predicate used by every content-direction branch in the editor and in
// the templates. Anything that needs to know "is the post text English?" asks
// this function, so the definition of LTR lives in exactly one place.
function isLtrContent(contentLang) {
  const lang = String(contentLang || '').toLowerCase();
  return ['en', 'fr', 'de', 'es', 'ru'].includes(lang);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.isLtrContent = isLtrContent;
  window.isLtrContent = isLtrContent;
}
