'use strict';

// Formats an archive item's timestamp in Asia/Qatar 12-hour wall-clock time with
// both AM/PM (ص/م or AM/PM) and clear day-period labels (فجراً / صباحاً / ظهراً / عصراً / مساءً / ليلاً / منتصف الليل,
// plus Dawn / Morning / Noon / Afternoon / Evening / Night / Midnight and FR/DE/ES equivalents).
// Returns '' when timestampInput is missing or unrecognizable (Rule C6: never invent data).
function formatArchiveTimeWithPeriod(timestampInput, lang, options) {
  if (timestampInput === null || timestampInput === undefined || typeof timestampInput === 'boolean') {
    return '';
  }

  let epochMs = NaN;
  if (typeof timestampInput === 'number') {
    if (Number.isFinite(timestampInput) && timestampInput > 0) epochMs = timestampInput;
  } else if (typeof timestampInput === 'string') {
    const trimmed = timestampInput.trim();
    if (!trimmed || /^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return '';
    epochMs = /^\d{10,15}$/.test(trimmed) ? Number(trimmed) : Date.parse(trimmed);
  } else if (timestampInput instanceof Date) {
    epochMs = timestampInput.getTime();
  }

  if (!Number.isFinite(epochMs)) return '';

  let hour24 = NaN;
  let minute = NaN;
  let second = NaN;

  try {
    if (typeof Temporal !== 'undefined' && Temporal && typeof Temporal.Instant?.fromEpochMilliseconds === 'function') {
      const zdt = Temporal.Instant.fromEpochMilliseconds(Math.trunc(epochMs)).toZonedDateTimeISO('Asia/Qatar');
      hour24 = zdt.hour;
      minute = zdt.minute;
      second = zdt.second;
    }
  } catch (_) {}

  if (!Number.isInteger(hour24)) {
    try {
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Qatar',
        hourCycle: 'h23',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      }).formatToParts(new Date(epochMs));
      for (let i = 0; i < parts.length; i += 1) {
        if (parts[i].type === 'hour') hour24 = Number(parts[i].value) % 24;
        else if (parts[i].type === 'minute') minute = Number(parts[i].value);
        else if (parts[i].type === 'second') second = Number(parts[i].value);
      }
    } catch (_) {
      return '';
    }
  }

  if (!Number.isInteger(hour24) || !Number.isInteger(minute)) return '';

  const resolvePeriod = (typeof window !== 'undefined' && window.QNA && typeof window.QNA.resolveArchiveDayPeriod === 'function')
    ? window.QNA.resolveArchiveDayPeriod
    : (typeof require === 'function' ? require('./resolve-archive-day-period') : null);
  if (typeof resolvePeriod !== 'function') return '';

  const opts = options && typeof options === 'object' ? options : {};
  const primaryMeta = resolvePeriod(hour24, lang || 'ar');
  if (!primaryMeta) return '';

  const hour12 = (hour24 % 12) || 12;
  const hourStr = opts.padHour ? String(hour12).padStart(2, '0') : String(hour12);
  const minStr = String(minute).padStart(2, '0');
  const secStr = String(Number.isInteger(second) ? second : 0).padStart(2, '0');
  const clockStr = opts.includeSeconds ? `${hourStr}:${minStr}:${secStr}` : `${hourStr}:${minStr}`;

  const primaryText = `${clockStr} ${primaryMeta.ampm} (${primaryMeta.period})`;

  const rawItemLang = String(opts.itemLang || '').trim().toLowerCase();
  if (primaryMeta.lang === 'ar' && rawItemLang && rawItemLang !== 'ar') {
    const foreignMeta = resolvePeriod(hour24, rawItemLang);
    if (foreignMeta && foreignMeta.lang !== 'ar') {
      return `${primaryText} · \u2066${foreignMeta.ampm} (${foreignMeta.period})\u2069`;
    }
  }

  return primaryText;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.formatArchiveTimeWithPeriod = formatArchiveTimeWithPeriod;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = formatArchiveTimeWithPeriod;
}
