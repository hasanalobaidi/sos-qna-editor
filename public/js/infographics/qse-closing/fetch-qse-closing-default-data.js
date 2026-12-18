// v3.13.18 — «اغلاق البورصة» (Hasan, 1 Nov 2026): «let it use always جلب من بورصة قطر الرسمية بعد إغلاق الجلسة as default,
// not optional … no need for the user to choose it». Fetches ALL the closing data of the selected session from the
// official Qatar Stock Exchange report — the existing «⚡» button's own client (fetchStockClosingQeRankingsClient, mode
// «all»: 9 figures + top 5 gainers / losers, applied all-or-nothing, refused while the session is still open or before
// the exchange publishes the day's report). No automatic QNA fallback: the QNA bulletin fills only the upper numbers
// (Hasan), so when the exchange has no report the fields stay as they are and the card says why + that the QNA button
// is still there by hand. Used on a date change (install-qse-closing-qse-default-date-sync.js); on opening, the
// template-open data fetch presses the same button (install-qse-closing-open-data-qse-button.js).
// Returns 'qse' | 'none'. One function per file (Rule A1).

async function fetchQseClosingDefaultData(dateStr) {
  const Q = (typeof window !== 'undefined' && window.QNA) || {};
  const liveBtn = document.getElementById('qna-stock-closing-live-btn');
  const status = document.getElementById('qna-stock-closing-status-box');
  const mode = document.getElementById('qna-stock-closing-qe-mode');
  const container = document.getElementById('fieldsContainer') || document.body;
  if (!dateStr || !liveBtn || !status) {
    console.warn('[QNA] «اغلاق البورصة»: QSE card or date missing; default fetch skipped');
    return 'none';
  }
  if (typeof Q.fetchStockClosingQeRankingsClient !== 'function') {
    console.warn('[QNA] fetchStockClosingQeRankingsClient missing');
    return 'none';
  }
  if (mode) mode.value = 'all';
  await Q.fetchStockClosingQeRankingsClient(liveBtn, status, container, dateStr, 'all');
  return String(status.textContent || '').startsWith('✓') ? 'qse' : 'none';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.fetchQseClosingDefaultData = fetchQseClosingDefaultData;
}
if (typeof module !== 'undefined' && module.exports) module.exports = fetchQseClosingDefaultData;
