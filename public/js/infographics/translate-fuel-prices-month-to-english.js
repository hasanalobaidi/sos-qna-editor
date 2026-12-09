// Translates Arabic month names or announcement phrases for Fuel Prices into English (e.g. "April 2026").
// One function per file (QNA rule).

function translateFuelPricesMonthToEnglish(text) {
  // v3.10.24 — no guessing: an empty or unrecognised month returns '' so the English copy is skipped
  // with a warning, instead of silently printing "next month" on an official price post.
  if (!text || typeof text !== 'string') return '';
  var raw = text.trim();

  // If already predominantly English month (e.g. 'April 2026' or 'August')
  var enMonthMatch = raw.match(/\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/i);
  if (enMonthMatch) {
    var yearMatch = raw.match(/\b(20\d\d)\b/);
    var year = yearMatch ? yearMatch[1] : (new Date().getFullYear());
    return enMonthMatch[1].charAt(0).toUpperCase() + enMonthMatch[1].slice(1).toLowerCase() + ' ' + year;
  }

  var monthMap = {
    'يناير': 'January',
    'فبراير': 'February',
    'مارس': 'March',
    'أبريل': 'April',
    'ابريل': 'April',
    'مايو': 'May',
    'يونيو': 'June',
    'يوليو': 'July',
    'أغسطس': 'August',
    'اغسطس': 'August',
    'سبتمبر': 'September',
    'أكتوبر': 'October',
    'اكتوبر': 'October',
    'نوفمبر': 'November',
    'ديسمبر': 'December'
  };

  var matchedEnMonth = '';
  for (var ar in monthMap) {
    if (raw.indexOf(ar) !== -1) {
      matchedEnMonth = monthMap[ar];
      break;
    }
  }

  if (!matchedEnMonth) return '';

  var yMatch = raw.match(/\b(20\d\d)\b/);
  var currentYear = new Date().getFullYear();
  var finalYear = yMatch ? yMatch[1] : currentYear;

  return matchedEnMonth + ' ' + finalYear;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.translateFuelPricesMonthToEnglish = translateFuelPricesMonthToEnglish;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = translateFuelPricesMonthToEnglish;
}
