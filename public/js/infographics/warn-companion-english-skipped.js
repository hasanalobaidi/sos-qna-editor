// v3.10.42 — Tells the editor that an English companion copy was NOT exported, and why.
// Same rule as fuel prices (v3.10.24): no guessing — the Arabic copies still export.
// One function per file (Rule A1).

function warnCompanionEnglishSkipped(templateLabelAr, reasonsAr) {
  var reasons = (reasonsAr || []).filter(Boolean);
  var text = '⚠️ لم تُصدَّر النسخة الإنجليزية من «' + (templateLabelAr || 'الإنفوجرافيك') + '»: ' +
    (reasons.join('، ') || 'تعذّرت قراءة البيانات بشكل موثوق') +
    '. صحّح البيانات في النسخة العربية ثم صدّر مرة أخرى. (تم تصدير النسخة العربية)';
  if (typeof console !== 'undefined') console.warn('[QNA English companion] skipped — ' + text);
  if (typeof document === 'undefined' || !document.body) return text;
  var old = document.getElementById('qnaCompanionEnglishSkippedWarning');
  if (old) old.remove();
  var box = document.createElement('div');
  box.id = 'qnaCompanionEnglishSkippedWarning';
  box.setAttribute('role', 'alert');
  box.dir = 'rtl';
  box.style.cssText = 'position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:100000;max-width:min(560px,92vw);' +
    'background:#fde8e8;color:#8A1538;border:2px solid #8A1538;border-radius:10px;padding:12px 40px 12px 16px;' +
    'font-weight:600;font-size:14px;line-height:1.6;box-shadow:0 6px 24px rgba(0,0,0,.18)';
  box.textContent = text;
  var close = document.createElement('button');
  close.type = 'button';
  close.textContent = '×';
  close.setAttribute('aria-label', 'إغلاق');
  close.style.cssText = 'position:absolute;top:6px;right:10px;border:0;background:transparent;color:#8A1538;font-size:20px;cursor:pointer';
  close.onclick = function () { box.remove(); };
  box.appendChild(close);
  document.body.appendChild(box);
  return text;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.warnCompanionEnglishSkipped = warnCompanionEnglishSkipped;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = warnCompanionEnglishSkipped;
}
