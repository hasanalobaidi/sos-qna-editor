// v3.12.18 — «الطقس الصباحي» / «الطقس المسائي»: which bulletin a template uses. Exact template ids only (Rule C6).
// 'infographic-weather-morning' → 'morning', 'infographic-weather-evening' → 'evening', anything else → ''.
// One function per file (Rule A1).

function getWeatherDailyPeriod(templateId) {
  if (templateId === 'infographic-weather-morning') return 'morning';
  if (templateId === 'infographic-weather-evening') return 'evening';
  return '';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getWeatherDailyPeriod = getWeatherDailyPeriod;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getWeatherDailyPeriod;
