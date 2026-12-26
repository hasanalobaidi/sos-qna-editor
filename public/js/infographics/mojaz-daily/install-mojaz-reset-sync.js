// Re-renders the «موجز الأخبار» panel cleanly when the global bottom «إعادة ضبط» button is clicked.
// Pure wrapper (Rule A1: Add, don't edit). One function per file.

function installMojazResetSync() {
  if (typeof window === 'undefined') return;
  var orig = window.resetInfographicFields;
  if (typeof orig !== 'function' || orig.__mojazResetWrapped) return;
  var wrapped = function () {
    var res = orig.apply(this, arguments);
    if (window.state && window.state.template === 'infographic-mojaz-daily' && window.QNA && typeof window.QNA.renderMojazDailyPanel === 'function') {
      window.infographicValues.itemsJson = JSON.stringify(Array.from({ length: 8 }, function () {
        return { city: '', text: '', fullRow: false };
      }));
      window.QNA.renderMojazDailyPanel(document.getElementById('weeklyBriefingInputsSection'), null);
    }
    return res;
  };
  wrapped.__mojazResetWrapped = true;
  window.resetInfographicFields = wrapped;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installMojazResetSync = installMojazResetSync;
  installMojazResetSync();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installMojazResetSync;
