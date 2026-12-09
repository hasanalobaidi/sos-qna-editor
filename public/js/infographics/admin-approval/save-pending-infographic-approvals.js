// v3.11.92 — Stores this browser's waiting requests (at most 20, newest kept). See read-pending-infographic-approvals.js.
function savePendingInfographicApprovals(list) {
  const clean = (Array.isArray(list) ? list : []).slice(-20);
  try { window.localStorage.setItem('qnaInfographicApprovalRequests', JSON.stringify(clean)); } catch (_) {}
  document.dispatchEvent(new CustomEvent('qna:infographic-approvals-changed', { detail: { count: clean.length } }));
  return clean;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.savePendingInfographicApprovals = savePendingInfographicApprovals;
}
if (typeof module !== 'undefined' && module.exports) module.exports = savePendingInfographicApprovals;
