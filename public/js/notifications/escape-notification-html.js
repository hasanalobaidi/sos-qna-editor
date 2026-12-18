window.QNA = window.QNA || {};

// v3.13.03 — Text from an export (headline, editor name, file address) put into a notification's HTML: «<», «>», «&»,
// quotes become entities, so a headline like «أرباح > 5%» shows as typed and can never run as code in staff browsers.
// One function per file (Rule A1).
window.QNA.escapeNotificationHtml = function escapeNotificationHtml(value) {
  return String(value == null ? '' : value).replace(/[&<>"'`]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;', '`': '&#96;' })[ch]);
};
