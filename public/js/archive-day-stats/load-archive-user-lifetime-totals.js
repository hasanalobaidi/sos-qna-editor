'use strict';

// v3.14.110 (Hasan, 2026-12-05: «إجمالي التصدير for each user means the total export since we started the QNA Post
// Editor till now, and it should include the posts done in the old QNA Post Editor Telegram bot»). Reads
// /api/users/export-counts — per registered user: old Telegram bot balance + web editor exports (the same number as the
// editor's «📊 إجمالي التصدير الخاص بك» badge) — and keeps { byEmail, byName } in window.QNA.archiveUserLifetimeTotals.
// One request at a time; a result younger than maxAgeMs is reused. Resolves to the map, or null when unavailable.
let inFlight = null;
function loadArchiveUserLifetimeTotals(options) {
  const opts = options && typeof options === 'object' ? options : {};
  const maxAgeMs = Number(opts.maxAgeMs) >= 0 ? Number(opts.maxAgeMs) : 60000;
  const QNA = (window.QNA = window.QNA || {});
  const cached = QNA.archiveUserLifetimeTotals;
  if (cached && Date.now() - cached.loadedAt < maxAgeMs) return Promise.resolve(cached);
  if (inFlight) return inFlight;
  inFlight = fetch(`/api/users/export-counts?t=${Date.now()}`, { cache: 'no-store' })
    .then(res => (res.ok ? res.json() : null))
    .then(data => {
      if (!data || !Array.isArray(data.users)) return QNA.archiveUserLifetimeTotals || null;
      const byEmail = {};
      const byName = {};
      // v3.14.112 — every editor in the archive gets the same number as their own editor badge (data.editors, by e-mail);
      // the registered-users list only fills in users not found there.
      for (const editor of Array.isArray(data.editors) ? data.editors : []) {
        const total = Number(editor.totalExportCount) || 0;
        if (editor.email) byEmail[String(editor.email).trim().toLowerCase()] = total;
        if (editor.name) byName[String(editor.name).trim().toLowerCase()] = total;
      }
      for (const user of data.users) {
        const total = Number(user.totalExportCount) || 0;
        const ek = user.email ? String(user.email).trim().toLowerCase() : '';
        if (ek && byEmail[ek] == null) byEmail[ek] = total;
        const nk = user.name ? String(user.name).trim().toLowerCase() : '';
        if (nk && byName[nk] == null) byName[nk] = total;
      }
      const grand = data.grandTotals || {};
      // grandAll = old system + every web editor post by anyone (the day box's «منذ البداية» line).
      const grandAll = Number(grand.allExportsCount) || Number(grand.totalExportCount) || 0;
      QNA.archiveUserLifetimeTotals = { byEmail, byName, grandAll, loadedAt: Date.now() };
      return QNA.archiveUserLifetimeTotals;
    })
    .catch(() => QNA.archiveUserLifetimeTotals || null)
    .finally(() => { inFlight = null; });
  return inFlight;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.loadArchiveUserLifetimeTotals = loadArchiveUserLifetimeTotals;
}
