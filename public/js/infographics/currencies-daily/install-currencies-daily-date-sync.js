// v3.12.16 — «أسعار أهم العملات»: changing the date fetches that day's QNA currency bulletin, exactly as
// «أسعار العملات» does. Wraps syncInfographicDataByDate once; every other template goes to the previous
// function unchanged. Load order: after sync-infographic-data-by-date.js and the metals-daily date wrapper.
// The wrapper itself is built by make-currencies-daily-date-sync-wrapper.js. One function per file (Rule A1).

function installCurrenciesDailyDateSync() {
  if (typeof window === 'undefined') return false;
  window.QNA = window.QNA || {};
  const original = window.QNA.syncInfographicDataByDate || window.syncInfographicDataByDate;
  if (typeof original !== 'function') {
    console.warn('[QNA] syncInfographicDataByDate missing; «أسعار أهم العملات» date sync not installed');
    return false;
  }
  if (original.qnaCurrenciesDailyWrapped) return true;
  if (typeof window.QNA.makeCurrenciesDailyDateSyncWrapper !== 'function') {
    console.warn('[QNA] makeCurrenciesDailyDateSyncWrapper missing — load it before install-currencies-daily-date-sync.js');
    return false;
  }
  const wrapped = window.QNA.makeCurrenciesDailyDateSyncWrapper(original);
  wrapped.qnaCurrenciesDailyWrapped = true;
  wrapped.qnaMetalsDailyWrapped = !!original.qnaMetalsDailyWrapped;
  wrapped.qnaQseClosingWrapped = !!original.qnaQseClosingWrapped;
  wrapped.qnaQseIndexWrapped = !!original.qnaQseIndexWrapped;
  window.QNA.syncInfographicDataByDate = wrapped;
  window.syncInfographicDataByDate = wrapped;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installCurrenciesDailyDateSync = installCurrenciesDailyDateSync;
  installCurrenciesDailyDateSync();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installCurrenciesDailyDateSync;
