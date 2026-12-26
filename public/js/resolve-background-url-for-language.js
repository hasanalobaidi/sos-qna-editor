// Resolves the background image URL for templates that provide language-specific artwork.
// Returns the English background path when LTR content is active and an English asset exists.
function resolveBackgroundUrlForLanguage(templateId, contentLang, defaultBgUrl) {
  const isLtr = typeof window !== 'undefined' && window.QNA && typeof window.QNA.isLtrContent === 'function'
    ? window.QNA.isLtrContent(contentLang)
    : ['en', 'fr', 'de', 'es', 'ru'].includes(String(contentLang || '').toLowerCase());

  if (!isLtr) return defaultBgUrl;

  const tpl = String(templateId || '').trim();
  if (tpl === 'amir-post') {
    return '/sos-qna-editor/templates/amir-post/background-en.png';
  }
  if (tpl === 'amir-call-post') {
    return '/sos-qna-editor/templates/amir-call-post/background-en.png';
  }
  if (tpl === 'excellency-call-post') {
    return '/sos-qna-editor/templates/excellency-call-post/background-en.png';
  }

  return defaultBgUrl;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.resolveBackgroundUrlForLanguage = resolveBackgroundUrlForLanguage;
  window.resolveBackgroundUrlForLanguage = resolveBackgroundUrlForLanguage;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = resolveBackgroundUrlForLanguage;
}
