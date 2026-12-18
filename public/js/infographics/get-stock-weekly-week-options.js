// v3.10.67 — «بورصة قطر في أسبوع»: the weeks the editor can choose from.
// A trading week is Sunday → Thursday. The default is the most recent Thursday ON or BEFORE the editor's
// selected date: on Thursday that is this week, on Sunday–Wednesday last week, on Friday/Saturday the
// week that has just ended. Returns that week plus the (count − 1) weeks before it, newest first:
// [{ weekStart:'2026-09-13', weekEnd:'2026-09-17', label:'13 سبتمبر - 17 سبتمبر 2026' }, …]
// Invalid date → [] (the bar then shows a warning instead of guessing a week).
// One function per file (QNA rule).

var QNA_STOCK_WEEKLY_MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

function getStockWeeklyWeekOptions(selectedIso, count) {
  var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(selectedIso || '').trim());
  if (!match) return [];
  var selected = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  if (isNaN(selected.getTime()) || selected.toISOString().slice(0, 10) !== match[0]) return [];
  var back = (selected.getUTCDay() - 4 + 7) % 7;
  var thursday = new Date(selected.getTime() - back * 86400000);
  var total = Math.max(1, Math.min(20, Number(count) || 8));
  var options = [];
  for (var i = 0; i < total; i++) {
    var end = new Date(thursday.getTime() - i * 7 * 86400000);
    var start = new Date(end.getTime() - 4 * 86400000);
    var left = start.getUTCDate() + ' ' + QNA_STOCK_WEEKLY_MONTHS_AR[start.getUTCMonth()] +
      (start.getUTCFullYear() !== end.getUTCFullYear() ? ' ' + start.getUTCFullYear() : '');
    var right = end.getUTCDate() + ' ' + QNA_STOCK_WEEKLY_MONTHS_AR[end.getUTCMonth()] + ' ' + end.getUTCFullYear();
    options.push({
      weekStart: start.toISOString().slice(0, 10),
      weekEnd: end.toISOString().slice(0, 10),
      label: left + ' - ' + right
    });
  }
  return options;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getStockWeeklyWeekOptions = getStockWeeklyWeekOptions;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getStockWeeklyWeekOptions;
