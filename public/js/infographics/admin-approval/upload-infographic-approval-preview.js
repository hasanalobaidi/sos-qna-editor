// v3.11.99 — Right after a held export: reads the request's own first picture (owner route), makes the blurred copy and
// uploads it for the archive's «⏳ قيد المعالجة». Never blocks the request — returns false on any failure (the card then
// shows a 🔒 placeholder).
async function uploadInfographicApprovalPreview(id) {
  const QNA = window.QNA || {};
  if (!id || typeof QNA.makeInfographicApprovalPreview !== 'function') return false;
  try {
    const me = typeof QNA.readSignedInApprovalEditor === 'function' ? QNA.readSignedInApprovalEditor() : null;
    const emailQuery = `?email=${encodeURIComponent((me && me.email) || '')}`;
    const res = await fetch(`/api/infographics/admin-approval/${encodeURIComponent(id)}/picture/0${emailQuery}`, { cache: 'no-store' });
    if (!res.ok) return false;
    const preview = await QNA.makeInfographicApprovalPreview(await res.blob());
    if (!preview) return false;
    const body = new FormData();
    body.append('image', preview, 'preview.jpg');
    const saved = await fetch(`/api/infographics/admin-approval/${encodeURIComponent(id)}/preview${emailQuery}`, { method: 'POST', body });
    return saved.ok;
  } catch (error) {
    console.warn('[QNA] approval preview upload failed:', error);
    return false;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.uploadInfographicApprovalPreview = uploadInfographicApprovalPreview;
}
if (typeof module !== 'undefined' && module.exports) module.exports = uploadInfographicApprovalPreview;
