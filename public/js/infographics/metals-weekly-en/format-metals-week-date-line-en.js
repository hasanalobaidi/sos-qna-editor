// v3.14.151 — «Weekly Metal Prices» (infographic-metals-weekly-en): the English week line, read back from the Arabic copy's
// line (format-metals-week-date-line.js form, «الأحد 6 ديسمبر - الخميس 10 ديسمبر», no year) and written the English daily
// way: «Sunday, December 6 – Thursday, December 10, 2026»; a week across New Year names both years («Sunday, December 28,
// 2025 – Thursday, January 1, 2026»). The Arabic line has no year: refIso (the week's Thursday / the editor's date) picks
// the year whose calendar gives the SAME day names within 180 days — the day names are checked, never trusted. The start must be 1–6
// days before the end. Anything unreadable → '' (the English copy is skipped, Rule C6). One function per file (Rule A1).

function formatMetalsWeekDateLineEn(lineAr, refIso) {
  const daysAr = { 'الأحد': 0, 'الاحد': 0, 'الإثنين': 1, 'الاثنين': 1, 'الثلاثاء': 2, 'الأربعاء': 3, 'الاربعاء': 3, 'الخميس': 4, 'الجمعة': 5, 'السبت': 6 };
  const monthsAr = { 'يناير': 0, 'فبراير': 1, 'مارس': 2, 'أبريل': 3, 'ابريل': 3, 'إبريل': 3, 'مايو': 4, 'يونيو': 5, 'يوليو': 6,
    'أغسطس': 7, 'اغسطس': 7, 'سبتمبر': 8, 'أكتوبر': 9, 'اكتوبر': 9, 'نوفمبر': 10, 'ديسمبر': 11 };
  const daysEn = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const monthsEn = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const text = String(lineAr == null ? '' : lineAr).replace(/[‎‏؜​-‍﻿‪-‮⁦-⁩]/g, '')
    .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x0660)).replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x06f0))
    .replace(/\s+/g, ' ').trim();
  const sides = text.split(/\s*[-–—]\s*/);
  if (sides.length !== 2 || !/^\d{4}-\d{2}-\d{2}$/.test(String(refIso || ''))) return '';
  const read = side => {
    const m = /^(\S+) (\d{1,2}) (\S+)$/.exec(side);
    if (!m || !(m[1] in daysAr) || !(m[3] in monthsAr)) return null;
    return { weekday: daysAr[m[1]], day: Number(m[2]), month: monthsAr[m[3]] };
  };
  const a = read(sides[0]);
  const b = read(sides[1]);
  if (!a || !b) return '';
  const ref = new Date(refIso + 'T12:00:00Z');
  const make = (y, s) => { const d = new Date(Date.UTC(y, s.month, s.day, 12)); return d.getUTCDate() === s.day && d.getUTCMonth() === s.month ? d : null; };
  let end = null;
  for (const y of [ref.getUTCFullYear(), ref.getUTCFullYear() - 1, ref.getUTCFullYear() + 1]) {
    const d = make(y, b);
    if (d && d.getUTCDay() === b.weekday && (!end || Math.abs(d - ref) < Math.abs(end - ref))) end = d;
  }
  if (!end || Math.abs(end - ref) > 180 * 86400000) return ''; // ±180 days: a day + month + weekday is unique there
  const start = make(a.month <= b.month ? end.getUTCFullYear() : end.getUTCFullYear() - 1, a);
  const gap = start ? Math.round((end - start) / 86400000) : -1;
  if (!start || start.getUTCDay() !== a.weekday || gap < 1 || gap > 6) return '';
  const one = (d, withYear) => daysEn[d.getUTCDay()] + ', ' + monthsEn[d.getUTCMonth()] + ' ' + d.getUTCDate() + (withYear ? ', ' + d.getUTCFullYear() : '');
  return one(start, start.getUTCFullYear() !== end.getUTCFullYear()) + ' – ' + one(end, true);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.formatMetalsWeekDateLineEn = formatMetalsWeekDateLineEn;
}
if (typeof module !== 'undefined' && module.exports) module.exports = formatMetalsWeekDateLineEn;
