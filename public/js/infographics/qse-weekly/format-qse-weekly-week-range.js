// «بورصة قطر في أسبوع» (الثوابت / Nov 2026 / اسبوعي, infographic-qse-weekly): the week line under the title, written
// the way Hasan's weekly artwork writes it — «5 - 13 سبتمبر 2026» (month once when both days share it).
//   same month:  «25 - 29 أكتوبر 2026»
//   two months:  «28 سبتمبر - 2 أكتوبر 2026»
//   two years:   «28 ديسمبر 2025 - 1 يناير 2026»
// Input: the week's first and last trading day as YYYY-MM-DD (the weekly route's weekStart / weekEnd).
// Invalid input, or a last day before the first → '' (never a guessed week). Western digits, as in the artwork.
// One function per file (Rule A1).

function formatQseWeeklyWeekRange(startIso, endIso) {
  const months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  const read = iso => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || '').trim());
    if (!m) return null;
    const date = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
    if (isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== m[0]) return null;
    return { year: date.getUTCFullYear(), month: date.getUTCMonth(), day: date.getUTCDate(), time: date.getTime() };
  };
  const start = read(startIso);
  const end = read(endIso);
  if (!start || !end || end.time < start.time) return '';
  if (start.year !== end.year) {
    return start.day + ' ' + months[start.month] + ' ' + start.year + ' - ' + end.day + ' ' + months[end.month] + ' ' + end.year;
  }
  if (start.month !== end.month) {
    return start.day + ' ' + months[start.month] + ' - ' + end.day + ' ' + months[end.month] + ' ' + end.year;
  }
  return start.day + ' - ' + end.day + ' ' + months[end.month] + ' ' + end.year;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.formatQseWeeklyWeekRange = formatQseWeeklyWeekRange;
}
if (typeof module !== 'undefined' && module.exports) module.exports = formatQseWeeklyWeekRange;
