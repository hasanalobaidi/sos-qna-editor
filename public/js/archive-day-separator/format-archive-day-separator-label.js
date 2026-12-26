'use strict';

function formatArchiveDaySeparatorLabel(dayKey, uiLang) {
  const cleanKey = String(dayKey || '').trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(cleanKey)) {
    if (dayKey !== '' && dayKey !== null && dayKey !== undefined) {
      console.warn('[QNA] formatArchiveDaySeparatorLabel: invalid dayKey', dayKey);
    }
    return '';
  }

  const parts = cleanKey.split('-');
  const year = Number(parts[0]);
  const month = Number(parts[1]);
  const day = Number(parts[2]);
  const utcNoonDoha = Date.UTC(year, month - 1, day, 9, 0, 0);
  if (!Number.isFinite(utcNoonDoha)) return '';

  const checkKey = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Qatar',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(new Date(utcNoonDoha));
  if (checkKey !== cleanKey) return '';

  const isEn = String(uiLang || 'ar').trim().toLowerCase() === 'en';
  let raw = '';

  try {
    if (typeof Temporal !== 'undefined' && Temporal && typeof Temporal.PlainDate?.from === 'function') {
      const plain = Temporal.PlainDate.from(cleanKey);
      raw = isEn
        ? plain.toLocaleString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
        : plain.toLocaleString('ar-QA-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', numberingSystem: 'latn' });
    }
  } catch (_) {
    raw = '';
  }

  if (!raw) {
    raw = isEn
      ? new Intl.DateTimeFormat('en-GB', {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
          year: 'numeric',
          timeZone: 'Asia/Qatar'
        }).format(new Date(utcNoonDoha))
      : new Intl.DateTimeFormat('ar-QA-u-nu-latn', {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
          year: 'numeric',
          numberingSystem: 'latn',
          timeZone: 'Asia/Qatar'
        }).format(new Date(utcNoonDoha));
  }

  const normalizedDigits = String(raw)
    .replace(/[\u0660-\u0669]/g, d => String(d.charCodeAt(0) - 1632))
    .replace(/[\u06F0-\u06F9]/g, d => String(d.charCodeAt(0) - 1776));

  return isEn
    ? normalizedDigits.replace(/\s+/g, ' ').trim()
    : normalizedDigits.replace(/،/g, '').replace(/\s+/g, ' ').trim();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.formatArchiveDaySeparatorLabel = formatArchiveDaySeparatorLabel;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = formatArchiveDaySeparatorLabel;
}
