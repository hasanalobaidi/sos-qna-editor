// v3.13.79 feature, own file since v3.13.89 — Video Editor status line after loading: a clear warning when BOTH weather
// clip sources are off, otherwise the usual status text. Moved out of initVideoEditor (wiring only).
window.QNA = window.QNA || {};
window.QNA.describeVideoWorkflowStatus = function describeVideoWorkflowStatus(autoEnabled, aeActive, qnaActive) {
  if (!aeActive && !qnaActive) return '🚫⚠️ تنبيه: كلٌّ من محرر فيديو QNA وجسر After Effects متوقفان — لن يتم إنتاج أي مقاطع طقس في الموعد المجدول القادم!';
  return (autoEnabled ? 'الفحص الآلي يعمل' : 'الفحص الآلي غير مفعّل على هذا الخادم') + ' — ' + (qnaActive ? 'محرر فيديو QNA مفعّل (الافتراضي)' : 'محرر فيديو QNA متوقف') + ' — ' + (aeActive ? 'جسر After Effects مفعّل (خيار ثانوي)' : 'جسر After Effects متوقف (الافتراضي)');
};
