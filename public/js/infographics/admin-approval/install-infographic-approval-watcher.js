// v3.11.92 — Wiring: the editor learns the admin's answer — at once through the socket ('infographic:approval-changed'
// for one of its ids), otherwise every 15 s and when the page opens (a closed editor gets it on the next visit).
function installInfographicApprovalWatcher() {
  const QNA = window.QNA = window.QNA || {};
  if (QNA.infographicApprovalWatcherInstalled) return true;
  QNA.infographicApprovalWatcherInstalled = true;
  const check = () => { if (typeof QNA.checkInfographicApprovalRequests === 'function') QNA.checkInfographicApprovalRequests(); };
  const chip = () => { if (typeof QNA.renderInfographicApprovalWaitingChip === 'function') QNA.renderInfographicApprovalWaitingChip(); };
  document.addEventListener('qna:infographic-approvals-changed', chip);
  // v3.13.40 — bandwidth saver: every 60 s instead of 15 s (the socket answer still arrives at once).
  setInterval(() => { if (!(window.QNA.shouldSkipBackgroundCheck && window.QNA.shouldSkipBackgroundCheck('approval-requests', 60 * 1000))) check(); }, 15000);
  setTimeout(() => { chip(); check(); }, 1500);
  let tries = 0;
  const attach = setInterval(() => {
    tries += 1;
    const socket = QNA.chatSocket;
    if (socket && typeof socket.on === 'function') {
      clearInterval(attach);
      socket.on('infographic:approval-changed', (event) => {
        const mine = typeof QNA.readPendingInfographicApprovals === 'function'
          && QNA.readPendingInfographicApprovals().some((item) => event && item.id === event.id);
        if (mine) check();
        if (typeof QNA.refreshInfographicApprovalAdminPanel === 'function') QNA.refreshInfographicApprovalAdminPanel();
      });
    } else if (tries >= 60) {
      clearInterval(attach);
    }
  }, 500);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicApprovalWatcher = installInfographicApprovalWatcher;
  if (typeof document !== 'undefined') installInfographicApprovalWatcher();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installInfographicApprovalWatcher;
