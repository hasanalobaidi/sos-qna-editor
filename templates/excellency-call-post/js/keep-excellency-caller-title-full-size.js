// v3.13.73 feature, own file since v3.13.89 — اتصال معاليه: «الصفة الرسمية» (t3) never shrinks; it wraps instead.
// The stable size guard (fitCallerLines) still shrinks t1/t2; this puts t3 back to its full PSD size afterwards.
// v3.14.153: in English the title is then laid out by width (layoutExcellencyLtrCallerTitle) so it is never cut.
window.QNA = window.QNA || {};
window.QNA.keepExcellencyCallerTitleFullSize = function() {
  const el = document.getElementById('t3');
  if (!el) return;
  const isLtr = typeof window.QNA.isLtrContent === 'function' && window.QNA.isLtrContent(window.QNA.contentLang);
  el.style.fontSize = (isLtr ? 20.83 : 22.68) + 'px';
  if (isLtr && window.QNA.layoutExcellencyLtrCallerTitle) window.QNA.layoutExcellencyLtrCallerTitle(el, 20.83); // v3.14.153 hook
};
