// v3.11.92 — Wiring: the admin's «طلبات الاعتماد» button, refreshed on open, every 20 s and on socket changes
// (install-infographic-approval-watcher.js). Pages of other editors get a 403 once and stop asking.
function installInfographicApprovalAdminPanel() {
  const QNA = window.QNA = window.QNA || {};
  if (QNA.infographicApprovalAdminPanelInstalled) return true;
  QNA.infographicApprovalAdminPanelInstalled = true;
  const refresh = () => { if (typeof QNA.refreshInfographicApprovalAdminPanel === 'function') QNA.refreshInfographicApprovalAdminPanel(); };
  setTimeout(refresh, 2000);
  const timer = setInterval(() => { if (QNA.infographicApprovalNotAdmin) clearInterval(timer); else if (!(window.QNA.shouldSkipBackgroundCheck && window.QNA.shouldSkipBackgroundCheck('approval-admin', 60 * 1000))) refresh(); } /* v3.13.40 bandwidth saver: 60 s */, 20000);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicApprovalAdminPanel = installInfographicApprovalAdminPanel;
  if (typeof document !== 'undefined') installInfographicApprovalAdminPanel();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installInfographicApprovalAdminPanel;
