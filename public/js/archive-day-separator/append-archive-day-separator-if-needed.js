'use strict';

function appendArchiveDaySeparatorIfNeeded(grid, item, state, options) {
  if (!grid || typeof grid.appendChild !== 'function') {
    console.warn('[QNA] appendArchiveDaySeparatorIfNeeded: grid element missing');
    return null;
  }
  if (!state || typeof state !== 'object') {
    console.warn('[QNA] appendArchiveDaySeparatorIfNeeded: state object missing');
    return null;
  }
  const opts = options && typeof options === 'object' ? options : {};
  const resolveKey = (typeof window !== 'undefined' && window.QNA && typeof window.QNA.resolveArchiveItemDayKey === 'function')
    ? window.QNA.resolveArchiveItemDayKey
    : (typeof require === 'function' ? require('./resolve-archive-item-day-key') : null);
  const formatLabel = (typeof window !== 'undefined' && window.QNA && typeof window.QNA.formatArchiveDaySeparatorLabel === 'function')
    ? window.QNA.formatArchiveDaySeparatorLabel
    : (typeof require === 'function' ? require('./format-archive-day-separator-label') : null);

  if (typeof resolveKey !== 'function' || typeof formatLabel !== 'function') {
    console.warn('[QNA] appendArchiveDaySeparatorIfNeeded: day-separator helpers missing');
    return null;
  }

  const dayKey = resolveKey(item, opts);
  if (!dayKey || dayKey === state.lastDayKey) return null;

  const uiLang = String(opts.uiLang || 'ar').trim().toLowerCase() === 'en' ? 'en' : 'ar';
  const labelText = formatLabel(dayKey, uiLang);
  if (!labelText) return null;

  state.lastDayKey = dayKey;
  const doc = grid.ownerDocument || (typeof document !== 'undefined' ? document : null);
  if (!doc || typeof doc.createElement !== 'function') {
    console.warn('[QNA] appendArchiveDaySeparatorIfNeeded: document missing');
    return null;
  }

  const row = doc.createElement('div');
  row.className = 'qna-archive-day-separator';
  row.setAttribute('role', 'separator');
  row.setAttribute('aria-label', labelText);
  row.dataset.dayKey = dayKey;

  const lineStart = doc.createElement('span');
  lineStart.className = 'qna-archive-day-separator__line';
  lineStart.setAttribute('aria-hidden', 'true');

  const badge = doc.createElement('span');
  badge.className = 'qna-archive-day-separator__badge';
  badge.setAttribute('lang', uiLang);
  badge.setAttribute('dir', uiLang === 'en' ? 'ltr' : 'rtl');

  const icon = doc.createElement('span');
  icon.className = 'qna-archive-day-separator__icon';
  icon.setAttribute('aria-hidden', 'true');
  icon.textContent = '📅';

  const label = doc.createElement('span');
  label.className = 'qna-archive-day-separator__label';
  label.textContent = labelText;

  const lineEnd = doc.createElement('span');
  lineEnd.className = 'qna-archive-day-separator__line';
  lineEnd.setAttribute('aria-hidden', 'true');

  badge.appendChild(icon);
  badge.appendChild(label);
  row.appendChild(lineStart);
  row.appendChild(badge);
  row.appendChild(lineEnd);
  grid.appendChild(row);
  return row;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.appendArchiveDaySeparatorIfNeeded = appendArchiveDaySeparatorIfNeeded;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = appendArchiveDaySeparatorIfNeeded;
}
