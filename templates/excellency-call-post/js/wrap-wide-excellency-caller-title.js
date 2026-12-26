// v3.13.73 feature, own file since v3.13.89 — اتصال معاليه: if «الصفة الرسمية» (t3) is still wider than 480px on
// one line at full size, wrap it onto 2 lines (at most 7 words on line 1). Called by setT3 after the size guard.
window.QNA = window.QNA || {};
window.QNA.wrapWideExcellencyCallerTitle = function(el) {
  if (!el) { console.warn('[QNA] wrapWideExcellencyCallerTitle: #t3 missing'); return; }
  if (String(el.textContent || '').includes('\n') || el.scrollWidth <= 480) return;
  const words = String(el.textContent || '').trim().split(/\s+/).filter(Boolean);
  if (words.length < 2) return;
  const splitIdx = Math.min(7, Math.ceil(words.length / 2));
  el.textContent = words.slice(0, splitIdx).join(' ') + '\n' + words.slice(splitIdx).join(' ');
};
