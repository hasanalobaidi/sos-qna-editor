// v3.14.88 — «أسعار الوقود» (الشهري): the «جلب من حساب قطر للطاقة (X)» button. Pulls the latest fuel prices from
// QatarEnergy's X account ONLY (/api/fuel-prices/x: newest fuel post, prices read from its image) and fills the
// fields with the same helpers as the QNA button (applyFuelPricesData + markFuelPricesMissingFields). The status
// line names the post's date and links to it so the editor can compare with the image. A reply for another template
// or date (the editor moved on while waiting) is dropped. Never invents a value. One function per file (Rule A1).

function fetchFuelMonthlyFromX(button, pasteBox, statusDiv, container) {
  const Q = window.QNA || {};
  const date = Q.getSelectedInfographicIsoDate?.() || '';
  const label = button.innerHTML;
  const show = (bg, color, html) => { statusDiv.style.display = 'block'; statusDiv.style.background = bg; statusDiv.style.color = color; statusDiv.innerHTML = html; };
  button.disabled = true;
  button.innerHTML = '⏳ قراءة آخر منشور أسعار الوقود على حساب قطر للطاقة...';
  show('#fae8ee', '#8A1538', 'جارٍ جلب آخر إعلان أسعار الوقود من حساب قطر للطاقة على X وقراءة الأسعار من الصورة...');
  return fetch('/api/fuel-prices/x')
    .then((res) => res.json().catch(() => null).then((body) => {
      if (!res.ok || !body || !body.ok) throw new Error((body && body.error) || ('HTTP ' + res.status));
      return body;
    }))
    .then((body) => {
      if (!Q.isCurrentAutoFillTarget?.(['infographic-fuel-monthly'], date)) throw new Error('تغيّر القالب أو التاريخ أثناء الجلب؛ لم تُطبّق البيانات.');
      const applied = Q.applyFuelPricesData?.(body.data, container);
      if (!applied || !applied.count) throw new Error('تعذّرت تعبئة الحقول؛ أعد فتح القالب وحاول مجدداً.');
      const missingNames = Q.markFuelPricesMissingFields?.(body.missing || [], container) || [];
      if (pasteBox && body.article && body.article.text) pasteBox.value = body.article.text;
      const a = body.announcement || {};
      const when = a.publishedAt ? new Date(a.publishedAt).toLocaleDateString('ar-QA', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Qatar' }) : '';
      const d = body.data || {};
      const link = a.url ? ' — <a href="' + a.url + '" target="_blank" rel="noopener" style="color:inherit">فتح المنشور</a>' : '';
      if (missingNames.length) {
        show('#fff4e5', '#8a4b00', '⚠️ منشور قطر للطاقة ' + (when ? '(' + when + ') ' : '') + 'لم تُقرأ منه: <strong>' + missingNames.join('، ') + '</strong> — أدخلها يدوياً.' + link);
      } else {
        show('#e6f7ec', '#0e703c', '✓ من حساب قطر للطاقة على X' + (when ? ' (' + when + ')' : '') + ': لشهر ' + (d.month || '') + ' | ممتاز: ' + d.price91 + ' | سوبر: ' + d.price95 + ' | ديزل: ' + d.priceDiesel
          + '<br><span style="font-size:11px;opacity:.9">قُرئت الأسعار من صورة المنشور — قارنها بالصورة قبل النشر.</span>' + link);
      }
    })
    .catch((err) => show('#fde8e8', '#c5192d', 'خطأ أثناء الجلب من حساب قطر للطاقة: ' + (err.message || err)))
    .finally(() => { button.disabled = false; button.innerHTML = label; });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.fetchFuelMonthlyFromX = fetchFuelMonthlyFromX;
}
if (typeof module !== 'undefined' && module.exports) module.exports = fetchFuelMonthlyFromX;
