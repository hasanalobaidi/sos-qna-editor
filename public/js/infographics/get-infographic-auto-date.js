function getInfographicAutoDate(templateId, now = new Date()) {
  if (templateId === 'infographic-prayer-times') return window.getNextPrayerDate(now);
  if (templateId === 'infographic-fuel-prices' || templateId === 'infographic-fuel-prices-story') {
    const nextMonthDate = new Date(now.getFullYear(), now.getMonth() + 1, 15);
    return new Intl.DateTimeFormat('ar-QA', { month: 'long', timeZone: 'Asia/Qatar' }).format(nextMonthDate);
  }
  if (templateId === 'infographic-fuel-prices-en') {
    const nextMonthDate = new Date(now.getFullYear(), now.getMonth() + 1, 15);
    return new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'Asia/Qatar' }).format(nextMonthDate);
  }
  if (templateId && templateId.endsWith('-en')) {
    const getEn = (typeof window !== 'undefined' && window.getEnglishDailyAutoDate) || (typeof require === 'function' && require('./get-english-daily-auto-date.js'));
    if (getEn) return getEn(now);
  }
  const options = { timeZone: 'Asia/Qatar', year: 'numeric', month: 'long' };
  if (templateId !== 'infographic-monthly-realestate') Object.assign(options, { weekday: 'long', day: 'numeric' });
  return ((typeof window !== 'undefined' && window.fixArabicMondayHamza) || (typeof require === 'function' && require('./fix-arabic-monday-hamza.js')) || (s => s))(new Intl.DateTimeFormat('ar-QA-u-nu-latn', options).format(now).replace(/،/g, '').replace(/\s+/g, ' ').trim());
}
if (typeof window !== 'undefined') window.getInfographicAutoDate = getInfographicAutoDate;
if (typeof module !== 'undefined') module.exports = getInfographicAutoDate;
