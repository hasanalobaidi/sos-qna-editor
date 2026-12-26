// «بورصة قطر في أسبوع»: read the Arabic week line back into its two days, so the English copy can write the SAME week
// (the export snapshot holds only the text — the editor may have typed it). Accepts every form the editor writes:
//   «25 - 29 أكتوبر 2026», «28 سبتمبر - 2 أكتوبر 2026», «28 ديسمبر 2025 - 1 يناير 2026»,
//   the old weekly form «25 أكتوبر - 29 أكتوبر 2026», Arabic digits, bidi marks, «–» / «—» dashes, hamza-less months.
// Returns { startIso, endIso } or null when the text is not a real week (unknown month, impossible day, last day before
// the first, or more than 7 days) — the caller then skips the English copy and says why (Rule C6: never guessed).
// One function per file (Rule A1).

function parseQseWeeklyWeekRange(text) {
  const months = { 'يناير': 1, 'فبراير': 2, 'مارس': 3, 'ابريل': 4, 'أبريل': 4, 'إبريل': 4, 'مايو': 5, 'يونيو': 6, 'يونيه': 6,
    'يوليو': 7, 'يوليه': 7, 'اغسطس': 8, 'أغسطس': 8, 'سبتمبر': 9, 'اكتوبر': 10, 'أكتوبر': 10, 'نوفمبر': 11, 'ديسمبر': 12 };
  const s = String(text == null ? '' : text)
    .replace(/[‎‏‪-‮⁦-⁩]/g, '')
    .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[–—−]/g, '-')
    .replace(/\s+/g, ' ')
    .trim();
  const sides = s.split(/\s*-\s*/);
  if (sides.length !== 2) return null;
  const left = /^(\d{1,2})(?: (\S+))?(?: (\d{4}))?$/.exec(sides[0]);
  const right = /^(\d{1,2}) (\S+) (\d{4})$/.exec(sides[1]);
  if (!left || !right) return null;
  const endMonth = months[right[2]];
  const startMonth = left[2] === undefined ? endMonth : months[left[2]];
  if (!endMonth || !startMonth || (left[3] !== undefined && left[2] === undefined)) return null;
  const endYear = Number(right[3]);
  const startYear = left[3] !== undefined ? Number(left[3]) : (startMonth > endMonth ? endYear - 1 : endYear);
  const iso = (year, month, day) => {
    const date = new Date(Date.UTC(year, month - 1, day));
    if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return '';
    return date.toISOString().slice(0, 10);
  };
  const startIso = iso(startYear, startMonth, Number(left[1]));
  const endIso = iso(endYear, endMonth, Number(right[1]));
  if (!startIso || !endIso) return null;
  const days = (Date.parse(endIso) - Date.parse(startIso)) / 86400000;
  if (days < 0 || days > 6) return null;
  return { startIso, endIso };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.parseQseWeeklyWeekRange = parseQseWeeklyWeekRange;
}
if (typeof module !== 'undefined' && module.exports) module.exports = parseQseWeeklyWeekRange;
