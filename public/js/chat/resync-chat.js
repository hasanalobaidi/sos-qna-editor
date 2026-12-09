window.QNA = window.QNA || {};

// Keep the chat live without a page refresh. Refreshes unread badges, and if the
// window is open, appends any messages that arrived since the last render
// (append-only by message id, so scroll/typing/receipts are preserved). Called
// on (re)connect, when the tab becomes visible, and on a short poll — a safety
// net over the live socket events, important on free-tier hosts that sleep and
// drop the socket.
window.QNA.resyncChat = async function resyncChat(ctx) {
  try {
    if (ctx && ctx.isAdmin) {
      if (typeof window.QNA.updateThreadSidebarUnreadBadges === 'function') {
        window.QNA.updateThreadSidebarUnreadBadges();
      }
    } else if (typeof window.QNA.initChatUnreadBadge === 'function') {
      window.QNA.initChatUnreadBadge(ctx);
    }

    const win = document.getElementById('chatWindow');
    if (!win || win.hidden) return;

    const threadId = ctx && ctx.isAdmin ? ctx.getActiveThreadId() : null;
    if (ctx && ctx.isAdmin && !threadId) return;

    const data = await window.QNA.fetchChatHistory(threadId);
    const list = document.getElementById('chatMessageList');
    if (!list || !data || !Array.isArray(data.messages)) return;

    const shown = new Set(
      Array.from(list.querySelectorAll('[data-message-id]')).map(el => el.dataset.messageId)
    );
    let appended = false;
    data.messages.forEach(m => {
      if (!shown.has(m.id)) {
        window.QNA.appendChatMessageToDom(m, ctx && ctx.isAdmin ? 'admin' : 'user');
        appended = true;
      }
    });

    if (typeof window.QNA.applySeenReceipts === 'function') {
      window.QNA.applySeenReceipts(data.messages, data.seenUpToId);
    }
    if (appended) {
      if (typeof window.QNA.scrollChatToBottom === 'function') window.QNA.scrollChatToBottom();
      if (typeof window.QNA.markChatThreadRead === 'function') window.QNA.markChatThreadRead(threadId);
    }
  } catch (err) {
    /* best-effort resync */
  }
};
