// «بورصة قطر في أسبوع» (infographic-qse-weekly): changing the editor's date behaves like the daily «اغلاق البورصة» —
// the week picker is rebuilt from the new date (the latest finished week on or before it first) and that week is
// fetched from the Qatar Stock Exchange weekly report. Wraps syncInfographicDataByDate once; every other template goes
// to the function it wraps unchanged (add-don't-edit rule; exact id, Rule C6).
// Load order: after sync-infographic-data-by-date.js and the other install-*-date-sync.js wrappers.
// One function per file (Rule A1).

function installQseWeeklyDateSync() {
  if (typeof window === 'undefined') return false;
  window.QNA = window.QNA || {};
  const original = window.QNA.syncInfographicDataByDate || window.syncInfographicDataByDate;
  if (typeof original !== 'function') {
    console.warn('[QNA] syncInfographicDataByDate missing; «بورصة قطر في أسبوع» date sync not installed');
    return false;
  }
  if (original.qnaQseWeeklyWrapped) return true;
  const wrapped = async function (targetDateStr) {
    const template = (window.state && window.state.template) || '';
    if (template !== 'infographic-qse-weekly') return original(targetDateStr);
    const Q = window.QNA;
    const weekSelect = document.getElementById('qna-qse-weekly-week');
    const button = document.getElementById('qna-qse-weekly-fetch-btn');
    const status = document.getElementById('qna-qse-weekly-status-box');
    if (!weekSelect || !button || !status) return undefined; // the card is not mounted yet; it reads the date itself
    if (button.dataset.busy === '1') return undefined;
    const dateStr = targetDateStr || (typeof Q.getSelectedInfographicIsoDate === 'function' ? Q.getSelectedInfographicIsoDate() : '');
    const before = weekSelect.value;
    const count = typeof Q.fillQseWeeklyWeekOptions === 'function' ? Q.fillQseWeeklyWeekOptions(weekSelect, dateStr) : 0;
    button.disabled = !count;
    if (!count || weekSelect.value === before) return undefined; // same week → nothing to fetch, typed values stay
    if (typeof Q.fetchQseWeeklyClient === 'function') await Q.fetchQseWeeklyClient(button, status, weekSelect);
    return undefined;
  };
  for (const key of Object.keys(original)) if (/^qna/.test(key)) wrapped[key] = original[key]; // every marker (qnaXWrapped, qnaTemplateOpenData…)
  wrapped.qnaQseWeeklyWrapped = true;
  window.QNA.syncInfographicDataByDate = wrapped;
  window.syncInfographicDataByDate = wrapped;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installQseWeeklyDateSync = installQseWeeklyDateSync;
  installQseWeeklyDateSync();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installQseWeeklyDateSync;
