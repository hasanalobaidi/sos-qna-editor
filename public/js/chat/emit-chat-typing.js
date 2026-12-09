window.QNA = window.QNA || {};

// Tell the other side we're typing. Throttled to at most once per ~1.5s so we
// don't flood the socket while the user types. The server relays it to the
// matching thread (admin) or to the admin room (editor).
window.QNA.emitChatTyping = function emitChatTyping(threadId) {
  const socket = window.QNA.chatSocket;
  if (!socket) return;
  const now = Date.now();
  if (window.QNA._lastTypingEmit && now - window.QNA._lastTypingEmit < 1500) return;
  window.QNA._lastTypingEmit = now;
  socket.emit('chat:typing', { threadId });
};
