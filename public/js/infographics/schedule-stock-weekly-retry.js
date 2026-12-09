// v3.10.67 — «بورصة قطر في أسبوع» is published every Thursday after the session closes (early afternoon).
// If the editor opens the template on Thursday before the exchange has published the week (route answers
// 404 «لم تنشر» or 409 «لم ينتهِ / ما زالت مفتوحة»), retry the automatic fill every 5 minutes until 20:00
// local time — only while: the template is still open, the card is still mounted, the same week is still
// selected, the week ends TODAY, and the fields are still empty (a typed value stops it). One timer at a time.
// One function per file (QNA rule).

function scheduleStockWeeklyRetry(bar, button, status, weekSelect) {
  if (!bar || !button || !status || !weekSelect) { console.warn('[QNA] Stock weekly retry controls missing'); return false; }
  if (bar.dataset.retrying === '1') return true;
  var code = button.dataset.lastStatus;
  if (code !== '404' && code !== '409') return false;
  var now = new Date();
  var today = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
  var weekEnd = weekSelect.value;
  if (weekEnd !== today) return false;

  bar.dataset.retrying = '1';
  var note = function () {
    status.style.display = 'block';
    status.style.background = '#fff8e1';
    status.style.color = '#7a5a00';
    status.textContent = '⏳ تقرير هذا الأسبوع يصدر بعد إغلاق جلسة الخميس. سيُعاد الجلب تلقائياً كل 5 دقائق (حتى الساعة 8 مساءً) — أو اضغط «جلب» في أي وقت.';
  };
  note();
  var timer = setInterval(async function () {
    var stillHere = document.body.contains(bar) && (window.state && window.state.template) === 'infographic-stock-weekly' && weekSelect.value === weekEnd;
    var indexInput = document.getElementById('info_field_index');
    var empty = indexInput && !indexInput.value.trim();
    if (!stillHere || !empty || new Date().getHours() >= 20) {
      clearInterval(timer);
      bar.dataset.retrying = '';
      return;
    }
    if (button.dataset.busy === '1' || !window.QNA || typeof window.QNA.fetchStockWeeklyClient !== 'function') return;
    var ok = await window.QNA.fetchStockWeeklyClient(button, status, weekSelect, { onlyIfEmpty: true });
    var again = button.dataset.lastStatus === '404' || button.dataset.lastStatus === '409';
    if (ok || !again) {
      clearInterval(timer);
      bar.dataset.retrying = '';
    } else {
      note();
    }
  }, 5 * 60 * 1000);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.scheduleStockWeeklyRetry = scheduleStockWeeklyRetry;
}
if (typeof module !== 'undefined' && module.exports) module.exports = scheduleStockWeeklyRetry;
