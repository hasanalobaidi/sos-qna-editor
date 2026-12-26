function getNextPrayerDate(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Qatar', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(now);
  const date = {};
  for (const part of parts) date[part.type] = part.value;
  const tomorrow = new Date(Date.UTC(Number(date.year), Number(date.month) - 1, Number(date.day) + 1, 12));
  return ((typeof window !== 'undefined' && window.fixArabicMondayHamza) || (typeof require === 'function' && require('./fix-arabic-monday-hamza.js')) || (s => s))(new Intl.DateTimeFormat('ar-QA-u-nu-latn', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(tomorrow).replace(/،/g, '').replace(/\s+/g, ' ').trim());
}
if (typeof window !== 'undefined') window.getNextPrayerDate = getNextPrayerDate;
if (typeof module !== 'undefined') module.exports = getNextPrayerDate;
