// v3.13.79 feature, own file since v3.13.89 — Video Editor: the two workflow pills (After Effects bridge / QNA Video
// Editor) show which weather-clip source is active, and warn when both are off. Moved out of initVideoEditor (wiring only).
window.QNA = window.QNA || {};
window.QNA.syncVideoWorkflowPills = function syncVideoWorkflowPills(aeActive, qnaActive) {
  const aePill = document.querySelector('.studio-pill-ae');
  const qnaPill = document.querySelector('.studio-pill-qna');
  if (qnaPill) qnaPill.textContent = qnaActive ? '✅ الافتراضي النشط: محرر فيديو QNA (QNA Video Editor) مفعّل تلقائياً لجميع اللغات' : (!aeActive ? '🚫⚠️ تنبيه: محرر فيديو QNA متوقف حالياً (وكلا المصدرين متوقفان!)' : '⏸️ محرر فيديو QNA (QNA Video Editor): متوقف حالياً');
  if (aePill) aePill.textContent = aeActive ? '🟢 جسر After Effects (Mac — خيار ثانوي): مفعّل تلقائياً الآن' : (!qnaActive ? '🚫⚠️ جسر After Effects (Mac): متوقف حالياً — لن يتم إنتاج مقاطع الطقس!' : '⏸️ جسر After Effects (Mac): خيار ثانوي متوقف افتراضياً');
};
