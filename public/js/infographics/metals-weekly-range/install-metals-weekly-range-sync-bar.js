// v3.13.62 — «أسعار المعادن في الأسبوع» (redesign, infographic-metals-weekly): the data card on the right panel.
// A week picker (latest finished Sunday–Thursday week first — the «بورصة قطر في أسبوع» list), one «جلب» button that
// fills the 11 values from Sunday's and Thursday's نشرة قنا bulletins (QNB sell prices), and a check line comparing them
// with QNA's official weekly gold article (re-checked every 10 min on the Thursday until it appears, until 16:00).
// Opening with empty fields fetches by itself; a reopened or typed infographic is never overwritten. Same element ids
// as the first version (#qna-metals-weekly-week / -fetch-btn / -status-box) so its date sync keeps working.
// One function per file (Rule A1).

function installMetalsWeeklyRangeSyncBar(container) {
  if (!container) { console.warn('[QNA] «أسعار المعادن في الأسبوع»: sync container missing'); return; }
  if (container.querySelector('#qna-metals-weekly-bar')) return;
  const Q = window.QNA || {};
  const el = (tag, css, text) => { const node = document.createElement(tag); if (css) node.style.cssText = css; if (text) node.textContent = text; return node; };
  const bar = el('div', 'margin:0 0 16px 0;padding:14px;background:#ffffff;border:1.5px solid #8A1538;border-radius:10px;box-shadow:0 2px 6px rgba(0,0,0,0.06);font-family:inherit;direction:rtl;');
  bar.id = 'qna-metals-weekly-bar';
  bar.dataset.design = 'range';
  const title = el('div', 'display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;gap:8px;');
  title.append(el('span', 'font-weight:bold;font-size:14px;color:#8A1538;', '🥇 تعبئة «أسعار المعادن في الأسبوع»'),
    el('span', 'font-size:11px;background:#f6e9ee;color:#8A1538;padding:2px 8px;border-radius:12px;font-weight:600;', 'تلقائي + يدوي'));
  bar.appendChild(title);
  const weekLabel = el('label', 'display:block;font-size:12px;font-weight:600;margin-bottom:4px;color:#333;', 'الأسبوع (من الأحد إلى الخميس)');
  weekLabel.htmlFor = 'qna-metals-weekly-week';
  bar.appendChild(weekLabel);
  const weekSelect = el('select', 'width:100%;padding:7px;border:1px solid #d9b8c4;border-radius:6px;margin-bottom:8px;font:inherit;font-size:13px;');
  weekSelect.id = 'qna-metals-weekly-week';
  bar.appendChild(weekSelect);
  const fetchBtn = el('button', 'width:100%;padding:10px 12px;background:#8A1538;color:#ffffff;border:none;border-radius:6px;font-weight:bold;font-size:13px;cursor:pointer;', '📰 جلب من نشرة قنا الرسمية (الأحد ← الخميس)');
  fetchBtn.type = 'button';
  fetchBtn.id = 'qna-metals-weekly-fetch-btn';
  fetchBtn.title = 'بداية الأسبوع = سعر البيع في نشرة الأحد، نهاية الأسبوع = سعر البيع في نشرة الخميس، ونسبة التغير بينهما — كما يحسبها خبر قنا الأسبوعي';
  bar.appendChild(fetchBtn);
  bar.appendChild(el('div', 'margin-top:8px;font-size:11px;color:#6c757d;line-height:1.5;',
    'المصدر: نشرة قنا «أسعار العملات والمعادن الثمينة مقابل الدولار الأمريكي» (بيانات بنك قطر الوطني، سعر البيع): بداية الأسبوع من نشرة الأحد ونهايته من نشرة الخميس (أقرب يوم عمل في الأسبوع عند العطلة الرسمية). نسبة التغير = (الخميس − الأحد) ÷ الأحد، بخانتين عشريتين كما في قنا. يُقارن تلقائياً بخبر قنا الأسبوعي الرسمي لأسعار الذهب. كل الحقول قابلة للتعديل.'));
  const status = el('div', 'display:none;margin-top:10px;padding:8px 10px;border-radius:6px;font-size:11.5px;line-height:1.5;');
  status.id = 'qna-metals-weekly-status-box';
  bar.appendChild(status);
  const checkBox = el('div', 'display:none;margin-top:8px;padding:8px 10px;border-radius:6px;font-size:11.5px;line-height:1.6;');
  checkBox.id = 'qna-metals-weekly-article-check';
  bar.appendChild(checkBox);
  const count = typeof Q.fillQseWeeklyWeekOptions === 'function' ? Q.fillQseWeeklyWeekOptions(weekSelect) : 0;
  if (!count) {
    fetchBtn.disabled = true;
    status.style.cssText += 'display:block;background:#fff3cd;color:#856404;';
    status.textContent = 'تعذّر قراءة التاريخ المحدد في المحرر؛ اختر التاريخ أولاً.';
  }
  const run = runOptions => (window.QNA && typeof window.QNA.fetchMetalsWeeklyRangeClient === 'function')
    ? Promise.resolve(window.QNA.fetchMetalsWeeklyRangeClient(fetchBtn, status, weekSelect, checkBox, runOptions)).then(r => {
      if (window.QNA.scheduleMetalsWeeklyArticleCheck) window.QNA.scheduleMetalsWeeklyArticleCheck(bar, fetchBtn, status, weekSelect, checkBox);
      return r;
    })
    : (console.warn('[QNA] fetchMetalsWeeklyRangeClient missing'), Promise.resolve({ filled: false }));
  fetchBtn.addEventListener('click', () => { run(); });
  weekSelect.addEventListener('change', () => { run(); });
  container.prepend(bar);
  if (count) {
    const started = Date.now();
    const timer = setInterval(() => {
      if (!document.body.contains(bar) || (window.state && window.state.template) !== 'infographic-metals-weekly' || Date.now() - started > 6000) { clearInterval(timer); return; }
      const gold = document.getElementById('info_field_end1');
      if (!gold) return;
      clearInterval(timer);
      run({ onlyIfEmpty: true });
    }, 200);
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installMetalsWeeklyRangeSyncBar = installMetalsWeeklyRangeSyncBar;
}
if (typeof module !== 'undefined' && module.exports) module.exports = installMetalsWeeklyRangeSyncBar;
