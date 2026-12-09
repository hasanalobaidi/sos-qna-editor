// v3.13.79 feature, own file since v3.13.89 — Video Editor: message after «حفظ», warning when BOTH weather clip sources
// are off. Moved out of initVideoEditor (wiring only).
window.QNA = window.QNA || {};
window.QNA.describeVideoTemplateSaveResult = function describeVideoTemplateSaveResult(aeOn, qnaOn) {
  if (!aeOn && !qnaOn) return '🚫⚠️ تم حفظ الإعدادات — تنبيه: كلٌّ من جسر After Effects ومحرر فيديو قنا متوقفان ولن يتم إنتاج مقاطع الطقس القادمة (تم إرسال تنبيه إلى @QNAeSYSbot)';
  return 'تم حفظ القالب وإعداداته ومزامنتها';
};
