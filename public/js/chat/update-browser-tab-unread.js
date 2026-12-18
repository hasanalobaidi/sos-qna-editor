window.QNA = window.QNA || {};

// Mirror the unread count into the browser tab title, e.g. "(3) QNA Editor".
// The original title is captured once so it can be restored when count hits 0.
window.QNA.updateBrowserTabUnread = function updateBrowserTabUnread(count) {
  if (window.QNA._baseTitle === undefined) {
    window.QNA._baseTitle = document.title.replace(/^\(\d+\+?\)\s*/, '');
  }
  const base = window.QNA._baseTitle;
  const n = Number(count) || 0;
  document.title = n > 0 ? `(${n > 99 ? '99+' : n}) ${base}` : base;
};
