// v3.10.34 — Puts the approval window in front of every infographic save/export button (posts untouched).
// The click is held, the window asks, the answer is sent to the server (it decides the notification for
// every copy of this export — Arabic / English / Story, any export method), stored for the archive
// metadata, and the same button is clicked again. Cancel = nothing happens.
// Loaded after the fuel "incomplete" block so an incomplete fuel export is stopped before the window.
// One function per file (QNA rule).

function installInfographicExportApprovalGate() {
  if (window.QNA.infographicApprovalGateInstalled) return true;
  window.QNA.infographicApprovalGateInstalled = true;
  document.addEventListener('click', function (event) {
    var target = event.target && event.target.closest ? event.target.closest('[id^="btnExport"]') : null;
    if (!target) return;
    if (target.dataset.qnaApprovalPass === '1') { delete target.dataset.qnaApprovalPass; return; }
    var template = document.body.getAttribute('data-template') || '';
    var isInfo = typeof window.QNA.isInfographicTemplate === 'function' ? window.QNA.isInfographicTemplate(template) : /^infographic-/.test(template);
    if (!isInfo) return;
    if (typeof window.QNA.askInfographicExportApproval !== 'function') return;
    event.preventDefault();
    event.stopImmediatePropagation();
    window.QNA.askInfographicExportApproval().then(function (approval) {
      if (!approval) return;
      // v3.11.92 — «عام» by an editor who is not the admin: «اعتماد» sends the export to the admin first
      // (admin-approval/hold-general-infographic-for-admin.js; true = it took the click).
      var held = approval === 'approved' && typeof window.QNA.holdGeneralInfographicForAdmin === 'function'
        ? window.QNA.holdGeneralInfographicForAdmin(target) : Promise.resolve(false);
      return held.then(function (tookOver) {
        if (tookOver) return;
        window.QNA.infographicExportApproval = approval;
        return fetch('/api/infographics/export-approval', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ approval: approval })
        }).catch(function () {}).then(function () {
          target.dataset.qnaApprovalPass = '1';
          target.click();
        });
      });
    });
  }, true);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicExportApprovalGate = installInfographicExportApprovalGate;
  if (typeof document !== 'undefined') installInfographicExportApprovalGate();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installInfographicExportApprovalGate;
