// v3.13.62 — «أسعار المعادن في الأسبوع»: when the selected week ends TODAY (Thursday) and QNA's weekly gold article is not
// out yet, check again every 10 minutes until 16:00 — only the check (fields are never rewritten) and only while the
// template is open, the card mounted and the same week selected. Stops on match / mismatch / unreadable. One timer.
// Returns true when a re-check is scheduled. One function per file (Rule A1).

function scheduleMetalsWeeklyArticleCheck(bar, button, status, weekSelect, checkBox) {
  if (!bar || !button || !weekSelect) { console.warn('[QNA] «أسعار المعادن في الأسبوع»: check controls missing'); return false; }
  if (bar.dataset.checking === '1' || button.dataset.articleStatus !== 'not-yet') return bar.dataset.checking === '1';
  const now = new Date();
  const today = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
  const thursday = weekSelect.value;
  if (thursday !== today || now.getHours() >= 16) return false;
  bar.dataset.checking = '1';
  const timer = setInterval(async () => {
    const here = document.body.contains(bar) && (window.state && window.state.template) === 'infographic-metals-weekly' && weekSelect.value === thursday;
    if (!here || new Date().getHours() >= 16) { clearInterval(timer); bar.dataset.checking = ''; return; }
    if (button.dataset.busy === '1' || !window.QNA || typeof window.QNA.fetchMetalsWeeklyRangeClient !== 'function') return;
    const r = await window.QNA.fetchMetalsWeeklyRangeClient(button, status, weekSelect, checkBox, { checkOnly: true });
    if (r && r.article && r.article.status !== 'not-yet') { clearInterval(timer); bar.dataset.checking = ''; }
  }, 10 * 60 * 1000);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.scheduleMetalsWeeklyArticleCheck = scheduleMetalsWeeklyArticleCheck;
}
if (typeof module !== 'undefined' && module.exports) module.exports = scheduleMetalsWeeklyArticleCheck;
