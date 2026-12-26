// v3.11.92 — End of a held «عام» export. ok = the export finished ('qna:export-complete'): the request is sent to
// the admin and the editor sees «تم إرسال الطلب … يرجى انتظار الموافقة»; ok = false (the export failed or stalled):
// the request is cancelled. The editor can start a new infographic right away either way.
async function finishInfographicAdminHold(ok) {
  const QNA = window.QNA || {};
  const hold = QNA.infographicAdminHold;
  if (!hold || !hold.active) return null;
  hold.active = false;
  QNA.infographicAdminHold = null;
  QNA.infographicExportApproval = '';
  const status = document.getElementById('status');
  const say = (text, kind) => { if (status) { status.textContent = text; status.className = `status is-${kind}`; } };
  // v3.12.00 — the signed-in e-mail proves the owner (a shared IP never does).
  const me = typeof QNA.readSignedInApprovalEditor === 'function' ? QNA.readSignedInApprovalEditor() : null;
  const emailQuery = `?email=${encodeURIComponent((me && me.email) || '')}`;
  if (!ok) {
    fetch(`/api/infographics/admin-approval/${hold.id}/cancel${emailQuery}`, { method: 'POST' }).catch(() => {});
    return { id: hold.id, sent: false };
  }
  // v3.11.99 — the blurred copy for the archive's «⏳ قيد المعالجة» first (never blocks the request).
  if (typeof QNA.uploadInfographicApprovalPreview === 'function') await QNA.uploadInfographicApprovalPreview(hold.id);
  let result = null;
  try {
    const res = await fetch(`/api/infographics/admin-approval/${hold.id}/submit${emailQuery}`, { method: 'POST' });
    result = await res.json().catch(() => null);
    if (!res.ok) result = { ok: false, error: (result && result.error) || `HTTP ${res.status}` };
  } catch (error) {
    result = { ok: false, error: error.message };
  }
  if (!result || !result.ok) {
    say('⚠️ تعذر إرسال طلب الاعتماد إلى المسؤول — لم يُحفظ شيء', 'error');
    if (typeof QNA.showInfographicApprovalNotice === 'function') {
      QNA.showInfographicApprovalNotice('error', '⚠️ تعذر إرسال طلب الاعتماد', [`لم يُحفظ شيء ولم يُنزَّل شيء (${(result && result.error) || ''}). أعد المحاولة.`]);
    }
    return { id: hold.id, sent: false };
  }
  if (typeof QNA.readPendingInfographicApprovals === 'function' && typeof QNA.savePendingInfographicApprovals === 'function') {
    QNA.savePendingInfographicApprovals([...QNA.readPendingInfographicApprovals().filter((item) => item.id !== hold.id),
      { id: hold.id, headline: hold.headline || '', at: new Date().toISOString() }]);
  }
  // v3.11.98 — the chip counts the signed-in user's requests from the server's answer: ask now.
  if (typeof QNA.checkInfographicApprovalRequests === 'function') QNA.checkInfographicApprovalRequests();
  say('📨 أُرسل الطلب إلى المسؤول — بانتظار الموافقة', 'success');
  if (typeof QNA.showInfographicApprovalNotice === 'function') {
    QNA.showInfographicApprovalNotice('sent', '📨 تم إرسال طلب الحفظ / التصدير إلى المسؤول، يرجى انتظار الموافقة', [
      'يمكنك متابعة العمل أو بدء إنفوجرافيك جديد الآن — تجد الطلب في أرشيف الإنفوجرافيك «⏳ قيد المعالجة»، وعند الموافقة تُنزَّل الملفات تلقائياً وتُحفظ في الأرشيف.'
    ]);
  }
  return { id: hold.id, sent: true };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.finishInfographicAdminHold = finishInfographicAdminHold;
}
if (typeof module !== 'undefined' && module.exports) module.exports = finishInfographicAdminHold;
