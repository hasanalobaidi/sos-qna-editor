// Keeps #editorialsDateInput synced whenever the user explicitly picks a date in the main sidebar picker
// (loaded after apply-main-date-to-infographics.js).
// Pure wrapper (Rule A1: Add, don't edit). One function per file.

function installEditorialsDateInputSync() {
  if (typeof window === 'undefined') return;
  var origApply = window.applyMainDateToInfographics;
  if (typeof origApply === 'function' && !origApply.__editorialsWrapped) {
    var wrappedApply = function () {
      var res = origApply.apply(this, arguments);
      if (window.state && window.state.template === 'infographic-editorials-daily') {
        var dateIn = document.getElementById('editorialsDateInput');
        if (dateIn && window.infographicValues && window.infographicValues.date) {
          if (typeof dateIn.__setEditorialsAcceptedValue === 'function') {
            dateIn.__setEditorialsAcceptedValue(window.infographicValues.date);
          } else {
            dateIn.value = window.infographicValues.date;
          }
        }
      }
      return res;
    };
    wrappedApply.__editorialsWrapped = true;
    window.applyMainDateToInfographics = wrappedApply;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installEditorialsDateInputSync = installEditorialsDateInputSync;
  installEditorialsDateInputSync();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installEditorialsDateInputSync;
