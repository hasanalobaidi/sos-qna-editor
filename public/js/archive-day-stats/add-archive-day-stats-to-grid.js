'use strict';

// v3.14.108 (Hasan, 2026-12-05: «with the day and date banner, we will add the total number of posts for that day, and
// each user and the posts that this user exported … updated every 5 minutes same archive refresh timer … boxes»).
// Called after the archive grid is drawn (first load, every 5-minute auto refresh, manual refresh, delete): puts the
// count row right under each day banner (.qna-archive-day-separator), replacing an older row for the same day.
function addArchiveDayStatsToGrid(grid, files, options) {
  if (!grid || typeof grid.querySelectorAll !== 'function') return 0;
  const QNA = (typeof window !== 'undefined' && window.QNA) || {};
  const count = QNA.countArchiveDayStats || (typeof require === 'function' ? require('./count-archive-day-stats') : null);
  const createRow = QNA.createArchiveDayStatsRow || (typeof require === 'function' ? require('./create-archive-day-stats-row') : null);
  if (typeof count !== 'function' || typeof createRow !== 'function') return 0;
  const opts = options && typeof options === 'object' ? options : {};
  // v3.14.110 — «إجمالي التصدير» = lifetime totals (old Telegram bot + web editor) when known; the rows are drawn now
  // with what is cached, then once more when /api/users/export-counts answers (on every load / 5-minute refresh).
  const rawLifetime = opts.lifetimeTotals || QNA.archiveUserLifetimeTotals || null;
  // v3.14.164 — the posts archive page takes the «ارشيف الموقع» exports out of the lifetime numbers (opts.adjustLifetimeTotals).
  const lifetimeTotals = rawLifetime && typeof opts.adjustLifetimeTotals === 'function' ? opts.adjustLifetimeTotals(rawLifetime) : rawLifetime;
  if (!opts.lifetimeTotals && !opts.noLifetimeFetch && typeof QNA.loadArchiveUserLifetimeTotals === 'function') {
    const before = rawLifetime && rawLifetime.loadedAt;
    QNA.loadArchiveUserLifetimeTotals({ maxAgeMs: 0 }).then(map => {
      if (map && map.loadedAt !== before && grid.isConnected !== false) addArchiveDayStatsToGrid(grid, files, { ...opts, lifetimeTotals: map });
    });
  }
  grid.querySelectorAll('.qna-archive-day-stats').forEach(el => el.remove());
  // v3.14.116 (Hasan: «the total for any day should stay as a total for that day»): count the server's full-day list
  // (every item of the days on the page, not only the newest 200 shown), when the list() call brought one.
  const countFiles = Array.isArray(opts.countFiles) ? opts.countFiles : (files && Array.isArray(files.dayCountItems) ? files.dayCountItems : files);
  const userTotals = opts.userTotals || (files && files.userTotals) || null; // whole-archive per-user totals (server)
  const stats = count(countFiles, { ...opts, lifetimeTotals, userTotals });
  // v3.14.110 — the day box also shows the lifetime total of everyone's exports: posts = server grand total (old system
  // + every web post); infographics (opts.grandFromList) = every item in the archive list.
  const grandTotal = opts.grandFromList
    ? (files && Number.isFinite(files.allCount) ? files.allCount : Array.isArray(files) ? files.filter(f => !(f && f.metadata && (f.metadata.secondary === true || f.metadata.secondary === 'true'))).length : 0)
    : (lifetimeTotals && lifetimeTotals.grandAll) || 0;
  const doc = grid.ownerDocument || document;
  let added = 0;
  grid.querySelectorAll('.qna-archive-day-separator').forEach(separator => {
    const dayKey = separator.dataset && separator.dataset.dayKey;
    if (!dayKey || !stats[dayKey]) return;
    separator.insertAdjacentElement('afterend', createRow(doc, dayKey, stats[dayKey], { ...opts, grandTotal }));
    added += 1;
  });
  return added;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.addArchiveDayStatsToGrid = addArchiveDayStatsToGrid;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = addArchiveDayStatsToGrid;
}
