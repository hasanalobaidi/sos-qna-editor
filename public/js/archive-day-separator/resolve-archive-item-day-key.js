'use strict';

function resolveArchiveItemDayKey(item, options) {
  if (!item || typeof item !== 'object') {
    console.warn('[QNA] resolveArchiveItemDayKey: archive item missing');
    return '';
  }
  const opts = options && typeof options === 'object' ? options : {};
  const primaryStamp = opts.preferDeletedAt && item.deletedAt
    ? item.deletedAt
    : (item.savedAt ?? item.createdAt ?? item.mtime ?? item.deletedAt ?? null);

  let epochMs = NaN;
  if (typeof primaryStamp === 'number' && Number.isFinite(primaryStamp) && primaryStamp > 0) {
    epochMs = primaryStamp;
  } else if (typeof primaryStamp === 'string') {
    const trimmed = primaryStamp.trim();
    if (trimmed && !/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
      if (/^\d{10,15}$/.test(trimmed)) {
        epochMs = Number(trimmed);
      } else {
        epochMs = Date.parse(trimmed);
      }
    }
  }

  if (Number.isFinite(epochMs)) {
    try {
      if (typeof Temporal !== 'undefined' && Temporal && typeof Temporal.Instant?.fromEpochMilliseconds === 'function') {
        return Temporal.Instant.fromEpochMilliseconds(Math.trunc(epochMs))
          .toZonedDateTimeISO('Asia/Qatar')
          .toPlainDate()
          .toString();
      }
    } catch (_) {}
    try {
      const formatted = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Qatar',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      }).format(new Date(epochMs));
      if (/^\d{4}-\d{2}-\d{2}$/.test(formatted)) {
        return formatted;
      }
    } catch (_) {}
  }

  const fallbackDate = String(
    (typeof primaryStamp === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(primaryStamp.trim()) ? primaryStamp.trim() : '') ||
    item.date ||
    (item.metadata && item.metadata.date) ||
    ''
  ).trim();

  if (/^\d{4}-\d{2}-\d{2}$/.test(fallbackDate)) {
    const parts = fallbackDate.split('-');
    const year = Number(parts[0]);
    const month = Number(parts[1]);
    const day = Number(parts[2]);
    const utcNoonDoha = Date.UTC(year, month - 1, day, 9, 0, 0);
    if (Number.isFinite(utcNoonDoha)) {
      const check = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Qatar',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      }).format(new Date(utcNoonDoha));
      if (check === fallbackDate) {
        return fallbackDate;
      }
    }
  }

  return '';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.resolveArchiveItemDayKey = resolveArchiveItemDayKey;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = resolveArchiveItemDayKey;
}
