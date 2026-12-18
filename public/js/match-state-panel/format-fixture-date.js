window.QNA = window.QNA || {};

// The source writes dates as «08/10/26» (DD/MM/YY). Numeric months are ambiguous to read at a
// glance - 08/10 vs 10/08 - so the picker spells the month out: «8 أكتوبر 2026».
// Arabic month names, to match the rest of the panel.
const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
                'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

window.QNA.formatFixtureDate = function formatFixtureDate(raw) {
  const text = String(raw || '').trim();
  if (!text) return '';
  const m = text.match(/^(\d{1,2})[\/\-](\d{1,2})(?:[\/\-](\d{2,4}))?$/);
  if (!m) return text;                       // unrecognised - show it untouched rather than guess
  const day = Number(m[1]);
  const month = Number(m[2]);
  if (!(day >= 1 && day <= 31) || !(month >= 1 && month <= 12)) return text;
  let year = m[3] ? Number(m[3]) : null;
  if (year !== null && year < 100) year += 2000;
  return [day, MONTHS[month - 1], year].filter(v => v !== null && v !== undefined).join(' ');
};
