// v3.12.18 — «الطقس»: the status line under the data card (same colours as the other الثوابت cards).
// kind: 'busy' | 'ok' | 'warn' | 'error'. `lines` is an array of short lines (shown one per line).
// One function per file (Rule A1).

function showWeatherDailyStatus(statusDiv, kind, lines) {
  if (!statusDiv) return;
  const colours = {
    busy: ['#e8f4fd', '#0c5460'],
    ok: ['#d4edda', '#155724'],
    warn: ['#fff3cd', '#856404'],
    error: ['#f8d7da', '#721c24']
  };
  const [bg, fg] = colours[kind] || colours.busy;
  statusDiv.style.display = 'block';
  statusDiv.style.background = bg;
  statusDiv.style.color = fg;
  statusDiv.style.whiteSpace = 'pre-line';
  statusDiv.textContent = (Array.isArray(lines) ? lines : [lines]).filter(Boolean).join('\n');
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.showWeatherDailyStatus = showWeatherDailyStatus;
}
if (typeof module !== 'undefined' && module.exports) module.exports = showWeatherDailyStatus;
