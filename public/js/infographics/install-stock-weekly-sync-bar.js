// v3.10.67 — «بورصة قطر في أسبوع»: the data card on the right panel (under the date).
// A week picker (the latest finished week first, from the editor's selected date) and one button that
// fills every field from the Qatar Stock Exchange weekly trading report. When the template opens with
// empty fields the latest week is fetched automatically; a reopened/typed infographic is never overwritten.
// Every value stays editable after filling.
// One function per file (QNA rule).

function installStockWeeklySyncBar(container) {
  if (!container) { console.warn('[QNA] Stock weekly sync container missing'); return; }
  if (container.querySelector('#qna-stock-weekly-bar')) return;

  var bar = document.createElement('div');
  bar.id = 'qna-stock-weekly-bar';
  bar.style.cssText = 'margin:0 0 16px 0;padding:14px;background:#ffffff;border:1.5px solid #8A1538;border-radius:10px;box-shadow:0 2px 6px rgba(0,0,0,0.06);font-family:inherit;direction:rtl;';

  var title = document.createElement('div');
  title.style.cssText = 'display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;gap:8px;';
  var titleText = document.createElement('span');
  titleText.style.cssText = 'font-weight:bold;font-size:14px;color:#8A1538;';
  titleText.textContent = '📊 تعبئة «بورصة قطر في أسبوع»';
  var badge = document.createElement('span');
  badge.style.cssText = 'font-size:11px;background:#f6e9ee;color:#8A1538;padding:2px 8px;border-radius:12px;font-weight:600;';
  badge.textContent = 'تلقائي + يدوي';
  title.append(titleText, badge);
  bar.appendChild(title);

  var weekLabel = document.createElement('label');
  weekLabel.htmlFor = 'qna-stock-weekly-week';
  weekLabel.style.cssText = 'display:block;font-size:12px;font-weight:600;margin-bottom:4px;color:#333;';
  weekLabel.textContent = 'الأسبوع (من الأحد إلى الخميس)';
  bar.appendChild(weekLabel);

  var weekSelect = document.createElement('select');
  weekSelect.id = 'qna-stock-weekly-week';
  weekSelect.style.cssText = 'width:100%;padding:7px;border:1px solid #d9b8c4;border-radius:6px;margin-bottom:8px;font:inherit;font-size:13px;';
  var selectedIso = window.QNA && typeof window.QNA.getSelectedInfographicIsoDate === 'function' ? window.QNA.getSelectedInfographicIsoDate() : '';
  var weeks = window.QNA && typeof window.QNA.getStockWeeklyWeekOptions === 'function' ? window.QNA.getStockWeeklyWeekOptions(selectedIso, 8) : [];
  weeks.forEach(function (week) {
    var option = document.createElement('option');
    option.value = week.weekEnd;
    option.textContent = week.label;
    weekSelect.appendChild(option);
  });
  bar.appendChild(weekSelect);

  var fetchBtn = document.createElement('button');
  fetchBtn.type = 'button';
  fetchBtn.id = 'qna-stock-weekly-fetch-btn';
  fetchBtn.style.cssText = 'width:100%;padding:10px 12px;background:#8A1538;color:#ffffff;border:none;border-radius:6px;font-weight:bold;font-size:13px;cursor:pointer;';
  fetchBtn.textContent = '⚡ جلب من التقرير الأسبوعي لبورصة قطر';
  fetchBtn.title = 'يملأ المؤشر العام والتغيير وحجم وقيمة التداول وعدد الصفقات وأكثر 5 شركات ربحاً وخسارة وعدد الشركات من التقرير الأسبوعي الرسمي لبورصة قطر';
  bar.appendChild(fetchBtn);

  var note = document.createElement('div');
  note.style.cssText = 'margin-top:8px;font-size:11px;color:#6c757d;line-height:1.5;';
  note.textContent = 'المصدر: التقرير الأسبوعي الرسمي لبورصة قطر (qe.com.qa). يصدر كل خميس بعد إغلاق الجلسة ظهراً؛ إذا فُتح القالب قبل ذلك يُعاد الجلب تلقائياً كل 5 دقائق. كل الحقول قابلة للتعديل بعد التعبئة.';
  bar.appendChild(note);

  var status = document.createElement('div');
  status.id = 'qna-stock-weekly-status-box';
  status.style.cssText = 'display:none;margin-top:10px;padding:8px 10px;border-radius:6px;font-size:11.5px;line-height:1.5;';
  bar.appendChild(status);

  if (!weeks.length) {
    fetchBtn.disabled = true;
    status.style.display = 'block';
    status.style.background = '#fff3cd';
    status.style.color = '#856404';
    status.textContent = 'تعذّر قراءة التاريخ المحدد في المحرر؛ اختر التاريخ أولاً.';
  }

  var run = function (options) {
    if (window.QNA && typeof window.QNA.fetchStockWeeklyClient === 'function') {
      return window.QNA.fetchStockWeeklyClient(fetchBtn, status, weekSelect, options);
    }
    console.warn('[QNA] fetchStockWeeklyClient missing');
    return Promise.resolve(false);
  };
  fetchBtn.addEventListener('click', function () { run(); });
  weekSelect.addEventListener('change', function () { run(); });

  container.prepend(bar);

  // Automatic fill when the template opens empty. Waits (max 6 s) for the left-panel inputs to exist.
  if (weeks.length) {
    var started = Date.now();
    var timer = setInterval(function () {
      if (!document.body.contains(bar) || (window.state && window.state.template) !== 'infographic-stock-weekly' || Date.now() - started > 6000) {
        clearInterval(timer);
        return;
      }
      var indexInput = document.getElementById('info_field_index');
      if (!indexInput) return;
      clearInterval(timer);
      if (indexInput.value.trim()) return;
      // On Thursday before the exchange publishes the week, keep trying every 5 minutes (schedule-stock-weekly-retry.js).
      Promise.resolve(run({ onlyIfEmpty: true })).then(function (ok) {
        if (!ok && window.QNA && typeof window.QNA.scheduleStockWeeklyRetry === 'function') {
          window.QNA.scheduleStockWeeklyRetry(bar, fetchBtn, status, weekSelect);
        }
      });
    }, 200);
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installStockWeeklySyncBar = installStockWeeklySyncBar;
}
if (typeof module !== 'undefined' && module.exports) module.exports = installStockWeeklySyncBar;
