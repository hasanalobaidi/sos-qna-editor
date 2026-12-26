// v3.12.18 — «الطقس الصباحي» / «الطقس المسائي»: the renderInfographicsAutoSyncPanel that
// install-weather-daily-auto-sync-panel.js installs. On these two templates it mounts the weather card
// (install-weather-daily-card.js) and, when this template has no temperature stored yet, fetches the selected day once
// by itself (morning ↔ evening re-mounts the card); every other template goes to the previous renderer unchanged. One function per file (Rule A1).

function makeWeatherDailyAutoSyncPanelWrapper(original) {
  return function (container, templateId) {
    const id = templateId || (window.state && window.state.template) || '';
    const period = window.QNA.getWeatherDailyPeriod(id);
    if (!period) return original(container, templateId);
    if (!container) return undefined;
    container.style.display = '';
    const existing = container.querySelector('#qna-weather-daily-card');
    if (existing && existing.dataset.period === period) return undefined;
    container.replaceChildren();
    const card = window.QNA.installWeatherDailyCard(container);
    const stored = (window.infographicValuesByTemplate && window.infographicValuesByTemplate[id]) || {};
    const hasNumbers = Object.keys(stored).some(k => /_(high|low)$/.test(k) && String(stored[k] || '').trim());
    if (card && !hasNumbers) {
      setTimeout(() => window.QNA.fetchWeatherDailyClient(card.querySelector('#qna-weather-daily-btn'),
        card.querySelector('#qna-weather-daily-paste-input'), card.querySelector('#qna-weather-daily-status-box'), null, { clearMissing: false }), 0);
    }
    return undefined;
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.makeWeatherDailyAutoSyncPanelWrapper = makeWeatherDailyAutoSyncPanelWrapper;
}
if (typeof module !== 'undefined' && module.exports) module.exports = makeWeatherDailyAutoSyncPanelWrapper;
