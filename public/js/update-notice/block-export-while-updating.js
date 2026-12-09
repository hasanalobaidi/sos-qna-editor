// v3.10.32 — While the server is restarting for an update, export buttons do nothing but point at the
// banner (an export started now would fail half-way). Installed once; checks window.QNA.serverUpdateState.
// One function per file (QNA rule).

function blockExportWhileUpdating() {
  if (window.QNA.exportBlockForUpdateInstalled) return true;
  window.QNA.exportBlockForUpdateInstalled = true;
  document.addEventListener('click', function (event) {
    if (window.QNA.serverUpdateState !== 'restarting') return;
    var target = event.target && event.target.closest ? event.target.closest('[id^="btnExport"], .btn-export, [data-export-action]') : null;
    if (!target) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    var banner = document.getElementById('qnaServerUpdateBanner');
    if (banner && banner.animate) banner.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(4px)' }, { transform: 'translateY(0)' }], { duration: 300 });
  }, true);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.blockExportWhileUpdating = blockExportWhileUpdating;
}
if (typeof module !== 'undefined' && module.exports) module.exports = blockExportWhileUpdating;
