// «التداولات العقارية الأسبوعية» (infographic-realestate-weekly, v3.14.17 — Hasan, 12 Nov 2026: «we need it to auto update
// using last data available for the week»). When the template opened on a publication Thursday before the Ministry of
// Justice published the newest week, the opening fill falls back to the last published week. This watch then checks the
// newest week (the first option of the week picker) every 10 minutes until 16:00. When the Ministry has published it:
//   • nothing touched since the fallback fill (same week selected, all 11 fields unchanged) → select the newest week and
//     fill it automatically through QNA.fetchRealestateWeeklyClient (the same path as «جلب»);
//   • the user changed a number → never overwrite: only show a note asking to pick the week and press «جلب».
// It stops when the template or the week list changes, the bar is removed, the user selects the newest week, or at 16:00.
// One watch per bar. options: { button (the «جلب» button), now() → Date, intervalMs, fetchImpl } (tests).
// Returns true when a watch starts. One function per file (Rule A1).

function watchRealestateWeeklyNewerWeek(bar, status, weekSelect, options = {}) {
  if (!bar || !status || !weekSelect) {
    console.warn('[QNA] «التداولات العقارية الأسبوعية»: newer-week watch controls missing');
    return false;
  }
  if (bar.dataset.newerWeekWatch === '1') return true;
  const now = typeof options.now === 'function' ? options.now : () => new Date();
  const fetchImpl = options.fetchImpl || (typeof fetch === 'function' ? fetch.bind(window) : null);
  const target = weekSelect.options[0];
  if (!target || !fetchImpl) return false;
  const targetWeek = target.value;
  const targetLabel = target.textContent;
  const pubThursday = (target.dataset && target.dataset.publishThursday) || '';
  const start = now();
  const today = start.getFullYear() + '-' + String(start.getMonth() + 1).padStart(2, '0') + '-' + String(start.getDate()).padStart(2, '0');
  if (pubThursday !== today || start.getHours() >= 16 || weekSelect.value === targetWeek) return false;

  const keys = ['week_range', 'total_value', 'total_deals', 'top_value_municipality', 'top_value_amount',
    'top_deals_municipality', 'top_deals_count', 'vacant_land', 'residence', 'mixed_building', 'residential_units'];
  const snapshot = () => keys.map(k => { const el = document.getElementById('info_field_' + k); return el ? el.value : ''; }).join('\u0001');
  const filledWeek = weekSelect.value;
  const filledValues = snapshot();

  bar.dataset.newerWeekWatch = '1';
  let busy = false;
  const stop = timer => {
    clearInterval(timer);
    bar.dataset.newerWeekWatch = '';
  };
  const timer = setInterval(async () => {
    const stillHere = document.body.contains(bar) &&
      (window.state && window.state.template) === 'infographic-realestate-weekly' &&
      weekSelect.options[0] && weekSelect.options[0].value === targetWeek;
    if (!stillHere || weekSelect.value === targetWeek || now().getHours() >= 16) {
      stop(timer);
      return;
    }
    if (busy || (options.button && options.button.dataset.busy === '1')) return;
    busy = true;
    try {
      const response = await fetchImpl('/api/infographics/realestate-weekly-moj?weekEnd=' + encodeURIComponent(targetWeek), { cache: 'no-store' });
      const data = response && response.ok ? await response.json().catch(() => null) : null;
      if (!(data && data.ok && data.fields)) return;
      stop(timer);
      if (weekSelect.value === targetWeek) return;
      const untouched = weekSelect.value === filledWeek && snapshot() === filledValues;
      const fill = window.QNA && window.QNA.fetchRealestateWeeklyClient;
      if (untouched && options.button && typeof fill === 'function') {
        weekSelect.value = targetWeek;
        const ok = await fill(options.button, status, weekSelect, {});
        if (ok) return;
        weekSelect.value = filledWeek; // fill failed → the picker shows the week whose numbers are still on screen
      }
      status.style.display = 'block';
      status.style.background = '#e8f5e9';
      status.style.color = '#1b5e20';
      status.textContent = '🆕 صدرت الآن النشرة الأسبوعية لوزارة العدل للأسبوع ' + targetLabel +
        '. الأرقام المعروضة ما زالت لأسبوع سابق (عُدّلت يدوياً فلم تُستبدل) — اختر هذا الأسبوع من القائمة واضغط «جلب» لتحديثها.';
    } catch (error) {
      console.warn('[QNA] «التداولات العقارية الأسبوعية»: newer-week check failed', error);
    } finally {
      busy = false;
    }
  }, Number(options.intervalMs) > 0 ? Number(options.intervalMs) : 10 * 60 * 1000);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.watchRealestateWeeklyNewerWeek = watchRealestateWeeklyNewerWeek;
}
if (typeof module !== 'undefined' && module.exports) module.exports = watchRealestateWeeklyNewerWeek;
