// v3.12.18 — «الطقس الصباحي» / «الطقس المسائي»: the syncInfographicDataByDate that install-weather-daily-date-sync.js
// installs. On these two templates a date change fetches that day (نشرة قنا + الأرصاد الجوية) and empties the boxes
// the new day's sources do not give (so the previous day's numbers never stay). Other templates → previous function
// unchanged. One function per file (Rule A1).

function makeWeatherDailyDateSyncWrapper(original) {
  return async function (targetDateStr) {
    const template = (window.state && window.state.template) || '';
    if (!window.QNA.getWeatherDailyPeriod(template)) return original(targetDateStr);
    let dateStr = targetDateStr;
    if (!dateStr && typeof window.QNA.getSelectedInfographicIsoDate === 'function') dateStr = window.QNA.getSelectedInfographicIsoDate();
    if (!dateStr) return undefined;
    await window.QNA.fetchWeatherDailyClient(document.getElementById('qna-weather-daily-btn'),
      document.getElementById('qna-weather-daily-paste-input'),
      document.getElementById('qna-weather-daily-status-box'), dateStr, { clearMissing: true });
    return undefined;
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.makeWeatherDailyDateSyncWrapper = makeWeatherDailyDateSyncWrapper;
}
if (typeof module !== 'undefined' && module.exports) module.exports = makeWeatherDailyDateSyncWrapper;
