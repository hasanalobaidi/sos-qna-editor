// v3.09.77 — Client fetcher for 1-click official metal prices updates.
// Fetches from QNA Umbraco API / RSS feed / official QNB benchmark.
// One function per file (QNA rule).

async function fetchMetalPricesAutoClient(mode, btn, pasteBox, statusDiv, container, targetDate) {
  var originalHtml = btn ? btn.innerHTML : '';
  var dateParam = targetDate;
  if (!dateParam && window.QNA && typeof window.QNA.getSelectedInfographicIsoDate === 'function') {
    dateParam = window.QNA.getSelectedInfographicIsoDate();
  }

  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '⏳ جاري جلب أسعار المعادن الرسمية...';
  }

  if (statusDiv) {
    statusDiv.style.display = 'block';
    statusDiv.style.background = '#e8f4fd';
    statusDiv.style.color = '#0c5460';
    var dateHint = dateParam ? ' لتاريخ (' + dateParam + ')' : '';
    statusDiv.textContent = '⏳ جاري الاتصال بالمصادر الرسمية لوكالة الأنباء القطرية لجلب نشرة أسعار المعادن' + dateHint + '...';
  }

  try {
    var endpoint = (mode === 'live')
      ? '/api/infographics/metal-prices/live'
      : '/api/infographics/metal-prices/qna-article';

    var url = endpoint + (dateParam ? '?date=' + encodeURIComponent(dateParam) : '');
    var res = await fetch(url);
    if (!res.ok && res.status === 404) {
      throw new Error('لم تصدر نشرة رسمية لأسعار المعادن لهذا التاريخ (عطلة نهاية الأسبوع أو إجازة رسمية)');
    }
    var data = await res.json();

    if (!data || !data.ok || !data.metals) {
      throw new Error(data && data.error ? data.error : 'لم تصدر نشرة رسمية لأسعار المعادن لهذا التاريخ');
    }
    if (!window.QNA?.isCurrentAutoFillTarget?.(['infographic-metal-prices'], dateParam)) {
      throw new Error('تغيّر القالب أو التاريخ أثناء جلب الأسعار؛ لم تُطبّق البيانات القديمة.');
    }

    // Populate pasteBox with official bulletin text
    if (pasteBox && data.text) {
      pasteBox.value = data.text;
    }

    // Apply metal data to form and canvas
    var updated = 0;
    if (window.QNA && typeof window.QNA.applyMetalPricesData === 'function') {
      updated = window.QNA.applyMetalPricesData(data, container);
    }
    if (updated !== Object.keys(data.metals).length) throw new Error('تعذر تعبئة جميع حقول أسعار المعادن؛ يرجى إعادة فتح القالب والمحاولة مجددًا.');

    var publicationInfo = window.QNA?.formatQnaArticlePublication?.(data.publishDateTime) || 'وقت نشر الخبر غير متاح';

    if (statusDiv) {
      statusDiv.style.display = 'block';
      statusDiv.style.background = '#d4edda';
      statusDiv.style.color = '#155724';
      statusDiv.textContent = '✓ تم تحديث أسعار المعادن (الذهب، الفضة، البلاتين) بنجاح من ' + (data.source || 'وكالة قنا') + ' وتعبئة حقول الشراء والبيع آلياً. ' + publicationInfo + (data.hydrogen ? ' — 🤖 بمساعدة Hydrogen (تحقّق الخادم من كل قيمة في نص قنا) — يرجى مراجعة الأرقام قبل النشر.' : '');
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
  window.QNA.fetchMetalPricesAutoClient = fetchMetalPricesAutoClient;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = fetchMetalPricesAutoClient;
}
