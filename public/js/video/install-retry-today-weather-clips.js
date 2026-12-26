// v3.14.190 — «🔁 إعادة المحاولة الآن» on the weather clips page: POST /api/admin/video/retry-today clears today's stop
// (after 3 failures or the memory stop) and starts the clips job at once; clips already made are skipped.
// No browser dialogs: the result shows in the status line next to the button. One function per file (Rule A1).
(function installRetryTodayWeatherClips() {
  window.QNA = window.QNA || {};
  if (window.QNA.retryTodayWeatherClipsInstalled) return;
  window.QNA.retryTodayWeatherClipsInstalled = true;
  const btn = document.getElementById('retryTodayWeatherClips');
  const out = document.getElementById('retryTodayWeatherClipsStatus');
  if (!btn || !out) return;
  btn.addEventListener('click', async () => {
    btn.disabled = true;
    out.textContent = '⏳ جارٍ…';
    try {
      const res = await fetch('/api/admin/video/retry-today', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.ok === false) throw new Error(data.error || ('HTTP ' + res.status));
      const reset = (data.resetPeriods || []).map(p => (p === 'morning' ? 'الصباحي' : 'المسائي')).join(' + ');
      out.textContent = (reset ? '✅ أُزيل التوقف (' + reset + ')' : 'ℹ️ لا يوجد توقف اليوم') +
        (data.triggered ? ' — بدأ العمل الآن، المقاطع الموجودة لا تُعاد.' : ' — يعمل في نافذة الطقس فقط؛ خارجها استخدم «تشغيل» لكل مقطع.');
    } catch (err) {
      out.textContent = '⚠️ لم ينجح: ' + String((err && err.message) || err).slice(0, 120);
    } finally {
      btn.disabled = false;
    }
  });
})();
