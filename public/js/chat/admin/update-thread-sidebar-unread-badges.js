window.QNA = window.QNA || {};

window.QNA.updateThreadSidebarUnreadBadges = async function updateThreadSidebarUnreadBadges() {
  const sidebar = document.getElementById('chatThreadSidebar');
  if (!sidebar) return;
  let threads;
  try {
    threads = await window.QNA.fetchChatThreads();
  } catch (err) {
    console.error('chat thread badge refresh failed', err);
    return;
  }
  const totalUnread = threads.reduce((sum, t) => sum + (t.unreadCountForAdmin || 0), 0);
  window.QNA.updateChatUnreadBadge(totalUnread);
  threads.forEach(thread => {
    const row = sidebar.querySelector(`.chat-thread-row[data-thread-id="${thread.threadId}"]`);
    if (!row) return;
    const badge = row.querySelector('.chat-thread-row-badge');
    if (!badge) return;
    badge.textContent = thread.unreadCountForAdmin || '';
    badge.hidden = !thread.unreadCountForAdmin;
  });
};
