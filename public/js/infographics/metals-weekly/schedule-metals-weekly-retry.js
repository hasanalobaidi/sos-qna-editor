// «أسعار المعادن في الأسبوع»: when the template opens on the Thursday itself before QNA's metals bulletin is out
// (~08:10–08:35 Qatar), retry the automatic fill every 10 minutes until 14:00 local time (the automatic job's window) —
// only while the template is still open, the card mounted, the same week selected, the week ends TODAY and the prices
// still empty (a typed value stops it). One timer at a time. Returns true when a retry runs. One function per file.

function scheduleMetalsWeeklyRetry(bar, button, status, weekSelect) {
  if (!bar || !button || !status || !weekSelect) { console.warn('[QNA] «أسعار المعادن في الأسبوع»: retry controls missing'); return false; }
  if (bar.dataset.retrying === '1') return true;
  if (button.dataset.lastStatus !== '404') return false;
  const now = new Date();
  const today = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
  const thursday = weekSelect.value;
  if (thursday !== today || now.getHours() >= 14) return false;
  bar.dataset.retrying = '1';
  const note = () => {
    status.style.display = 'block';
    status.style.background = '#fff8e1';
    status.style.color = '#7a5a00';
    status.textContent = '⏳ نشرة الخميس تصدر صباحاً (نحو 8:30). سيُعاد الجلب تلقائياً كل 10 دقائق حتى الساعة 2 ظهراً — أو اضغط «جلب» في أي وقت.';
  };
  note();
  const timer = setInterval(async () => {
    const stillHere = document.body.contains(bar) && (window.state && window.state.template) === 'infographic-metals-weekly' && weekSelect.value === thursday;
    const gold = document.getElementById('info_field_buy1');
    const empty = gold && !gold.value.trim();
    if (!stillHere || !empty || new Date().getHours() >= 14) { clearInterval(timer); bar.dataset.retrying = ''; return; }
    if (button.dataset.busy === '1' || !window.QNA || typeof window.QNA.fetchMetalsWeeklyClient !== 'function') return;
    const ok = await window.QNA.fetchMetalsWeeklyClient(button, status, weekSelect, { onlyIfEmpty: true });
    if (ok || button.dataset.lastStatus !== '404') { clearInterval(timer); bar.dataset.retrying = ''; } else note();
  }, 10 * 60 * 1000);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.scheduleMetalsWeeklyRetry = scheduleMetalsWeeklyRetry;
}
if (typeof module !== 'undefined' && module.exports) module.exports = scheduleMetalsWeeklyRetry;
