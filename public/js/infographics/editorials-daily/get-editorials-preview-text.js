// Preview filler text for «افتتاحيات الصحف» shown as grey placeholder inside empty newspaper textareas
// and rendered with .is-preview on the live preview canvas before the editor types real text.
// v3.14.270 (Hasan, 2026-12-25): «افتتاحية» + the box's own newspaper («افتتاحية الراية افتتاحية الراية …»), about
// 3 lines; a custom logo / no newspaper yet → «افتتاحية الصحيفة». paperId = an id of get-editorials-newspapers-catalog.js.
// Never exported on renderMode=1 (Rule C6: never invent data on official posts).
// One function per file (Rule A1).

function getEditorialsPreviewText(paperId) {
  const catalogFn = (typeof window !== 'undefined' && window.QNA && window.QNA.getEditorialsNewspapersCatalog)
    || (typeof require === 'function' ? require('./get-editorials-newspapers-catalog.js') : null);
  const catalog = typeof catalogFn === 'function' ? catalogFn() : [];
  const paper = catalog.find(entry => entry.id === paperId);
  const name = paper ? String(paper.labelAr).replace(/\s*\(.*\)\s*$/, '') : 'الصحيفة';
  return Array(name.length > 7 ? 6 : 8).fill('افتتاحية ' + name).join(' '); // the longest name (البننسولا) fills 3 lines sooner
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getEditorialsPreviewText = getEditorialsPreviewText;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getEditorialsPreviewText;
