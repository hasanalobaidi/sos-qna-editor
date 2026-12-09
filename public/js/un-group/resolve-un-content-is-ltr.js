// Decides whether a UN post is being written in a left-to-right language (English, French, German, Spanish,
// Russian). The editor passes `isLtr` when it knows; otherwise the content language is used, and as a last
// resort (server-side rendering, no window) the language code itself.
const LTR_LANGS = ['en', 'fr', 'de', 'es', 'ru'];

export function resolveUnContentIsLtr(values = {}) {
  if (values.isLtr !== undefined) return Boolean(values.isLtr);
  const lang = String(values.contentLang || values.lang || '').toLowerCase();
  if (typeof window !== 'undefined' && window.QNA && typeof window.QNA.isLtrContent === 'function') {
    return Boolean(window.QNA.isLtrContent(lang) || window.QNA.isLtrContent(window.QNA.contentLang));
  }
  return LTR_LANGS.includes(lang);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.resolveUnContentIsLtr = resolveUnContentIsLtr;
}
