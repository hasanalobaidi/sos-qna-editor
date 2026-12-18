// «التداولات العقارية الأسبوعية» (infographic-realestate-weekly): the data card on the right panel (under the date card).
// A week picker (defaulting to the contract week published on the most recent Thursday), a primary button that fills all
// 11 fields from the Ministry of Justice weekly Real Estate Registration CSVs (moj.gov.qa), a secondary «نشرة قنا» button
// and paste box for QNA's weekly Real Estate bulletin (fills total_value and week_range). Opening the template with empty
// fields fetches the selected week automatically; a reopened or typed infographic is never overwritten.
// One function per file (Rule A1).

function installRealestateWeeklySyncBar(container) {
  if (!container) { console.warn('[QNA] «التداولات العقارية الأسبوعية»: sync container missing'); return; }
  if (container.querySelector('#qna-realestate-weekly-bar')) return;
  const Q = window.QNA || {};
  const el = (tag, css, text) => {
    const node = document.createElement(tag);
    if (css) node.style.cssText = css;
    if (text) node.textContent = text;
    return node;
  };

  const bar = el('div', 'margin:0 0 16px 0;padding:14px;background:#ffffff;border:1.5px solid #8A1538;border-radius:10px;box-shadow:0 2px 6px rgba(0,0,0,0.06);font-family:inherit;direction:rtl;');
  bar.id = 'qna-realestate-weekly-bar';

  const title = el('div', 'display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;gap:8px;');
  title.append(
    el('span', 'font-weight:bold;font-size:14px;color:#8A1538;', '🏢 تعبئة «التداولات العقارية الأسبوعية»'),
    el('span', 'font-size:11px;background:#f6e9ee;color:#8A1538;padding:2px 8px;border-radius:12px;font-weight:600;', 'تلقائي + يدوي')
  );
  bar.appendChild(title);

  const weekLabel = el('label', 'display:block;font-size:12px;font-weight:600;margin-bottom:4px;color:#333;', 'الأسبوع (من الأحد إلى الخميس — تصدر نشرته يوم الخميس التالي)');
  weekLabel.htmlFor = 'qna-realestate-weekly-week';
  bar.appendChild(weekLabel);

  const weekSelect = el('select', 'width:100%;padding:7px;border:1px solid #d9b8c4;border-radius:6px;margin-bottom:8px;font:inherit;font-size:13px;');
  weekSelect.id = 'qna-realestate-weekly-week';
  bar.appendChild(weekSelect);

  const fetchBtn = el('button', 'width:100%;padding:10px 12px;background:#8A1538;color:#ffffff;border:none;border-radius:6px;font-weight:bold;font-size:13px;cursor:pointer;', '🏛️ جلب من النشرة الأسبوعية لوزارة العدل (كل الحقول)');
  fetchBtn.type = 'button';
  fetchBtn.id = 'qna-realestate-weekly-fetch-btn';
  fetchBtn.title = 'يملأ جميع حقول الانفوجرافيك الـ11 من النشرة الأسبوعية الرسمية للتسجيل العقاري بوزارة العدل (عقود البيع + الوحدات السكنية)';
  bar.appendChild(fetchBtn);

  const qnaBtn = el('button', 'width:100%;margin-top:8px;padding:8px 12px;background:#f6e9ee;color:#8A1538;border:1px solid #d9b8c4;border-radius:6px;font-weight:600;font-size:12px;cursor:pointer;', '📰 جلب من نشرة قنا (خبر الأسبوع: الإجمالي والفترة)');
  qnaBtn.type = 'button';
  qnaBtn.id = 'qna-realestate-weekly-qna-btn';
  qnaBtn.title = 'يبحث في نشرة قنا عن خبر التداولات العقارية الأسبوعي ويعبّئ إجمالي قيمة التداولات وفترة الأسبوع';
  bar.appendChild(qnaBtn);

  const divider = el('div', 'display:flex;align-items:center;margin:12px 0 8px;color:#6c757d;font-size:11px;gap:8px;');
  divider.append(el('span', 'flex:1;border-bottom:1px dashed #ced4da;'), el('span', '', 'أو الصق خبر قنا الأسبوعي'), el('span', 'flex:1;border-bottom:1px dashed #ced4da;'));
  bar.appendChild(divider);

  const pasteBox = el('textarea', 'width:100%;padding:8px;border:1px solid #ced4da;border-radius:6px;background:#fdfdfd;font-size:12px;resize:vertical;box-sizing:border-box;margin-bottom:8px;font-family:inherit;');
  pasteBox.id = 'qna-realestate-weekly-paste-input';
  pasteBox.rows = 3;
  pasteBox.dir = 'rtl';
  pasteBox.placeholder = 'ضع خبر قنا الأسبوعي للتداولات العقارية هنا («بلغ حجم تداول العقارات في عقود البيع المسجلة لدى إدارة التسجيل العقاري بوزارة العدل…»)';
  bar.appendChild(pasteBox);

  const parseBtn = el('button', 'width:100%;padding:7px 10px;background:#005ea6;color:#ffffff;border:none;border-radius:6px;font-weight:600;font-size:12px;cursor:pointer;', '📋 استخراج وتعبئة البيانات من النص');
  parseBtn.type = 'button';
  parseBtn.id = 'qna-realestate-weekly-parse-btn';
  bar.appendChild(parseBtn);

  bar.appendChild(el('div', 'margin-top:8px;font-size:11px;color:#6c757d;line-height:1.5;',
    'المصدر الأساسي: النشرة الأسبوعية لإدارة التسجيل العقاري بوزارة العدل (moj.gov.qa) — تعبّئ جميع الحقول الـ12 (إجمالي التداولات، عدد الصفقات، أعلى البلديات قيمةً وصفقات، وتوزيع الصفقات حسب نوع العقار)، وتصدر كل خميس للأسبوع المنتهي الخميس السابق. خبر قنا النصي يعبّئ الإجمالي وفترة الأسبوع فقط. كل الحقول قابلة للتعديل بعد التعبئة التلقائية عند فتح القالب، وعند التصدير تُصدَّر معه نسخة الستوري بالبيانات نفسها.'));

  const status = el('div', 'display:none;margin-top:10px;padding:8px 10px;border-radius:6px;font-size:11.5px;line-height:1.5;');
  status.id = 'qna-realestate-weekly-status-box';
  bar.appendChild(status);

  const count = typeof Q.fillRealestateWeeklyWeekOptions === 'function' ? Q.fillRealestateWeeklyWeekOptions(weekSelect) : 0;
  if (!count) {
    fetchBtn.disabled = true;
    status.style.cssText += 'display:block;background:#fff3cd;color:#856404;';
    status.textContent = 'تعذّر قراءة التاريخ المحدد في المحرر؛ اختر التاريخ أولاً.';
  }

  const run = runOptions => (window.QNA && typeof window.QNA.fetchRealestateWeeklyClient === 'function')
    ? window.QNA.fetchRealestateWeeklyClient(fetchBtn, status, weekSelect, runOptions)
    : (console.warn('[QNA] fetchRealestateWeeklyClient missing'), Promise.resolve(false));

  fetchBtn.addEventListener('click', () => { run(); });
  weekSelect.addEventListener('change', () => { run(); });
  qnaBtn.addEventListener('click', () => {
    if (window.QNA && typeof window.QNA.fetchQnaRealestateWeeklyArticleClient === 'function') {
      window.QNA.fetchQnaRealestateWeeklyArticleClient(qnaBtn, status, weekSelect, pasteBox);
    } else {
      console.warn('[QNA] fetchQnaRealestateWeeklyArticleClient missing');
    }
  });
  parseBtn.addEventListener('click', () => {
    if (window.QNA && typeof window.QNA.extractRealestateWeeklyArticleText === 'function') {
      window.QNA.extractRealestateWeeklyArticleText(pasteBox.value, status, 'من النص الملصق', weekSelect);
    } else {
      console.warn('[QNA] extractRealestateWeeklyArticleText missing');
    }
  });
  pasteBox.addEventListener('paste', () => {
    setTimeout(() => { if (pasteBox.value.trim().length > 15) parseBtn.click(); }, 100);
  });

  container.prepend(bar);

  if (count) {
    const started = Date.now();
    const timer = setInterval(() => {
      if (!document.body.contains(bar) || (window.state && window.state.template) !== 'infographic-realestate-weekly' || Date.now() - started > 6000) {
        clearInterval(timer);
        return;
      }
      const totalInput = document.getElementById('info_field_total_value');
      if (!totalInput) return;
      clearInterval(timer);
      if (totalInput.value.trim()) return;
      Promise.resolve(run({ onlyIfEmpty: true, fallbackToLatestAvailable: true, pasteBox })).then(ok => {
        if (!ok && window.QNA && typeof window.QNA.scheduleRealestateWeeklyRetry === 'function') {
          window.QNA.scheduleRealestateWeeklyRetry(bar, fetchBtn, status, weekSelect);
        } else if (ok && window.QNA && typeof window.QNA.watchRealestateWeeklyNewerWeek === 'function') {
          // v3.14.17: filled from an older week (fallback) on a publication Thursday → auto-update to the newest week when the
          // Ministry publishes it (or a note if the user already changed a number).
          window.QNA.watchRealestateWeeklyNewerWeek(bar, status, weekSelect, { button: fetchBtn });
        }
      });
    }, 200);
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installRealestateWeeklySyncBar = installRealestateWeeklySyncBar;
}
if (typeof module !== 'undefined' && module.exports) module.exports = installRealestateWeeklySyncBar;
