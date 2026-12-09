window.QNA = window.QNA || {};

// v3.13.41 — The Admin page's activity data without re-downloading the whole 90-day list (≈12 MB) every minute:
// the first call (and one every 30 min, to stay exact) loads the full list; the others ask /api/admin/activity/since
// for what is new and add it on top. Same shape as /api/admin/activity ({ days, entries, … }) plus `changed`
// (false = nothing new). Any problem with the short call → the full list, as before. One function per file (QNA rule).
window.QNA.fetchAdminActivityData = async function fetchAdminActivityData(days) {
  const QNA = window.QNA;
  const windowDays = Number(days) || 90;
  const now = Date.now();
  const full = async () => {
    const res = await fetch(`/api/admin/activity?days=${windowDays}`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    QNA.adminActivityCache = { days: windowDays, data, fullAt: now };
    return Object.assign({ changed: true }, data);
  };
  const cache = QNA.adminActivityCache;
  if (!cache || cache.days !== windowDays || now - cache.fullAt > 30 * 60 * 1000) return full();
  const entries = Array.isArray(cache.data.entries) ? cache.data.entries : [];
  const newestTs = entries.length ? Date.parse(entries[0].ts) : 0;
  if (!Number.isFinite(newestTs) || newestTs <= 0) return full();
  let fresh = null;
  try {
    const res = await fetch(`/api/admin/activity/since?ts=${newestTs}`, { cache: 'no-store' });
    if (res.ok) fresh = (await res.json()).entries;
  } catch (_) { fresh = null; }
  if (!Array.isArray(fresh)) return full();
  const keyOf = (e) => JSON.stringify([e.ts, e.action, e.filename || '', e.savedUrl || '', e.imageUrl || '', e.ip || '', e.editorEmail || '']);
  const known = new Set(entries.slice(0, 500).map(keyOf));
  const added = fresh.filter((e) => !known.has(keyOf(e)));
  if (!added.length) return Object.assign({ changed: false }, cache.data);
  const sinceMs = now - windowDays * 24 * 60 * 60 * 1000;
  cache.data = Object.assign({}, cache.data, { entries: added.concat(entries).filter((e) => !(Date.parse(e.ts) < sinceMs)) });
  return Object.assign({ changed: true }, cache.data);
};
