// v3.11.92 — True while a «عام» export runs for the admin's approval: editor.js then skips the download, the
// «جاهز للتنزيل» window and the export log line (wiring, one line each). One function per file (QNA rule).
// v3.11.97 bug fix: only while the held template is still the open one — a hold left over from a «عام» export
// that hung must never block the download / archive / log of a POST (or any other template) exported afterwards.
function isInfographicAdminHoldActive() {
  const hold = window.QNA && window.QNA.infographicAdminHold;
  if (!hold || !hold.active) return false;
  const open = (window.state && window.state.template) || '';
  return !hold.template || hold.template === open;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.isInfographicAdminHoldActive = isInfographicAdminHoldActive;
}
if (typeof module !== 'undefined' && module.exports) module.exports = isInfographicAdminHoldActive;
