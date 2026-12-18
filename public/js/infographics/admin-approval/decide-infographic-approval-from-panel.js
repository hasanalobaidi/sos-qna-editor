// v3.11.92 — ✅ / ❌ from the admin's «طلبات الاعتماد» panel (same result as the info-bot buttons).
// decision 'approve' | 'reject'; reject asks for an optional reason. Returns the server answer.
async function decideInfographicApprovalFromPanel(id, decision) {
  let reason = '';
  if (decision === 'reject') {
    const typed = window.prompt('سبب عدم الموافقة (يصل إلى المحرر) — اتركه فارغاً للرفض بدون سبب:', '');
    if (typed === null) return { ok: false, error: 'cancelled' };
    reason = typed;
  }
  try {
    const res = await fetch(`/api/admin/infographics/admin-approval/${encodeURIComponent(id)}/decide`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ decision, reason })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) window.alert(`تعذر التنفيذ: ${data.error || res.status}`);
    return data;
  } catch (error) {
    window.alert(`تعذر التنفيذ: ${error.message}`);
    return { ok: false, error: error.message };
  } finally {
    if (typeof window.QNA.refreshInfographicApprovalAdminPanel === 'function') window.QNA.refreshInfographicApprovalAdminPanel();
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.decideInfographicApprovalFromPanel = decideInfographicApprovalFromPanel;
}
if (typeof module !== 'undefined' && module.exports) module.exports = decideInfographicApprovalFromPanel;
