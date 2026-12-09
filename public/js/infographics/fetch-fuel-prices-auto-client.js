// v3.09.76 — Client helper for 1-click fuel prices auto-update from QatarEnergy X or official QNA news.
// Updates month, prices, lower summary text, paste textarea, and triggers infographic sync.
// One function per file (QNA rule).

function fetchFuelPricesAutoClient(sourceType, triggerBtn, pasteInput, statusDiv, container, targetDate) {
  var isX = sourceType === 'x';
  var endpoint = isX ? '/api/fuel-prices/latest' : '/api/fuel-prices/qna-article';
  var label = isX ? 'قطر للطاقة (X)' : 'وكالة قنا الرسمية';

  var dateParam = targetDate;
  if (!dateParam && window.QNA && typeof window.QNA.getSelectedInfographicIsoDate === 'function') {
    dateParam = window.QNA.getSelectedInfographicIsoDate();
  }

  if (triggerBtn) {
    triggerBtn.disabled = true;
    triggerBtn.dataset.origText = triggerBtn.innerHTML;
    triggerBtn.innerHTML = '⏳ جلب الأسعار من ' + label + '...';
  }

  if (statusDiv) {
    statusDiv.style.display = 'block';
    statusDiv.style.background = '#fae8ee';
    statusDiv.style.color = '#8A1538';
    var dateHint = dateParam ? ' لتاريخ (' + dateParam + ')' : '';
    statusDiv.textContent = 'جارٍ الاتصال بمصدر ' + label + ' وجلب بيانات الأسعار' + dateHint + '...';
  }

  var url = endpoint + (dateParam ? '?date=' + encodeURIComponent(dateParam) : '');
  fetch(url)
    .then(function(res) {
      // v3.10.24 — read the server's own Arabic error (e.g. nothing found) instead of a bare HTTP code.
      return res.json().catch(function() { return null; }).then(function(body) {
        if (!res.ok) throw new Error((body && body.error) || ('فشل جلب البيانات (HTTP ' + res.status + ')'));
        return body;
      });
    })
    .then(function(resData) {
      if (!resData || !resData.ok) {
        throw new Error(resData && resData.error ? resData.error : 'لم يتم العثور على إعلان أسعار معتمد.');
      }
      if (!window.QNA?.isCurrentAutoFillTarget?.(['infographic-fuel-prices'], dateParam)) {
        throw new Error('تغيّر القالب أو التاريخ أثناء جلب أسعار الوقود؛ لم تُطبّق البيانات القديمة.');
      }

      var dataToApply = null;
      var rawArticleText = '';

      if (isX) {
        dataToApply = resData.data;
        if (resData.article && resData.article.text) {
          rawArticleText = resData.article.text;
        } else if (resData.announcement && resData.announcement.text) {
          rawArticleText = resData.announcement.text;
        }
      } else {
        dataToApply = resData.parsed;
        if (resData.article && resData.article.text) {
          rawArticleText = resData.article.text;
        }
      }

      if (!dataToApply) {
        throw new Error('تعذر استخراج أرقام الأسعار من المصدر.');
      }

      // 1. Populate raw text in textarea if available
      if (pasteInput && rawArticleText) {
        pasteInput.value = rawArticleText;
        pasteInput.dispatchEvent(new Event('input', { bubbles: true }));
      }

      // 2. Apply prices, month, and lower summary text into fields
      if (window.QNA && typeof window.QNA.applyFuelPricesData === 'function') {
        var applied = window.QNA.applyFuelPricesData(dataToApply, container);
        if (!applied || !applied.count) throw new Error('تعذر تعبئة حقول أسعار الوقود؛ يرجى إعادة فتح القالب والمحاولة مجددًا.');
      } else {
        throw new Error('وحدة تعبئة أسعار الوقود غير متاحة.');
      }

      // v3.10.24 — fields the source did not give are emptied and marked red (never left with old values).
      var FUEL_KEYS = ['month', 'price95', 'price91', 'priceDiesel', 'summary'];
      var missingKeys = Array.isArray(resData.missing) ? resData.missing
        : FUEL_KEYS.filter(function(k) { return !dataToApply[k]; });
      var missingNames = (window.QNA && typeof window.QNA.markFuelPricesMissingFields === 'function')
        ? window.QNA.markFuelPricesMissingFields(missingKeys, container) : [];

      // 3. Status Div feedback
      if (statusDiv && missingNames.length) {
        statusDiv.style.display = 'block';
        statusDiv.style.background = '#fff4e5';
        statusDiv.style.color = '#8a4b00';
        statusDiv.innerHTML = '⚠️ تم جلب جزء من البيانات من ' + label + '. لم يُعثر على: <strong>' +
          missingNames.join('، ') + '</strong> — الحقول باللون الأحمر فارغة، أدخلها يدوياً قبل التصدير.';
      } else if (statusDiv) {
        statusDiv.style.display = 'block';
        statusDiv.style.background = '#e6f7ec';
        statusDiv.style.color = '#0e703c';

        var summaryParts = [];
        if (dataToApply.month) summaryParts.push('لشهر ' + dataToApply.month);
        if (dataToApply.price95) summaryParts.push('سوبر: ' + dataToApply.price95);
        if (dataToApply.price91) summaryParts.push('ممتاز: ' + dataToApply.price91);
        if (dataToApply.priceDiesel) summaryParts.push('ديزل: ' + dataToApply.priceDiesel);

        statusDiv.innerHTML = '✓ تم تحديث أسعار الوقود والبيان السفلي بنقرة واحدة من ' + label + '<br>' +
          '<span style="font-size: 11px; opacity: 0.9;">(' + (summaryParts.join(' | ') || 'تم بنجاح') + ')</span>';
      }
    })
    .catch(function(err) {
      if (statusDiv) {
        statusDiv.style.display = 'block';
        statusDiv.style.background = '#fde8e8';
        statusDiv.style.color = '#c5192d';
        statusDiv.textContent = 'خطأ أثناء جلب الأسعار: ' + (err.message || err);
      }
    })
    .finally(function() {
      if (triggerBtn) {
        triggerBtn.disabled = false;
        triggerBtn.innerHTML = triggerBtn.dataset.origText || (isX ? '⚡ جلب من حساب قطر للطاقة (X)' : '📰 جلب من وكالة قنا');
      }
    });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.fetchFuelPricesAutoClient = fetchFuelPricesAutoClient;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = fetchFuelPricesAutoClient;
}
