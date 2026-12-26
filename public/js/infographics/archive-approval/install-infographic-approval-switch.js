// v3.13.12 — Wires the Admin approval switch buttons (render-infographic-approval-switch.js) with one delegated click
// listener, and reloads the list when another Admin tab changes an approval. One function per file (Rule A1).

function installInfographicApprovalSwitch() {
  const QNA = window.QNA = window.QNA || {};
  if (QNA.infographicApprovalSwitchInstalled) return true;
  QNA.infographicApprovalSwitchInstalled = true;
  document.addEventListener('click', (event) => {
    const button = event.target && event.target.closest && event.target.closest('button[data-approval-switch-file]');
    if (!button) return;
    event.preventDefault();
    event.stopPropagation();
    if (typeof QNA.switchInfographicArchiveApproval !== 'function') { console.warn('[QNA] approval switch helper missing'); return; }
    QNA.switchInfographicArchiveApproval(button.dataset.approvalSwitchFile, button.dataset.approvalSwitchTo, button);
  }, true);
  let tries = 0;
  const attach = setInterval(() => {
    tries += 1;
    const socket = QNA.chatSocket;
    if (socket && typeof socket.on === 'function') {
      clearInterval(attach);
      socket.on('infographic:archive-approval-changed', () => {
        if (typeof QNA.loadInfographicsArchiveView === 'function') QNA.loadInfographicsArchiveView(true);
      });
    } else if (tries >= 60) {
      clearInterval(attach);
    }
  }, 500);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicApprovalSwitch = installInfographicApprovalSwitch;
  if (typeof document !== 'undefined') installInfographicApprovalSwitch();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installInfographicApprovalSwitch;
