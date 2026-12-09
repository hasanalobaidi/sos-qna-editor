// Formats the version.json updatedAt timestamp for the header badge,
// always in Qatar time, e.g.:
//   en: "Today 13 Jul 2026, 8:05 pm"   ar: "اليوم 13 يوليو 2026، 8:05 م"
window.QNA = window.QNA || {};

window.QNA.formatLastSystemUpdate = function formatLastSystemUpdate(updatedAtIso, lang = 'en', now = new Date()) {
  const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

  const parsed = new Date(updatedAtIso || '');
  if (isNaN(parsed.getTime())) return '';

  function qatarParts(date) {
    const d = new Date(date.toLocaleString('en-US', { timeZone: 'Asia/Qatar' }));
    return {
      key: `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`,
      day: d.getDate(),
      month: d.getMonth(),
      year: d.getFullYear(),
      hours: d.getHours(),
      minutes: d.getMinutes()
    };
  }

  const u = qatarParts(parsed);
  const today = qatarParts(now);
  const yesterday = qatarParts(new Date(now.getTime() - 24 * 60 * 60 * 1000));

  const isAr = lang === 'ar';
  let dayLabel = '';
  if (u.key === today.key) dayLabel = isAr ? 'اليوم' : 'Today';
  else if (u.key === yesterday.key) dayLabel = isAr ? 'أمس' : 'Yesterday';

  const monthName = (isAr ? MONTHS_AR : MONTHS_EN)[u.month];
  const dateText = `${u.day} ${monthName} ${u.year}`;

  const isPm = u.hours >= 12;
  let hour12 = u.hours % 12;
  if (hour12 === 0) hour12 = 12;
  const minutes = String(u.minutes).padStart(2, '0');
  const suffix = isAr ? (isPm ? 'م' : 'ص') : (isPm ? 'pm' : 'am');
  const timeText = `${hour12}:${minutes} ${suffix}`;

  const datePart = dayLabel ? `${dayLabel} ${dateText}` : dateText;
  return isAr ? `${datePart}، ${timeText}` : `${datePart}, ${timeText}`;
};
