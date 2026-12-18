function refreshCurrentDateWhenDayChanges({ shouldRefresh, refreshToday, intervalMs = 60000 }) {
  if (typeof shouldRefresh !== 'function' || typeof refreshToday !== 'function') return;

  let lastDateKey = window.QNA.getQatarDateKey ? window.QNA.getQatarDateKey() : '';

  const check = () => {
    const currentDateKey = window.QNA.getQatarDateKey ? window.QNA.getQatarDateKey() : '';
    if (!currentDateKey || currentDateKey === lastDateKey) return;
    lastDateKey = currentDateKey;
    if (shouldRefresh()) refreshToday();
  };

  setInterval(check, intervalMs);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) check();
  });
  window.addEventListener('focus', check);
}

window.QNA = window.QNA || {};
window.QNA.refreshCurrentDateWhenDayChanges = refreshCurrentDateWhenDayChanges;
