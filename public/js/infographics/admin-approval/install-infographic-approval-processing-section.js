// v3.11.99 — Wiring for the infographics archive page: «⏳ قيد المعالجة» drawn on open, every 20 s, on the archive's tab
// switches (hidden on the trash tab) and right after any approval change pushed by the server.
function installInfographicApprovalProcessingSection() {
  const QNA = window.QNA = window.QNA || {};
  if (QNA.infographicApprovalProcessingInstalled) return true;
  QNA.infographicApprovalProcessingInstalled = true;
  const refresh = () => { if (typeof QNA.refreshInfographicApprovalProcessing === 'function') QNA.refreshInfographicApprovalProcessing(); };
  const redraw = () => setTimeout(() => {
    if (typeof QNA.renderInfographicApprovalProcessingSection === 'function' && QNA.infographicApprovalProcessing) {
      QNA.renderInfographicApprovalProcessingSection(QNA.infographicApprovalProcessing);
    }
  }, 0);
  ['tabActive', 'tabTrash'].forEach((id) => { const tab = document.getElementById(id); if (tab) tab.addEventListener('click', redraw); });
  setTimeout(refresh, 300);
  // v3.13.40 — bandwidth saver: every 60 s instead of 20 s (socket 'infographic:approval-changed' unchanged).
  setInterval(() => { if (!(window.QNA.shouldSkipBackgroundCheck && window.QNA.shouldSkipBackgroundCheck('approval-processing', 60 * 1000))) refresh(); }, 20000);
  let tries = 0;
  const attach = setInterval(() => {
    tries += 1;
    const socket = QNA.chatSocket;
    if (socket && typeof socket.on === 'function') {
      clearInterval(attach);
      socket.on('infographic:approval-changed', refresh);
    } else if (tries >= 60) {
      clearInterval(attach);
    }
  }, 500);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicApprovalProcessingSection = installInfographicApprovalProcessingSection;
  if (typeof document !== 'undefined') installInfographicApprovalProcessingSection();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installInfographicApprovalProcessingSection;
