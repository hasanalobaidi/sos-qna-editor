// v3.12.44 — «الطقس» browser relay: wraps fetchWeatherDailyClient so the card's «جلب» button (and the date / auto-sync
// calls) first lets this browser download that day's Met PDF and hand it to the server (at most ~25 s), then fills the
// boxes exactly as before. A failed relay never blocks: the original fetch still runs and shows the server's reason.
// Returns the wrapped function. One function per file (Rule A1).

function makeWeatherDailyRelayWrapper(original) {
  return async function (btn, pasteBox, statusDiv, dateIso, options) {
    const Q = window.QNA || {};
    const template = (window.state && window.state.template) || '';
    const period = Q.getWeatherDailyPeriod ? Q.getWeatherDailyPeriod(template) : '';
    const date = dateIso || (Q.getSelectedInfographicIsoDate && Q.getSelectedInfographicIsoDate()) || '';
    if (period && date && Q.runMetRelayCheck) {
      if (Q.showWeatherDailyStatus) Q.showWeatherDailyStatus(statusDiv, 'busy', '⏳ جاري تنزيل تقرير الأرصاد الجوية من متصفحك…');
      await Promise.race([Q.runMetRelayCheck(date, period), new Promise(r => setTimeout(r, 25000))]).catch(() => {});
    }
    return original(btn, pasteBox, statusDiv, dateIso, options);
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.makeWeatherDailyRelayWrapper = makeWeatherDailyRelayWrapper;
}
if (typeof module !== 'undefined' && module.exports) module.exports = makeWeatherDailyRelayWrapper;
