// v3.13.15 — The Admin's message after switching an archived infographic to «معتمد»: says plainly whether the editors'
// «إنفوجرافيك جديد» notice really went out, and if not, why (the server's real broadcast reason). One function per file.

function describeApprovalNotifyResult(data) {
  const d = data || {};
  if (d.notified) return '✓ تم الاعتماد — وأُرسل تنبيه «إنفوجرافيك جديد» للمحررين';
  const reasons = {
    disabled_by_admin: 'تنبيهات الإنفوجرافيك متوقفة من لوحة المسؤول',
    admin_edit_suppressed: 'الإنفوجرافيك محفوظ باسم حساب مسؤول، وتنبيهات تعديلات المسؤول متوقفة من لوحة المسؤول',
    grouped_with_previous_copy: 'أُرسل تنبيه قبل قليل لنسخة أخرى من نفس الإنفوجرافيك',
    auto_already_sent_for_this_day: 'أُرسل تنبيه هذا القالب الآلي اليوم من قبل',
    not_infographic_archive_export: 'هذا الملف ليس من أرشيف الإنفوجرافيك'
  };
  const why = reasons[d.notifyReason] || 'تعذر التأكد من إرسال التنبيه';
  return '✓ تم الاعتماد — لم يُرسل تنبيه للمحررين: ' + why;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.describeApprovalNotifyResult = describeApprovalNotifyResult;
}
if (typeof module !== 'undefined' && module.exports) module.exports = describeApprovalNotifyResult;
