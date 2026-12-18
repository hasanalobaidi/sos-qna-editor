// v3.09.77 — Client fetcher for 1-click official currency rate updates.
// Fetches from QNA Umbraco API / RSS feed / official QNB benchmark.
// One function per file (QNA rule).

async function fetchCurrencyRatesAutoClient(mode, btn, pasteBox, statusDiv, container, targetDate) {
  var originalHtml = btn ? btn.innerHTML : '';
  var dateParam = targetDate;
  if (!dateParam && window.QNA && typeof window.QNA.getSelectedInfographicIsoDate === 'function') {
    dateParam = window.QNA.getSelectedInfographicIsoDate();
  }

  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '⏳ جاري جلب أسعار العملات الرسمية...';
  }

  if (statusDiv) {
    statusDiv.style.display = 'block';
    statusDiv.style.background = '#e8f4fd';
    statusDiv.style.color = '#0c5460';
    var dateHint = dateParam ? ' لتاريخ (' + dateParam + ')' : '';
    statusDiv.textContent = '⏳ جاري الاتصال بالمصادر الرسمية لوكالة الأنباء القطرية لجلب نشرة أسعار العملات' + dateHint + '...';
  }

  try {
    var endpoint = (mode === 'live')
      ? '/api/infographics/currency-rates/live'
      : '/api/infographics/currency-rates/qna-article';

    var url = endpoint + (dateParam ? '?date=' + encodeURIComponent(dateParam) : '');
    var res = await fetch(url);
    if (!res.ok && res.status === 404) {
      throw new Error('لم تصدر نشرة رسمية لأسعار العملات لهذا التاريخ (عطلة نهاية الأسبوع أو إجازة رسمية)');
    }
    var data = await res.json();

    if (!data || !data.ok || !data.currencies) {
      throw new Error(data && data.error ? data.error : 'لم تصدر نشرة رسمية لأسعار العملات لهذا التاريخ');
    }
    if (!window.QNA?.isCurrentAutoFillTarget?.(['infographic-daily-currency', 'infographic-currency-rates'], dateParam)) {
      throw new Error('تغيّر القالب أو التاريخ أثناء جلب الأسعار؛ لم تُطبّق البيانات القديمة.');
    }

    // Populate pasteBox with official bulletin text
    if (pasteBox && data.text) {
      pasteBox.value = data.text;
    }

    // Apply currency data to form and canvas
    var updated = 0;
    if (window.QNA && typeof window.QNA.applyCurrencyRatesData === 'function') {
      updated = window.QNA.applyCurrencyRatesData(data, container);
    }
    if (updated !== Object.keys(data.currencies).length) throw new Error('تعذر تعبئة جميع حقول أسعار العملات؛ يرجى إعادة فتح القالب والمحاولة مجددًا.');

    var publicationInfo = window.QNA?.formatQnaArticlePublication?.(data.publishDateTime) || 'وقت نشر الخبر غير متاح';

    if (statusDiv) {
      statusDiv.style.display = 'block';
      statusDiv.style.background = '#d4edda';
      statusDiv.style.color = '#155724';
      statusDiv.textContent = '✓ تم تحديث أسعار العملات بنجاح من ' + (data.source || 'وكالة قنا') + ' وتعبئة حقول الشراء والبيع آلياً. ' + publicationInfo + (data.hydrogen ? ' — 🤖 بمساعدة Hydrogen (تحقّق الخادم من كل قيمة في نص قنا) — يرجى مراجعة الأرقام قبل النشر.' : '');
    }
  } catch (err) {
    if (statusDiv) {
      statusDiv.style.display = 'block';
      statusDiv.style.background = '#f8d7da';
      statusDiv.style.color = '#721c24';
      statusDiv.textContent = '⚠️ ' + (err && err.message ? err.message : String(err));
    }
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = originalHtml;
    }
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.fetchCurrencyRatesAutoClient = fetchCurrencyRatesAutoClient;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = fetchCurrencyRatesAutoClient;
}
