window.QNA = window.QNA || {};

// Ask the server to delete a message. threadId is taken from the message itself;
// the server re-checks permissions and isolation (a non-admin can only delete
// their own message in their own thread), so this is only a request.
window.QNA.deleteChatMessage = function deleteChatMessage(messageId, threadId) {
  const socket = window.QNA.chatSocket;
  if (!socket || !messageId) return;
  if (!window.confirm(window.QNA.getChatText('confirmDeleteMessage'))) return;
  socket.emit('chat:delete', { messageId, threadId });
};
