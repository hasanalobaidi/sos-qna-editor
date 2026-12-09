// v3.12.11 — «أسعار المعادن اليوم»: changing the date fetches that day's QNA metals bulletin, exactly as
// «أسعار المعادن» does (fetchMetalPricesAutoClient('qna', …) with the same card's button, paste box and
// status line); the changes then follow through install-metals-daily-apply-wrap.js.
// Wraps syncInfographicDataByDate once; every other template goes to the previous function unchanged.
// Load order: after sync-infographic-data-by-date.js and the qse-index / qse-closing date wrappers.
// The wrapper itself is built by make-metals-daily-date-sync-wrapper.js. One function per file (Rule A1).

function installMetalsDailyDateSync() {
  if (typeof window === 'undefined') return false;
  window.QNA = window.QNA || {};
  const original = window.QNA.syncInfographicDataByDate || window.syncInfographicDataByDate;
  if (typeof original !== 'function') {
    console.warn('[QNA] syncInfographicDataByDate missing; «أسعار المعادن اليوم» date sync not installed');
    return false;
  }
  if (original.qnaMetalsDailyWrapped) return true;
  if (typeof window.QNA.makeMetalsDailyDateSyncWrapper !== 'function') {
    console.warn('[QNA] makeMetalsDailyDateSyncWrapper missing — load it before install-metals-daily-date-sync.js');
    return false;
  }
  const wrapped = window.QNA.makeMetalsDailyDateSyncWrapper(original);
  wrapped.qnaMetalsDailyWrapped = true;
  wrapped.qnaQseClosingWrapped = !!original.qnaQseClosingWrapped;
  wrapped.qnaQseIndexWrapped = !!original.qnaQseIndexWrapped;
  window.QNA.syncInfographicDataByDate = wrapped;
  window.syncInfographicDataByDate = wrapped;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installMetalsDailyDateSync = installMetalsDailyDateSync;
  installMetalsDailyDateSync();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installMetalsDailyDateSync;
