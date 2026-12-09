window.QNA = window.QNA || {};

// Fetch the current unread count once on page load so the chat bubble + tab
// title reflect messages that arrived while the user was away — without needing
// to open the chat window first. Admin: total across all threads. User: their
// own thread's unread. Both routes end at updateChatUnreadBadge, which also
// updates the browser tab title.
window.QNA.initChatUnreadBadge = async function initChatUnreadBadge(ctx) {
  try {
    let unreadCount = 0;
    if (ctx && ctx.isAdmin) {
      const threads = await window.QNA.fetchChatThreads();
      unreadCount = Array.isArray(threads) ? threads.reduce((sum, t) => sum + (t.unreadCountForAdmin || 0), 0) : 0;
      window.QNA.updateChatUnreadBadge(unreadCount);
    } else {
      const data = await window.QNA.fetchChatHistory();
      unreadCount = data ? (data.unreadCount || 0) : 0;
      window.QNA.updateChatUnreadBadge(unreadCount);
    }

  } catch (err) {
    if (err && err.name === 'AbortError') return;
    console.warn('chat initial unread load deferred', err && err.message ? err.message : err);
  }
};
