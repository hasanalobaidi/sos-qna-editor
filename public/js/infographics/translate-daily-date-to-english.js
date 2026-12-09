// v3.10.40 — Translates Arabic daily infographic date string to standard English format.
// Matches official QNA sample format (e.g. "Wednesday, September 23, 2026").
// One function per file (Rule A1).

function translateDailyDateToEnglish(dateText) {
  var now = new Date();
  // v3.10.42 (Claude) — no guessing: when the Arabic date cannot be read, return '' (the caller skips
  // the English copy and warns). Gemini's v3.10.40 returned TODAY's date here, which could put the
  // wrong day on the English copy without anyone noticing.
  var fallback = '';

  if (!dateText || typeof dateText !== 'string') return fallback;
  var raw = dateText.trim();
  if (!raw) return fallback;

  // If already contains English weekday or month, return cleaned English string
  if (/\b(Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday)\b/i.test(raw) ||
      /\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/i.test(raw)) {
    return raw.replace(/\s+/g, ' ').replace(/\s+,/g, ',');
  }

  // Convert Arabic-Indic digits to Latin
  var latin = raw.replace(/[٠-٩]/g, function (d) {
    return String(d.charCodeAt(0) - 0x0660);
  }).replace(/[۰-۹]/g, function (d) {
    return String(d.charCodeAt(0) - 0x06f0);
  });

  var daysMap = [
    { ar: 'الأحد', en: 'Sunday' },
    { ar: 'الاحد', en: 'Sunday' },
    { ar: 'الإثنين', en: 'Monday' },
    { ar: 'الاثنين', en: 'Monday' },
    { ar: 'الثلاثاء', en: 'Tuesday' },
    { ar: 'الأربعاء', en: 'Wednesday' },
    { ar: 'الاربعاء', en: 'Wednesday' },
    { ar: 'الخميس', en: 'Thursday' },
    { ar: 'الجمعة', en: 'Friday' },
    { ar: 'السبت', en: 'Saturday' }
  ];

  var monthsMap = [
    { ar: 'يناير', en: 'January' },
    { ar: 'فبراير', en: 'February' },
    { ar: 'مارس', en: 'March' },
    { ar: 'أبريل', en: 'April' },
    { ar: 'ابريل', en: 'April' },
    { ar: 'مايو', en: 'May' },
    { ar: 'يونيو', en: 'June' },
    { ar: 'يوليو', en: 'July' },
    { ar: 'أغسطس', en: 'August' },
    { ar: 'اغسطس', en: 'August' },
    { ar: 'سبتمبر', en: 'September' },
    { ar: 'أكتوبر', en: 'October' },
    { ar: 'اكتوبر', en: 'October' },
    { ar: 'نوفمبر', en: 'November' },
    { ar: 'ديسمبر', en: 'December' }
  ];

  var matchedDay = '';
  for (var i = 0; i < daysMap.length; i++) {
    if (latin.indexOf(daysMap[i].ar) !== -1) {
      matchedDay = daysMap[i].en;
      break;
    }
  }

  var matchedMonth = '';
  for (var j = 0; j < monthsMap.length; j++) {
    if (latin.indexOf(monthsMap[j].ar) !== -1) {
      matchedMonth = monthsMap[j].en;
      break;
    }
  }

  var yearMatch = latin.match(/\b(20\d\d)\b/);
  var currentYear = now.getFullYear();
  var year = yearMatch ? yearMatch[1] : String(currentYear);

  var dayNumMatch = latin.replace(year, '').match(/\b([12]\d|3[01]|0?[1-9])\b/);
  var dayNum = dayNumMatch ? String(parseInt(dayNumMatch[1], 10)) : '';

  if (matchedDay && matchedMonth && dayNum) {
    return matchedDay + ', ' + matchedMonth + ' ' + dayNum + ', ' + year;
  }
  if (matchedMonth && dayNum) {
    return matchedMonth + ' ' + dayNum + ', ' + year;
  }

  return fallback;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.translateDailyDateToEnglish = translateDailyDateToEnglish;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = translateDailyDateToEnglish;
}
