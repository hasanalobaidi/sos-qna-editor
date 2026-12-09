// «التداولات العقارية الأسبوعية» (infographic-realestate-weekly): format the contract week range under the title in the
// designer's parenthesised en-dash style:
//   same month:  «(9 – 13 أغسطس 2026)» / «(18 – 22 أكتوبر 2026)»
//   two months:  «(27 سبتمبر – 1 أكتوبر 2026)»
//   two years:   «(28 ديسمبر 2025 – 1 يناير 2026)»
// Accepts either (startIso, endIso) or a single Thursday endIso (in which case Sunday = endIso − 4 days).
// Invalid dates or a single date that is not a Thursday → '' (never a guessed range, Rule C6).
// Works in the browser and on the server. One function per file (Rule A1).

function formatRealestateWeeklyRange(startOrEndIso, maybeEndIso) {
  const months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  const read = iso => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || '').trim());
    if (!m) return null;
    const date = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
    if (isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== m[0]) return null;
    return { year: date.getUTCFullYear(), month: date.getUTCMonth(), day: date.getUTCDate(), dow: date.getUTCDay(), time: date.getTime() };
  };
  let start = null;
  let end = null;
  if (maybeEndIso === undefined) {
    end = read(startOrEndIso);
    if (!end || end.dow !== 4) return '';
    const sun = new Date(end.time - 4 * 86400000);
    start = { year: sun.getUTCFullYear(), month: sun.getUTCMonth(), day: sun.getUTCDate(), dow: sun.getUTCDay(), time: sun.getTime() };
  } else {
    start = read(startOrEndIso);
    end = read(maybeEndIso);
  }
  if (!start || !end || end.time < start.time) return '';
  if (start.year !== end.year) {
    return '(' + start.day + ' ' + months[start.month] + ' ' + start.year + ' – ' + end.day + ' ' + months[end.month] + ' ' + end.year + ')';
  }
  if (start.month !== end.month) {
    return '(' + start.day + ' ' + months[start.month] + ' – ' + end.day + ' ' + months[end.month] + ' ' + end.year + ')';
  }
  return '(' + start.day + ' – ' + end.day + ' ' + months[end.month] + ' ' + end.year + ')';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.formatRealestateWeeklyRange = formatRealestateWeeklyRange;
}
if (typeof module !== 'undefined' && module.exports) module.exports = formatRealestateWeeklyRange;
