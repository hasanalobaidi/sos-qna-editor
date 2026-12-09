window.QNA = window.QNA || {};

// Merge existing conversation threads with the full recipient (editor) list
// into one deduped, ordered array keyed by threadId. Existing threads keep
// their last-message preview / unread badge; editors with no thread yet appear
// as fresh, zero-unread entries so the admin can start a conversation.
// Ordering: threads that have activity first (most recent last-message on top),
// then never-messaged editors by name.
window.QNA.buildChatSidebarEntries = function buildChatSidebarEntries(threads, recipients) {
  const byId = new Map();

  (recipients || []).forEach(r => {
    byId.set(r.threadId, {
      threadId: r.threadId,
      name: r.name || r.email || r.threadId,
      email: r.email || '',
      lastMessage: '',
      lastMessageAt: '',
      unreadCountForAdmin: 0,
      hasThread: false
    });
  });

  (threads || []).forEach(t => {
    const existing = byId.get(t.threadId) || {};
    byId.set(t.threadId, {
      threadId: t.threadId,
      name: existing.name || t.userName || t.userEmail || t.threadId,
      email: existing.email || t.userEmail || '',
      lastMessage: t.lastMessage || '',
      lastMessageAt: t.lastMessageAt || '',
      unreadCountForAdmin: t.unreadCountForAdmin || 0,
      hasThread: true
    });
  });

  return Array.from(byId.values()).sort((a, b) => {
    if (a.hasThread !== b.hasThread) return a.hasThread ? -1 : 1;
    if (a.hasThread && b.hasThread) return String(b.lastMessageAt).localeCompare(String(a.lastMessageAt));
    return String(a.name).localeCompare(String(b.name), 'ar');
  });
};
