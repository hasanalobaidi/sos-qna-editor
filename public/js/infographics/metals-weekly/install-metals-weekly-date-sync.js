// «أسعار المعادن في الأسبوع» (infographic-metals-weekly): changing the editor's date rebuilds the week picker from the
// new date (the latest finished week on or before it first) and, when that is another week, fetches its Thursday
// bulletin — like the daily metals card follows the date. Wraps syncInfographicDataByDate once; every other template
// goes to the function it wraps unchanged (exact id, Rule C6); every «qna*» marker is kept. One function per file.

function installMetalsWeeklyDateSync() {
  if (typeof window === 'undefined') return false;
  window.QNA = window.QNA || {};
  const original = window.QNA.syncInfographicDataByDate || window.syncInfographicDataByDate;
  if (typeof original !== 'function') {
    console.warn('[QNA] syncInfographicDataByDate missing; «أسعار المعادن في الأسبوع» date sync not installed');
    return false;
  }
  if (original.qnaMetalsWeeklyWrapped) return true;
  const wrapped = async function (targetDateStr) {
    if (((window.state && window.state.template) || '') !== 'infographic-metals-weekly') return original(targetDateStr);
    const Q = window.QNA;
    const weekSelect = document.getElementById('qna-metals-weekly-week');
    const button = document.getElementById('qna-metals-weekly-fetch-btn');
    const status = document.getElementById('qna-metals-weekly-status-box');
    if (!weekSelect || !button || !status || button.dataset.busy === '1') return undefined;
    const dateStr = targetDateStr || (typeof Q.getSelectedInfographicIsoDate === 'function' ? Q.getSelectedInfographicIsoDate() : '');
    const before = weekSelect.value;
    const count = typeof Q.fillQseWeeklyWeekOptions === 'function' ? Q.fillQseWeeklyWeekOptions(weekSelect, dateStr) : 0;
    button.disabled = !count;
    if (!count || weekSelect.value === before) return undefined; // same week → nothing to fetch, typed values stay
    // v3.13.62: the redesign's client (Sunday → Thursday + QNA weekly article check)
    if (typeof Q.fetchMetalsWeeklyRangeClient === 'function') await Q.fetchMetalsWeeklyRangeClient(button, status, weekSelect, document.getElementById('qna-metals-weekly-article-check'));
    return undefined;
  };
  for (const key of Object.keys(original)) if (/^qna/.test(key)) wrapped[key] = original[key];
  wrapped.qnaMetalsWeeklyWrapped = true;
  window.QNA.syncInfographicDataByDate = wrapped;
  window.syncInfographicDataByDate = wrapped;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installMetalsWeeklyDateSync = installMetalsWeeklyDateSync;
  installMetalsWeeklyDateSync();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installMetalsWeeklyDateSync;
