// v3.12.11 — «أسعار المعادن اليوم»: the syncInfographicDataByDate that install-metals-daily-date-sync.js
// installs. On «أسعار المعادن اليوم» a date change fetches that day's QNA metals bulletin exactly as
// «أسعار المعادن» does (fetchMetalPricesAutoClient('qna', …) with the card's own button, paste box and
// status line); the changes follow through the apply wrapper. Other templates → previous function unchanged.
// One function per file (Rule A1).

function makeMetalsDailyDateSyncWrapper(original) {
  return async function (targetDateStr) {
    const template = (window.state && window.state.template) || '';
    if (template !== 'infographic-metals-daily') return original(targetDateStr);
    let dateStr = targetDateStr;
    if (!dateStr && typeof window.QNA.getSelectedInfographicIsoDate === 'function') dateStr = window.QNA.getSelectedInfographicIsoDate();
    if (!dateStr) return undefined;
    if (typeof window.QNA.fetchMetalPricesAutoClient !== 'function') {
      console.warn('[QNA] fetchMetalPricesAutoClient missing');
      return undefined;
    }
    const container = document.getElementById('fieldsContainer') || document.body;
    window.QNA.fetchMetalPricesAutoClient('qna',
      document.getElementById('qna-metal-prices-qna-btn'),
      document.getElementById('qna-metal-prices-paste-input'),
      document.getElementById('qna-metal-prices-status-box'),
      container, dateStr);
    return undefined;
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.makeMetalsDailyDateSyncWrapper = makeMetalsDailyDateSyncWrapper;
}
if (typeof module !== 'undefined' && module.exports) module.exports = makeMetalsDailyDateSyncWrapper;
