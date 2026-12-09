window.QNA = window.QNA || {};
window.QNA.showPostCompletionNotice = function showPostCompletionNotice(fields, language) {
  window.QNA.closePostCompletionNotice();
  if (!fields?.length) return;
  const ar = language !== 'en';
  const labels = ar ? { image: 'الصورة', t2: 'التمهيدي', headline: 'العنوان الرئيسي' } : { image: 'Image', t2: 'Subtitle', headline: 'Main title' };
  const names = []; for (const field of fields) if (labels[field]) names.push(labels[field]);
  if (!names.length) return;
  if (!document.body) { console.warn('[QNA] Post review notification body missing'); return; }
  const notice = document.createElement('aside'); notice.id = 'postCompletionNotice'; notice.dir = ar ? 'rtl' : 'ltr'; notice.setAttribute('role', 'alert');
  const text = document.createElement('p');
  text.textContent = ar ? `تنبيه مراجعة: العناصر التالية فارغة أو ما زالت بالمحتوى الافتراضي: ${names.join('، ')}. يمكنك متابعة الحفظ أو التصدير؛ يرجى مراجعتها قبل النشر.` : `Review notice: these items are blank or still use default content: ${names.join(', ')}. Saving/export can continue; please review them before publishing.`;
  const close = document.createElement('button'); close.type = 'button'; close.textContent = '×'; close.setAttribute('aria-label', ar ? 'إغلاق تنبيه المراجعة' : 'Close review notice'); close.addEventListener('click', window.QNA.closePostCompletionNotice);
  notice.append(text, close); document.body.append(notice);
  window.QNA.postCompletionNoticeTimer = setTimeout(window.QNA.closePostCompletionNotice, 15000);
};
