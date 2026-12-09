// v3.10.42 — English date for a companion English copy, or '' when it cannot be read reliably.
// - Arabic date empty  -> the Arabic copy showed today's auto date, so the English copy uses the
//   English auto date of today (same day, not a guess).
// - Arabic date filled -> translated exactly (day name, day, month, year). If it cannot be read,
//   returns '' and the caller SKIPS the English copy and warns the editor (no today's-date guess).
// One function per file (Rule A1).

function resolveCompanionEnglishDate(arabicDate, enTemplateId) {
  var hasArabic = (typeof window !== 'undefined' && window.QNA && window.QNA.hasArabicLetters) ||
    (typeof require === 'function' ? require('./has-arabic-letters.js') : null);
  var raw = String(arabicDate == null ? '' : arabicDate).trim();
  if (!raw) {
    var auto = (typeof window !== 'undefined' && typeof window.getInfographicAutoDate === 'function')
      ? String(window.getInfographicAutoDate(enTemplateId) || '').trim()
      : '';
    return auto && !(hasArabic && hasArabic(auto)) ? auto : '';
  }
  var translate = (typeof window !== 'undefined' && window.QNA && window.QNA.translateDailyDateToEnglish) ||
    (typeof require === 'function' ? require('./translate-daily-date-to-english.js') : null);
  var en = typeof translate === 'function' ? String(translate(raw) || '').trim() : '';
  if (!en || (hasArabic && hasArabic(en))) return '';
  // The day name must match the date (e.g. «الخميس 2 أكتوبر 2026» is a typo -> no English copy).
  var m = en.match(/^(Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday), (\w+ \d{1,2}, \d{4})$/);
  if (m) {
    var d = new Date(m[2] + ' 12:00:00 UTC');
    var names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    if (isNaN(d.getTime()) || names[d.getUTCDay()] !== m[1]) return '';
  }
  return en;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.resolveCompanionEnglishDate = resolveCompanionEnglishDate;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = resolveCompanionEnglishDate;
}
