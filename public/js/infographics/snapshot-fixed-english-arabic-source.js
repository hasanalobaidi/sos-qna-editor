// v3.10.45 — Remembers the Arabic values at the moment the editor switches to the English view.
// English text typed after that belongs to THIS Arabic data; at export, if the Arabic changed
// (new day, other companies, other movement), the old English text is dropped and re-translated.
// One function per file (Rule A1).

function snapshotFixedEnglishArabicSource(enTemplateId, arabicValues) {
  if (typeof window === 'undefined' || !enTemplateId) return null;
  window.QNA = window.QNA || {};
  window.QNA.fixedEnglishArabicSource = window.QNA.fixedEnglishArabicSource || {};
  window.QNA.fixedEnglishArabicSource[enTemplateId] = Object.assign({}, arabicValues || {});
  return window.QNA.fixedEnglishArabicSource[enTemplateId];
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.snapshotFixedEnglishArabicSource = snapshotFixedEnglishArabicSource;
}
if (typeof module !== 'undefined' && module.exports) module.exports = snapshotFixedEnglishArabicSource;
