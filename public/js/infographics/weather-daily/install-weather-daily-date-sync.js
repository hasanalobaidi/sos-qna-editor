// v3.12.18 — «الطقس الصباحي» / «الطقس المسائي»: changing the date fetches that day's numbers. Wraps
// syncInfographicDataByDate once; every other template goes to the previous function unchanged. Load order: after
// sync-infographic-data-by-date.js and the currencies-daily date wrapper. The wrapper is built by
// make-weather-daily-date-sync-wrapper.js. One function per file (Rule A1).

function installWeatherDailyDateSync() {
  if (typeof window === 'undefined') return false;
  window.QNA = window.QNA || {};
  const original = window.QNA.syncInfographicDataByDate || window.syncInfographicDataByDate;
  if (typeof original !== 'function') {
    console.warn('[QNA] syncInfographicDataByDate missing; «الطقس» date sync not installed');
    return false;
  }
  if (original.qnaWeatherDailyWrapped) return true;
  if (typeof window.QNA.makeWeatherDailyDateSyncWrapper !== 'function') {
    console.warn('[QNA] makeWeatherDailyDateSyncWrapper missing — load it before install-weather-daily-date-sync.js');
    return false;
  }
  const wrapped = window.QNA.makeWeatherDailyDateSyncWrapper(original);
  for (const flag of ['qnaCurrenciesDailyWrapped', 'qnaMetalsDailyWrapped', 'qnaQseClosingWrapped', 'qnaQseIndexWrapped']) wrapped[flag] = !!original[flag];
  wrapped.qnaWeatherDailyWrapped = true;
  window.QNA.syncInfographicDataByDate = wrapped;
  window.syncInfographicDataByDate = wrapped;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installWeatherDailyDateSync = installWeatherDailyDateSync;
  installWeatherDailyDateSync();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installWeatherDailyDateSync;
