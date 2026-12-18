// «بورصة قطر في أسبوع» English Instagram (infographic-qse-weekly-en): the week line, written the way Hasan's English
// weekly artwork writes it — «October (5-13) 2026».
//   same month:  «October (25-29) 2026»
//   two months:  «September (28) - October (2) 2026»
//   two years:   «December (28) 2025 - January (1) 2026»
// Input: first and last trading day as YYYY-MM-DD. Invalid input, or a last day before the first → '' (never guessed).
// One function per file (Rule A1).

function formatQseWeeklyWeekRangeEn(startIso, endIso) {
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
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
    return months[start.month] + ' (' + start.day + ') ' + start.year + ' - ' + months[end.month] + ' (' + end.day + ') ' + end.year;
  }
  if (start.month !== end.month) {
    return months[start.month] + ' (' + start.day + ') - ' + months[end.month] + ' (' + end.day + ') ' + end.year;
  }
  return months[end.month] + ' (' + start.day + '-' + end.day + ') ' + end.year;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.formatQseWeeklyWeekRangeEn = formatQseWeeklyWeekRangeEn;
}
if (typeof module !== 'undefined' && module.exports) module.exports = formatQseWeeklyWeekRangeEn;
