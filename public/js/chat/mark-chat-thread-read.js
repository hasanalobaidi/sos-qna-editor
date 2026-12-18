window.QNA = window.QNA || {};

window.QNA.markChatThreadRead = function markChatThreadRead(activeThreadId) {
  const socket = window.QNA.chatSocket;
  if (socket && activeThreadId) {
    socket.emit('chat:read', { threadId: activeThreadId });
  }
  if (activeThreadId && typeof window.QNA.isChatAdminViewer === 'function' && !window.QNA.isChatAdminViewer()) {
    window.QNA.updateChatUnreadBadge(0);
  }
};
