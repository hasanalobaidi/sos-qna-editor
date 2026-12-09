window.QNA = window.QNA || {};

// Single-function module: Obtains or connects the real-time Socket.IO client instance for multiplayer gaming.
window.QNA.initGameSocketClient = function initGameSocketClient() {
  if (window.QNA.chatSocket) return window.QNA.chatSocket;
  if (typeof window.QNA.createChatSocketConnection === 'function') {
    return window.QNA.createChatSocketConnection();
  }
  if (typeof io === 'function') {
    window.QNA.chatSocket = io({ path: '/sos-qna-editor/socket.io', transports: ['websocket', 'polling'] });
    return window.QNA.chatSocket;
  }
  return null;
};
