// v3.12.11 — «أسعار المعادن اليوم»: one status line for «نسبة التغير», directly under the metals card's own
// status box. Kept separate so the price result («✓ تم تحديث أسعار المعادن…») is never overwritten by it.
// tone: 'ok' | 'warn' | 'busy'. One function per file (Rule A1).

function showMetalsDailyChangeStatus(message, tone) {
  const anchor = document.getElementById('qna-metal-prices-status-box');
  if (!anchor || !anchor.parentNode) return null;
  let line = document.getElementById('qna-metals-daily-change-status');
  if (!line) {
    line = document.createElement('div');
    line.id = 'qna-metals-daily-change-status';
    line.style.cssText = 'margin-top: 8px; padding: 8px 10px; border-radius: 6px; font-size: 11.5px; line-height: 1.4;';
    anchor.parentNode.insertBefore(line, anchor.nextSibling);
  }
  const colours = {
    ok: ['#d4edda', '#155724'],
    warn: ['#f8d7da', '#721c24'],
    busy: ['#e8f4fd', '#0c5460']
  };
  const [background, colour] = colours[tone] || colours.busy;
  line.style.display = 'block';
  line.style.background = background;
  line.style.color = colour;
  line.textContent = message;
  return line;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.showMetalsDailyChangeStatus = showMetalsDailyChangeStatus;
}
if (typeof module !== 'undefined' && module.exports) module.exports = showMetalsDailyChangeStatus;
