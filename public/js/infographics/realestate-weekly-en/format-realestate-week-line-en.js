// v3.14.188 — «التداولات العقارية الأسبوعية» English copy: the Arabic week line (format-realestate-weekly-range.js forms:
// «(25 – 29 أكتوبر 2026)», «(29 أكتوبر – 2 نوفمبر 2026)», «(28 ديسمبر 2026 – 1 يناير 2027)»; Arabic or Latin digits, -, –,
// with or without brackets) in English: «(October 25 – 29, 2026)», «(October 29 – November 2, 2026)»,
// «(December 28, 2026 – January 1, 2027)». Unreadable → ''. One function per file (Rule A1).

function formatRealestateWeekLineEn(arabic) {
  const ar = ['يناير', 'فبراير', 'مارس', 'ابريل', 'مايو', 'يونيو', 'يوليو', 'اغسطس', 'سبتمبر', 'اكتوبر', 'نوفمبر', 'ديسمبر'];
  const en = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const text = String(arabic == null ? '' : arabic)
    .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x0660)).replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x06F0))
    .replace(/[ـ؜‎‏()]/g, '').replace(/[أإآ]/g, 'ا').replace(/\s+/g, ' ').trim();
  const sides = text.split(/\s*[–—-]\s*/);
  if (sides.length !== 2) return '';
  const read = part => {
    const m = /^(\d{1,2})(?:\s+(\S+))?(?:\s+(\d{4}))?$/.exec(part.trim());
    if (!m) return null;
    const month = m[2] ? ar.indexOf(m[2]) : -1;
    if (m[2] && month < 0) return null;
    return { day: Number(m[1]), month, year: m[3] ? Number(m[3]) : 0 };
  };
  const a = read(sides[0]);
  const b = read(sides[1]);
  if (!a || !b || b.month < 0 || !b.year || a.day < 1 || a.day > 31 || b.day < 1 || b.day > 31) return '';
  if (a.month < 0) return '(' + en[b.month] + ' ' + a.day + ' – ' + b.day + ', ' + b.year + ')';
  if (a.year && a.year !== b.year) return '(' + en[a.month] + ' ' + a.day + ', ' + a.year + ' – ' + en[b.month] + ' ' + b.day + ', ' + b.year + ')';
  return '(' + en[a.month] + ' ' + a.day + ' – ' + en[b.month] + ' ' + b.day + ', ' + b.year + ')';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.formatRealestateWeekLineEn = formatRealestateWeekLineEn;
}
if (typeof module !== 'undefined' && module.exports) module.exports = formatRealestateWeekLineEn;
