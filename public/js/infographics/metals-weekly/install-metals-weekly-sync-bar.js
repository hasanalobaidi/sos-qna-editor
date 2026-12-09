// «أسعار المعادن في الأسبوع» (infographic-metals-weekly): the data card on the right panel (under the date card).
// A week picker (the latest finished Sunday–Thursday week first, from the editor's selected date — the same list as
// «بورصة قطر في أسبوع»), a «نشرة قنا» button for that week's THURSDAY bulletin and a paste box, like the daily metals
// card. Opening the template with empty prices fetches the selected week by itself (on the Thursday: retried every
// 10 minutes until 14:00); a reopened or typed infographic is never overwritten. The Story is made from this copy on
// export. The automatic Thursday job (server/infographics/metals-weekly-auto/) makes and saves both by itself.
// One function per file (Rule A1).

function installMetalsWeeklySyncBar(container) {
  if (!container) { console.warn('[QNA] «أسعار المعادن في الأسبوع»: sync container missing'); return; }
  if (container.querySelector('#qna-metals-weekly-bar')) return;
  const Q = window.QNA || {};
  const el = (tag, css, text) => { const node = document.createElement(tag); if (css) node.style.cssText = css; if (text) node.textContent = text; return node; };

  const bar = el('div', 'margin:0 0 16px 0;padding:14px;background:#ffffff;border:1.5px solid #8A1538;border-radius:10px;box-shadow:0 2px 6px rgba(0,0,0,0.06);font-family:inherit;direction:rtl;');
  bar.id = 'qna-metals-weekly-bar';
  const title = el('div', 'display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;gap:8px;');
  title.append(el('span', 'font-weight:bold;font-size:14px;color:#8A1538;', '🥇 تعبئة «أسعار المعادن في الأسبوع»'),
    el('span', 'font-size:11px;background:#f6e9ee;color:#8A1538;padding:2px 8px;border-radius:12px;font-weight:600;', 'تلقائي + يدوي'));
  bar.appendChild(title);

  const weekLabel = el('label', 'display:block;font-size:12px;font-weight:600;margin-bottom:4px;color:#333;', 'الأسبوع (تُؤخذ أسعار يوم الخميس)');
  weekLabel.htmlFor = 'qna-metals-weekly-week';
  bar.appendChild(weekLabel);
  const weekSelect = el('select', 'width:100%;padding:7px;border:1px solid #d9b8c4;border-radius:6px;margin-bottom:8px;font:inherit;font-size:13px;');
  weekSelect.id = 'qna-metals-weekly-week';
  bar.appendChild(weekSelect);

  const fetchBtn = el('button', 'width:100%;padding:10px 12px;background:#8A1538;color:#ffffff;border:none;border-radius:6px;font-weight:bold;font-size:13px;cursor:pointer;', '📰 جلب من نشرة قنا الرسمية (أسعار يوم الخميس)');
  fetchBtn.type = 'button';
  fetchBtn.id = 'qna-metals-weekly-fetch-btn';
  fetchBtn.title = 'يملأ أسعار الشراء والبيع للذهب والفضة والبلاتين من نشرة قنا (بنك قطر الوطني) ليوم الخميس من الأسبوع المختار، مع تاريخ ذلك اليوم';
  bar.appendChild(fetchBtn);

  const divider = el('div', 'display:flex;align-items:center;margin:12px 0 8px;color:#6c757d;font-size:11px;gap:8px;');
  divider.append(el('span', 'flex:1;border-bottom:1px dashed #ced4da;'), el('span', '', 'أو الصق نشرة الخميس'), el('span', 'flex:1;border-bottom:1px dashed #ced4da;'));
  bar.appendChild(divider);
  const pasteBox = el('textarea', 'width:100%;padding:8px;border:1px solid #ced4da;border-radius:6px;background:#fdfdfd;font-size:12px;resize:vertical;box-sizing:border-box;margin-bottom:8px;font-family:inherit;');
  pasteBox.id = 'qna-metals-weekly-paste-input';
  pasteBox.rows = 3;
  pasteBox.dir = 'rtl';
  pasteBox.placeholder = 'ضع نشرة قنا «أسعار العملات والمعادن الثمينة مقابل الدولار» ليوم الخميس هنا...';
  bar.appendChild(pasteBox);
  const parseBtn = el('button', 'width:100%;padding:7px 10px;background:#005ea6;color:#ffffff;border:none;border-radius:6px;font-weight:600;font-size:12px;cursor:pointer;', '📋 استخراج وتعبئة البيانات من النص');
  parseBtn.type = 'button';
  parseBtn.id = 'qna-metals-weekly-parse-btn';
  bar.appendChild(parseBtn);

  bar.appendChild(el('div', 'margin-top:8px;font-size:11px;color:#6c757d;line-height:1.5;',
    'المصدر: نشرة قنا لأسعار العملات والمعادن الثمينة (بيانات بنك قطر الوطني) ليوم الخميس — آخر يوم عمل في الأسبوع. تصدر صباحاً؛ إذا فُتح القالب يوم الخميس قبل صدورها يُعاد الجلب تلقائياً كل 10 دقائق حتى الساعة 2 ظهراً. كل الحقول قابلة للتعديل. عند التصدير تُصدَّر معه نسخة الستوري. يُنشأ تلقائياً كل خميس ويُحفظ في أرشيف الانفوجرافيك (حسب إعداد «الثوابت الآلية» في لوحة الإدارة).'));
  const status = el('div', 'display:none;margin-top:10px;padding:8px 10px;border-radius:6px;font-size:11.5px;line-height:1.5;');
  status.id = 'qna-metals-weekly-status-box';
  bar.appendChild(status);

  const count = typeof Q.fillQseWeeklyWeekOptions === 'function' ? Q.fillQseWeeklyWeekOptions(weekSelect) : 0;
  if (!count) {
    fetchBtn.disabled = true;
    status.style.cssText += 'display:block;background:#fff3cd;color:#856404;';
    status.textContent = 'تعذّر قراءة التاريخ المحدد في المحرر؛ اختر التاريخ أولاً.';
  }
  const run = runOptions => (window.QNA && typeof window.QNA.fetchMetalsWeeklyClient === 'function')
    ? window.QNA.fetchMetalsWeeklyClient(fetchBtn, status, weekSelect, runOptions)
    : (console.warn('[QNA] fetchMetalsWeeklyClient missing'), Promise.resolve(false));
  fetchBtn.addEventListener('click', () => { run(); });
  weekSelect.addEventListener('change', () => { run(); });
  parseBtn.addEventListener('click', () => {
    if (window.QNA && typeof window.QNA.extractMetalsWeeklyText === 'function') window.QNA.extractMetalsWeeklyText(pasteBox.value, status, weekSelect);
    else console.warn('[QNA] extractMetalsWeeklyText missing');
  });
  pasteBox.addEventListener('paste', () => { setTimeout(() => { if (pasteBox.value.trim().length > 15) parseBtn.click(); }, 100); });

  container.prepend(bar);

  if (count) {
    const started = Date.now();
    const timer = setInterval(() => {
      if (!document.body.contains(bar) || (window.state && window.state.template) !== 'infographic-metals-weekly' || Date.now() - started > 6000) { clearInterval(timer); return; }
      const gold = document.getElementById('info_field_buy1');
      if (!gold) return;
      clearInterval(timer);
      if (gold.value.trim()) return;
      Promise.resolve(run({ onlyIfEmpty: true })).then(ok => {
        if (!ok && window.QNA && typeof window.QNA.scheduleMetalsWeeklyRetry === 'function') window.QNA.scheduleMetalsWeeklyRetry(bar, fetchBtn, status, weekSelect);
      });
    }, 200);
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installMetalsWeeklySyncBar = installMetalsWeeklySyncBar;
}
if (typeof module !== 'undefined' && module.exports) module.exports = installMetalsWeeklySyncBar;
