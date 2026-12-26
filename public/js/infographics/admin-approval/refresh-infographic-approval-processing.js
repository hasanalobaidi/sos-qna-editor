// v3.11.99 — Reads the «⏳ قيد المعالجة» cards (the page's signed-in e-mail helps the server tell the owner) and draws
// the section. One read at a time. Returns the server answer or null.
async function refreshInfographicApprovalProcessing() {
  const QNA = window.QNA = window.QNA || {};
  if (QNA.infographicApprovalProcessingBusy) return null;
  QNA.infographicApprovalProcessingBusy = true;
  try {
    let email = '';
    try { email = (JSON.parse(localStorage.getItem('qnaEditorProfile') || '{}').email) || ''; } catch (_) {}
    const res = await fetch(`/api/infographics/admin-approval/processing?email=${encodeURIComponent(email)}&t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return null;
    const data = await res.json();
    QNA.infographicApprovalProcessing = data;
    if (typeof QNA.renderInfographicApprovalProcessingSection === 'function') QNA.renderInfographicApprovalProcessingSection(data);
    return data;
  } catch (error) {
    console.warn('[QNA] approval processing list failed:', error);
    return null;
  } finally {
    QNA.infographicApprovalProcessingBusy = false;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.refreshInfographicApprovalProcessing = refreshInfographicApprovalProcessing;
}
if (typeof module !== 'undefined' && module.exports) module.exports = refreshInfographicApprovalProcessing;
