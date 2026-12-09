// v3.09.75 — UI toolbar for «أسعار الوقود»: Paste box for QatarEnergy fuel prices bulletins.
// One function per file (QNA rule).

function installFuelPricesPasteBar(container) {
  if (!container) return;
  if (container.querySelector('#qna-fuel-prices-paste-bar')) return;

  var bar = document.createElement('div');
  bar.id = 'qna-fuel-prices-paste-bar';
  bar.style.cssText = 'margin: 0 0 16px 0; padding: 14px; background: #ffffff; border: 1.5px solid #8A1538; border-radius: 10px; box-shadow: 0 2px 6px rgba(0,0,0,0.06); font-family: inherit; direction: rtl;';

  // Title
  var title = document.createElement('div');
  title.style.cssText = 'display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px;';
  title.innerHTML = '<span style="font-weight: bold; font-size: 14px; color: #8A1538;">⛽ تعبئة أسعار الوقود</span>' +
    '<span style="font-size: 11px; background: #fae8ee; color: #8A1538; padding: 2px 8px; border-radius: 12px; font-weight: 600;">استخراج ذكي</span>';
  bar.appendChild(title);

  // Method 1: Official QNA Bulletin (DEFAULT / PRIMARY)
  var qnaBtn = document.createElement('button');
  qnaBtn.type = 'button';
  qnaBtn.id = 'qna-fuel-prices-qna-btn';
  qnaBtn.style.cssText = 'width: 100%; padding: 10px 12px; background: #8A1538; color: #ffffff; border: none; border-radius: 6px; font-weight: bold; font-size: 13px; cursor: pointer; transition: background 0.2s; display: flex; align-items: center; justify-content: center; gap: 6px; margin-bottom: 8px;';
  qnaBtn.innerHTML = '📰 جلب من نشرة وكالة قنا الرسمية (المصدر الافتراضي)';
  qnaBtn.title = 'جلب خبر أسعار الوقود الرسمي الصادر عن نشرة وكالة قنا وتعبئة الأسعار ونص البيان فورياً';

  qnaBtn.addEventListener('mouseenter', function() { qnaBtn.style.background = '#6d102c'; });
  qnaBtn.addEventListener('mouseleave', function() { qnaBtn.style.background = '#8A1538'; });
  bar.appendChild(qnaBtn);

  // Method 1.5: QatarEnergy X Account (Secondary)
  var xBtn = document.createElement('button');
  xBtn.type = 'button';
  xBtn.id = 'qna-fuel-prices-x-btn';
  xBtn.style.cssText = 'width: 100%; padding: 8px 12px; background: #fdf2f4; color: #8A1538; border: 1px solid #e8b3c0; border-radius: 6px; font-weight: 600; font-size: 12px; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; justify-content: center; gap: 6px;';
  xBtn.innerHTML = '⚡ فحص حساب قطر للطاقة (منصة X)';
  xBtn.title = 'فحص حساب قطر للطاقة الرسمي على منصة X واستخراج الأسعار وتحديثها مع البيان السفلي فورياً بنقرة واحدة';

  xBtn.addEventListener('mouseenter', function() { xBtn.style.background = '#fae8ee'; });
  xBtn.addEventListener('mouseleave', function() { xBtn.style.background = '#fdf2f4'; });
  bar.appendChild(xBtn);

  // Divider
  var divider = document.createElement('div');
  divider.style.cssText = 'display: flex; align-items: center; text-align: center; margin: 12px 0 10px; color: #6c757d; font-size: 11px;';
  divider.innerHTML = '<span style="flex: 1; border-bottom: 1px dashed #ced4da;"></span>' +
    '<span style="padding: 0 8px; font-weight: 500;">أو الصق خبر أسعار الوقود</span>' +
    '<span style="flex: 1; border-bottom: 1px dashed #ced4da;"></span>';
  bar.appendChild(divider);

  // Paste Textarea
  var pasteBox = document.createElement('textarea');
  pasteBox.id = 'qna-fuel-prices-paste-input';
  pasteBox.rows = 3;
  pasteBox.dir = 'rtl';
  pasteBox.placeholder = 'ضع خبر أسعار الوقود هنا...';
  pasteBox.style.cssText = 'width: 100%; padding: 8px; border: 1px solid #ced4da; border-radius: 6px; background: #fdfdfd; font-size: 12px; resize: vertical; box-sizing: border-box; outline: none; margin-bottom: 8px; font-family: inherit;';
  bar.appendChild(pasteBox);

  // Parse Button
  var parseBtn = document.createElement('button');
  parseBtn.type = 'button';
  parseBtn.id = 'qna-fuel-prices-parse-btn';
  parseBtn.style.cssText = 'width: 100%; padding: 8px 10px; background: #58595b; color: #ffffff; border: none; border-radius: 6px; font-weight: 600; font-size: 12px; cursor: pointer; transition: background 0.2s;';
  parseBtn.textContent = '📋 استخراج وتعبئة الأسعار من النص';

  parseBtn.addEventListener('mouseenter', function() { parseBtn.style.background = '#3f4042'; });
  parseBtn.addEventListener('mouseleave', function() { parseBtn.style.background = '#58595b'; });

  bar.appendChild(parseBtn);

  // Status Box
  var statusDiv = document.createElement('div');
  statusDiv.id = 'qna-fuel-prices-status-box';
  statusDiv.style.cssText = 'display: none; margin-top: 10px; padding: 8px 10px; border-radius: 6px; font-size: 11.5px; line-height: 1.4;';
  bar.appendChild(statusDiv);

  // Wire Button 1 (QNA Bulletin - Default)
  qnaBtn.addEventListener('click', function() {
    var isoDate = window.QNA && typeof window.QNA.getSelectedInfographicIsoDate === 'function'
      ? window.QNA.getSelectedInfographicIsoDate()
      : null;
    if (window.QNA && typeof window.QNA.fetchFuelPricesAutoClient === 'function') {
      window.QNA.fetchFuelPricesAutoClient('qna', qnaBtn, pasteBox, statusDiv, container, isoDate);
    }
  });

  // Wire Button 1.5 (QatarEnergy X)
  xBtn.addEventListener('click', function() {
    var isoDate = window.QNA && typeof window.QNA.getSelectedInfographicIsoDate === 'function'
      ? window.QNA.getSelectedInfographicIsoDate()
      : null;
    if (window.QNA && typeof window.QNA.fetchFuelPricesAutoClient === 'function') {
      window.QNA.fetchFuelPricesAutoClient('x', xBtn, pasteBox, statusDiv, container, isoDate);
    }
  });

  // Wire Button 2 (Pasted Text Parse)
  parseBtn.addEventListener('click', function() {
    var rawText = pasteBox.value ? pasteBox.value.trim() : '';
    if (!rawText) {
      statusDiv.style.display = 'block';
      statusDiv.style.background = '#fff3cd';
      statusDiv.style.color = '#856404';
      statusDiv.textContent = 'يرجى لصق نص خبر أسعار الوقود في الصندوق أولاً.';
      return;
    }

    if (window.QNA && typeof window.QNA.parseFuelPricesArticle === 'function') {
      var parsed = window.QNA.parseFuelPricesArticle(rawText);
      if (parsed && parsed.ok) {
        var applied = window.QNA?.applyFuelPricesData?.(parsed, container);
        if (!applied?.count) {
          statusDiv.style.display = 'block';
          statusDiv.style.background = '#fde8e8';
          statusDiv.style.color = '#c5192d';
          statusDiv.textContent = 'تعذر تعبئة حقول أسعار الوقود؛ يرجى إعادة فتح القالب والمحاولة مجددًا.';
          return;
        }
        statusDiv.style.display = 'block';
        statusDiv.style.background = '#e6f7ec';
        statusDiv.style.color = '#0e703c';

        var summary = [];
        if (parsed.month) summary.push('لشهر ' + parsed.month);
        if (parsed.price95) summary.push('سوبر: ' + parsed.price95);
        if (parsed.price91) summary.push('ممتاز: ' + parsed.price91);
        if (parsed.priceDiesel) summary.push('ديزل: ' + parsed.priceDiesel);

        statusDiv.textContent = '✓ تم استخراج الأسعار وتحديث الحقول بنجاح: (' + (summary.join(' | ') || 'تم التحديث') + ')';
      } else {
        statusDiv.style.display = 'block';
        statusDiv.style.background = '#fde8e8';
        statusDiv.style.color = '#c5192d';
        statusDiv.textContent = 'تعذر استخراج الأسعار من النص المدخل. يرجى التأكد من نص إعلان قطر للطاقة.';
      }
    }
  });

  // Prepend to top of container
  container.prepend(bar);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installFuelPricesPasteBar = installFuelPricesPasteBar;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = installFuelPricesPasteBar;
}
