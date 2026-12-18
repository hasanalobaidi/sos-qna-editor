window.QNA = window.QNA || {};

window.QNA.installArchiveAutoRefresh = function installArchiveAutoRefresh(options = {}) {
  const intervalSeconds = Number(options.intervalSeconds) || 300;
  const timerEl = typeof options.timerElement === 'string'
    ? document.querySelector(options.timerElement)
    : options.timerElement;
  const onRefresh = typeof options.onRefresh === 'function' ? options.onRefresh : async () => {};
  const getLanguage = typeof options.getLanguage === 'function' ? options.getLanguage : () => 'ar';
  const manualButton = typeof options.manualRefreshButton === 'string'
    ? document.querySelector(options.manualRefreshButton)
    : options.manualRefreshButton;

  let targetTime = Date.now() + intervalSeconds * 1000;
  let isRefreshing = false;
  let tickerId = null;

  const getTexts = () => {
    const isEn = getLanguage() === 'en';
    return {
      prefix: isEn ? 'Auto-refresh: ' : 'تحديث تلقائي: ',
      refreshing: isEn ? '🔄 Refreshing…' : '🔄 جارٍ التحديث…'
    };
  };

  const updateDisplay = () => {
    if (!timerEl) return;
    timerEl.classList.toggle('is-refreshing', Boolean(isRefreshing));
    if (isRefreshing) {
      timerEl.textContent = getTexts().refreshing;
      return;
    }
    const remaining = Math.max(0, Math.ceil((targetTime - Date.now()) / 1000));
    const timeStr = typeof window.QNA.formatAutoRefreshTimer === 'function'
      ? window.QNA.formatAutoRefreshTimer(remaining)
      : `${Math.floor(remaining / 60)}:${remaining % 60 < 10 ? '0' : ''}${remaining % 60}`;
    timerEl.textContent = `${getTexts().prefix}${timeStr}`;
  };

  const triggerRefresh = async (isBackground = false) => {
    if (isRefreshing) return;
    isRefreshing = true;
    updateDisplay();
    try {
      await onRefresh(isBackground);
    } catch (err) {
      console.error('[archive-auto-refresh] Refresh failed:', err);
    } finally {
      targetTime = Date.now() + intervalSeconds * 1000;
      isRefreshing = false;
      updateDisplay();
    }
  };

  const resetTimer = () => {
    targetTime = Date.now() + intervalSeconds * 1000;
    updateDisplay();
  };

  const tick = () => {
    if (isRefreshing) return;
    const remaining = Math.ceil((targetTime - Date.now()) / 1000);
    if (remaining <= 0) {
      // v3.13.42 — bandwidth: a hidden archive tab waits (the visibility handler below refreshes it the moment it is
      // shown); with «bandwidth saver» on, auto-refresh every 15 min instead of 5. The manual button is unchanged.
      if (document.hidden) return;
      if (window.QNA && window.QNA.shouldSkipBackgroundCheck && window.QNA.shouldSkipBackgroundCheck('archive-auto-refresh', 15 * 60 * 1000)) { resetTimer(); return; }
      triggerRefresh(true);
    } else {
      updateDisplay();
    }
  };

  if (manualButton) {
    manualButton.addEventListener('click', () => {
      triggerRefresh(false);
    });
  }

  const handleVisibilityChange = () => {
    if (!document.hidden) {
      if (Date.now() >= targetTime && !isRefreshing) {
        triggerRefresh(true);
      } else {
        updateDisplay();
      }
    }
  };
  document.addEventListener('visibilitychange', handleVisibilityChange);

  updateDisplay();
  tickerId = setInterval(tick, 1000);

  return {
    resetTimer,
    triggerRefresh,
    destroy: () => {
      if (tickerId) clearInterval(tickerId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    }
  };
};
