// «التداولات العقارية الأسبوعية» (infographic-realestate-weekly): when the template opens on a Thursday before the
// Ministry of Justice publishes the weekly Real Estate Registration bulletin (~11:30–13:00 Qatar), retry the automatic
// fill every 10 minutes until 16:00 local time — only while the template is still open, the card mounted, the same week
// selected, the selected week's publication Thursday is TODAY (or the week itself ends today), and the fields are still
// empty. One timer at a time. Returns true when a retry runs. One function per file (Rule A1).

function scheduleRealestateWeeklyRetry(bar, button, status, weekSelect) {
  if (!bar || !button || !status || !weekSelect) {
    console.warn('[QNA] «التداولات العقارية الأسبوعية»: retry controls missing');
    return false;
  }
  if (bar.dataset.retrying === '1') return true;
  if (button.dataset.lastStatus !== '404') return false;
  const now = new Date();
  const today = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
  const weekEnd = weekSelect.value;
  const opt = weekSelect.options[weekSelect.selectedIndex];
  const pubThursday = (opt && opt.dataset && opt.dataset.publishThursday) || '';
  if ((weekEnd !== today && pubThursday !== today) || now.getHours() >= 16) return false;
  bar.dataset.retrying = '1';
  const note = () => {
    status.style.display = 'block';
    status.style.background = '#fff8e1';
    status.style.color = '#7a5a00';
    status.textContent = '⏳ تصدر النشرة الأسبوعية للتداولات العقارية من وزارة العدل يوم الخميس ظهراً. سيُعاد الجلب تلقائياً كل 10 دقائق حتى الساعة 4 عصراً — أو اضغط «جلب» في أي وقت.';
  };
  note();
  const timer = setInterval(async () => {
    const stillHere = document.body.contains(bar) &&
      (window.state && window.state.template) === 'infographic-realestate-weekly' &&
      weekSelect.value === weekEnd;
    const totalInput = document.getElementById('info_field_total_value');
    const empty = totalInput && !totalInput.value.trim();
    if (!stillHere || !empty || new Date().getHours() >= 16) {
      clearInterval(timer);
      bar.dataset.retrying = '';
      return;
    }
    if (button.dataset.busy === '1' || !window.QNA || typeof window.QNA.fetchRealestateWeeklyClient !== 'function') return;
    const ok = await window.QNA.fetchRealestateWeeklyClient(button, status, weekSelect, { onlyIfEmpty: true });
    if (ok || button.dataset.lastStatus !== '404') {
      clearInterval(timer);
      bar.dataset.retrying = '';
    } else {
      note();
    }
  }, 10 * 60 * 1000);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.scheduleRealestateWeeklyRetry = scheduleRealestateWeeklyRetry;
}
if (typeof module !== 'undefined' && module.exports) module.exports = scheduleRealestateWeeklyRetry;
