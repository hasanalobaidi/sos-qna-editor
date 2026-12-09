// v3.12.44 — «الطقس» browser relay: put makeWeatherDailyRelayWrapper around window.QNA.fetchWeatherDailyClient
// (once). Load after fetch-weather-daily-client.js. One function per file (Rule A1).

function installWeatherDailyRelayWrapper() {
  const Q = window.QNA = window.QNA || {};
  if (!Q.fetchWeatherDailyClient || Q.fetchWeatherDailyClient.__metRelay) return;
  const wrapped = Q.makeWeatherDailyRelayWrapper(Q.fetchWeatherDailyClient);
  wrapped.__metRelay = true;
  Q.fetchWeatherDailyClient = wrapped;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installWeatherDailyRelayWrapper = installWeatherDailyRelayWrapper;
  installWeatherDailyRelayWrapper();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installWeatherDailyRelayWrapper;
