function switchVideoArchiveApproval(options) {
  const opts = options && typeof options === 'object' ? options : {};
  const item = opts.item;
  if (!item || !item.id) {
    console.warn('[QNA video] switchVideoArchiveApproval: item missing');
    return null;
  }
  const currentlyApproved = item.approval === 'approved';
  const nextApproval = currentlyApproved ? 'training' : 'approved';
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'video-action-btn video-approval-switch-btn ' + (currentlyApproved ? 'is-to-training' : 'is-to-approved');
  btn.dataset.approvalSwitchId = item.id;
  btn.dataset.approvalSwitchTo = nextApproval;
  btn.title = 'للمسؤول (Admin) فقط — تغيير حالة اعتماد الفيديو';
  btn.textContent = currentlyApproved
    ? '⚠️ تحويل إلى غير معتمد'
    : '✅ اعتماد (تحويل إلى معتمد)';

  btn.onclick = async () => {
    const question = nextApproval === 'approved'
      ? 'اعتماد هذا الفيديو؟\nستتحول الشارة من الصفراء «غير معتمد» إلى الخضراء «✅ معتمد» ويُرسل تنبيه جاهزية الفيديو حسب إعدادات التنبيهات.'
      : 'تحويل هذا الفيديو إلى «غير معتمد / للتدريب» (شارة صفراء)؟\nلن يُرسل أي تنبيه.';
    if (typeof window !== 'undefined' && typeof window.confirm === 'function' && !window.confirm(question)) {
      return;
    }
    btn.disabled = true;
    try {
      const response = await fetch('/api/admin/video/archive-approval', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: item.id, filename: item.filename || '', approval: nextApproval })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.ok) {
        const msg = response.status === 403 ? 'هذا الخيار للمسؤول (Admin) فقط' : (data.error || ('HTTP ' + response.status));
        throw new Error(msg);
      }
      if (typeof opts.onSwitched === 'function') {
        await opts.onSwitched(data);
      }
      if (opts.statusEl) {
        opts.statusEl.textContent = nextApproval === 'approved'
          ? (data.notified
            ? '✓ تم اعتماد الفيديو (شارة خضراء) وأُرسل التنبيه'
            : '✓ تم اعتماد الفيديو (شارة خضراء)')
          : '✓ تم تحويل الفيديو إلى «غير معتمد / للتدريب» (شارة صفراء)';
      }
    } catch (err) {
      if (opts.statusEl) {
        opts.statusEl.textContent = 'تعذر تغيير حالة الاعتماد: ' + (err.message || '');
      }
      btn.disabled = false;
    }
  };
  return btn;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.switchVideoArchiveApproval = switchVideoArchiveApproval;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = switchVideoArchiveApproval;
}
