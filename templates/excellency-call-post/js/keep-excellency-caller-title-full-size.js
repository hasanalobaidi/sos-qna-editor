// v3.13.73 feature, own file since v3.13.89 — اتصال معاليه: «الصفة الرسمية» (t3) never shrinks; it wraps instead.
// The stable size guard (fitCallerLines) still shrinks t1/t2; this puts t3 back to its full PSD size afterwards.
window.QNA = window.QNA || {};
window.QNA.keepExcellencyCallerTitleFullSize = function() {
  const el = document.getElementById('t3');
  if (!el) return;
  el.style.fontSize = ((typeof window.QNA.isLtrContent === 'function' && window.QNA.isLtrContent(window.QNA.contentLang)) ? 20.83 : 22.68) + 'px';
};
