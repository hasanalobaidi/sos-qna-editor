window.QNA = window.QNA || {};
window.QNA.scheduleTextTemplateAdvice = function scheduleTextTemplateAdvice() {
  const advice = window.QNA.postTextAdvice;
  if (!advice) return;
  clearTimeout(advice.checkTimer);
  advice.checkTimer = setTimeout(window.QNA.checkTextTemplateAdvice, 250);
};
