// v3.09.91 — «افتتاحية البورصة»: QNA bulletin and manual QNA article paste only.
// One function per file (QNA rule).

function installStockOpeningLiveBar(container) {
  if (!container) return;
  if (container.querySelector('#qna-stock-opening-live-bar')) return;

  var bar = document.createElement('div');
  bar.id = 'qna-stock-opening-live-bar';
  bar.style.cssText = 'margin: 0 0 16px 0; padding: 14px; background: #ffffff; border: 1.5px solid #005ea6; border-radius: 10px; box-shadow: 0 2px 6px rgba(0,0,0,0.06); font-family: inherit; direction: rtl;';

  // Title
  var title = document.createElement('div');
  title.style.cssText = 'display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px;';
  title.innerHTML = '<span style="font-weight: bold; font-size: 14px; color: #004085;">📈 تعبئة بيانات افتتاحية البورصة</span>' +
    '<span style="font-size: 11px; background: #cce5ff; color: #004085; padding: 2px 8px; border-radius: 12px; font-weight: 600;">تلقائي + يدوي</span>';
  bar.appendChild(title);

  // Method 1: Official QNA Article Button (DEFAULT / PRIMARY)
  var qnaBtn = document.createElement('button');
  qnaBtn.type = 'button';
  qnaBtn.id = 'qna-stock-opening-qna-btn';
  qnaBtn.style.cssText = 'width: 100%; padding: 10px 12px; background: #8A1538; color: #ffffff; border: none; border-radius: 6px; font-weight: bold; font-size: 13px; cursor: pointer; transition: background 0.2s; display: flex; align-items: center; justify-content: center; gap: 6px; margin-bottom: 8px;';
  qnaBtn.innerHTML = '📰 جلب من نشرة وكالة قنا الرسمية (المصدر الافتراضي)';
  qnaBtn.title = 'جلب خبر افتتاح البورصة الصادر عن نشرة وكالة الأنباء القطرية ومطابقة توقيت النشر الرسمي وتعبئة الحقول فورياً';

  qnaBtn.addEventListener('mouseenter', function() { qnaBtn.style.background = '#6b102b'; });
  qnaBtn.addEventListener('mouseleave', function() { qnaBtn.style.background = '#8A1538'; });

  bar.appendChild(qnaBtn);

  // Divider
  var divider = document.createElement('div');
  divider.style.cssText = 'display: flex; align-items: center; text-align: center; margin: 12px 0 10px; color: #6c757d; font-size: 11px;';
  divider.innerHTML = '<span style="flex: 1; border-bottom: 1px dashed #ced4da;"></span>' +
    '<span style="padding: 0 8px; font-weight: 500;">أو الصق خبر الافتتاح من قنا</span>' +
    '<span style="flex: 1; border-bottom: 1px dashed #ced4da;"></span>';
  bar.appendChild(divider);

  // Method 2: Paste Area
  var pasteBox = document.createElement('textarea');
  pasteBox.id = 'qna-stock-opening-paste-input';
  pasteBox.rows = 3;
  pasteBox.dir = 'rtl';
  pasteBox.placeholder = 'ضع خبر افتتاح البورصة من نشرة قنا هنا...';
  pasteBox.style.cssText = 'width: 100%; padding: 8px; border: 1px solid #ced4da; border-radius: 6px; background: #fdfdfd; font-size: 12px; resize: vertical; box-sizing: border-box; outline: none; margin-bottom: 8px; font-family: inherit;';
  bar.appendChild(pasteBox);

  var parseBtn = document.createElement('button');
  parseBtn.type = 'button';
  parseBtn.id = 'qna-stock-opening-parse-btn';
  parseBtn.style.cssText = 'width: 100%; padding: 7px 10px; background: #005ea6; color: #ffffff; border: none; border-radius: 6px; font-weight: 600; font-size: 12px; cursor: pointer; transition: background 0.2s;';
  parseBtn.textContent = '📋 استخراج وتعبئة البيانات من النص';

  parseBtn.addEventListener('mouseenter', function() { parseBtn.style.background = '#004982'; });
  parseBtn.addEventListener('mouseleave', function() { parseBtn.style.background = '#005ea6'; });

  bar.appendChild(parseBtn);

  // Status / Feedback Alert Box
  var statusDiv = document.createElement('div');
  statusDiv.id = 'qna-stock-opening-status-box';
  statusDiv.style.cssText = 'display: none; margin-top: 10px; padding: 8px 10px; border-radius: 6px; font-size: 11.5px; line-height: 1.4;';
  bar.appendChild(statusDiv);

  // Wire Button 1 (QNA Official Wire Fetch - Default)
  qnaBtn.addEventListener('click', function() {
    var isoDate = window.QNA && typeof window.QNA.getSelectedInfographicIsoDate === 'function'
      ? window.QNA.getSelectedInfographicIsoDate()
      : null;
    if (window.QNA && typeof window.QNA.fetchQnaStockArticleClient === 'function') {
      window.QNA.fetchQnaStockArticleClient('opening', qnaBtn, pasteBox, statusDiv, container, isoDate);
    }
  });

  // Wire Button 2 (Parse Pasted Text)
  parseBtn.addEventListener('click', function() {
    var rawText = pasteBox.value ? pasteBox.value.trim() : '';
    if (!rawText) {
      statusDiv.style.display = 'block';
      statusDiv.style.background = '#fff3cd';
      statusDiv.style.color = '#856404';
      statusDiv.textContent = 'يرجى لصق نص خبر افتتاح البورصة في الصندوق أولاً.';
      return;
    }

    if (!/\/قنا\//.test(rawText)) {
      statusDiv.style.display = 'block';
      statusDiv.style.background = '#fff3cd';
      statusDiv.style.color = '#856404';
      statusDiv.textContent = 'يُقبل لصق خبر افتتاح البورصة من نشرة قنا فقط.';
      return;
    }

    if (window.QNA && typeof window.QNA.parseStockOpeningArticle === 'function') {
      var parsed = window.QNA.parseStockOpeningArticle(rawText);
      if (parsed && parsed.ok && typeof window.QNA.applyStockOpeningArticleWithNotice === 'function') {
        // v3.14.138: same fill + missing-field marks + QNA-article warnings as the fetch button
        var noticeResult = window.QNA.applyStockOpeningArticleWithNotice(parsed, container, statusDiv, '✓ تم استخراج البيانات من النص الملصق.');
        if (!noticeResult.count) {
          statusDiv.style.display = 'block';
          statusDiv.style.background = '#fde8e8';
          statusDiv.style.color = '#c5192d';
          statusDiv.textContent = 'تعذر تعبئة حقول افتتاحية البورصة؛ يرجى إعادة فتح القالب والمحاولة مجددًا.';
        }
      } else if (parsed && parsed.ok) {
        var applied = window.QNA?.applyStockOpeningData?.(parsed, container);
        if (!applied?.count) {
          statusDiv.style.display = 'block';
          statusDiv.style.background = '#fde8e8';
          statusDiv.style.color = '#c5192d';
          statusDiv.textContent = 'تعذر تعبئة حقول افتتاحية البورصة؛ يرجى إعادة فتح القالب والمحاولة مجددًا.';
          return;
        }
        statusDiv.style.display = 'block';
        statusDiv.style.background = '#e6f7ec';
        statusDiv.style.color = '#0e703c';

        var summary = [];
        if (parsed.index) summary.push('المؤشر ' + parsed.index);
        if (parsed.change) summary.push('التغير ' + parsed.change);
        var secCount = 0;
        for (var s = 0; s < 7; s++) {
          if (parsed['sector' + s]) secCount++;
        }
        if (secCount > 0) summary.push(secCount + ' قطاعات');

        statusDiv.textContent = '✓ تم استخراج البيانات وتعبئتها بنجاح: (' + (summary.join(' | ') || 'تم تحديث الحقول') + ')';
      } else {
        statusDiv.style.display = 'block';
        statusDiv.style.background = '#fde8e8';
        statusDiv.style.color = '#c5192d';
        statusDiv.textContent = 'تعذر استخراج البيانات من النص المدخل. يرجى التأكد من نص خبر الافتتاح.';
      }
    }
  });

  // Prepend to top of container
  container.prepend(bar);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installStockOpeningLiveBar = installStockOpeningLiveBar;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = installStockOpeningLiveBar;
}
