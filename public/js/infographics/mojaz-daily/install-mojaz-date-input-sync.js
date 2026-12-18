// Keeps #mojazDateInput synced whenever the user explicitly picks a date in the main sidebar picker
// (loaded after apply-main-date-to-infographics.js).
// Pure wrapper (Rule A1: Add, don't edit). One function per file.

function installMojazDateInputSync() {
  if (typeof window === 'undefined') return;
  var origApply = window.applyMainDateToInfographics;
  if (typeof origApply === 'function' && !origApply.__mojazWrapped) {
    var wrappedApply = function () {
      var res = origApply.apply(this, arguments);
      if (window.state && window.state.template === 'infographic-mojaz-daily') {
        var dateIn = document.getElementById('mojazDateInput');
        if (dateIn && window.infographicValues && window.infographicValues.date) {
          if (typeof dateIn.__setMojazAcceptedValue === 'function') {
            dateIn.__setMojazAcceptedValue(window.infographicValues.date);
          } else {
            dateIn.value = window.infographicValues.date;
          }
        }
      }
      return res;
    };
    wrappedApply.__mojazWrapped = true;
    window.applyMainDateToInfographics = wrappedApply;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installMojazDateInputSync = installMojazDateInputSync;
  installMojazDateInputSync();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installMojazDateInputSync;
