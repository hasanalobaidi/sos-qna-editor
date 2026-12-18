// Re-renders the «افتتاحيات الصحف» panel cleanly when the global bottom «إعادة ضبط» button is clicked.
// Pure wrapper (Rule A1: Add, don't edit). One function per file.

function installEditorialsResetSync() {
  if (typeof window === 'undefined') return;
  var orig = window.resetInfographicFields;
  if (typeof orig !== 'function' || orig.__editorialsResetWrapped) return;
  var wrapped = function () {
    var res = orig.apply(this, arguments);
    if (window.state && window.state.template === 'infographic-editorials-daily' && window.QNA && typeof window.QNA.renderEditorialsDailyPanel === 'function') {
      var papers = ['sharq', 'watan', 'arab', 'raya', 'peninsula'];
      window.infographicValues.itemsJson = JSON.stringify(papers.map(function (pid) {
        return { paperId: pid, customLogoUrl: '', prefix: 'قالت الصحيفة', text: '', customX: null, customY: null };
      }));
      window.QNA.renderEditorialsDailyPanel(document.getElementById('weeklyBriefingInputsSection'), null);
    }
    return res;
  };
  wrapped.__editorialsResetWrapped = true;
  window.resetInfographicFields = wrapped;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installEditorialsResetSync = installEditorialsResetSync;
  installEditorialsResetSync();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installEditorialsResetSync;
