// v3.12.10 — «اغلاق البورصة»: changing the date fetches that day's QNA closing article, exactly as
// «ختام البورصة» does (fetchQnaStockArticleClient('closing', …) with the same card's button, paste box and
// status line). Wraps syncInfographicDataByDate once; every other template goes to the function it wraps.
// Load order: after sync-infographic-data-by-date.js and qse-index/install-qse-index-date-sync.js.
// One function per file (Rule A1).

function installQseClosingDateSync() {
  if (typeof window === 'undefined') return false;
  window.QNA = window.QNA || {};
  const original = window.QNA.syncInfographicDataByDate || window.syncInfographicDataByDate;
  if (typeof original !== 'function') {
    console.warn('[QNA] syncInfographicDataByDate missing; «اغلاق البورصة» date sync not installed');
    return false;
  }
  if (original.qnaQseClosingWrapped) return true;
  const wrapped = async function (targetDateStr) {
    const template = (window.state && window.state.template) || '';
    if (template !== 'infographic-qse-closing') return original(targetDateStr);
    let dateStr = targetDateStr;
    if (!dateStr && typeof window.QNA.getSelectedInfographicIsoDate === 'function') dateStr = window.QNA.getSelectedInfographicIsoDate();
    if (!dateStr) return undefined;
    if (typeof window.QNA.fetchQnaStockArticleClient !== 'function') {
      console.warn('[QNA] fetchQnaStockArticleClient missing');
      return undefined;
    }
    const container = document.getElementById('fieldsContainer') || document.body;
    window.QNA.fetchQnaStockArticleClient('closing',
      document.getElementById('qna-stock-closing-qna-btn'),
      document.getElementById('qna-stock-closing-paste-input'),
      document.getElementById('qna-stock-closing-status-box'),
      container, dateStr);
    return undefined;
  };
  wrapped.qnaQseClosingWrapped = true;
  wrapped.qnaQseIndexWrapped = !!original.qnaQseIndexWrapped;
  window.QNA.syncInfographicDataByDate = wrapped;
  window.syncInfographicDataByDate = wrapped;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installQseClosingDateSync = installQseClosingDateSync;
  installQseClosingDateSync();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installQseClosingDateSync;
