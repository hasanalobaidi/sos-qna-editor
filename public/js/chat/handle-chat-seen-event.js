window.QNA = window.QNA || {};

// Read receipt: when the OTHER party has read the thread, mark all of my own
// visible messages as seen (✓✓). For the admin, only apply to the open thread.
window.QNA.handleChatSeenEvent = function handleChatSeenEvent(data, ctx) {
  if (!data) return;
  const viewerRole = ctx && ctx.isAdmin ? 'admin' : 'user';
  if (data.readerRole === viewerRole) return; // this is my own read, not a receipt
  if (ctx && ctx.isAdmin && data.threadId !== ctx.getActiveThreadId()) return;
  document.querySelectorAll('#chatMessageList .chat-bubble--own .chat-bubble-status').forEach(el => {
    el.textContent = '✓✓';
    el.classList.add('chat-bubble-status--seen');
  });
};
