// «التداولات العقارية الأسبوعية» (infographic-realestate-weekly): changing the editor's date rebuilds the week picker
// from the new date and, when that selects another week, fetches its Ministry of Justice bulletin. Wraps
// syncInfographicDataByDate once; every other template goes to the function it wraps unchanged (exact id, Rule C6);
// every «qna*» marker is kept. One function per file (Rule A1).

function installRealestateWeeklyDateSync() {
  if (typeof window === 'undefined') return false;
  window.QNA = window.QNA || {};
  const original = window.QNA.syncInfographicDataByDate || window.syncInfographicDataByDate;
  if (typeof original !== 'function') {
    console.warn('[QNA] syncInfographicDataByDate missing; «التداولات العقارية الأسبوعية» date sync not installed');
    return false;
  }
  if (original.qnaRealestateWeeklyWrapped) return true;
  const wrapped = async function (targetDateStr) {
    if (((window.state && window.state.template) || '') !== 'infographic-realestate-weekly') return original(targetDateStr);
    const Q = window.QNA;
    const weekSelect = document.getElementById('qna-realestate-weekly-week');
    const button = document.getElementById('qna-realestate-weekly-fetch-btn');
    const status = document.getElementById('qna-realestate-weekly-status-box');
    if (!weekSelect || !button || !status || button.dataset.busy === '1') return undefined;
    const dateStr = targetDateStr || (typeof Q.getSelectedInfographicIsoDate === 'function' ? Q.getSelectedInfographicIsoDate() : '');
    const before = weekSelect.value;
    const count = typeof Q.fillRealestateWeeklyWeekOptions === 'function' ? Q.fillRealestateWeeklyWeekOptions(weekSelect, dateStr) : 0;
    button.disabled = !count;
    if (!count || weekSelect.value === before) return undefined;
    if (typeof Q.fetchRealestateWeeklyClient === 'function') await Q.fetchRealestateWeeklyClient(button, status, weekSelect);
    return undefined;
  };
  for (const key of Object.keys(original)) if (/^qna/.test(key)) wrapped[key] = original[key];
  wrapped.qnaRealestateWeeklyWrapped = true;
  window.QNA.syncInfographicDataByDate = wrapped;
  window.syncInfographicDataByDate = wrapped;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installRealestateWeeklyDateSync = installRealestateWeeklyDateSync;
  installRealestateWeeklyDateSync();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installRealestateWeeklyDateSync;
