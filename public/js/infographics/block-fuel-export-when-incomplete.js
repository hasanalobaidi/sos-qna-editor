// v3.10.33 — «أسعار الوقود»: no export while a price or the summary is missing (Hasan 2026-10-01).
// The templates used to start with 0.00 prices and the summary «استقرارا للديزل…» (English: 2.05 / 1.85,
// "April 2026") — exported untouched, an official post would announce invented prices. The fields now
// start empty; this blocks the export button until the editor fills them, and marks what is missing.
// The month is not required here: empty, it shows the automatic next month on the preview.
// Installed once on load (capture click on the export buttons). One function per file (QNA rule).

function blockFuelExportWhenIncomplete() {
  if (window.QNA.fuelExportBlockInstalled) return true;
  window.QNA.fuelExportBlockInstalled = true;
  var REQUIRED = {
    'infographic-fuel-prices': ['price95', 'price91', 'priceDiesel', 'summary'],
    'infographic-fuel-prices-story': ['price95', 'price91', 'priceDiesel', 'summary'],
    'infographic-fuel-prices-en': ['price95', 'price91', 'priceDiesel', 'summaryEn']
  };
  var NAMES = { price95: 'سعر سوبر 95', price91: 'سعر ممتاز 91', priceDiesel: 'سعر الديزل', summary: 'البيان السفلي', summaryEn: 'البيان الإنجليزي' };
  document.addEventListener('click', function (event) {
    var target = event.target && event.target.closest ? event.target.closest('[id^="btnExport"]') : null;
    if (!target) return;
    var template = document.body.getAttribute('data-template') || '';
    var keys = REQUIRED[template];
    if (!keys) return;
    var missing = keys.filter(function (key) {
      var input = document.getElementById('info_field_' + key);
      var value = input ? input.value : (window.infographicValues || {})[key];
      return !String(value == null ? '' : value).trim();
    });
    if (!missing.length) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    missing.forEach(function (key) {
      var input = document.getElementById('info_field_' + key);
      if (input) { input.style.outline = '2px solid #c5192d'; input.setAttribute('aria-invalid', 'true'); }
    });
    var old = document.getElementById('qnaFuelExportBlocked');
    if (old) old.remove();
    var box = document.createElement('div');
    box.id = 'qnaFuelExportBlocked';
    box.setAttribute('role', 'alert');
    box.dir = 'rtl';
    box.style.cssText = 'position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:100000;max-width:min(560px,92vw);' +
      'background:#fde8e8;color:#8A1538;border:2px solid #8A1538;border-radius:10px;padding:12px 16px;font-weight:700;font-size:14px;line-height:1.6;font-family:inherit;box-shadow:0 6px 24px rgba(0,0,0,.18)';
    box.textContent = '⚠️ أدخل الأسعار أولاً — لم يُصدَّر الإنفوجرافيك. ناقص: ' + missing.map(function (k) { return NAMES[k] || k; }).join('، ');
    document.body.appendChild(box);
    setTimeout(function () { if (box.parentNode) box.remove(); }, 7000);
  }, true);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.blockFuelExportWhenIncomplete = blockFuelExportWhenIncomplete;
  if (typeof document !== 'undefined') blockFuelExportWhenIncomplete();
}
if (typeof module !== 'undefined' && module.exports) module.exports = blockFuelExportWhenIncomplete;
