// v3.11.92 — Admin only: reads the pending «عام» requests and shows the floating «🟠 طلبات الاعتماد (N)» button
// (hidden at 0); an open list is redrawn. A 403 (not the admin) stops it for this page.
async function refreshInfographicApprovalAdminPanel() {
  const QNA = window.QNA || {};
  if (QNA.infographicApprovalNotAdmin) return null;
  let requests = [];
  try {
    const res = await fetch(`/api/admin/infographics/admin-approval/pending?t=${Date.now()}`, { cache: 'no-store' });
    // v3.12.02 — 403 = not the admin (stop asking); 401 = not signed in YET (sign-in lock / silent re-sign-in) → ask again later
    if (res.status === 403) { QNA.infographicApprovalNotAdmin = true; return null; }
    if (!res.ok) return null;
    requests = (await res.json()).requests || [];
  } catch (_) {
    return null;
  }
  let button = document.getElementById('qnaInfoApprovalAdminButton');
  if (!requests.length) {
    if (button) button.remove();
  } else {
    if (!button) {
      button = document.createElement('button');
      button.type = 'button';
      button.id = 'qnaInfoApprovalAdminButton';
      button.dir = 'rtl';
      button.style.cssText = 'position:fixed;bottom:84px;left:16px;z-index:9991;background:#8A1538;color:#fff;border:0;border-radius:999px;padding:10px 18px;font-weight:800;font-size:15px;font-family:inherit;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.25)';
      button.onclick = () => QNA.openInfographicApprovalAdminList(QNA.infographicApprovalRequests || []);
      document.body.appendChild(button);
    }
    button.textContent = `🟠 طلبات الاعتماد (${requests.length})`;
  }
  QNA.infographicApprovalRequests = requests;
  if (document.getElementById('qnaInfoApprovalAdminList') && typeof QNA.openInfographicApprovalAdminList === 'function') {
    QNA.openInfographicApprovalAdminList(requests);
  }
  return requests;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.refreshInfographicApprovalAdminPanel = refreshInfographicApprovalAdminPanel;
}
if (typeof module !== 'undefined' && module.exports) module.exports = refreshInfographicApprovalAdminPanel;
