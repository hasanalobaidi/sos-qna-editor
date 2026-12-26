// v3.14.279 (Hasan, 2026-12-26) — «ارشيف الموقع» has two sections: 'ar' (Arabic, right to left) and 'other' (English, French,
// Spanish, German, Russian: left to right). Which one a post belongs to, from its saved contentLang; a post without a saved
// language counts as Arabic, the editor's default. Used by the page and the server. One function per file (QNA rule).
function resolveWebsiteArchiveLangs(metadata) {
  const code = String((metadata && metadata.contentLang) || '').trim().toLowerCase().slice(0, 2);
  return ['en', 'fr', 'es', 'de', 'ru'].includes(code) ? 'other' : 'ar';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.resolveWebsiteArchiveLangs = resolveWebsiteArchiveLangs;
}
if (typeof module !== 'undefined' && module.exports) module.exports = resolveWebsiteArchiveLangs;
