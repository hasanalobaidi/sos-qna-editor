function formatPrayerSelectedDate(values = {}) {
  return ((typeof window !== 'undefined' && window.fixArabicMondayHamza) || (typeof require === 'function' && require('./fix-arabic-monday-hamza.js')) || (s => s))(new Intl.DateTimeFormat('ar-QA-u-nu-latn',{timeZone:'UTC',weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date(window.getPrayerSelectedDate(values)+'T12:00:00Z')).replace(/،/g,''));
}
window.formatPrayerSelectedDate=formatPrayerSelectedDate;
