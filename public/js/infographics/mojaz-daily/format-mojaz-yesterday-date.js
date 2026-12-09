// Formats a Qatar date (offsetDays from now, e.g. -1 for yesterday in «موجز لأهم أخبار أمس»)
// using the exact QNA Arabic date style («الثلاثاء 24 نوفمبر 2026»).
// One function per file (Rule A1).

function formatMojazRelativeDate(offsetDays, nowDate) {
  var base = nowDate instanceof Date ? new Date(nowDate.getTime()) : new Date();
  var delta = Number(offsetDays) || 0;
  var shifted = new Date(base.getTime() + delta * 86400000);
  var formatted = new Intl.DateTimeFormat('ar-QA-u-nu-latn', {
    timeZone: 'Asia/Qatar',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(shifted).replace(/،/g, '').replace(/\s+/g, ' ').trim();
  var fixHamza = (typeof window !== 'undefined' && window.fixArabicMondayHamza)
    || (typeof require === 'function' ? require('../fix-arabic-monday-hamza.js') : null);
  return typeof fixHamza === 'function' ? fixHamza(formatted) : formatted;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.formatMojazRelativeDate = formatMojazRelativeDate;
}
if (typeof module !== 'undefined' && module.exports) module.exports = formatMojazRelativeDate;
