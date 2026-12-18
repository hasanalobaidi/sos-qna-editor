// v3.13.18 — «اغلاق البورصة»: changing the date fetches that session from the official Qatar Stock Exchange report
// (default source, Hasan 1 Nov 2026) instead of the QNA bulletin (which fills only the upper numbers); when the exchange
// has no complete report the fields stay as they are and the card says why (fetch-qse-closing-default-data.js). Wraps syncInfographicDataByDate once, after
// install-qse-closing-date-sync.js; «ختام البورصة» and every other template go to the function it wraps unchanged.
// One function per file (Rule A1).

function installQseClosingQseDefaultDateSync() {
  if (typeof window === 'undefined') return false;
  window.QNA = window.QNA || {};
  const original = window.QNA.syncInfographicDataByDate || window.syncInfographicDataByDate;
  if (typeof original !== 'function') {
    console.warn('[QNA] syncInfographicDataByDate missing; «اغلاق البورصة» QSE date sync not installed');
    return false;
  }
  if (original.qnaQseClosingQseDefaultWrapped) return true;
  const wrapped = async function (targetDateStr) {
    if (((window.state && window.state.template) || '') !== 'infographic-qse-closing') return original(targetDateStr);
    let dateStr = targetDateStr;
    if (!dateStr && typeof window.QNA.getSelectedInfographicIsoDate === 'function') dateStr = window.QNA.getSelectedInfographicIsoDate();
    if (!dateStr) return undefined;
    if (typeof window.QNA.fetchQseClosingDefaultData !== 'function') {
      console.warn('[QNA] fetchQseClosingDefaultData missing');
      return original(targetDateStr);
    }
    await window.QNA.fetchQseClosingDefaultData(dateStr);
    return undefined;
  };
  for (const key of Object.keys(original)) if (/^qna.*Wrapped$/.test(key)) wrapped[key] = original[key];
  wrapped.qnaQseClosingQseDefaultWrapped = true;
  window.QNA.syncInfographicDataByDate = wrapped;
  window.syncInfographicDataByDate = wrapped;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installQseClosingQseDefaultDateSync = installQseClosingQseDefaultDateSync;
  installQseClosingQseDefaultDateSync();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installQseClosingQseDefaultDateSync;
