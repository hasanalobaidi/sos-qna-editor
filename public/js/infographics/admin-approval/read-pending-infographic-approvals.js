// v3.11.92 — This browser's requests still waiting for the admin: [{ id, headline, at }] (localStorage; empty
// when storage is blocked — the result then still reaches the editor through the archive).
function readPendingInfographicApprovals() {
  try {
    const list = JSON.parse(window.localStorage.getItem('qnaInfographicApprovalRequests') || '[]');
    return Array.isArray(list) ? list.filter((item) => item && /^[a-z0-9]{6,40}$/.test(String(item.id || ''))) : [];
  } catch (_) {
    return [];
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.readPendingInfographicApprovals = readPendingInfographicApprovals;
}
if (typeof module !== 'undefined' && module.exports) module.exports = readPendingInfographicApprovals;
