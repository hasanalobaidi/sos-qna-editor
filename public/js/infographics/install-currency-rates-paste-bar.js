// v3.09.77 — UI toolbar for «أسعار العملات»: 1-click update + paste box for news articles & bulletin tables.
// One function per file (QNA rule).

function installCurrencyRatesPasteBar(container) {
  if (!container) return;
  if (container.querySelector('#qna-currency-rates-paste-bar')) return;

  var bar = document.createElement('div');
  bar.id = 'qna-currency-rates-paste-bar';
  bar.style.cssText = 'margin: 0 0 16px 0; padding: 14px; background: #ffffff; border: 1.5px solid #8A1538; border-radius: 10px; box-shadow: 0 2px 6px rgba(0,0,0,0.06); font-family: inherit; direction: rtl;';

  // Title
  var title = document.createElement('div');
  title.style.cssText = 'display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px;';
  title.innerHTML = '<span style="font-weight: bold; font-size: 14px; color: #8A1538;">💱 تعبئة وتحديث أسعار العملات</span>' +
    '<span style="font-size: 11px; background: #fae8ee; color: #8A1538; padding: 2px 8px; border-radius: 12px; font-weight: 600;">تحديث فوري</span>';
  bar.appendChild(title);

  // Method 1: Official QNA Wire (DEFAULT / PRIMARY)
  var qnaBtn = document.createElement('button');
  qnaBtn.type = 'button';
  qnaBtn.id = 'qna-currency-rates-qna-btn';
  qnaBtn.style.cssText = 'width: 100%; padding: 10px 12px; background: #8A1538; color: #ffffff; border: none; border-radius: 6px; font-weight: bold; font-size: 13px; cursor: pointer; transition: background 0.2s; display: flex; align-items: center; justify-content: center; gap: 6px; margin-bottom: 8px;';
  qnaBtn.innerHTML = '📰 جلب من نشرة وكالة قنا الرسمية (المصدر الافتراضي)';
  qnaBtn.title = 'جلب أحدث نشرة أسعار عملات من وكالة قنا وعرض النص وتعبئة الحقول فورياً';

  qnaBtn.addEventListener('mouseenter', function() { qnaBtn.style.background = '#6d102c'; });
  qnaBtn.addEventListener('mouseleave', function() { qnaBtn.style.background = '#8A1538'; });
  bar.appendChild(qnaBtn);

  // Method 1.5: 1-Click Live Sources (Secondary)
  var autoBtn = document.createElement('button');
  autoBtn.type = 'button';
  autoBtn.id = 'qna-currency-rates-auto-btn';
  autoBtn.style.cssText = 'width: 100%; padding: 8px 12px; background: #fdf2f4; color: #8A1538; border: 1px solid #e8b3c0; border-radius: 6px; font-weight: 600; font-size: 12px; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; justify-content: center; gap: 6px;';
  autoBtn.innerHTML = '⚡ تحديث فوري (بنك قطر الوطني QNB / مصرف قطر المركزي)';
  autoBtn.title = 'تحديث أسعار الـ 9 عملات فورياً من الأسعار المعتمدة الصادرة عن بنك قطر الوطني (QNB) ومصرف قطر المركزي';

  autoBtn.addEventListener('mouseenter', function() { autoBtn.style.background = '#fae8ee'; });
  autoBtn.addEventListener('mouseleave', function() { autoBtn.style.background = '#fdf2f4'; });
  bar.appendChild(autoBtn);

  // Divider
  var divider = document.createElement('div');
  divider.style.cssText = 'display: flex; align-items: center; text-align: center; margin: 12px 0 10px; color: #6c757d; font-size: 11px;';
  divider.innerHTML = '<span style="flex: 1; border-bottom: 1px dashed #ced4da;"></span>' +
    '<span style="padding: 0 8px; font-weight: 500;">أو الصق خبر أسعار العملات</span>' +
    '<span style="flex: 1; border-bottom: 1px dashed #ced4da;"></span>';
  bar.appendChild(divider);

  // Paste Textarea
  var pasteBox = document.createElement('textarea');
  pasteBox.id = 'qna-currency-rates-paste-input';
  pasteBox.rows = 3;
  pasteBox.dir = 'rtl';
  pasteBox.placeholder = 'ضع خبر أسعار العملات هنا...';
  pasteBox.style.cssText = 'width: 100%; padding: 8px; border: 1px solid #ced4da; border-radius: 6px; background: #fdfdfd; font-size: 12px; resize: vertical; box-sizing: border-box; outline: none; margin-bottom: 8px; font-family: inherit;';
  bar.appendChild(pasteBox);

  // Parse Button
  var parseBtn = document.createElement('button');
  parseBtn.type = 'button';
  parseBtn.id = 'qna-currency-rates-parse-btn';
  parseBtn.style.cssText = 'width: 100%; padding: 8px 10px; background: #58595b; color: #ffffff; border: none; border-radius: 6px; font-weight: 600; font-size: 12px; cursor: pointer; transition: background 0.2s;';
  parseBtn.textContent = '📋 استخراج وتعبئة العملات من النص';

  parseBtn.addEventListener('mouseenter', function() { parseBtn.style.background = '#3f4042'; });
  parseBtn.addEventListener('mouseleave', function() { parseBtn.style.background = '#58595b'; });
  bar.appendChild(parseBtn);

  // Status Box
  var statusDiv = document.createElement('div');
  statusDiv.id = 'qna-currency-rates-status-box';
  statusDiv.style.cssText = 'display: none; margin-top: 10px; padding: 8px 10px; border-radius: 6px; font-size: 11.5px; line-height: 1.4;';
  bar.appendChild(statusDiv);

  // Event Listeners
  pasteBox.addEventListener('paste', function() {
    setTimeout(function() {
      if (pasteBox.value && pasteBox.value.trim().length > 15) {
        parseBtn.click();
      }
    }, 100);
  });

  qnaBtn.addEventListener('click', function() {
    var isoDate = window.QNA && typeof window.QNA.getSelectedInfographicIsoDate === 'function'
      ? window.QNA.getSelectedInfographicIsoDate()
      : null;
    if (window.QNA && typeof window.QNA.fetchCurrencyRatesAutoClient === 'function') {
      window.QNA.fetchCurrencyRatesAutoClient('qna', qnaBtn, pasteBox, statusDiv, container, isoDate);
    }
  });

  autoBtn.addEventListener('click', function() {
    var isoDate = window.QNA && typeof window.QNA.getSelectedInfographicIsoDate === 'function'
      ? window.QNA.getSelectedInfographicIsoDate()
      : null;
    if (window.QNA && typeof window.QNA.fetchCurrencyRatesAutoClient === 'function') {
      window.QNA.fetchCurrencyRatesAutoClient('live', autoBtn, pasteBox, statusDiv, container, isoDate);
    }
  });

  parseBtn.addEventListener('click', function() {
    var rawText = pasteBox.value ? pasteBox.value.trim() : '';
    if (!rawText) {
      statusDiv.style.display = 'block';
      statusDiv.style.background = '#fff3cd';
      statusDiv.style.color = '#856404';
      statusDiv.textContent = '⚠️ يرجى لصق نص خبر أو جدول أسعار العملات أولاً في الصندوق أعلاه.';
      return;
    }

    if (window.QNA && typeof window.QNA.parseCurrencyRatesArticle === 'function') {
      var result = window.QNA.parseCurrencyRatesArticle(rawText);
      if (!result || !result.count) {
        statusDiv.style.display = 'block';
        statusDiv.style.background = '#f8d7da';
        statusDiv.style.color = '#721c24';
        statusDiv.textContent = '⚠️ لم يتم العثور على أرقام أسعار العملات في النص الملصق. يرجى التأكد من احتواء النص على أسماء العملات وأسعارها.';
        return;
      }

      var updated = 0;
      if (window.QNA && typeof window.QNA.applyCurrencyRatesData === 'function') {
        updated = window.QNA.applyCurrencyRatesData(result, container);
      }
      if (!updated) {
        statusDiv.style.display = 'block';
        statusDiv.style.background = '#f8d7da';
        statusDiv.style.color = '#721c24';
        statusDiv.textContent = '⚠️ تعذر تعبئة حقول أسعار العملات؛ يرجى إعادة فتح القالب والمحاولة مجددًا.';
        return;
      }

      statusDiv.style.display = 'block';
      statusDiv.style.background = '#d4edda';
      statusDiv.style.color = '#155724';
      statusDiv.textContent = '✓ تم استخراج وتعبئة ' + result.count + ' عملة بنجاح وتحديث لوحة التصميم فورياً.';
    }
  });

  container.insertBefore(bar, container.firstChild);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installCurrencyRatesPasteBar = installCurrencyRatesPasteBar;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = installCurrencyRatesPasteBar;
}
