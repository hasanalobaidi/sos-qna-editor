// v3.12.08 — «افتتاح البورصة»: changing the date fetches that day's QNA opening article, exactly as
// «افتتاحية البورصة» does (fetchQnaStockArticleClient('opening', …) with the same card's button, paste box and
// status line). Wraps syncInfographicDataByDate once; every other template goes to the original unchanged.
// Load order: after sync-infographic-data-by-date.js.
// One function per file (Rule A1).

function installQseIndexDateSync() {
  if (typeof window === 'undefined') return false;
  window.QNA = window.QNA || {};
  const original = window.QNA.syncInfographicDataByDate || window.syncInfographicDataByDate;
  if (typeof original !== 'function') {
    console.warn('[QNA] syncInfographicDataByDate missing; «افتتاح البورصة» date sync not installed');
    return false;
  }
  if (original.qnaQseIndexWrapped) return true;
  const wrapped = async function (targetDateStr) {
    const template = (window.state && window.state.template) || '';
    if (template !== 'infographic-qse-index') return original(targetDateStr);
    let dateStr = targetDateStr;
    if (!dateStr && typeof window.QNA.getSelectedInfographicIsoDate === 'function') dateStr = window.QNA.getSelectedInfographicIsoDate();
    if (!dateStr) return undefined;
    if (typeof window.QNA.fetchQnaStockArticleClient !== 'function') {
      console.warn('[QNA] fetchQnaStockArticleClient missing');
      return undefined;
    }
    const container = document.getElementById('fieldsContainer') || document.body;
    window.QNA.fetchQnaStockArticleClient('opening',
      document.getElementById('qna-stock-opening-qna-btn'),
      document.getElementById('qna-stock-opening-paste-input'),
      document.getElementById('qna-stock-opening-status-box'),
      container, dateStr);
    return undefined;
  };
  wrapped.qnaQseIndexWrapped = true;
  window.QNA.syncInfographicDataByDate = wrapped;
  window.syncInfographicDataByDate = wrapped;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installQseIndexDateSync = installQseIndexDateSync;
  installQseIndexDateSync();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installQseIndexDateSync;
