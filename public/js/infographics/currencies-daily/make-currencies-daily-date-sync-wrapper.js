// v3.12.16 — «أسعار أهم العملات»: the syncInfographicDataByDate that install-currencies-daily-date-sync.js
// installs. On «أسعار أهم العملات» a date change fetches that day's QNA currency bulletin exactly as
// «أسعار العملات» does (fetchCurrencyRatesAutoClient('qna', …) with the card's own button, paste box and status
// line). Other templates → previous function unchanged. One function per file (Rule A1).

function makeCurrenciesDailyDateSyncWrapper(original) {
  return async function (targetDateStr) {
    const template = (window.state && window.state.template) || '';
    if (template !== 'infographic-currencies-daily') return original(targetDateStr);
    let dateStr = targetDateStr;
    if (!dateStr && typeof window.QNA.getSelectedInfographicIsoDate === 'function') dateStr = window.QNA.getSelectedInfographicIsoDate();
    if (!dateStr) return undefined;
    if (typeof window.QNA.fetchCurrencyRatesAutoClient !== 'function') {
      console.warn('[QNA] fetchCurrencyRatesAutoClient missing');
      return undefined;
    }
    const container = document.getElementById('fieldsContainer') || document.body;
    window.QNA.fetchCurrencyRatesAutoClient('qna',
      document.getElementById('qna-currency-rates-qna-btn'),
      document.getElementById('qna-currency-rates-paste-input'),
      document.getElementById('qna-currency-rates-status-box'),
      container, dateStr);
    return undefined;
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.makeCurrenciesDailyDateSyncWrapper = makeCurrenciesDailyDateSyncWrapper;
}
if (typeof module !== 'undefined' && module.exports) module.exports = makeCurrenciesDailyDateSyncWrapper;
