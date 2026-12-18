// v3.10.55 — The Arabic text for one linked number when the English (LTR) view's number is copied back to the
// Arabic الثوابت post: the Arabic text is kept when it is the same number («0.07- %» ↔ «-0.07%», «9,238» ↔ «9238»);
// a number changed on the English view is written in Arabic order («-0.50%» → «0.50- %»).
// One function per file (Rule A1).

function getArabicNumberFromEnglish(arTemplateId, enTemplateId, key, englishValue, arabicValue) {
  var Q = (typeof window !== 'undefined' && window.QNA) || {};
  var toEn = Q.formatFixedEnglishNumber || (typeof require === 'function' ? require('./format-fixed-english-number.js') : null);
  var toAr = Q.formatFixedArabicNumber || (typeof require === 'function' ? require('./format-fixed-arabic-number.js') : null);
  if (arabicValue !== undefined && arabicValue !== null && String(arabicValue).trim() !== '' && typeof toEn === 'function' &&
      toEn(enTemplateId, key, arabicValue) === toEn(enTemplateId, key, englishValue)) {
    return arabicValue;
  }
  return typeof toAr === 'function' ? toAr(arTemplateId, key, englishValue) : englishValue;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getArabicNumberFromEnglish = getArabicNumberFromEnglish;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getArabicNumberFromEnglish;
