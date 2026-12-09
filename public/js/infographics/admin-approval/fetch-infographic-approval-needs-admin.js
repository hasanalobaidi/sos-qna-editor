// v3.11.95 — Asks once per page whether this user's «عام» «اعتماد» goes to the admin first (true for every
// editor, false for the admin). Kept in QNA.infographicApprovalNeedsAdmin for the approval window's label;
// unknown (request failed) stays null. The real decision is still the server's, at export time.
async function fetchInfographicApprovalNeedsAdmin() {
  const QNA = window.QNA = window.QNA || {};
  try {
    const res = await fetch(`/api/infographics/admin-approval/needs-admin?t=${Date.now()}`, { cache: 'no-store' });
    const data = res.ok ? await res.json() : null;
    QNA.infographicApprovalNeedsAdmin = data && typeof data.needsAdmin === 'boolean' ? data.needsAdmin : null;
  } catch (error) {
    console.warn('[QNA] approval needs-admin check failed:', error);
    QNA.infographicApprovalNeedsAdmin = null;
  }
  return QNA.infographicApprovalNeedsAdmin;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.fetchInfographicApprovalNeedsAdmin = fetchInfographicApprovalNeedsAdmin;
}
if (typeof module !== 'undefined' && module.exports) module.exports = fetchInfographicApprovalNeedsAdmin;
