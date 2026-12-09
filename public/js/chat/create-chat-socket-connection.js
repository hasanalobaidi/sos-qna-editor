window.QNA = window.QNA || {};

window.QNA.createChatSocketConnection = function createChatSocketConnection() {
  if (window.QNA.chatSocket) return window.QNA.chatSocket;
  const socket = io({ path: '/sos-qna-editor/socket.io', transports: ['websocket', 'polling'] });
  window.QNA.chatSocket = socket;
  return socket;
};
