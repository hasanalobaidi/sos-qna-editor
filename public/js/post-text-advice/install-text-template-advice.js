window.QNA = window.QNA || {};
window.QNA.installTextTemplateAdvice = function installTextTemplateAdvice() {
  if (window.QNA.postTextAdvice) return;
  if (!document.getElementById('headlineInput') || !document.getElementById('t2Input')) {
    console.warn('[QNA] Text advice inputs missing'); return;
  }
  window.QNA.postTextAdvice = { lastMatch: '', checkTimer: null, toastTimer: null };
  window.QNA.scheduleTextTemplateAdvice();
};
window.QNA.installTextTemplateAdvice();
