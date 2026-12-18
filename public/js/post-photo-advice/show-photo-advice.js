window.QNA = window.QNA || {};
window.QNA.showPhotoAdvice = function showPhotoAdvice(url) {
  window.QNA.closePhotoAdvice();
  const s = window.QNA.postPhotoAdvice;
  s.notifiedUrl = url;
  const toast = document.createElement('aside');
  toast.id = 'postPhotoAdviceToast'; toast.dir = 'rtl'; toast.setAttribute('role', 'status');
  const message = document.createElement('p');
  message.textContent = 'الصورة تطابق نسخة من صورة مرجعية. يُنصح باستخدام قالب «الأمير ومعاليه والعائلة الحاكمة». هذه مطابقة للصورة وليست تحديداً لهوية الشخص.';
  const choose = document.createElement('button'); choose.type = 'button'; choose.textContent = 'اختيار القالب';
  choose.addEventListener('click', window.QNA.selectPhotoAdviceTemplate);
  const close = document.createElement('button'); close.type = 'button'; close.textContent = '×'; close.setAttribute('aria-label', 'إغلاق التنبيه');
  close.addEventListener('click', window.QNA.closePhotoAdvice);
  toast.append(message, choose, close); document.body.append(toast);
  s.toastTimer = setTimeout(window.QNA.closePhotoAdvice, 15000);
};
