// «بورصة قطر في أسبوع» (infographic-qse-weekly): the exchange publishes the week on Thursday after the session closes.
// When the template opens on Thursday before that (route 404 «لم تنشر» / 409 «لم ينتهِ / ما زالت مفتوحة»), retry the
// automatic fill every 5 minutes until 20:00 local time — only while the template is still open, the card is still
// mounted, the same week is still selected, the week ends TODAY and the fields are still empty (a typed value stops it).
// One timer at a time. Same rule as the old weekly template (schedule-stock-weekly-retry.js), for the new id.
// One function per file (Rule A1).

function scheduleQseWeeklyRetry(bar, button, status, weekSelect) {
  if (!bar || !button || !status || !weekSelect) { console.warn('[QNA] «بورصة قطر في أسبوع»: retry controls missing'); return false; }
  if (bar.dataset.retrying === '1') return true;
  const code = button.dataset.lastStatus;
  if (code !== '404' && code !== '409') return false;
  const now = new Date();
  const today = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
  const weekEnd = weekSelect.value;
  if (weekEnd !== today) return false;

  bar.dataset.retrying = '1';
  const note = () => {
    status.style.display = 'block';
    status.style.background = '#fff8e1';
    status.style.color = '#7a5a00';
    status.textContent = '⏳ تقرير هذا الأسبوع يصدر بعد إغلاق جلسة الخميس. سيُعاد الجلب تلقائياً كل 5 دقائق (حتى الساعة 8 مساءً) — أو اضغط «جلب» في أي وقت.';
  };
  note();
  const timer = setInterval(async () => {
    const stillHere = document.body.contains(bar) && (window.state && window.state.template) === 'infographic-qse-weekly' && weekSelect.value === weekEnd;
    const indexInput = document.getElementById('info_field_index');
    const empty = indexInput && !indexInput.value.trim();
    if (!stillHere || !empty || new Date().getHours() >= 20) {
      clearInterval(timer);
      bar.dataset.retrying = '';
      return;
    }
    if (button.dataset.busy === '1' || !window.QNA || typeof window.QNA.fetchQseWeeklyClient !== 'function') return;
    const ok = await window.QNA.fetchQseWeeklyClient(button, status, weekSelect, { onlyIfEmpty: true });
    const again = button.dataset.lastStatus === '404' || button.dataset.lastStatus === '409';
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
  window.QNA.scheduleQseWeeklyRetry = scheduleQseWeeklyRetry;
}
if (typeof module !== 'undefined' && module.exports) module.exports = scheduleQseWeeklyRetry;
