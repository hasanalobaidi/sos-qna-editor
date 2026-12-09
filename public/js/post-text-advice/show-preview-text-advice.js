window.QNA = window.QNA || {};
window.QNA.showPreviewTextAdvice = function showPreviewTextAdvice(phrase) {
  window.QNA.closeTextTemplateAdvice();
  const wrap = document.getElementById('previewWrap');
  const details = window.QNA.getTextReferenceDetails(phrase);
  if (!wrap || !details?.name || !details?.position || !window.QNA.postTextAdvice) {
    console.warn('[QNA] Text advice preview or reference details missing'); return;
  }
  const toast = document.createElement('aside');
  toast.id = 'postTextAdviceToast'; toast.dir = 'rtl'; toast.setAttribute('role', 'status');
  const message = document.createElement('p');
  message.append('يبدو أن النص يخص ');
  const person = document.createElement('strong');
  person.textContent = details.name + '، ' + details.position;
  message.append(person, document.createElement('br'), 'يرجى استخدام قالب الأمير ومعاليه والعائلة الحاكمة اذا تضمنت الصور وجوده/ ها ،', document.createElement('br'), 'أما إذا كان ذكر الأسماء في النص فقط، فيمكن استخدام القالب العادي');
  const close = document.createElement('button'); close.type = 'button'; close.textContent = '×';
  close.setAttribute('aria-label', 'إغلاق التنبيه'); close.addEventListener('click', window.QNA.closeTextTemplateAdvice);
  toast.append(message, close); wrap.append(toast);
  window.QNA.postTextAdvice.toastTimer = setTimeout(window.QNA.closeTextTemplateAdvice, 15000);
};
