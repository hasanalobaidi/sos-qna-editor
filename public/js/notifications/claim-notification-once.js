window.QNA = window.QNA || {};

// v3.13.03 — Hasan (2026-11-01): never show one notification twice. The first caller in this browser (any tab — the list is
// in localStorage, shared by every tab) gets true and the id is remembered; every later caller (another tab, the 3-hour
// catch-up, a reconnect) gets false. Ids are kept 6 hours (longer than the 3-hour catch-up), at most 300.
// No id → true (nothing to compare). Storage blocked → true (show it rather than lose it). One function per file (Rule A1).
window.QNA.claimNotificationOnce = function claimNotificationOnce(id, nowMs) {
  if (!id) return true;
  const KEY = 'qnaSeenNotifications';
  const now = typeof nowMs === 'number' ? nowMs : Date.now();
  let map = {};
  try { map = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (_) { map = {}; }
  if (map[id]) return false;
  for (const key of Object.keys(map)) if (!(now - Number(map[key]) < 6 * 3600 * 1000)) delete map[key];
  map[id] = now;
  const keys = Object.keys(map).sort((a, b) => map[a] - map[b]);
  while (keys.length > 300) delete map[keys.shift()];
  try { localStorage.setItem(KEY, JSON.stringify(map)); } catch (_) { /* storage blocked: still shown once in this tab */ }
  return true;
};
