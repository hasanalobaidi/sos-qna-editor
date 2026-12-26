'use strict';

// v3.14.110 (Hasan: «name it المجموع الكلي منذ …، خلال …»): the day box's lifetime line, e.g.
// «المجموع الكلي منذ 4 يوليو 2026، خلال 155 يوماً: 351». Start = the QNA Post Editor's first day (opts.startDate,
// default 2026-07-04); days counted to today in Doha time, both days included.
const ARCHIVE_GRAND_TOTAL_START = '2026-07-04';
const AR_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
const EN_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function arabicDays(n) {
  const last2 = n % 100;
  if (n === 1) return 'يوم واحد';
  if (n === 2) return 'يومين';
  if (last2 >= 3 && last2 <= 10) return `${n}\u00A0أيام`;
  if (last2 === 0 || last2 === 1 || last2 === 2) return `${n}\u00A0يوم`;
  return `${n}\u00A0يوماً`;
}

function formatArchiveGrandTotalLine(total, options) {
  const opts = options && typeof options === 'object' ? options : {};
  const isEn = opts.uiLang === 'en';
  const start = String(opts.startDate || ARCHIVE_GRAND_TOTAL_START);
  const [y, m, d] = start.split('-').map(Number);
  const now = opts.now ? new Date(opts.now) : new Date();
  const doha = new Date(now.getTime() + 3 * 3600 * 1000);
  const todayUtc = Date.UTC(doha.getUTCFullYear(), doha.getUTCMonth(), doha.getUTCDate());
  const days = Math.max(1, Math.round((todayUtc - Date.UTC(y, m - 1, d)) / 86400000) + 1);
  if (isEn) return `Grand total since ${d} ${EN_MONTHS[m - 1]} ${y}, over ${days} day${days === 1 ? '' : 's'}: ${total}`;
  return `المجموع الكلي منذ ${d}\u00A0${AR_MONTHS[m - 1]} ${y}، خلال ${arabicDays(days)}: ${total}`;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.formatArchiveGrandTotalLine = formatArchiveGrandTotalLine;
}
if (typeof module !== 'undefined' && module.exports) module.exports = formatArchiveGrandTotalLine;
