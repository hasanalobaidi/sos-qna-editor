window.QNA = window.QNA || {};

// v3.13.40 — «Bandwidth saver» (Hasan, 3 Nov 2026: when the Render bill reaches the limit, slow the background checks
// only — exports, publishing and editing are never blocked). Each repeating check calls this first:
//   saver OFF → always false (the check runs exactly as before);
//   saver ON  → true (skip) unless `saverEveryMs` has passed since this check last ran, so a 10–20 s check runs
//               only every 1–5 min. Live Socket.IO pushes (chat, approvals, archive) still arrive at once.
// The saver flag (window.QNA.bandwidthSaver) comes from /api/version-lite (connection watch, or
// watch-bandwidth-saver-flag.js on pages without it). One function per file (QNA rule).
window.QNA.shouldSkipBackgroundCheck = function shouldSkipBackgroundCheck(key, saverEveryMs) {
  const QNA = window.QNA;
  if (!QNA.bandwidthSaver) return false;
  const lastRun = QNA.backgroundCheckLastRun || (QNA.backgroundCheckLastRun = {});
  const now = Date.now();
  if (now - (lastRun[key] || 0) < (Number(saverEveryMs) || 5 * 60 * 1000)) return true;
  lastRun[key] = now;
  return false;
};
