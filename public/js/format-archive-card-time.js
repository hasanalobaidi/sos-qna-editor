// Formats a file's save timestamp (archive card mtime, ISO string) into a
// 12-hour Qatar-time clock string for the archive card meta line, e.g.:
//   en: "8:34 pm"   ar: "8:34 م"
// Returns '' when the timestamp is missing/invalid so callers can omit it.
window.QNA = window.QNA || {};

window.QNA.formatArchiveCardTime = function formatArchiveCardTime(createdAtIso, lang = 'ar', options = {}) {
  if (typeof window.QNA.formatArchiveTimeWithPeriod === 'function') {
    return window.QNA.formatArchiveTimeWithPeriod(createdAtIso, lang, options);
  }
  const parsed = new Date(createdAtIso || '');
  if (isNaN(parsed.getTime())) return '';

  const d = new Date(parsed.toLocaleString('en-US', { timeZone: 'Asia/Qatar' }));
  const hours = d.getHours();
  const minutes = String(d.getMinutes()).padStart(2, '0');

  const isPm = hours >= 12;
  let hour12 = hours % 12;
  if (hour12 === 0) hour12 = 12;

  const suffix = lang === 'ar' ? (isPm ? 'م' : 'ص') : (isPm ? 'pm' : 'am');
  return `${hour12}:${minutes} ${suffix}`;
};
