window.QNA = window.QNA || {};
window.QNA.showTextTemplateAdvice = function showTextTemplateAdvice(phrase) {
  window.QNA.closeTextTemplateAdvice();
  const toast = document.createElement('aside');
  toast.id = 'postTextAdviceToast'; toast.dir = 'rtl'; toast.setAttribute('role', 'status');
  const message = document.createElement('p');
  message.textContent = 'ورد في النص «' + phrase + '». يُنصح باستخدام قالب «الأمير ومعاليه والعائلة الحاكمة».';
  const close = document.createElement('button'); close.type = 'button'; close.textContent = '×';
  close.setAttribute('aria-label', 'إغلاق التنبيه'); close.addEventListener('click', window.QNA.closeTextTemplateAdvice);
  toast.append(message, close); document.body.append(toast);
  window.QNA.postTextAdvice.toastTimer = setTimeout(window.QNA.closeTextTemplateAdvice, 15000);
};
