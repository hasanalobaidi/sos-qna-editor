// Formats today (dayOffset = 0, default for morning newspaper editorials) or yesterday (dayOffset = -1)
// in Asia/Qatar Arabic format (e.g. «الأربعاء 25 نوفمبر 2026», normalizing الاثنين -> الإثنين).
// Pure calculation — optional referenceDate for deterministic unit tests (Rule B3).
// One function per file (Rule A1).

function formatEditorialsRelativeDate(dayOffset, referenceDate) {
  var base = referenceDate instanceof Date ? new Date(referenceDate.getTime()) : new Date();
  var delta = Number.isFinite(Number(dayOffset)) ? Number(dayOffset) : 0;
  var shifted = new Date(base.getTime() + delta * 86400000);

  var months = [
    'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
    'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
  ];

  var parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Qatar',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(shifted);

  var year = '';
  var monthIdx = 0;
  var dayNum = '';
  for (var i = 0; i < parts.length; i++) {
    if (parts[i].type === 'year') year = parts[i].value;
    if (parts[i].type === 'month') monthIdx = Math.max(0, parseInt(parts[i].value, 10) - 1);
    if (parts[i].type === 'day') dayNum = String(parseInt(parts[i].value, 10));
  }

  var weekday = new Intl.DateTimeFormat('ar-QA', {
    timeZone: 'Asia/Qatar',
    weekday: 'long'
  }).format(shifted).replace(/الاثنين/g, 'الإثنين');

  return weekday + ' ' + dayNum + ' ' + months[monthIdx] + ' ' + year;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.formatEditorialsRelativeDate = formatEditorialsRelativeDate;
}
if (typeof module !== 'undefined' && module.exports) module.exports = formatEditorialsRelativeDate;
