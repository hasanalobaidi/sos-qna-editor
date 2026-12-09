// v3.10.96 — decides whether the Amir X post text runs LTR or RTL.
// The CONTENT language decides. The English UI is only a last resort when no content language
// can be found at all (so an editor in the English UI who writes an Arabic post keeps RTL).
// Order: values.isLtr → values.lang / values.contentLang → this window's QNA → the parent
// editor's QNA (the preview runs in an iframe) → English UI → Arabic.
export function resolveAmirXTextDirection(values = {}) {
  if (typeof values.isLtr === 'boolean') return values.isLtr;
  const LTR = ['en', 'fr', 'de', 'es', 'ru'];
  const readLang = (qna) => {
    if (!qna) return '';
    try {
      return String((typeof qna.getContentLanguage === 'function' ? qna.getContentLanguage() : qna.contentLang) || '');
    } catch (_) { return ''; }
  };
  const hasWindow = typeof window !== 'undefined';
  let parentQna = null;
  let parentUiEn = false;
  if (hasWindow) {
    try {
      if (window.parent && window.parent !== window) {
        parentQna = window.parent.QNA || null;
        parentUiEn = Boolean(window.parent.document && window.parent.document.body && window.parent.document.body.classList.contains('ui-en'));
      }
    } catch (_) { /* cross-origin parent: ignore */ }
    if (!parentUiEn && typeof document !== 'undefined' && document.body) parentUiEn = document.body.classList.contains('ui-en');
  }
  const lang = String(values.lang || values.contentLang || (hasWindow ? readLang(window.QNA) : '') || readLang(parentQna) || '').toLowerCase();
  if (!lang) return parentUiEn;
  if (hasWindow && window.QNA && typeof window.QNA.isLtrContent === 'function') return Boolean(window.QNA.isLtrContent(lang));
  return LTR.includes(lang);
}
