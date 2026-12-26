// «أسعار المعادن في الأسبوع»: the date line of the week — its THURSDAY, the way the daily metals template writes a date
// («الخميس 29 أكتوبر 2026», the editor's get-infographic-auto-date.js). Input YYYY-MM-DD; a day that is not a real
// Thursday → '' (never a guessed date). Works in the editor and on the server. One function per file (Rule A1).

function formatMetalsWeeklyDate(thursdayIso) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(thursdayIso || '').trim());
  if (!match) return '';
  const day = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  if (isNaN(day.getTime()) || day.toISOString().slice(0, 10) !== match[0] || day.getUTCDay() !== 4) return '';
  const format = (typeof window !== 'undefined' && typeof window.getInfographicAutoDate === 'function')
    ? window.getInfographicAutoDate
    : (typeof require === 'function' ? require('../get-infographic-auto-date.js') : null);
  if (typeof format !== 'function') { console.warn('[QNA] getInfographicAutoDate missing'); return ''; }
  return String(format('infographic-metals-weekly', new Date(match[0] + 'T12:00:00+03:00')) || '').trim();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.formatMetalsWeeklyDate = formatMetalsWeeklyDate;
}
if (typeof module !== 'undefined' && module.exports) module.exports = formatMetalsWeeklyDate;
