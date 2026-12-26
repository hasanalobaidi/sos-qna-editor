// «بورصة قطر في أسبوع» (infographic-qse-weekly): the data card on the right panel (under the date card).
// A week picker (the latest finished week first, from the editor's selected date) and one button that fills every field
// from the Qatar Stock Exchange WEEKLY trading report. When the template opens with empty fields the selected week is
// fetched automatically (and on Thursday, retried every 5 minutes until the exchange publishes it); a reopened or typed
// infographic is never overwritten. Choosing another week fetches it. Every value stays editable after filling.
// The Story and the English Instagram are made from this copy on export — they never fetch.
// The automatic Thursday job (server/infographics/qse-weekly-auto/) makes and saves all 3 sizes by itself.
// One function per file (Rule A1).

function installQseWeeklySyncBar(container) {
  if (!container) { console.warn('[QNA] «بورصة قطر في أسبوع»: sync container missing'); return; }
  if (container.querySelector('#qna-qse-weekly-bar')) return;
  const Q = window.QNA || {};

  const bar = document.createElement('div');
  bar.id = 'qna-qse-weekly-bar';
  bar.style.cssText = 'margin:0 0 16px 0;padding:14px;background:#ffffff;border:1.5px solid #8A1538;border-radius:10px;box-shadow:0 2px 6px rgba(0,0,0,0.06);font-family:inherit;direction:rtl;';

  const title = document.createElement('div');
  title.style.cssText = 'display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;gap:8px;';
  const titleText = document.createElement('span');
  titleText.style.cssText = 'font-weight:bold;font-size:14px;color:#8A1538;';
  titleText.textContent = '📊 تعبئة «بورصة قطر في أسبوع»';
  const badge = document.createElement('span');
  badge.style.cssText = 'font-size:11px;background:#f6e9ee;color:#8A1538;padding:2px 8px;border-radius:12px;font-weight:600;';
  badge.textContent = 'تلقائي + يدوي';
  title.append(titleText, badge);
  bar.appendChild(title);

  const weekLabel = document.createElement('label');
  weekLabel.htmlFor = 'qna-qse-weekly-week';
  weekLabel.style.cssText = 'display:block;font-size:12px;font-weight:600;margin-bottom:4px;color:#333;';
  weekLabel.textContent = 'الأسبوع (من الأحد إلى الخميس)';
  bar.appendChild(weekLabel);

  const weekSelect = document.createElement('select');
  weekSelect.id = 'qna-qse-weekly-week';
  weekSelect.style.cssText = 'width:100%;padding:7px;border:1px solid #d9b8c4;border-radius:6px;margin-bottom:8px;font:inherit;font-size:13px;';
  bar.appendChild(weekSelect);

  const fetchBtn = document.createElement('button');
  fetchBtn.type = 'button';
  fetchBtn.id = 'qna-qse-weekly-fetch-btn';
  fetchBtn.style.cssText = 'width:100%;padding:10px 12px;background:#8A1538;color:#ffffff;border:none;border-radius:6px;font-weight:bold;font-size:13px;cursor:pointer;';
  fetchBtn.textContent = '⚡ جلب من التقرير الأسبوعي لبورصة قطر';
  fetchBtn.title = 'يملأ المؤشر العام والتغيير وعدد الصفقات وحجم وقيمة التداول وعدد الشركات (ارتفاع / انخفاض / ثابت) وأكثر 5 شركات ربحاً وخسارة من التقرير الأسبوعي الرسمي لبورصة قطر';
  bar.appendChild(fetchBtn);

  // نشرة قنا + paste box, like the daily «اغلاق البورصة» card. QNA's weekly article holds only the change (points + %)
  // and the index level, so these fill only those (extractQseWeeklyArticleText) and never touch the other fields.
  const qnaBtn = document.createElement('button');
  qnaBtn.type = 'button';
  qnaBtn.id = 'qna-qse-weekly-qna-btn';
  qnaBtn.style.cssText = 'width:100%;margin-top:8px;padding:8px 12px;background:#f6e9ee;color:#8A1538;border:1px solid #d9b8c4;border-radius:6px;font-weight:600;font-size:12px;cursor:pointer;';
  qnaBtn.textContent = '📰 جلب من نشرة قنا (خبر الأسبوع: التغيير فقط)';
  qnaBtn.title = 'يبحث في نشرة قنا عن خبر بورصة قطر الأسبوعي (يُنشر مساء الخميس) ويعبّئ التغيير بالنقاط والنسبة، والمؤشر إذا ذُكر بدقة. لا يغيّر بقية الحقول.';
  bar.appendChild(qnaBtn);

  const divider = document.createElement('div');
  divider.style.cssText = 'display:flex;align-items:center;margin:12px 0 8px;color:#6c757d;font-size:11px;gap:8px;';
  const line = () => { const span = document.createElement('span'); span.style.cssText = 'flex:1;border-bottom:1px dashed #ced4da;'; return span; };
  const dividerText = document.createElement('span');
  dividerText.textContent = 'أو الصق خبر قنا الأسبوعي';
  divider.append(line(), dividerText, line());
  bar.appendChild(divider);

  const pasteBox = document.createElement('textarea');
  pasteBox.id = 'qna-qse-weekly-paste-input';
  pasteBox.rows = 3;
  pasteBox.dir = 'rtl';
  pasteBox.placeholder = 'ضع خبر قنا الأسبوعي لبورصة قطر هنا («أنهى مؤشر بورصة قطر تعاملات الأسبوع…»)';
  pasteBox.style.cssText = 'width:100%;padding:8px;border:1px solid #ced4da;border-radius:6px;background:#fdfdfd;font-size:12px;resize:vertical;box-sizing:border-box;margin-bottom:8px;font-family:inherit;';
  bar.appendChild(pasteBox);

  const parseBtn = document.createElement('button');
  parseBtn.type = 'button';
  parseBtn.id = 'qna-qse-weekly-parse-btn';
  parseBtn.style.cssText = 'width:100%;padding:7px 10px;background:#005ea6;color:#ffffff;border:none;border-radius:6px;font-weight:600;font-size:12px;cursor:pointer;';
  parseBtn.textContent = '📋 استخراج وتعبئة البيانات من النص';
  bar.appendChild(parseBtn);

  const note = document.createElement('div');
  note.style.cssText = 'margin-top:8px;font-size:11px;color:#6c757d;line-height:1.5;';
  note.textContent = 'المصدر الأساسي: التقرير الأسبوعي الرسمي لبورصة قطر (qe.com.qa) — يعبّئ كل الحقول، ويصدر كل خميس بعد إغلاق الجلسة ظهراً؛ إذا فُتح القالب قبل ذلك يُعاد الجلب تلقائياً كل 5 دقائق. خبر قنا الأسبوعي (زر نشرة قنا أو اللصق) يعبّئ التغيير فقط. كل الحقول قابلة للتعديل بعد التعبئة. عند التصدير تُصدَّر معه نسخة الستوري والنسخة الإنجليزية بالبيانات نفسها. يُنشأ تلقائياً كل خميس ويُحفظ في أرشيف الانفوجرافيك (حسب إعداد «الثوابت الآلية» في لوحة الإدارة).';
  bar.appendChild(note);

  const status = document.createElement('div');
  status.id = 'qna-qse-weekly-status-box';
  status.style.cssText = 'display:none;margin-top:10px;padding:8px 10px;border-radius:6px;font-size:11.5px;line-height:1.5;';
  bar.appendChild(status);

  const count = typeof Q.fillQseWeeklyWeekOptions === 'function' ? Q.fillQseWeeklyWeekOptions(weekSelect) : 0;
  if (!count) {
    fetchBtn.disabled = true;
    status.style.display = 'block';
    status.style.background = '#fff3cd';
    status.style.color = '#856404';
    status.textContent = 'تعذّر قراءة التاريخ المحدد في المحرر؛ اختر التاريخ أولاً.';
  }

  const run = runOptions => {
    if (window.QNA && typeof window.QNA.fetchQseWeeklyClient === 'function') {
      return window.QNA.fetchQseWeeklyClient(fetchBtn, status, weekSelect, runOptions);
    }
    console.warn('[QNA] fetchQseWeeklyClient missing');
    return Promise.resolve(false);
  };
  fetchBtn.addEventListener('click', () => { run(); });
  weekSelect.addEventListener('change', () => { run(); });
  qnaBtn.addEventListener('click', () => {
    if (window.QNA && typeof window.QNA.fetchQnaQseWeeklyArticleClient === 'function') window.QNA.fetchQnaQseWeeklyArticleClient(qnaBtn, status, weekSelect, pasteBox);
    else console.warn('[QNA] fetchQnaQseWeeklyArticleClient missing');
  });
  parseBtn.addEventListener('click', () => {
    if (window.QNA && typeof window.QNA.extractQseWeeklyArticleText === 'function') window.QNA.extractQseWeeklyArticleText(pasteBox.value, status, 'من النص الملصق');
    else console.warn('[QNA] extractQseWeeklyArticleText missing');
  });
  // Same as the daily card: a pasted article is read at once.
  pasteBox.addEventListener('paste', () => {
    setTimeout(() => { if (pasteBox.value.trim().length > 15) parseBtn.click(); }, 100);
  });

  container.prepend(bar);

  // Automatic fill when the template opens empty. Waits (max 6 s) for the left-panel inputs to exist.
  if (count) {
    const started = Date.now();
    const timer = setInterval(() => {
      if (!document.body.contains(bar) || (window.state && window.state.template) !== 'infographic-qse-weekly' || Date.now() - started > 6000) {
        clearInterval(timer);
        return;
      }
      const indexInput = document.getElementById('info_field_index');
      if (!indexInput) return;
      clearInterval(timer);
      if (indexInput.value.trim()) return;
      Promise.resolve(run({ onlyIfEmpty: true })).then(ok => {
        if (!ok && window.QNA && typeof window.QNA.scheduleQseWeeklyRetry === 'function') {
          window.QNA.scheduleQseWeeklyRetry(bar, fetchBtn, status, weekSelect);
        }
      });
    }, 200);
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installQseWeeklySyncBar = installQseWeeklySyncBar;
}
if (typeof module !== 'undefined' && module.exports) module.exports = installQseWeeklySyncBar;
