// v3.13.12 — Asks the Admin to confirm, then POSTs the new approval for one archived infographic and reloads the list.
// Shows a clear Arabic message on every failure. One function per file (Rule A1).

async function switchInfographicArchiveApproval(filename, approval, button) {
  const QNA = window.QNA || {};
  if (!filename || (approval !== 'approved' && approval !== 'training')) { console.warn('[QNA] approval switch: bad input'); return; }
  const question = approval === 'approved'
    ? 'اعتماد هذا الإنفوجرافيك؟\nستتحول الشارة إلى «معتمد» ويُرسل تنبيه «إنفوجرافيك جديد» للمحررين إذا سمحت إعدادات لوحة المسؤول.'
    : 'تحويل هذا الإنفوجرافيك إلى «غير معتمد / للتدريب»؟\nلن يُرسل أي تنبيه.';
  if (!window.confirm(question)) return;
  if (button) button.disabled = true;
  const toast = (msg, isError) => {
    const fn = isError ? QNA.infographicsArchiveMutationError : QNA.infographicsArchiveMutationSuccess;
    if (typeof fn === 'function') fn(msg, filename); else window.alert(msg);
  };
  try {
    const response = await fetch('/api/admin/infographics/archive-approval', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ filename, approval })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.ok) {
      const reason = response.status === 403 ? 'هذا الخيار للمسؤول فقط' : (data.error || ('HTTP ' + response.status));
      throw new Error(reason);
    }
    toast(approval === 'approved'
      ? (typeof QNA.describeApprovalNotifyResult === 'function' ? QNA.describeApprovalNotifyResult(data) // v3.13.15
        : (data.notified ? '✓ تم الاعتماد وأُرسل التنبيه' : '✓ تم الاعتماد — لم يُرسل تنبيه'))
      : '✓ تم التحويل إلى «غير معتمد / للتدريب»', false);
    if (typeof QNA.loadInfographicsArchiveView === 'function') await QNA.loadInfographicsArchiveView(true);
  } catch (error) {
    toast('تعذر تغيير حالة الاعتماد: ' + (error.message || ''), true);
    if (button) button.disabled = false;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.switchInfographicArchiveApproval = switchInfographicArchiveApproval;
}
if (typeof module !== 'undefined' && module.exports) module.exports = switchInfographicArchiveApproval;
