// v3.10.24 — Tells the editor the English fuel prices copy was NOT exported, and why.
// Shown when the English month or summary could not be translated reliably (see
// append-fuel-prices-english-export.js). The Arabic and Story copies still export.
// One function per file (QNA rule).

function warnFuelPricesEnglishSkipped(missing) {
  var parts = [];
  if ((missing || []).indexOf('month') !== -1) parts.push('الشهر');
  if ((missing || []).indexOf('summary') !== -1) parts.push('البيان السفلي');
  var text = '⚠️ لم تُصدَّر النسخة الإنجليزية لأسعار الوقود: تعذّرت ترجمة ' + (parts.join(' و') || 'النص') +
    ' بشكل موثوق. أدخل النص الإنجليزي يدوياً في حقول النسخة الإنجليزية ثم صدّر مرة أخرى. (تم تصدير النسخة العربية والستوري)';
  var old = document.getElementById('qnaFuelEnglishSkippedWarning');
  if (old) old.remove();
  var box = document.createElement('div');
  box.id = 'qnaFuelEnglishSkippedWarning';
  box.setAttribute('role', 'alert');
  box.dir = 'rtl';
  box.style.cssText = 'position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:100000;max-width:min(560px,92vw);' +
    'background:#fde8e8;color:#8A1538;border:2px solid #8A1538;border-radius:10px;padding:12px 40px 12px 16px;' +
    'font-weight:600;font-size:14px;line-height:1.6;font-family:inherit;box-shadow:0 6px 24px rgba(0,0,0,.18)';
  box.textContent = text;
  var close = document.createElement('button');
  close.type = 'button';
  close.textContent = '×';
  close.setAttribute('aria-label', 'إغلاق');
  close.style.cssText = 'position:absolute;top:6px;right:10px;border:0;background:transparent;color:#8A1538;font-size:20px;cursor:pointer';
  close.onclick = function() { box.remove(); };
  box.appendChild(close);
  document.body.appendChild(box);
  console.warn('[QNA Fuel Prices] English copy skipped — untranslated: ' + (missing || []).join(', '));
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.warnFuelPricesEnglishSkipped = warnFuelPricesEnglishSkipped;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = warnFuelPricesEnglishSkipped;
}
