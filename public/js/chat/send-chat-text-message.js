window.QNA = window.QNA || {};

window.QNA.sendChatTextMessage = function sendChatTextMessage(text, activeThreadId) {
  let socket = window.QNA.chatSocket;
  if (!socket && typeof window.QNA.createChatSocketConnection === 'function') {
    socket = window.QNA.createChatSocketConnection();
  }
  const content = String(text || '').trim();
  if (!socket || !content) return;
  const tempId = `tmp_${Date.now()}_${Math.random().toString(16).slice(2)}`;
  socket.emit('chat:message', { type: 'text', content, threadId: activeThreadId, tempId }, () => {});
};
