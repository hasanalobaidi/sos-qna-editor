// v3.09.74 — UI toolbar for «ختام البورصة»: Live QE data fetch + Paste box for QNA stock closing bulletins.
// One function per file (QNA rule).

function installStockClosingLiveBar(container) {
  if (!container) return;
  if (container.querySelector('#qna-stock-closing-live-bar')) return;

  var bar = document.createElement('div');
  bar.id = 'qna-stock-closing-live-bar';
  bar.style.cssText = 'margin: 0 0 16px 0; padding: 14px; background: #ffffff; border: 1.5px solid #28a745; border-radius: 10px; box-shadow: 0 2px 6px rgba(0,0,0,0.06); font-family: inherit; direction: rtl;';

  // Title
  var title = document.createElement('div');
  title.style.cssText = 'display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px;';
  title.innerHTML = '<span style="font-weight: bold; font-size: 14px; color: #1b5e20;">📊 تعبئة بيانات ختام البورصة</span>' +
    '<span style="font-size: 11px; background: #e8f5e9; color: #2e7d32; padding: 2px 8px; border-radius: 12px; font-weight: 600;">تلقائي + يدوي</span>';
  bar.appendChild(title);

  // Method 1: Official QNA Article Button (DEFAULT / PRIMARY)
  var qnaBtn = document.createElement('button');
  qnaBtn.type = 'button';
  qnaBtn.id = 'qna-stock-closing-qna-btn';
  qnaBtn.style.cssText = 'width: 100%; padding: 10px 12px; background: #8A1538; color: #ffffff; border: none; border-radius: 6px; font-weight: bold; font-size: 13px; cursor: pointer; transition: background 0.2s; display: flex; align-items: center; justify-content: center; gap: 6px; margin-bottom: 8px;';
  qnaBtn.innerHTML = '📰 جلب من نشرة وكالة قنا الرسمية (المصدر الافتراضي)';
  qnaBtn.title = 'جلب خبر ختام وتداولات البورصة الصادر عن نشرة وكالة الأنباء القطرية ومطابقة توقيت النشر الرسمي وتعبئة الحقول فورياً';

  qnaBtn.addEventListener('mouseenter', function() { qnaBtn.style.background = '#6b102b'; });
  qnaBtn.addEventListener('mouseleave', function() { qnaBtn.style.background = '#8A1538'; });

  bar.appendChild(qnaBtn);

  // Optional Qatar Stock Exchange ranking rows (QNA supplies the market totals).
  var liveBtn = document.createElement('button');
  liveBtn.type = 'button';
  liveBtn.id = 'qna-stock-closing-live-btn';
  liveBtn.style.cssText = 'width: 100%; padding: 8px 12px; background: #f0f4f8; color: #1b5e20; border: 1px solid #c8e6c9; border-radius: 6px; font-weight: 600; font-size: 12px; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; justify-content: center; gap: 6px;';
  liveBtn.innerHTML = '⚡ جلب من بورصة قطر الرسمية بعد إغلاق الجلسة (اختياري)';
  liveBtn.title = 'اختر تعبئة ترتيب الشركات فقط أو جميع البيانات من بورصة قطر للجلسة المحددة';

  liveBtn.addEventListener('mouseenter', function() { liveBtn.style.background = '#e8f5e9'; });
  liveBtn.addEventListener('mouseleave', function() { liveBtn.style.background = '#f0f4f8'; });

  bar.appendChild(liveBtn);

  var qeMode = document.createElement('select');
  qeMode.id = 'qna-stock-closing-qe-mode';
  qeMode.style.cssText = 'width:100%;margin-top:5px;padding:6px;border:1px solid #c8e6c9;border-radius:5px;';
  // v3.12.12 (Hasan): «جميع البيانات» is the default choice; «ترتيب الشركات فقط» stays available.
  qeMode.innerHTML = '<option value="rankings">بورصة قطر: ترتيب الشركات فقط</option><option value="all" selected>بورصة قطر: جميع البيانات</option>';
  bar.appendChild(qeMode);

  // Divider
  var divider = document.createElement('div');
  divider.style.cssText = 'display: flex; align-items: center; text-align: center; margin: 12px 0 10px; color: #6c757d; font-size: 11px;';
  divider.innerHTML = '<span style="flex: 1; border-bottom: 1px dashed #ced4da;"></span>' +
    '<span style="padding: 0 8px; font-weight: 500;">أو الصق خبر / جدول الإغلاق</span>' +
    '<span style="flex: 1; border-bottom: 1px dashed #ced4da;"></span>';
  bar.appendChild(divider);

  // Method 2: Paste Area
  var pasteBox = document.createElement('textarea');
  pasteBox.id = 'qna-stock-closing-paste-input';
  pasteBox.rows = 3;
  pasteBox.dir = 'rtl';
  pasteBox.placeholder = 'ضع خبر إغلاق البورصة هنا أو جدول الأسعار...';
  pasteBox.style.cssText = 'width: 100%; padding: 8px; border: 1px solid #ced4da; border-radius: 6px; background: #fdfdfd; font-size: 12px; resize: vertical; box-sizing: border-box; outline: none; margin-bottom: 8px; font-family: inherit;';
  bar.appendChild(pasteBox);

  var parseBtn = document.createElement('button');
  parseBtn.type = 'button';
  parseBtn.id = 'qna-stock-closing-parse-btn';
  parseBtn.style.cssText = 'width: 100%; padding: 7px 10px; background: #005ea6; color: #ffffff; border: none; border-radius: 6px; font-weight: 600; font-size: 12px; cursor: pointer; transition: background 0.2s;';
  parseBtn.textContent = '📋 استخراج وتعبئة البيانات من النص';

  parseBtn.addEventListener('mouseenter', function() { parseBtn.style.background = '#004982'; });
  parseBtn.addEventListener('mouseleave', function() { parseBtn.style.background = '#005ea6'; });

  bar.appendChild(parseBtn);

  // Status / Feedback Alert Box
  var statusDiv = document.createElement('div');
  statusDiv.id = 'qna-stock-closing-status-box';
  statusDiv.style.cssText = 'display: none; margin-top: 10px; padding: 8px 10px; border-radius: 6px; font-size: 11.5px; line-height: 1.4;';
  bar.appendChild(statusDiv);

  if (window.QNA?.installStockClosingGroupSource) {
    window.QNA.installStockClosingGroupSource(bar, container, statusDiv);
  } else {
    console.warn('[QNA] Al Majmoua ranking source module missing');
  }

  // Wire Button 1 (QNA Official Wire Fetch - Default)
  qnaBtn.addEventListener('click', function() {
    var isoDate = window.QNA && typeof window.QNA.getSelectedInfographicIsoDate === 'function'
      ? window.QNA.getSelectedInfographicIsoDate()
      : null;
    if (window.QNA && typeof window.QNA.fetchQnaStockArticleClient === 'function') {
      window.QNA.fetchQnaStockArticleClient('closing', qnaBtn, pasteBox, statusDiv, container, isoDate);
    }
  });

  // Wire Button 1.5 (Live Screen Fetch - Secondary)
  liveBtn.addEventListener('click', function() {
    var isoDate = window.QNA && typeof window.QNA.getSelectedInfographicIsoDate === 'function'
      ? window.QNA.getSelectedInfographicIsoDate()
      : null;
    if (window.QNA && typeof window.QNA.fetchStockClosingQeRankingsClient === 'function') {
      window.QNA.fetchStockClosingQeRankingsClient(liveBtn, statusDiv, container, isoDate, qeMode.value);
    } else {
      console.warn('[QNA] Qatar Stock Exchange ranking module missing');
    }
  });

  // Auto-parse on paste
  pasteBox.addEventListener('paste', function() {
    setTimeout(function() {
      if (pasteBox.value && pasteBox.value.trim().length > 15) {
        parseBtn.click();
      }
    }, 100);
  });

  // Wire Button 2 (Parse Pasted Text)
  parseBtn.addEventListener('click', function() {
    var rawText = pasteBox.value ? pasteBox.value.trim() : '';
    if (!rawText) {
      statusDiv.style.display = 'block';
      statusDiv.style.background = '#fff3cd';
      statusDiv.style.color = '#856404';
      statusDiv.textContent = 'يرجى لصق نص خبر الإغلاق في الصندوق أولاً.';
      return;
    }

    if (window.QNA && typeof window.QNA.parseStockClosingArticle === 'function') {
      var parsed = window.QNA.parseStockClosingArticle(rawText);
      if (parsed && parsed.ok) {
        var applied = window.QNA?.applyStockClosingData?.(parsed, container);
        if (!applied?.count) {
          statusDiv.style.display = 'block';
          statusDiv.style.background = '#fde8e8';
          statusDiv.style.color = '#c5192d';
          statusDiv.textContent = 'تعذر تعبئة حقول ختام البورصة؛ يرجى إعادة فتح القالب والمحاولة مجددًا.';
          return;
        }
        statusDiv.style.display = 'block';
        statusDiv.style.background = '#e6f7ec';
        statusDiv.style.color = '#0e703c';

        var summary = [];
        if (parsed.index) summary.push('المؤشر ' + parsed.index);
        if (parsed.change_points) summary.push('التغير ' + parsed.change_points);
        if (parsed.gainers && parsed.gainers.length) summary.push(parsed.gainers.length + ' شركات رابحة');
        if (parsed.losers && parsed.losers.length) summary.push(parsed.losers.length + ' شركات خاسرة');

        statusDiv.textContent = '✓ تم استخراج البيانات وتعبئتها بنجاح: (' + (summary.join(' | ') || 'تم تحديث الحقول') + ')';
      } else {
        statusDiv.style.display = 'block';
        statusDiv.style.background = '#fde8e8';
        statusDiv.style.color = '#c5192d';
        statusDiv.textContent = 'تعذر استخراج البيانات من النص المدخل. يرجى التأكد من محتوى الخبر.';
      }
    }
  });

  // Prepend to top of container
  container.prepend(bar);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installStockClosingLiveBar = installStockClosingLiveBar;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = installStockClosingLiveBar;
}
