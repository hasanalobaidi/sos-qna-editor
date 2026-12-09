window.QNA = window.QNA || {};

window.QNA.formatAutoRefreshTimer = function formatAutoRefreshTimer(secondsRemaining) {
  const total = Math.max(0, Math.floor(Number(secondsRemaining) || 0));
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  const pad = n => (n < 10 ? '0' + n : String(n));
  return `${pad(mins)}:${pad(secs)}`;
};
